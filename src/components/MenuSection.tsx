import { useState, useMemo } from 'react';
import { Search, Sparkles, Plus, Minus, Check, ShoppingBag, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem, change: number) => void;
}

export default function MenuSection({ cartItems, onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'todos' | 'pratos' | 'salgados' | 'sobremesas' | 'bebidas'>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Helper dictionary of category names for nice localized badges
  const categoriesMap = {
    todos: 'Cardápio Completo',
    pratos: 'Nossos Almoços e PFs',
    salgados: 'Salgados & Porções',
    sobremesas: 'Doces de Vó',
    bebidas: 'Bebidas Geladinhas'
  } as const;

  // Render categories list
  const categoryFilters = [
    { key: 'todos', label: 'Todos' },
    { key: 'pratos', label: 'Marmitas & PFs' },
    { key: 'salgados', label: 'Salgados & Salgados' },
    { key: 'sobremesas', label: 'Sobremesas' },
    { key: 'bebidas', label: 'Bebidas' },
  ] as const;

  // Filter items based on selected category and query
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'todos' || item.category === activeCategory;
      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchesQuery = !cleanQuery || 
        item.name.toLowerCase().includes(cleanQuery) || 
        item.description.toLowerCase().includes(cleanQuery) ||
        (item.tags && item.tags.some(tag => tag.toLowerCase().includes(cleanQuery)));
      
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  // Extract popular items for the special "Pratos Populares" fast-carousel or highlighting
  const popularItems = useMemo(() => {
    return MENU_ITEMS.filter(item => item.popular);
  }, []);

  // Helper to check if item is in cart and retreive its quantity
  const getCartQuantity = (itemId: string) => {
    const found = cartItems.find(item => item.menuItem.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="cardapio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title & introductory text */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-red-light px-3.5 py-1.5 rounded-full text-brand-red text-xs font-bold uppercase tracking-wider"
          >
            <Flame className="h-4 w-4 fill-brand-red" />
            <span>Feito na Hora</span>
          </motion.div>
          
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-gray-950">
            Confira Nosso Maravilhoso Cardápio
          </h2>
          <p className="text-gray-500 font-medium text-base sm:text-lg">
            Escolha tudo o que deseja para o seu almoço. Quando terminar, revise sua sacola 
            no topo da página ou no botão flutuante para mandar o pedido pelo WhatsApp!
          </p>
        </div>

        {/* --- AREA: PRATOS POPULARES / IN-PAGE HIGHLIGHTS --- */}
        <div id="destaques" className="mb-20 scroll-mt-24">
          <div className="flex items-center justify-between mb-8 border-b border-orange-50 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-brand-orange-light p-2 rounded-xl text-brand-orange">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-gray-900 tracking-tight">
                Os Mais Pedidos do Bairro
              </h3>
            </div>
            <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-brand-orange bg-brand-orange-light/55 px-3 py-1 rounded-full">
              Favoritos da Galera 🔥
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularItems.map((item) => {
              const qty = getCartQuantity(item.id);
              return (
                <motion.div
                  key={`pop-${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-[#fffdfa] rounded-3xl p-5 border border-amber-100 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <span className="absolute top-4 right-4 z-10 bg-brand-red text-white text-[10px] sm:text-xs font-black px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Flame className="h-3 w-3 fill-white stroke-none" />
                    CAMPEÃO DE VENDAS
                  </span>

                  <div className="aspect-16/10 rounded-2xl overflow-hidden bg-orange-50 mb-5 relative group border border-orange-100">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5">
                      {item.tags?.map(tag => (
                        <span key={tag} className="text-[10px] font-bold text-brand-orange bg-brand-orange-light px-2.5 py-0.5 rounded-md uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="font-display font-black text-lg text-gray-950 group-hover:text-brand-red transition-colors line-clamp-1">
                      {item.name}
                    </h4>
                    
                    <p className="text-xs text-gray-500 font-medium line-clamp-2 h-8 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex justify-between items-center pt-3 border-t border-dashed border-orange-100">
                      <div>
                        <span className="text-[11px] font-bold text-gray-400 uppercase leading-none block">Preço</span>
                        <span className="font-display font-extrabold text-xl text-brand-red-dark">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>

                      {/* Add Button & quantity controls */}
                      {qty === 0 ? (
                        <button
                          onClick={() => onAddToCart(item, 1)}
                          className="px-4 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Adicionar</span>
                        </button>
                      ) : (
                        <div className="flex items-center bg-orange-50 rounded-xl p-1 border border-orange-200">
                          <button
                            onClick={() => onAddToCart(item, -1)}
                            className="p-1.5 h-8 w-8 rounded-lg bg-white hover:bg-brand-red-light text-brand-red shadow-sm flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-3 font-display font-black text-gray-900 text-sm">
                            {qty}
                          </span>
                          <button
                            onClick={() => onAddToCart(item, 1)}
                            className="p-1.5 h-8 w-8 rounded-lg bg-brand-red text-white hover:bg-brand-red-dark shadow-sm flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* --- MAIN CARDÁPIO FILTER AREA --- */}
        <div className="bg-brand-neutral-light border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
          
          {/* Controls: Search and Tabs */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por prato, salgado ou doce..."
                className="w-full pl-11 pr-4 py-3.5 bg-white rounded-2xl border border-orange-100 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange text-sm font-medium transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-brand-orange px-1 bg-gray-100 rounded"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Category tabs scroll panel */}
            <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-none scroll-smooth">
              {categoryFilters.map((tab) => {
                const isSelected = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveCategory(tab.key)}
                    className={`relative px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95 ${
                      isSelected 
                        ? 'bg-gradient-to-r from-brand-red to-brand-orange text-white shadow-md'
                        : 'bg-white hover:bg-orange-50/50 text-gray-600 border border-orange-100 shadow-sm'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subheading of active category */}
          <div className="border-b border-orange-100/50 pb-1.5 flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg text-gray-800">
              {categoriesMap[activeCategory]}
            </h3>
            <span className="text-xs text-gray-500 font-semibold uppercase">
              {filteredItems.length} {filteredItems.length === 1 ? 'item encontrado' : 'itens encontrados'}
            </span>
          </div>

          {/* Grid of items */}
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredItems.map((item) => {
                  const qty = getCartQuantity(item.id);
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                      key={item.id}
                      className="bg-white rounded-3xl border border-orange-50 overflow-hidden shadow-sm hover:shadow-lg hover:border-orange-100 group transition-all duration-300 flex flex-col h-full"
                    >
                      {/* Food Card Image */}
                      <div className="aspect-4/3 overflow-hidden bg-brand-orange-light/10 relative border-b border-orange-50 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Custom visual marker for diet/category */}
                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-gray-700 tracking-wider shadow-sm uppercase border border-orange-50">
                          {item.category === 'pratos' ? '🍳 prato' : item.category === 'salgados' ? '🥟 salgado' : item.category === 'sobremesas' ? '🍮 sobremesa' : '🥤 bebida'}
                        </span>
                      </div>

                      {/* Food details */}
                      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between gap-4">
                        <div className="space-y-1.5">
                          <h4 className="font-display font-bold text-base text-gray-900 group-hover:text-brand-red duration-200 line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-xs text-gray-400 font-medium leading-relaxed line-clamp-2 min-h-8">
                            {item.description}
                          </p>
                        </div>

                        {/* Price and Add button aligned at bottom */}
                        <div className="flex items-center justify-between pt-3 border-t border-orange-50">
                          <span className="font-display font-extrabold text-base sm:text-lg text-gray-950">
                            R$ {item.price.toFixed(2).replace('.', ',')}
                          </span>

                          {qty === 0 ? (
                            <button
                              onClick={() => onAddToCart(item, 1)}
                              className="w-10 h-10 rounded-xl bg-orange-50 hover:bg-brand-red border border-orange-100 hover:border-brand-red text-brand-orange hover:text-white transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
                              aria-label="Adicionar item"
                            >
                              <Plus className="h-5 w-5 stroke-[2.5]" />
                            </button>
                          ) : (
                            <div className="flex items-center bg-orange-50/80 rounded-xl border border-orange-100 p-0.5">
                              <button
                                onClick={() => onAddToCart(item, -1)}
                                className="h-8 w-8 rounded-lg bg-white hover:bg-brand-red-light text-brand-red flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="px-2 font-display font-extrabold text-gray-900 text-xs">
                                {qty}
                              </span>
                              <button
                                onClick={() => onAddToCart(item, 1)}
                                className="h-8 w-8 rounded-lg bg-brand-red text-white hover:bg-brand-red-dark flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white/60 rounded-3xl border border-dashed border-orange-100 space-y-4"
              >
                <div className="text-brand-orange flex justify-center">
                  <ShoppingBag className="h-12 w-12" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-lg text-gray-900">
                    Nenhum item com estse filtro
                  </h4>
                  <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto">
                    Tente digitar palavras mais curtas ou use as categorias rápidas no topo para navegar.
                  </p>
                </div>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('todos'); }}
                  className="px-5 py-2.5 rounded-xl bg-brand-orange text-white font-bold text-xs"
                >
                  Ver Cardápio Completo
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
