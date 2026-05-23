export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'pratos' | 'salgados' | 'sobremesas' | 'bebidas';
  image: string;
  popular?: boolean;
  tags?: string[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  status: 'Aberto' | 'Fechado';
}
