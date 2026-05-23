import { useState, FormEvent } from 'react';
import { Star, MessageSquare, Heart, ThumbsUp, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Review } from '../types';
import { REVIEWS } from '../data';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Review inputs state
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) {
      alert('Por favor, preencha seu nome e o comentário!');
      return;
    }

    const createdReview: Review = {
      id: `r-user-${Date.now()}`,
      name: newName.trim(),
      rating: newRating,
      comment: newComment.trim(),
      date: 'Agora mesmo',
      avatar: `https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80` // standard guest avatar placeholder
    };

    setReviewsList([createdReview, ...reviewsList]);
    
    // reset form fields
    setNewName('');
    setNewRating(5);
    setNewComment('');
    setIsFormOpen(false);
  };

  return (
    <section id="avaliacoes" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header container */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-orange-50 pb-8 mb-16 gap-6">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16a34a] bg-emerald-50 px-3.5 py-1 rounded-full">
              <MessageSquare className="h-4.5 w-4.5 text-[#16a34a] fill-emerald-50" />
              Depoimentos de Clientes
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-gray-900 leading-none">
              Quem come, recomenda de verdade!
            </h2>
            <p className="text-gray-500 font-semibold text-sm sm:text-base max-w-xl">
              Nossa maior alegria é ver pratos vazios e corações cheios. Veja o depoimento dos 
              nossos clientes frequentes da vizinhança.
            </p>
          </div>

          <div>
            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-orange hover:bg-brand-orange/90 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer shadow-md hover:shadow-lg"
            >
              <PlusCircle className="h-4.5 w-4.5" />
              <span>Deixar Depoimento</span>
            </button>
          </div>
        </div>

        {/* --- REVIEW FORM --- */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-[#fffdfa] border-2 border-brand-orange/20 rounded-3xl p-6 max-w-2xl mx-auto shadow-sm space-y-5">
                <div className="border-b border-orange-100 pb-3 flex justify-between items-center">
                  <h3 className="font-display font-extrabold text-base text-gray-900">Seu Depoimento sobre o Almoço</h3>
                  <button 
                    onClick={() => setIsFormOpen(false)} 
                    className="text-xs text-gray-400 hover:text-brand-red font-bold"
                  >
                    Cancelar
                  </button>
                </div>

                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Seu Nome</label>
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Ex: Ana Maria"
                        className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:ring-1 focus:ring-brand-orange text-xs text-gray-900 bg-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Sua Nota (1 a 5 estrelas)</label>
                      <div className="flex gap-1.5 py-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="p-1 cursor-pointer"
                          >
                            <Star 
                              className={`h-6 w-6 transition-all ${
                                star <= newRating 
                                  ? 'fill-amber-400 text-amber-400 scale-110' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">O que achou da nossa comida e atendimento?</label>
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Ex: Adorei a marmita de feijoada! Veio tudo super quentinho, bem embalado e a farofa é divina..."
                      className="w-full p-4 rounded-xl border border-orange-200 focus:ring-1 focus:ring-brand-orange text-xs text-gray-900 bg-white h-24 resize-none"
                      required
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white font-black text-xs rounded-xl shadow-md cursor-pointer"
                    >
                      Enviar Depoimento ✨
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- REVIEW CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsList.map((rev) => (
            <motion.div
              layout
              key={rev.id}
              className="bg-brand-neutral-light border border-orange-50 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all h-full"
            >
              {/* Star line */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`h-4 w-4 ${
                          idx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-medium italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author line */}
              <div className="flex items-center gap-3 pt-5 border-t border-orange-100/50 mt-6 md:auto-row">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-50 border border-orange-100 flex-shrink-0">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-xs text-gray-900">{rev.name}</h4>
                  <span className="text-[9px] text-brand-orange font-bold uppercase tracking-widest flex items-center gap-0.5 mt-0.5">
                    <ThumbsUp className="h-2.5 w-2.5" /> Cliente Satisfeito
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
