import { MenuItem, Review, OpeningHour } from './types';

export const RESTAURANT_INFO = {
  name: 'Restaurante Fátima',
  tagline: 'Tempero de Mãe, Almoço de Família',
  description: 'Há mais de 15 anos servindo o melhor e mais farto almoço caseiro do bairro. Aqui tem arroz soltinho, feijão fresco temperado na hora, carnes suculentas e aquele pastelzinho crocante de entrada. Ambiente aconchegante, familiar e com aquele atendimento que faz você se sentir em casa.',
  whatsapp: '5511999999999', // Placeholder real WhatsApp format
  whatsappDisplay: '(11) 99999-9999',
  address: 'Rua das Flores, 123 - Bairro Alegre, São Paulo - SP',
  addressLink: 'https://maps.google.com/?q=Rua+das+Flores+123+Bairro+Alegre+Sao+Paulo',
  email: 'contato@restaurantefatima.com.br',
  phone: '(11) 3456-7890',
  mapPlaceholderImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUAr-wtykSgXhEE_AbORQ-H2Nh6fYuHNPq7Gp1zShPaunyb4bAcR5qS-PB-C4p8wDMDJTjraWJqeqWtqdnH5qMStsYb2_W4EqnsadwkiLxQcUPj47FpDeIs689sVJH1S7Kjss9BFW_mL4w54t2u6IrZnV7ySCMJ9OUvQjB5k-Ix87CuyM-Z5uHWp9_vPGJuo8igPg-l4PjjjTjSwkC_C5kv_qo2YYJ77ol-HL5cNnny-mOj5yIRyc3gfjNnQBq3VKHFVNf9nyRxg',
  aboutImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBanJ1PTkHNzxWXewNTE7tlhcO84vxGsKW7jmFihBUDdXk5NwOsEzPqVUrFiEsBz5iNoOHnsD6wKC6-7dY9KeXN9ddFql70JPGbA1-zZEDLgJSQhFIIVf0UfzGz2wNv-T7mvpWJ6aT-SqFegBRifvfgMLb97GjzQ55qqmtsXBSg7ZcadynmTq-HyCVuAUoP6zHJ4HeDIzleGA1pIXqJhaNQrF-9PzzdtC3PYpsQ2aakH8VVGF0WORsCPmV7ES9fScxuIYAuj4klOw'
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Feijoada Completa (Especial da Casa)',
    description: 'A clássica feijoada brasileira com carne seca, costelinha, lombo, paio e calabresa. Acompanha arroz branco, couve refogada no alho, farofa caseira de mandioca, vinagrete fresco e fatias de laranja sequinho.',
    price: 36.90,
    category: 'pratos',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    popular: true,
    tags: ['Mais Vendido', 'Completa']
  },
  {
    id: '2',
    name: 'PF Tradicional (Bife Acebolado)',
    description: 'Arroz soltinho, feijão carioquinha fresquinho, bife de alcatra grelhado acebolado de primeira, batata frita super crocante e salada de alface com tomate.',
    price: 25.90,
    category: 'pratos',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
    popular: true,
    tags: ['O Favorito', 'Marmitex']
  },
  {
    id: '3',
    name: 'Filé de Frango Grelhado Leve',
    description: 'Peito de frango grelhado temperado com limão e ervas marinadas. Acompanha generosa porção de arroz integral ou branco, feijão, purê de batatas rústico e salada de cenoura com alface.',
    price: 23.90,
    category: 'pratos',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['Leve', 'Saudável']
  },
  {
    id: '4',
    name: 'Virado à Paulista Supremo',
    description: 'Prato paulistano de respeito: arroz branco, tutu de feijão suculento, couve fininha, bisteca de porco bem selada, ovo frito de gema mole, banana frita e linguiça calabresa.',
    price: 29.90,
    category: 'pratos',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80',
    popular: true,
    tags: ['Tradicional']
  },
  {
    id: '5',
    name: 'Parmegiana de Carne Caseiro',
    description: 'Filé de alcatra empanado crocante, coberto com nosso molho de tomate 100% artesanal, muito queijo mussarela gratinado. Acompanha arroz fresquinho e batata frita.',
    price: 32.90,
    category: 'pratos',
    image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['Gremhado', 'Crocante']
  },
  {
    id: '6',
    name: 'Coxinha Suprema de Frango com Catupiry',
    description: 'A verdadeira coxinha brasileira! Casquinha ultra crocante por fora, massa de batata levíssima por dentro e fartura de recheio de frango desfiado sumarento com Catupiry original.',
    price: 8.50,
    category: 'salgados',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj5pwbWbVmjPIbV-tVKH1xjUVxiFw-rPtpfzo3eiIeE21OVMwzDMOfs9BkWYUW7RaNFg91m5BpiHBX4C-4yhF5Tc8IP4W4xTipxvFzV6efb3riLXoBYeUSdu5MbnkC96-0XfpR7qn5p9xkO__kBas9a7OC4mqEEiYnrfT_gA4yWlkGd7i-sd34e9HqRSFVG8cDforzgFhxrpOsd_7zIJWN7SnyfHu-4iMQ3gO5VX9EYOnb_nftDG1rGLNJDTWZ1jYKZXPY9U5y7w',
    popular: true,
    tags: ['Mais Pedido', 'Frito na Hora']
  },
  {
    id: '7',
    name: 'Porção de Pastéis Mistos (6 unid)',
    description: 'Mini pastéis fritos na hora com recheio farto. 2 de carne bem temperada com azeitona, 2 de queijo derretido e 2 de pizza (presunto, queijo e orégano). Casquinha sequinha e com bolhas.',
    price: 18.00,
    category: 'salgados',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['Para Compartilhar']
  },
  {
    id: '8',
    name: 'Pudim de Leite Condensado de Vó',
    description: 'Clássico dos clássicos! Pudim de leite condensado super cremoso, lisinho, sem buraquinhos e com uma calda de caramelo escura irresistível. Receita da Dona Fátima.',
    price: 7.50,
    category: 'sobremesas',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAq5lQlz6xDu_Luqz_k7WFBkjwRZ100kcla_i5lclrlagE6eqWH4U59Tgh8GgcQfXHRzQeBm9kErf2AdvGiae2Pml0s6FEcZGjRKOF325uTezSPBlrf-ayDsvciAWKW-NWpHAGry2AIlUyaTGbRV4xT-ZPjs-QxUbd3Y7tCOSW-nZok-b1f8mKbrrStCOIayV4vtnzCluONuXjY0TKA0AC-XXTppWgbsa9heEBHANNnhqLmu6hElFe-41U7q_JtI3VTFRBaXXDCg',
    popular: true,
    tags: ['Artesanal', 'Gostinho de Infância']
  },
  {
    id: '9',
    name: 'Brigadeirão Cremoso com Granulado',
    description: 'Uma fatia enorme do nosso brigadeirão cremoso de travessa, bem chocolatudo, macio e coberto com granulado de chocolate belga.',
    price: 8.00,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1559622214-f8a98509db5b?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['Chocolate']
  },
  {
    id: '10',
    name: 'Suco de Laranja Espremido na Hora (400ml)',
    description: 'Suco natural feito puramente de laranjas selecionadas docinhas. Sem adição de água e sem açúcar (opcional). Super geladinho.',
    price: 8.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['100% Natural', 'Gelado']
  },
  {
    id: '11',
    name: 'Refrigerante Guaraná Antarctica (Lata)',
    description: 'O refrigerante que combina perfeitamente com a típica culinária brasileira. Servido trincando de gelado, com limão de acompanhamento.',
    price: 6.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80',
    popular: false,
    tags: ['Gelado']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Carlos Eduardo Santos',
    rating: 5,
    comment: 'Comida caseira espetacular! O PF de bife acebolado chega super quente, o bife é macio e o feijão tem aquele temperinho com alho bem forte que eu adoro. Marmitex muito bem servido que dá até para duas pessoas que comem pouco.',
    date: 'Há 2 dias',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'r2',
    name: 'Maria Helena Silva',
    rating: 5,
    comment: 'Que lugar acolhedor! A coxinha é a melhor que já comi na vida de verdade, sequinha por fora e muito cremosa por dentro. E o pudim de leite se derrete na boca. Recomendo de olhos fechados!',
    date: 'Há uma semana',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'r3',
    name: 'Ricardo Souza Mendes',
    rating: 5,
    comment: 'Sempre peço a feijoada pelo WhatsApp aos sábados. A entrega é absurdamente rápida, chega tudo embalado separadamente com capricho e a comida farta de verdade. É o verdadeiro sabor do domingo com a família.',
    date: 'Há 2 semanas',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  }
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Segunda-feira', hours: '11:00 às 15:30', status: 'Aberto' },
  { day: 'Terça-feira', hours: '11:00 às 15:30', status: 'Aberto' },
  { day: 'Quarta-feira', hours: '11:00 às 15:30', status: 'Aberto' },
  { day: 'Quinta-feira', hours: '11:00 às 15:30', status: 'Aberto' },
  { day: 'Sexta-feira', hours: '11:00 às 16:00', status: 'Aberto' },
  { day: 'Sábado (Feijoada)', hours: '11:00 às 16:30', status: 'Aberto' },
  { day: 'Domingo', hours: 'Fechado (Descanso da equipe)', status: 'Fechado' }
];

export const ADVANTAGES = [
  {
    title: 'Comida de Verdade',
    text: 'Não usamos temperos industriais. Todo nosso tempero é à base de cebola picadinha, alho batido, ervas frescas e sal no ponto certo.',
    colorClass: 'from-orange-500/10 to-amber-500/10 text-orange-600 border-orange-200'
  },
  {
    title: 'Preço Popular Justo',
    text: 'Acreditamos que comer bem e de forma saudável não precisa custar caro. Nossos pratos são acessíveis para toda a vizinhança.',
    colorClass: 'from-red-500/10 to-rose-500/10 text-red-600 border-red-200'
  },
  {
    title: 'Rápido no Zap',
    text: 'Selecione os pratos que quer direto no nosso site, confira no seu carrinho e envie para o nosso WhatsApp em um clique!',
    colorClass: 'from-green-500/10 to-emerald-500/10 text-green-600 border-green-200'
  },
  {
    title: 'Porções Fartas',
    text: 'Seja almoçando no restaurante ou pedindo na marmita pra viagem, nossos pratos são servidos com fartura garantida para matar sua fome!',
    colorClass: 'from-amber-500/10 to-yellow-500/10 text-amber-600 border-amber-200'
  }
];
