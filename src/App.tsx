import { useState, useEffect } from 'react';
import { ShoppingBag, Phone, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, CartItem } from './types';
import { RESTAURANT_INFO } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import FooterSection from './components/FooterSection';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load cart items from localStorage on initial mounting
  useEffect(() => {
    try {
      const stored = localStorage.getItem('restaurante_fatima_cart');
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load cart from local storage', e);
    }
  }, []);

  // Save cart items to localStorage on alterations
  useEffect(() => {
    try {
      localStorage.setItem('restaurante_fatima_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to local storage', e);
    }
  }, [cartItems]);

  // Monitor vertical window scrolling to toggle floating widgets
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Aggregate quantity for header bubble
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (menuItem: MenuItem, change: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      
      if (!existing) {
        if (change <= 0) return prev;
        return [...prev, { menuItem, quantity: change }];
      }

      const newQuantity = existing.quantity + change;
      
      if (newQuantity <= 0) {
        return prev.filter((item) => item.menuItem.id !== menuItem.id);
      }

      return prev.map((item) =>
        item.menuItem.id === menuItem.id
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };

  const handleUpdateNotes = (itemId: string, notes: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.menuItem.id === itemId ? { ...item, notes } : item
      )
    );
  };

  const handleClearCart = () => {
    if (confirm('Deseja realmente esvaziar sua sacola de pedidos?')) {
      setCartItems([]);
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-neutral-light flex flex-col selection:bg-brand-orange-light selection:text-brand-orange">
      
      {/* Top Navigation */}
      <Header
        cartItemCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Cover */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Cardápio Menu Section */}
        <MenuSection
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
        />

        {/* Story Section */}
        <AboutSection />

        {/* Reviews Section */}
        <ReviewsSection />
      </main>

      {/* Footer contacts, hours, maps */}
      <FooterSection />

      {/* Sliding Bag checkout sidebar */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onClearCart={handleClearCart}
        onUpdateNotes={handleUpdateNotes}
      />

      {/* --- FLOATING CONTROLS PANEL --- */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        
        {/* Scroll back to top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3.5 bg-white border border-orange-100 text-gray-700 hover:text-brand-red rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-90"
              aria-label="Ir para o topo"
            >
              <ChevronUp className="h-5.5 w-5.5 stroke-[2.5]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating Shopping Bag Access Point */}
        <AnimatePresence>
          {totalCartCount > 0 && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setIsCartOpen(true)}
              className="p-4.5 bg-gradient-to-br from-brand-red to-brand-orange text-white rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer relative"
              aria-label="Ver sacola"
            >
              <ShoppingBag className="h-6 w-6 text-white" />
              <span className="font-extrabold text-sm pr-1 leading-none">Minha Sacola</span>
              
              <span className="absolute -top-1.5 -right-1.5 h-6 min-w-6 px-1.5 flex items-center justify-center text-xs font-black text-brand-orange bg-white rounded-full border-2 border-brand-red shadow-md">
                {totalCartCount}
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Quick floating whatsapp indicator */}
        <a
          href={`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=Ol%C3%A1%21+Gostaria+de+fazer+uma+consulta.`}
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          className="p-4.5 bg-emerald-600 text-white rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer hover:bg-emerald-700"
          aria-label="Iniciar Whatsapp"
        >
          <Phone className="h-6 w-6 fill-white text-emerald-600" />
        </a>

      </div>

    </div>
  );
}
