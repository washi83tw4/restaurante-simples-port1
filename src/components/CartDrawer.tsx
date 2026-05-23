import { useState, useMemo } from 'react';
import { X, Trash2, Plus, Minus, Send, ShoppingBag, MapPin, CreditCard, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, MenuItem } from '../types';
import { RESTAURANT_INFO } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem, change: number) => void;
  onClearCart: () => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onAddToCart,
  onClearCart,
  onUpdateNotes
}: CartDrawerProps) {
  // Inputs state
  const [deliveryMethod, setDeliveryMethod] = useState<'entrega' | 'retirada'>('entrega');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [changeFor, setChangeFor] = useState('');
  const [isNotesExpanded, setIsNotesExpanded] = useState<Record<string, boolean>>({});

  // Cost calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  }, [cartItems]);

  const deliveryFee = deliveryMethod === 'entrega' ? 5.00 : 0.00;
  const total = subtotal + deliveryFee;

  // Toggle notes input for singular item
  const toggleNotes = (itemId: string) => {
    setIsNotesExpanded(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Compile and format WhatsApp message
  const handleCheckout = () => {
    if (!customerName.trim()) {
      alert('Por favor, informe seu nome para o pedido!');
      return;
    }

    if (deliveryMethod === 'entrega' && !address.trim()) {
      alert('Por favor, informe seu endereço para a entrega!');
      return;
    }

    // Build human-friendly readable order text
    let text = `*🚨 NOVO PEDIDO - RESTAURANTE FÁTIMA 🚨*\n\n`;
    text += `*Cliente:* ${customerName.trim()}\n`;
    text += `*Tipo:* ${deliveryMethod === 'entrega' ? '🛵 Entrega em casa' : '🏪 Retirada no Balcão'}\n`;
    
    if (deliveryMethod === 'entrega') {
      text += `*Endereço:* ${address.trim()}\n`;
    }
    
    text += `\n---------------------------------\n`;
    text += `*ITENS DO PEDIDO:*\n\n`;

    cartItems.forEach((item, index) => {
      text += `${index + 1}. *${item.quantity}x* ${item.menuItem.name} — R$ ${(item.menuItem.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
      if (item.notes && item.notes.trim()) {
        text += `   _Obs: ${item.notes.trim()}_\n`;
      }
      text += `\n`;
    });

    text += `---------------------------------\n`;
    text += `*Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    if (deliveryMethod === 'entrega') {
      text += `*Taxa de Entrega:* R$ ${deliveryFee.toFixed(2).replace('.', ',')}\n`;
    }
    text += `*TOTAL:* R$ ${total.toFixed(2).replace('.', ',')}\n`;
    text += `---------------------------------\n\n`;

    // Payment details
    const payMap = {
      pix: 'Pix (Rápido)',
      cartao: 'Cartão de Crédito/Débito (Levamos a maquininha)',
      dinheiro: 'Dinheiro físico'
    };
    text += `*Forma de Pagamento:* ${payMap[paymentMethod]}\n`;
    
    if (paymentMethod === 'dinheiro' && changeFor.trim()) {
      text += `*Precisa de Troco para:* R$ ${changeFor.trim()}\n`;
    }

    text += `\n_Pedido gerado pelo site do Restaurante Fátima! Aguardando confirmação._`;

    // Encode URL and trigger redirect
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${RESTAURANT_INFO.whatsapp}&text=${encodeURIComponent(text)}`;
    
    // Open in standard tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 transition-opacity"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 max-w-lg w-full bg-[#fefdfa] shadow-2xl z-50 flex flex-col h-full border-l border-orange-100"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-orange-100 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="bg-brand-red rounded-xl p-2 text-white shadow-sm">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-gray-950">Sua Sacola</h3>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-brand-red hover:bg-orange-50 transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="h-5.5 w-5.5" />
              </button>
            </div>

            {/* List area & Checkout Inputs */}
            {cartItems.length > 0 ? (
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* Cart Items List */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-display font-extrabold text-sm text-gray-800">Itens Selecionados</h4>
                    <button
                      onClick={onClearCart}
                      className="text-xs font-bold text-gray-400 hover:text-brand-red flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Limpar Sacola
                    </button>
                  </div>

                  <div className="space-y-3.5" id="cart-items-wrapper">
                    {cartItems.map((item) => (
                      <div 
                        key={`cart-${item.menuItem.id}`}
                        className="bg-white border border-orange-100/50 rounded-2xl p-4 shadow-sm"
                      >
                        <div className="flex gap-3.5 items-start">
                          {/* Mini Thumbnail */}
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-orange-50 border border-orange-100 flex-shrink-0">
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Info and price */}
                          <div className="flex-1 space-y-1">
                            <h5 className="font-display font-bold text-sm text-gray-950 leading-snug">
                              {item.menuItem.name}
                            </h5>
                            <p className="text-xs text-brand-red-dark font-extrabold">
                              R$ {item.menuItem.price.toFixed(2).replace('.', ',')}
                            </p>
                          </div>

                          {/* Mini Incrementor controls */}
                          <div className="flex items-center bg-gray-50 border border-gray-100 p-0.5 rounded-lg">
                            <button
                              onClick={() => onAddToCart(item.menuItem, -1)}
                              className="p-1 text-gray-500 hover:text-brand-red rounded cursor-pointer"
                              aria-label="Diminuir"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 font-display font-bold text-xs text-gray-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onAddToCart(item.menuItem, 1)}
                              className="p-1 text-gray-500 hover:text-brand-orange rounded cursor-pointer"
                              aria-label="Aumentar"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* Special observation notes section */}
                        <div className="mt-3.5 pt-3 border-t border-dashed border-orange-50 space-y-2">
                          <button
                            onClick={() => toggleNotes(item.menuItem.id)}
                            className="text-[10px] font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                          >
                            <span>{isNotesExpanded[item.menuItem.id] || item.notes ? 'Esconder observação' : '+ Adicionar observação'}</span>
                          </button>

                          {(isNotesExpanded[item.menuItem.id] || item.notes) && (
                            <textarea
                              value={item.notes || ''}
                              onChange={(e) => onUpdateNotes(item.menuItem.id, e.target.value)}
                              placeholder="Ex: Sem salada, bife bem passado, copos descartáveis..."
                              className="w-full p-2.5 bg-brand-neutral-light border border-orange-100 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand-orange h-14 resize-none transition-all"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* --- DELIVERY PREFERENCE --- */}
                <div className="space-y-3 bg-orange-50/50 rounded-2xl p-4 sm:p-5 border border-orange-100">
                  <h4 className="font-display font-extrabold text-sm text-gray-800 flex items-center gap-1.5 leading-none">
                    <MapPin className="h-4.5 w-4.5 text-brand-red" />
                    Como quer receber seu prato?
                  </h4>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('entrega')}
                      className={`py-2.5 px-3 rounded-xl font-bold text-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                        deliveryMethod === 'entrega'
                          ? 'bg-brand-red text-white'
                          : 'bg-white hover:bg-white/80 text-gray-600 border border-orange-100'
                      }`}
                    >
                      🛵 Entregar (R$ 5,00)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('retirada')}
                      className={`py-2.5 px-3 rounded-xl font-bold text-xs cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                        deliveryMethod === 'retirada'
                          ? 'bg-brand-red text-white'
                          : 'bg-white hover:bg-white/80 text-gray-600 border border-orange-100'
                      }`}
                    >
                      🏪 Retirar no Restaurante
                    </button>
                  </div>

                  {/* Delivery Input Fields */}
                  <div className="space-y-3 pt-3 border-t border-orange-100/50">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Seu Nome com Sobrenome</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: João da Silva"
                        className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-orange-200 focus:outline-none focus:ring-1 focus:ring-brand-orange text-xs font-semibold text-gray-900"
                        required
                      />
                    </div>

                    {deliveryMethod === 'entrega' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="overflow-hidden"
                      >
                        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Endereço Completo de Entrega</label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Rua, Número, Bairro, Apto, Bloco..."
                          className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-orange-200 focus:outline-none focus:ring-1 focus:ring-brand-orange text-xs font-semibold text-gray-900"
                          required
                        />
                        <p className="text-[10px] font-medium text-gray-400 mt-1">Entregamos somente na região de Bairro Alegre (até 5km da loja).</p>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* --- PAYMENT OPTIONS --- */}
                <div className="space-y-3 bg-white rounded-2xl p-4 border border-orange-100 shadow-sm">
                  <h4 className="font-display font-extrabold text-sm text-gray-800 flex items-center gap-1.5 leading-none">
                    <CreditCard className="h-4.5 w-4.5 text-brand-orange" />
                    Forma de Pagamento
                  </h4>

                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { key: 'pix', label: 'Pix' },
                      { key: 'cartao', label: 'Cartão' },
                      { key: 'dinheiro', label: 'Dinheiro' }
                    ] as const).map((method) => {
                      const isSelected = paymentMethod === method.key;
                      return (
                        <button
                          key={method.key}
                          type="button"
                          onClick={() => setPaymentMethod(method.key)}
                          className={`py-2 px-1 rounded-xl text-xs font-bold transition-all text-center cursor-pointer ${
                            isSelected 
                              ? 'bg-brand-orange text-white'
                              : 'bg-slate-50 hover:bg-slate-100 text-gray-600 border border-slate-100'
                          }`}
                        >
                          {method.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Cash Change Input */}
                  {paymentMethod === 'dinheiro' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-2 border-t border-orange-50 overflow-hidden"
                    >
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Troco para quanto?</label>
                      <input
                        type="text"
                        value={changeFor}
                        onChange={(e) => setChangeFor(e.target.value)}
                        placeholder="Ex: R$ 50,00 ou R$ 100,00"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                      />
                    </motion.div>
                  )}
                </div>

              </div>
            ) : (
              /* Empty Sacola Feedback */
              <div className="flex-1 flex flex-col justify-center items-center p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl text-brand-orange flex items-center justify-center animate-bounce">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-gray-900 text-lg">Sua sacola está vazia!</h4>
                  <p className="text-xs text-gray-400 max-w-xs mt-1.5 font-medium leading-relaxed">
                    Navegue pelo nosso cardápio de comidas caseiras e adicione pastéis, carnes e doces para saborear.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-sm rounded-xl transition-all duration-200 active:scale-95 cursor-pointer shadow-md"
                >
                  Escolher Pratos Agora
                </button>
              </div>
            )}

            {/* Sticky checkout footer summary */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-orange-100 bg-white space-y-4">
                <div className="space-y-1.5 text-sm font-medium">
                  <div className="flex justify-between text-gray-500">
                    <span>Itens do Almoço</span>
                    <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {deliveryMethod === 'entrega' && (
                    <div className="flex justify-between text-gray-500">
                      <span>Entrega Rápida</span>
                      <span>R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-950 font-display font-black text-lg pt-1.5 border-t border-orange-50">
                    <span>Total a Pagar</span>
                    <span className="text-brand-red-dark">R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                {/* Primary Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-emerald-100 hover:shadow-xl active:scale-95"
                >
                  <Send className="h-4.5 w-4.5 fill-white" />
                  <span>Enviar Pedido pelo WhatsApp</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <p className="text-[10px] text-center text-gray-400 font-semibold uppercase tracking-wider">Marmitas embaladas com todo carinho higiênico</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
