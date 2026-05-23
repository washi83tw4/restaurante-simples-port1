import { Heart, Clock, ChefHat, Salad } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO, ADVANTAGES } from '../data';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-orange-50/10 via-white to-red-50/10 overflow-hidden scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About detail grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Photos Left Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Main cozy restaurant platter layout */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-4/5 max-w-[400px] mx-auto z-10 bg-orange-100">
              <img
                src={RESTAURANT_INFO.aboutImage}
                alt="Feijoada sendo servida no prato tradicional do Restaurante Fátima"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Back secondary decoration box */}
            <div className="absolute top-8 left-8 right-8 bottom-8 border-2 border-brand-red/10 rounded-3xl -z-1 translate-x-4 translate-y-4" />

            {/* Float Badge detailing hand-cooked process */}
            <div className="absolute bottom-6 -left-4 sm:-left-6 bg-gradient-to-r from-brand-red to-brand-orange text-white p-4.5 rounded-2xl shadow-lg z-20 max-w-[200px] text-left transform -rotate-2">
              <div className="flex items-center gap-1.5 text-orange-200">
                <ChefHat className="h-5 w-5 stroke-[2.5]" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Dona Fátima</span>
              </div>
              <p className="font-display font-extrabold text-sm sm:text-base leading-snug mt-1.5">
                "Tempero bom é tempero caseiro feito com sorrisos."
              </p>
            </div>
          </motion.div>

          {/* Historical text Right Grid */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-red bg-brand-red-light px-3.5 py-1 rounded-full"
              >
                <Heart className="h-3.5 w-3.5 fill-brand-red text-brand-red" />
                Nossa História
              </motion.div>
              
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-gray-950 leading-none">
                Cozinhando com Amor e <br className="hidden sm:inline" />
                <span className="text-brand-orange">Fartura de Bairro</span>
              </h2>
              
              <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                {RESTAURANT_INFO.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-extrabold text-lg text-gray-900 border-b border-orange-50 pb-2">
                Nossos Maiores Diferenciais:
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADVANTAGES.map((adv, idx) => (
                  <motion.div
                    key={`adv-${idx}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className={`p-4 rounded-2xl border bg-gradient-to-br ${adv.colorClass} shadow-sm text-left`}
                  >
                    <h4 className="font-display font-bold text-sm text-gray-900 mb-1">
                      {adv.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                      {adv.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
