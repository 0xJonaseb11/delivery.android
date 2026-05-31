import { Restaurant, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Foods', icon: '🍽️' },
  { id: 'burgers', name: 'Burgers', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'asian', name: 'Asian', icon: '🍙' },
  { id: 'mexican', name: 'Mexican', icon: '🌮' },
  { id: 'healthy', name: 'Healthy', icon: '🥗' },
  { id: 'desserts', name: 'Sweet', icon: '🍰' },
  { id: 'coffee', name: 'Coffee', icon: '☕' },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'Burger Craft',
    rating: 4.8,
    reviewsCount: 1240,
    deliveryTime: 20,
    deliveryFee: 1.99,
    minOrder: 10.00,
    distance: 1.2,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000&auto=format&fit=crop&q=80',
    tags: ['Burgers', 'Fast Food', 'American', 'Premium'],
    featured: true,
    menu: [
      {
        id: 'menu-1-1',
        name: 'The Artisan Melt',
        description: 'Double grass-fed brisket smash patties, toasted brioche, aged white cheddar, caramelized onion compote, and signature smoke sauce.',
        price: 14.50,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
        category: 'Burgers',
        popular: true,
        dietaryTags: ['Salty']
      },
      {
        id: 'menu-1-2',
        name: 'Truffle Umami Burger',
        description: 'Single wagyu patty, wild forest mushrooms, baby arugula, swiss cheese, and white truffle-infused aioli.',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80',
        category: 'Burgers',
        popular: true,
        dietaryTags: ['Garlic']
      },
      {
        id: 'menu-1-3',
        name: 'Spicy Avocado Pepperjack',
        description: 'Premium beef patty, fresh sliced avocado, grilled habanero salsa, pepperjack cheese, crisp butter lettuce.',
        price: 13.90,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=80',
        category: 'Burgers',
        dietaryTags: ['Spicy']
      },
      {
        id: 'menu-1-4',
        name: 'Hand-Cut Parmesan Fries',
        description: 'Crispy russet fries tossed with sea salt, fresh-grated parmesan cheese, rosemary sprigs, and garlic aioli.',
        price: 5.50,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80',
        category: 'Sides',
        dietaryTags: ['Vegetarian', 'Gluten-Free']
      },
      {
        id: 'menu-1-5',
        name: 'Salted Caramel Milkshake',
        description: 'Thick hand-spun vanilla bean gelato blended with homemade sea salted caramel and topped with whipped cream.',
        price: 6.90,
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&auto=format&fit=crop&q=80',
        category: 'Drinks',
        popular: true,
        dietaryTags: ['Vegetarian']
      }
    ]
  },
  {
    id: 'rest-2',
    name: 'Pizzeria Bella',
    rating: 4.9,
    reviewsCount: 845,
    deliveryTime: 25,
    deliveryFee: 2.99,
    minOrder: 12.00,
    distance: 1.8,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=80',
    tags: ['Pizza', 'Italian', 'Wood-Fired', 'Vegetarian Friendly'],
    featured: true,
    menu: [
      {
        id: 'menu-2-1',
        name: 'Margherita DOC',
        description: 'San Marzano tomatoes, fresh Bufala Mozzarella, fresh torn basil leaf, and extra virgin olive oil drizzle.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80',
        category: 'Pizza',
        popular: true,
        dietaryTags: ['Vegetarian']
      },
      {
        id: 'menu-2-2',
        name: 'The Diavola',
        description: 'Fiore di latte mozzarella, spicy Calabrian salami, red pepper flakes, black olives, and organic tomato sauce.',
        price: 16.50,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80',
        category: 'Pizza',
        dietaryTags: ['Spicy']
      },
      {
        id: 'menu-2-3',
        name: 'Wild Mushroom & Goat Cheese',
        description: 'White base with roasted chanterelle mushrooms, creamy goat cheese, caramelized shallots, baby arugula, and dark balsamic glaze.',
        price: 17.50,
        image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=500&auto=format&fit=crop&q=80',
        category: 'Pizza',
        popular: true,
        dietaryTags: ['Vegetarian']
      },
      {
        id: 'menu-2-4',
        name: 'House Burrata Salad',
        description: 'Creamy local burrata serve on heirloom tomatoes, arugula, basil pesto, pine nuts, and focaccia croutons.',
        price: 11.50,
        image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=500&auto=format&fit=crop&q=80',
        category: 'Sides',
        dietaryTags: ['Vegetarian']
      }
    ]
  },
  {
    id: 'rest-3',
    name: 'Sakura Zenith',
    rating: 4.7,
    reviewsCount: 610,
    deliveryTime: 35,
    deliveryFee: 3.50,
    minOrder: 20.00,
    distance: 2.5,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=1000&auto=format&fit=crop&q=80',
    tags: ['Asian', 'Sushi', 'Ramen', 'Premium'],
    featured: false,
    menu: [
      {
        id: 'menu-3-1',
        name: 'Chef Zen Selection Roll',
        description: 'Seared spicy fatty tuna, spicy salmon, yellowtail, avocado, wrapped with soy paper, yuzu koshu, and gold flakes.',
        price: 21.00,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=80',
        category: 'Sushi',
        popular: true,
        dietaryTags: ['Gluten-Free']
      },
      {
        id: 'menu-3-2',
        name: 'Tonkotsu Ramen Black',
        description: '48-hour simmered pork broth, house-made noodles, premium pork chashu, soft nitamago egg, black garlic oil, and micro scallions.',
        price: 18.50,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=80',
        category: 'Ramen',
        popular: true,
        dietaryTags: []
      },
      {
        id: 'menu-3-3',
        name: 'Truffle Salmon Carpaccio',
        description: '6 slices of premium King Salmon, fresh summer truffle oil, ponzu jelly, ginger shoots, microgreens.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80',
        category: 'Starters',
        dietaryTags: ['Gluten-Free']
      }
    ]
  },
  {
    id: 'rest-4',
    name: 'The Avocado Club',
    rating: 4.6,
    reviewsCount: 395,
    deliveryTime: 18,
    deliveryFee: 1.50,
    minOrder: 8.00,
    distance: 0.8,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000&auto=format&fit=crop&q=80',
    tags: ['Healthy', 'Salad', 'Bowls', 'Vegan'],
    featured: false,
    menu: [
      {
        id: 'menu-4-1',
        name: 'Avocado Crunch Superbowl',
        description: 'Organic massaged kale, roasted superseed quinoa, loaded fresh diced Haas avocado, crisp edamame, and sesame-ginger vinaigrette.',
        price: 13.00,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=80',
        category: 'Healthy',
        popular: true,
        dietaryTags: ['Vegan', 'Gluten-Free', 'Vegetarian']
      },
      {
        id: 'menu-4-2',
        name: 'Pesto & Toast Royale',
        description: 'Toasted sourdough multi-grain, mashed avocado, walnut basil pesto, soft-boiled cage-free egg, feta crumbles, radish garnish.',
        price: 11.00,
        image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=500&auto=format&fit=crop&q=80',
        category: 'Healthy',
        dietaryTags: ['Vegetarian']
      },
      {
        id: 'menu-4-3',
        name: 'Organic Antioxidant Tonic',
        description: 'Cold-pressed spinach, celery, green apple, ginger, turmeric, and lemon. High energy booster, zero sugars.',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587caaec?w=500&auto=format&fit=crop&q=80',
        category: 'Drinks',
        popular: true,
        dietaryTags: ['Vegan', 'Gluten-Free', 'Vegetarian']
      }
    ]
  },
  {
    id: 'rest-5',
    name: 'Taco Bonanza',
    rating: 4.8,
    reviewsCount: 712,
    deliveryTime: 22,
    deliveryFee: 1.99,
    minOrder: 10.00,
    distance: 1.5,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1564767609342-620cb19b2357?w=1000&auto=format&fit=crop&q=80',
    tags: ['Mexican', 'Tacos', 'Street Food', 'Spicy'],
    featured: false,
    menu: [
      {
        id: 'menu-5-1',
        name: 'Birria Taco Platter',
        description: 'Three local hand-pressed slow-braised beef birria corn tacos, melted Oaxacan cheese, finely chopped cilantro, onions, and rich consume dip broth.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=80',
        category: 'Mexican',
        popular: true,
        dietaryTags: ['Gluten-Free']
      },
      {
        id: 'menu-5-2',
        name: 'Charred Elote Dip',
        description: 'Smoky grilled sweet corn off-the-cob tossed in key lime mayonnaise, cotija cheese crumbles, chili dust, served with hot corn totopo chips.',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1582234375176-ae6c3d4a0390?w=500&auto=format&fit=crop&q=80',
        category: 'Starters',
        dietaryTags: ['Vegetarian']
      }
    ]
  },
  {
    id: 'rest-6',
    name: 'Sweet Alchemy',
    rating: 4.9,
    reviewsCount: 420,
    deliveryTime: 15,
    deliveryFee: 0.99,
    minOrder: 6.00,
    distance: 0.6,
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=600&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1000&auto=format&fit=crop&q=80',
    tags: ['Desserts', 'Bakes', 'Coffee', 'Sweet Treats'],
    featured: false,
    menu: [
      {
        id: 'menu-6-1',
        name: 'Warm Pistachio Lava Custard',
        description: 'Delicate butter-infused sponge pastry bursting with warm molten bronte pistachio butter, topped with crushed pistachio dust.',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=500&auto=format&fit=crop&q=80',
        category: 'Desserts',
        popular: true,
        dietaryTags: ['Vegetarian']
      },
      {
        id: 'menu-6-2',
        name: 'Rose Gold Latte',
        description: 'Rich organic double-shot espresso, velvet microfoam milk infused with organic rose bud essence and topped with shimmering pink flakes.',
        price: 5.80,
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=80',
        category: 'Drinks',
        dietaryTags: ['Vegetarian']
      }
    ]
  }
];

export const PROMO_CODES: { [key: string]: { description: string; discountRate?: number; directAmount?: number; freeDelivery?: boolean } } = {
  'WELCOME10': { description: '10% OFF your absolute total', discountRate: 0.1 },
  'EATS20': { description: '20% OFF foods (Up to $15)', discountRate: 0.2 },
  'FREEFEED': { description: 'Free Delivery', freeDelivery: true },
};

export const MOCK_DRIVER_MESSAGES = [
  "Hi, I've picked up your order and I'm currently driving your way! 🚗💨",
  "Traffic is a little busy around the main street, but I'm taking a shortcut. Should arrive in about 5-8 minutes!",
  "Just pulled into your street! I'll be there in a couple of seconds. Look out for a blue hybrid car. 🚙",
  "I have arrived at the final address!",
];

export const USER_PRESET_ADDRESSES = [
  "1208 Pinecrest Avenue, Apt 4B, San Francisco, CA",
  "Google Headquarters, 1600 Amphitheatre Pkwy, Mountain View, CA",
  "85 Market Street, Floor 10, San Francisco, CA",
];
