export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating?: number;
  category: string;
  popular?: boolean;
  dietaryTags?: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  deliveryTime: number;
  deliveryFee: number;
  minOrder: number;
  distance: number;
  image: string;
  coverImage: string;
  tags: string[];
  menu: MenuItem[];
  featured?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customNotes?: string;
  restaurantId: string;
  restaurantName: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface DriverInfo {
  name: string;
  avatar: string;
  vehicle: string;
  rating: number;
  phone: string;
}

export type OrderStatus = 'placed' | 'preparing' | 'on_the_way' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  timestamp: string;
  eta: number;
  address: string;
  driver?: DriverInfo;
  deliveryInstruction?: string;
  chatHistory?: { sender: 'user' | 'driver'; text: string; time: string }[];
}
