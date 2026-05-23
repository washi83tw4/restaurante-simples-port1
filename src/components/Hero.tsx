import { ArrowRight, Phone, Clock, ThumbsUp, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/50 via-white to-orange-50/20 pt-8 pb-16 sm:pb-24">
      {/* Visual ambient circular shapes for background */}
      <div className="absolute top-0 right-0 -mr-40 -mt-20 w-[450px] h-[450px] rounded-full bg-brand-orange-light/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-20 w-[450px] h-[450px] rounded-full bg-brand-red-light/45 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text grid Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-brand-orange-light/80 border border-orange-200 text-brand-orange px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide"
            >
              <Sparkles className="h-4 w-4 stroke-[2.5]" />
              <span>{RESTAURANT_INFO.tagline}</span>
            </motion.div>

            {/* Main Catchy Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-gray-950">
                A melhor comida caseira <br />
                <span className="bg-gradient-to-r from-brand-red to-brand-orange bg-clip-text text-transparent">
                  farta, quentinha e saborosa
                </span>
              </h1>
              <p className="text-gray-600 text-base sm:text-lg md:text-xl font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Aqui tem tempero de verdade, ingredientes frescos do dia e aquele prato feito 
                servido no capricho. Peça fácil pelo WhatsApp e receba a marmita em minutos na sua casa!
              </p>
            </motion.div>

            {/* Quick trust stats bar */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 py-2 border-y border-orange-50"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-display font-extrabold text-brand-red text-xl sm:text-2xl">15+ Anos</span>
                <span className="text-[10px] sm:text-xs text-gray-500 font-semibold uppercase tracking-wider">De Tradição Local</span>
              </div>
              <div className="flex flex-col items-center lg:items-start border-x border-orange-100">
                <span className="font-display font-extrabold text-[#16a34a] text-xl sm:text-2xl flex items-center gap-1">
                  4.9 <Star className="h-4 w-4 fill-emerald-500 text-emerald-500 inline" />
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 font-semibold uppercase tracking-wider">Avaliação Google</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-display font-extrabold text-brand-orange text-xl sm:text-2xl">R$ 24+</span>
                <span className="text-[10px] sm:text-xs text-gray-500 font-semibold uppercase tracking-wider">Pratos Econômicos</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => onScrollToSection('cardapio')}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-red to-brand-orange hover:from-brand-red-dark hover:to-brand-orange text-white font-extrabold text-base px-8 py-4.5 rounded-2xl transition-all duration-300 shadow-lg shadow-brand-red/20 hover:shadow-xl hover:shadow-brand-red/30 active:scale-95 cursor-pointer"
              >
                <span>Ver nosso Cardápio</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=Ol%C3%A1%21+Quero+comprar+uma+marmita+deliciosa.`}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-orange-50/50 text-emerald-600 hover:text-emerald-700 border-2 border-emerald-600 font-extrabold text-base px-8 py-4 rounded-2xl transition-all duration-200 active:scale-95"
              >
                <Phone className="h-5 w-5 fill-emerald-600 text-transparent" />
                <span>Pedir Direto pelo Zap</span>
              </a>
            </motion.div>

            {/* Small reassurance anchors */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-600 font-medium"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Entrega rápida na sua casa ou escritório
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-orange" />
                Comida bem servida e quentinha
              </span>
            </motion.div>

          </div>

          {/* Photo Showcase grid Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Visual background badges for authenticity */}
            <div className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 bg-white border border-orange-100 p-3.5 rounded-2xl shadow-xl z-10 flex items-center gap-2.5 transform -rotate-6">
              <div className="bg-brand-red-light p-2 rounded-xl text-brand-red">
                <ThumbsUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide leading-none">Feito no dia</p>
                <p className="font-display font-extrabold text-sm text-gray-900 leading-none mt-1">100% Fresquinho</p>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white border border-orange-100 p-4 rounded-2xl shadow-xl z-10 flex items-center gap-3 transform rotate-3">
              <div className="bg-orange-50 p-2.5 rounded-xl text-brand-orange">
                <Clock className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide leading-none">Horário de Entrega</p>
                <p className="font-display font-extrabold text-sm text-gray-900 leading-none mt-1">11:00 às 15:30</p>
              </div>
            </div>

            {/* Frame for the main image with cozy shadows and warm overlays */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 max-w-[480px] mx-auto bg-orange-100">
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent mix-blend-multiply z-1" />
              <img
                src={RESTAURANT_INFO.aboutImage}
                alt="Prato típico com arroz, feijão, fritas e carnes saborosas"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Circular highlight design ring */}
            <div className="absolute inset-0 border-2 border-dashed border-brand-orange/25 rounded-[36px] -m-4 pointer-events-none" />

          </motion.div>

        </div>
      </div>
    </section>
  );
}
