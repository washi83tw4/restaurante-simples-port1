import { useState } from 'react';
import { Menu, X, Phone, Utensils, Clock, MapPin, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ cartItemCount, onOpenCart, onScrollToSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuLinks = [
    { label: 'Cardápio', id: 'cardapio' },
    { label: 'Destaques', id: 'destaques' },
    { label: 'Sobre Nós', id: 'sobre' },
    { label: 'Horário & Mapa', id: 'contato' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <header id="app-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="bg-gradient-to-br from-brand-red to-brand-orange text-white p-2.5 rounded-2xl shadow-md transform group-hover:rotate-12 transition-transform duration-300">
                <Utensils className="h-6 w-6" id="logo-icon" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-2xl tracking-tight text-brand-red flex items-center gap-1.5 leading-none">
                  Fátima
                  <span className="text-brand-orange text-sm font-sans font-semibold px-2 py-0.5 bg-brand-orange-light rounded-full hidden sm:inline">
                    Comida Caseira
                  </span>
                </h1>
                <p className="text-xs text-gray-500 font-medium sm:block mt-1">O sabor da família no seu prato</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {menuLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="font-medium text-gray-600 hover:text-brand-red text-sm transition-colors duration-200 cursor-pointer relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-red after:transition-all hover:after:w-full"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions (Cart and Contact) */}
            <div className="flex items-center gap-3">
              {/* Shopping Cart button */}
              <button
                onClick={onOpenCart}
                className="relative p-2.5 rounded-xl border border-orange-100 text-gray-700 bg-brand-neutral-light hover:bg-brand-orange-light hover:text-brand-orange transition-all duration-200 shadow-sm active:scale-95 flex items-center"
                aria-label="Ver sacola"
              >
                <div className="relative">
                  {/* Custom Bag Icon in simple shape */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="lucide-shopping-bag">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  {cartItemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-3 -right-3 min-w-5 h-5 px-1.5 flex items-center justify-center text-[10px] font-bold text-white bg-brand-red rounded-full border-2 border-white shadow-sm ring-1 ring-brand-red/30"
                    >
                      {cartItemCount}
                    </motion.span>
                  )}
                </div>
                <span className="hidden lg:inline ml-2.5 text-sm font-semibold">Minha Sacola</span>
              </button>

              {/* Direct WhatsApp Call to Action */}
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=Ol%C3%A1%21+Gostaria+de+conhecer+o+card%C3%A1pio+do+dia+do+Restaurante+F%C3%A1tima.`}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-100 text-white font-semibold text-sm px-4.5 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
              >
                <Phone className="h-4 w-4 fill-white text-emerald-600" />
                <span>Pedir no Zap</span>
              </a>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl md:hidden text-gray-700 hover:text-brand-red hover:bg-orange-50/50 transition-colors"
                aria-label="Abrir menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-orange-100 bg-white overflow-hidden shadow-inner"
            >
              <div className="px-4 py-5 space-y-3">
                {menuLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className="block w-full text-left px-4 py-3 text-base font-semibold text-gray-700 hover:bg-brand-red-light hover:text-brand-red rounded-xl transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                
                <div className="pt-4 border-t border-orange-50 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=Ol%C3%A1%21+Gostaria+de+conhecer+o+card%C3%A1pio+do+dia.`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3.5 rounded-xl shadow-md w-full text-center text-sm"
                  >
                    <Phone className="h-4 w-4 fill-white text-emerald-600" />
                    Falar Conosco no WhatsApp
                  </a>

                  {/* Header mini info bars inside drawer */}
                  <div className="flex justify-around text-xs text-gray-500 font-medium py-1">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-brand-orange" /> Seg-Sáb 11h-15h30</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-brand-red" /> Bairro Alegre, SP</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
