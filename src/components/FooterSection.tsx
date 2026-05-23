import { MapPin, Phone, Mail, Clock, ExternalLink, Calendar, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO, OPENING_HOURS } from '../data';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contato" className="bg-[#18181b] text-zinc-300 pt-20 pb-8 scroll-mt-20 border-t-8 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Info block, Hours block, Map block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16 mb-16">
          
          {/* Col 1: Contact and Brand info (4 spans) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <h3 className="font-display font-black text-2xl text-white tracking-tight flex items-center gap-2">
                <span className="text-brand-orange">Restaurante</span> Fátima
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-semibold">
                Comida brasileira caseira com sabor de verdade, bem servida e no capricho. Venha almoçar conosco ou peça no WhatsApp!
              </p>
            </div>

            <div className="space-y-4 border-t border-zinc-800 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-orange">Fale Conosco</h4>
              
              <ul className="space-y-3.5 text-xs sm:text-sm font-semibold">
                <li className="flex gap-3.5 items-start">
                  <MapPin className="h-5 w-5 text-brand-red flex-shrink-0 mt-0.5" />
                  <a 
                    href={RESTAURANT_INFO.addressLink}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    {RESTAURANT_INFO.address}
                  </a>
                </li>
                <li className="flex gap-3.5 items-center">
                  <Phone className="h-5 w-5 text-brand-orange flex-shrink-0" />
                  <a 
                    href={`tel:${RESTAURANT_INFO.phone.replace(/[^0-9]/g, '')}`} 
                    className="hover:text-white transition-colors duration-200"
                  >
                    Telefone: {RESTAURANT_INFO.phone}
                  </a>
                </li>
                <li className="flex gap-3.5 items-center">
                  {/* Custom Whatsapp vector icon as standard */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 fill-emerald-500/10">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  <a 
                    href={`https://wa.me/${RESTAURANT_INFO.whatsapp}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors duration-200"
                  >
                    WhatsApp: {RESTAURANT_INFO.whatsappDisplay} (Pedidos)
                  </a>
                </li>
                <li className="flex gap-3.5 items-center">
                  <Mail className="h-5 w-5 text-[#3b82f6] flex-shrink-0" />
                  <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-white transition-colors duration-200">
                    Email: {RESTAURANT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Icons inside Footer */}
            <div className="flex gap-4 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer" 
                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white hover:border-brand-orange transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer" 
                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white hover:border-brand-red transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Opening Hours block (4 spans) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#ef4444] flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-[#ef4444]" />
                Horário de Funcionamento
              </h4>
              <p className="text-zinc-500 text-xs font-semibold uppercase">Almoço fresquinho de segunda a sábado</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5">
              <ul className="space-y-3.5 text-xs sm:text-sm font-semibold">
                {OPENING_HOURS.map((hr) => (
                  <li 
                    key={hr.day} 
                    className="flex justify-between items-center border-b border-zinc-800/60 last:border-0 pb-2.5 last:pb-0"
                  >
                    <span className="text-zinc-400">{hr.day}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-right font-display font-bold">{hr.hours}</span>
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        hr.status === 'Aberto' ? 'bg-[#10b981]' : 'bg-[#ef4444]'
                      }`} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <p className="text-[11px] text-zinc-500 font-semibold italic text-center uppercase tracking-wide leading-relaxed">
              * A feijoada completa aos sábados costuma acabar cedo! Faça seu pedido com antecedência.
            </p>
          </div>

          {/* Col 3: Map placeholder block (4 spans) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-orange flex items-center gap-2">
                <MapPin className="h-4.5 w-4.5 text-brand-orange" />
                Nossa Localização
              </h4>
              <p className="text-zinc-500 text-xs font-semibold uppercase">Venha comer à vontade no nosso balcão</p>
            </div>

            {/* Embedded maps simulator with rich layouts */}
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 group aspect-video sm:aspect-auto sm:h-54 bg-zinc-900">
              <img
                src={RESTAURANT_INFO.mapPlaceholderImage}
                alt="Endereço no mapa Restaurante Fátima"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay with direct button link */}
              <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px] flex flex-col justify-center items-center p-4 text-center opacity-90 hover:opacity-100 transition-opacity">
                <p className="text-[10px] uppercase font-extrabold tracking-widest text-brand-orange-light mb-1.5">Bairro Alegre, São Paulo</p>
                <h5 className="font-display font-extrabold text-sm text-white mb-4 leading-snug">Rua das Flores, 123</h5>
                
                <a
                  href={RESTAURANT_INFO.addressLink}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-xs rounded-xl shadow-lg transition-transform hover:scale-103"
                >
                  <span>Ver no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-white" />
                </a>
              </div>
            </div>

            <p className="text-[10px] text-zinc-500 text-center uppercase font-semibold tracking-wider">Estacionamento gratuito na porta</p>
          </div>

        </div>

        {/* Bottom Credits Footer Line */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col lg:flex-row justify-between items-center text-xs text-zinc-500 font-semibold gap-6 uppercase tracking-widest">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p>© {currentYear} Restaurante Fátima. Todos os direitos reservados.</p>
            <span className="hidden sm:inline text-zinc-700">•</span>
            <span className="px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-brand-orange font-bold tracking-normal normal-case">
              ⚠️ SITE DE TESTE / PORTFÓLIO (Sem fins comerciais)
            </span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400">Termos</span>
            <span>•</span>
            <span className="hover:text-zinc-400">Garantia Quentinha</span>
            <span>•</span>
            <span className="hover:text-zinc-400">Parceiros</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
