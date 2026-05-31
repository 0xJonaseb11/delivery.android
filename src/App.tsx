import React, { useState } from 'react';
import MobileFrame from './components/MobileFrame';
import { RESTAURANTS, CATEGORIES } from './data/mockData';
import { Restaurant, CartItem, MenuItem, Order, OrderStatus } from './types';
import RestaurantCard from './components/RestaurantCard';
import RestaurantDetail from './components/RestaurantDetail';
import CartScreen from './components/CartScreen';
import OrderTracker from './components/OrderTracker';
import { Compass, Search as SearchIcon, ShoppingBag, ClipboardList, User, MapPin, Sparkles, SlidersHorizontal, Info, CheckCircle, CreditCard, Heart, ChevronRight, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const COURIER_PRESETS = [
  { name: 'Alex Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=100', vehicle: 'Eco E-Bike', rating: 4.9, phone: '+1 (555) 019-2834' },
  { name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=100', vehicle: 'Hybrid Scooter', rating: 4.8, phone: '+1 (555) 043-9821' },
  { name: 'Jordan Miller', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=100', vehicle: 'Blue Hatchback', rating: 4.7, phone: '+1 (555) 098-7554' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'search' | 'cart' | 'orders' | 'profile'>('explore');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedTrackingOrderId, setSelectedTrackingOrderId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ratingFilter, setRatingFilter] = useState(false);
  const [freeDeliveryFilter, setFreeDeliveryFilter] = useState(false);
  const [fastPrepFilter, setFastPrepFilter] = useState(false);

  const [username, setUsername] = useState('Sebastian Gomez');
  const [userPhone, setUserPhone] = useState('+1 (415) 321-4455');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const cartTotalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      r.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
      r.tags.some(tag => tag.toLowerCase() === selectedCategory.toLowerCase()) ||
      r.menu.some(item => item.category.toLowerCase() === selectedCategory.toLowerCase());

    const matchesRating = !ratingFilter || r.rating >= 4.8;
    const matchesDelivery = !freeDeliveryFilter || r.deliveryFee === 0 || r.deliveryFee <= 1.99;
    const matchesPrep = !fastPrepFilter || r.deliveryTime <= 20;

    return matchesSearch && matchesCategory && matchesRating && matchesDelivery && matchesPrep;
  });

  const handleAddToCart = (item: MenuItem, quantity: number, notes: string) => {
    if (!selectedRestaurant) return;
    
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex(i => i.menuItem.id === item.id);
      if (existingIdx > -1) {
        const dup = [...prevItems];
        dup[existingIdx] = {
          ...dup[existingIdx],
          quantity: quantity,
          customNotes: notes
        };
        return dup;
      } else {
        return [...prevItems, {
          menuItem: item,
          quantity: quantity,
          customNotes: notes,
          restaurantId: selectedRestaurant.id,
          restaurantName: selectedRestaurant.name
        }];
      }
    });
  };

  const handleUpdateCartQuantity = (menuItemId: string, newQuantity: number) => {
    setCartItems((prev) => 
      prev.map(item => item.menuItem.id === menuItemId ? { ...item, quantity: newQuantity } : item)
    );
  };

  const handleRemoveFromCart = (menuItemId: string) => {
    setCartItems((prev) => prev.filter(item => item.menuItem.id !== menuItemId));
  };

  const handleCheckout = (
    address: string,
    instructions: string,
    discountAmount: number,
    promoCode: string,
    deliveryFeeApplied: number
  ) => {
    if (cartItems.length === 0) return;

    const subtotal = cartItems.reduce((acc, i) => acc + (i.menuItem.price * i.quantity), 0);
    const serviceFee = Math.max(1.50, Number((subtotal * 0.05).toFixed(2)));
    const total = Math.max(0, subtotal + deliveryFeeApplied + serviceFee - discountAmount);

    const courier = COURIER_PRESETS[Math.floor(Math.random() * COURIER_PRESETS.length)];

    const newOrder: Order = {
      id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
      restaurantId: cartItems[0].restaurantId,
      restaurantName: cartItems[0].restaurantName,
      items: [...cartItems],
      subtotal,
      deliveryFee: deliveryFeeApplied,
      serviceFee,
      discount: discountAmount,
      total,
      status: 'placed',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      eta: 30,
      address,
      driver: courier,
      deliveryInstruction: instructions,
      chatHistory: []
    };

    setOrders(prev => [newOrder, ...prev]);
    setCartItems([]);
    setSelectedTrackingOrderId(newOrder.id);
    setActiveTab('orders');
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          let minutes = ord.eta;
          if (nextStatus === 'placed') minutes = 30;
          if (nextStatus === 'preparing') minutes = 22;
          if (nextStatus === 'on_the_way') minutes = 12;
          if (nextStatus === 'delivered') minutes = 0;
          
          return {
            ...ord,
            status: nextStatus,
            eta: minutes
          };
        }
        return ord;
      })
    );
  };

  const handleAddDriverMessage = (orderId: string, sender: 'user' | 'driver', text: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const currentChat = ord.chatHistory || [];
          return {
            ...ord,
            chatHistory: [...currentChat, { sender, text, time: timeStr }]
          };
        }
        return ord;
      })
    );
  };

  const activeTrackingOrder = orders.find(o => o.id === selectedTrackingOrderId);

  return (
    <MobileFrame>
      
      <AnimatePresence>
        {selectedRestaurant && !selectedTrackingOrderId && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 210 }}
            className="absolute inset-0 bg-[#0A0A0A] z-30 flex flex-col overflow-y-auto"
          >
            <RestaurantDetail
              restaurant={selectedRestaurant}
              onBack={() => setSelectedRestaurant(null)}
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeTrackingOrder && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 bg-[#0A0A0A] z-30 flex flex-col"
          >
            <OrderTracker
              order={activeTrackingOrder}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onAddDriverMessage={handleAddDriverMessage}
              onClose={() => setSelectedTrackingOrderId(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto bg-[#0A0A0A] relative pb-10 scrollbar-none">
        
        {activeTab === 'explore' && (
          <div className="flex flex-col gap-5 pt-4">
            
            <div className="px-5 flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest font-mono">DELIVERING TO</span>
                  <span className="text-xs font-bold text-white tracking-tight flex items-center gap-1">
                    1208 Pinecrest Ave, SF
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
                  </span>
                </div>
              </div>

              <div className="w-9 h-9 bg-neutral-900 border border-white/5 rounded-full flex items-center justify-center text-white relative">
                <Sparkles className="w-4 h-4 text-brand" />
              </div>
            </div>

            <div className="px-5 select-none">
              <div className="bg-gradient-to-r from-brand via-[#FF7E33] to-red-600 rounded-3xl p-5 text-white shadow-lg shadow-brand/10 border border-white/5 relative overflow-hidden flex flex-col justify-between h-36">
                <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 overflow-hidden font-black text-8xl scale-150 select-none">
                  🍔
                </div>
                <div>
                  <span className="bg-white/20 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md">
                    First Order Deal
                  </span>
                  <h3 className="text-xl font-display font-black mt-2 leading-tight tracking-tight text-white">
                    Get free deliveries on top restaurants
                  </h3>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-bold bg-white text-brand px-3.5 py-1.5 rounded-xl shadow-md">
                    Code: <strong>WELCOME15</strong>
                  </span>
                  <span className="text-[10px] text-white/80 font-semibold font-mono">Min order $10</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-black text-neutral-500 px-5 uppercase tracking-wider">Category hub</span>
              <div className="overflow-x-auto w-full pb-1 scrollbar-none">
                <div className="flex gap-2.5 px-5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSearchQuery('');
                      }}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl whitespace-nowrap text-xs font-bold transition-all border cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-brand border-brand text-white shadow-md shadow-brand/10 scale-102'
                          : 'bg-neutral-900 border-white/5 text-neutral-300 hover:border-white/10'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 flex gap-1.5 overflow-x-auto scrollbar-none select-none">
              <button
                onClick={() => setRatingFilter(!ratingFilter)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors border flex items-center gap-1 font-mono cursor-pointer ${
                  ratingFilter
                    ? 'bg-brand border-brand text-white'
                    : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                }`}
              >
                ★ 4.8+ Top
              </button>
              <button
                onClick={() => setFreeDeliveryFilter(!freeDeliveryFilter)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors border flex items-center gap-1 font-mono cursor-pointer ${
                  freeDeliveryFilter
                    ? 'bg-brand border-brand text-white'
                    : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                }`}
              >
                🚴 Free Delivery
              </button>
              <button
                onClick={() => setFastPrepFilter(!fastPrepFilter)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors border flex items-center gap-1 font-mono cursor-pointer ${
                  fastPrepFilter
                    ? 'bg-brand border-brand text-white'
                    : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                }`}
              >
                ⏱ Express (&lt;20m)
              </button>
            </div>

            <div className="px-5 flex items-center justify-between mt-1">
              <h3 className="font-bold text-white text-[15px] uppercase tracking-wide">
                {selectedCategory !== 'all' ? `${selectedCategory} Kitchens` : 'All Restaurants'}
              </h3>
              <span className="text-[11px] font-bold text-neutral-500 font-mono">
                {filteredRestaurants.length} active places
              </span>
            </div>

            <div className="px-5 flex flex-col gap-4">
              {filteredRestaurants.length === 0 ? (
                <div className="bg-[#121212] rounded-3xl p-8 text-center border border-white/5 shadow-sm">
                  <div className="text-3xl mb-2">🔍</div>
                  <p className="text-xs font-semibold text-neutral-400">No restaurants match your filters.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setRatingFilter(false);
                      setFreeDeliveryFilter(false);
                      setFastPrepFilter(false);
                    }}
                    className="mt-4 text-xs font-bold text-white bg-brand hover:bg-brand-hover px-4 py-2 rounded-xl transition-all"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onClick={() => setSelectedRestaurant(restaurant)}
                  />
                ))
              )}
            </div>

          </div>
        )}

        {activeTab === 'search' && (
          <div className="p-5 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Search Food
            </h2>

            <div className="relative">
              <SearchIcon className="absolute top-3.5 left-4 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Craving burgers, ramen, pizza, sushi..."
                value={searchQuery}
                onKeyDown={(e) => { if (e.key === 'Escape') setSearchQuery(''); }}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs font-medium pl-11 pr-4 py-3.5 bg-[#121212] border border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand text-white placeholder-neutral-500"
              />
            </div>

            {searchQuery === '' ? (
              <div className="mt-2 flex flex-col gap-4">
                <div>
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-2.5">Popular Searches</span>
                  <div className="flex gap-2 flex-wrap text-xs">
                    {['Double bacon cheese', 'Gluten free sushi', 'Calabrian diavola', 'Taco combo', 'Pistachio molten bakes', 'Antioxidant greens'].map((term) => (
                      <span
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="bg-[#121212] border border-white/5 px-3 py-2 rounded-xl text-neutral-300 font-medium cursor-pointer hover:border-white/10 hover:bg-neutral-800 transition-colors"
                      >
                        🔥 {term}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#121212]/40 p-4 rounded-3xl border border-white/5 flex items-start gap-2.5 mt-2">
                  <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-neutral-400 leading-relaxed">
                    Search covers restaurant names, tagged gourmet terms, dietary labels, or individual dishes inside menus dynamically!
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-1">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">Matching Results ({filteredRestaurants.length})</span>
                {filteredRestaurants.map(r => (
                  <div
                    key={r.id}
                    onClick={() => setSelectedRestaurant(r)}
                    className="bg-[#121212] border border-white/5 p-3.5 rounded-2xl flex items-center gap-3.5 cursor-pointer shadow-xs hover:border-white/10 transition-colors"
                  >
                    <img src={r.image} alt={r.name} className="w-12 h-12 object-cover rounded-xl shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-xs">{r.name}</h4>
                      <p className="text-[10px] text-neutral-400 mt-0.5">★ {r.rating} ({r.reviewsCount}) · {r.deliveryTime}m</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-neutral-500" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <CartScreen
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={handleCheckout}
            onClose={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'orders' && (
          <div className="p-5 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              My Orders
            </h2>

            {orders.length === 0 ? (
              <div className="bg-[#121212] rounded-3xl p-8 text-center border border-white/5 shadow-sm flex flex-col items-center">
                <div className="w-12 h-12 bg-neutral-950 text-neutral-700 rounded-full flex items-center justify-center mb-4">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold text-neutral-300">No placed orders found yet</p>
                <p className="text-[10px] text-neutral-500 mt-1 max-w-[200px] leading-relaxed">
                  Go to checkout and place an order to witness the interactive tracking timeline!
                </p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="mt-5 bg-brand text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow shadow-brand/10 uppercase cursor-pointer hover:bg-brand-hover transition-colors"
                >
                  Order Food Now
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4.5">
                {orders.map((ord) => {
                  const isActive = ord.status !== 'delivered';
                  return (
                    <div
                      key={ord.id}
                      className="bg-[#121212] rounded-3xl p-4 border border-white/5 shadow-sm flex flex-col"
                    >
                      <div className="flex items-center justify-between pb-3.5 border-b border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-neutral-500 tracking-wide font-mono">
                            Order {ord.id.slice(-6).toUpperCase()}
                          </span>
                          <span className="font-bold text-xs text-white tracking-tight mt-0.5">
                            {ord.restaurantName}
                          </span>
                        </div>

                        {isActive ? (
                          <span className="bg-brand/15 text-brand font-black text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand inline-block" />
                            Live tracker
                          </span>
                        ) : (
                          <span className="bg-emerald-500/10 text-emerald-400 font-bold text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Arrived
                          </span>
                        )}
                      </div>

                      <div className="py-3 flex flex-col gap-1 text-[11px] text-neutral-300 font-medium">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{item.quantity}x {item.menuItem.name}</span>
                            <span className="font-mono text-neutral-500">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-medium text-neutral-500">Total Charged</span>
                          <span className="text-white font-mono font-black">${ord.total.toFixed(2)}</span>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedTrackingOrderId(ord.id);
                          }}
                          className={`text-xs px-4 py-2 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                            isActive
                              ? 'bg-brand text-white shadow-md shadow-brand/15 hover:bg-brand-hover'
                              : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                          }`}
                        >
                          {isActive ? 'Live Track' : 'View history'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="p-5 flex flex-col gap-5">
            <h2 className="text-xl font-bold text-white tracking-tight">
              My Profile
            </h2>

            <div className="bg-[#121212] p-5 rounded-3xl border border-white/5 shadow-sm flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-neutral-900 rounded-full overflow-hidden border-2 border-brand relative select-none">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {!isEditingProfile ? (
                <>
                  <h3 className="font-bold text-white text-base mt-3.5 tracking-tight">{username}</h3>
                  <span className="text-xs text-neutral-400 font-mono mt-0.5">{userPhone}</span>
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="text-brand font-bold text-xs mt-3.5 bg-brand/10 border border-brand/20 hover:bg-brand/20 px-4 py-1.5 rounded-full cursor-pointer transition-colors"
                  >
                    Edit Profile
                  </button>
                </>
              ) : (
                <div className="w-full flex flex-col gap-2.5 mt-4">
                  <div className="flex flex-col items-start gap-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 bg-neutral-950 border border-white/5 rounded-xl text-white focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Phone number</label>
                    <input
                      type="text"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 bg-neutral-950 border border-white/5 rounded-xl text-white focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
                    />
                  </div>
                  <button
                    onClick={() => setIsEditingProfile(false)}
                    className="bg-brand hover:bg-brand-hover text-white font-bold text-xs uppercase py-2.5 rounded-xl mt-2 shadow cursor-pointer transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            <div className="bg-[#121212] rounded-3xl border border-white/5 shadow-sm flex flex-col divide-y divide-white/5 text-xs">
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-neutral-400" />
                  <span className="font-bold text-neutral-300">Saved Addresses</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </div>

              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-neutral-400" />
                  <span className="font-bold text-neutral-300">Payment Methods</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </div>

              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-neutral-400" />
                  <span className="font-bold text-neutral-300">Favorite Kitchens</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </div>

              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-neutral-400" />
                  <span className="font-bold text-neutral-300">Help & Support</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </div>
            </div>

          </div>
        )}

      </div>

      <div className="bg-[#0A0A0A]/95 backdrop-blur-md border-t border-white/5 grid grid-cols-5 text-center py-2.5 select-none z-20 sticky bottom-0">
        
        <button
          onClick={() => { setActiveTab('explore'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === 'explore' ? 'text-brand font-bold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <Compass className="w-4.5 h-4.5" strokeWidth={2.5} />
          <span className="text-[9px] uppercase tracking-wide font-medium">Explore</span>
        </button>

        <button
          onClick={() => { setActiveTab('search'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === 'search' ? 'text-brand font-bold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <SearchIcon className="w-4.5 h-4.5" strokeWidth={2.5} />
          <span className="text-[9px] uppercase tracking-wide font-medium">Search</span>
        </button>

        <button
          onClick={() => { setActiveTab('cart'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer relative ${
            activeTab === 'cart' ? 'text-brand font-bold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="w-4.5 h-4.5" strokeWidth={2.5} />
            {cartTotalQty > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-brand text-white text-[8px] px-1 rounded-full font-sans font-black flex items-center justify-center min-w-[14px]">
                {cartTotalQty}
              </span>
            )}
          </div>
          <span className="text-[9px] uppercase tracking-wide font-medium">Cart</span>
        </button>

        <button
          onClick={() => { setActiveTab('orders'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer relative ${
            activeTab === 'orders' ? 'text-brand font-bold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <div className="relative">
            <ClipboardList className="w-4.5 h-4.5" strokeWidth={2.5} />
            {orders.some(o => o.status !== 'delivered') && (
              <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
            )}
          </div>
          <span className="text-[9px] uppercase tracking-wide font-medium">Orders</span>
        </button>

        <button
          onClick={() => { setActiveTab('profile'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === 'profile' ? 'text-brand font-bold' : 'text-white/40 hover:text-white/70'
          }`}
        >
          <User className="w-4.5 h-4.5" strokeWidth={2.5} />
          <span className="text-[9px] uppercase tracking-wide font-medium">Profile</span>
        </button>

      </div>

    </MobileFrame>
  );
}
