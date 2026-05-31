import React, { useState, useMemo } from 'react';
import { Restaurant, MenuItem, CartItem } from '../types';
import { ArrowLeft, Star, Clock, ShoppingBag, Plus, Minus, Search, Heart, Share2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem, quantity: number, notes: string) => void;
  onRemoveFromCart: (itemId: string) => void;
}

export default function RestaurantDetail({
  restaurant,
  onBack,
  cartItems,
  onAddToCart,
  onRemoveFromCart
}: RestaurantDetailProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [modalQuantity, setModalQuantity] = useState(1);
  const [modalNotes, setModalNotes] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [showCartWarning, setShowCartWarning] = useState<MenuItem | null>(null);

  const subCategories = useMemo(() => {
    const list = new Set<string>();
    list.add('All');
    restaurant.menu.forEach(item => list.add(item.category));
    return Array.from(list);
  }, [restaurant.menu]);

  const filteredMenu = useMemo(() => {
    return restaurant.menu.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchSubCategory = selectedSubCategory === 'All' || item.category === selectedSubCategory;
      return matchSearch && matchSubCategory;
    });
  }, [restaurant.menu, searchQuery, selectedSubCategory]);

  const getItemQuantityInCart = (itemId: string) => {
    const matched = cartItems.find(i => i.menuItem.id === itemId);
    return matched ? matched.quantity : 0;
  };

  const handleItemPress = (item: MenuItem) => {
    const isDifferentRestaurant = cartItems.length > 0 && cartItems[0].restaurantId !== restaurant.id;
    if (isDifferentRestaurant) {
      setShowCartWarning(item);
    } else {
      setSelectedItemForModal(item);
      const existingQty = getItemQuantityInCart(item.id);
      setModalQuantity(existingQty > 0 ? existingQty : 1);
      const existingItem = cartItems.find(i => i.menuItem.id === item.id);
      setModalNotes(existingItem?.customNotes || '');
    }
  };

  const handleConfirmCartReplacement = () => {
    if (showCartWarning) {
      const target = showCartWarning;
      setShowCartWarning(null);
      cartItems.forEach(i => onRemoveFromCart(i.menuItem.id));
      setSelectedItemForModal(target);
      setModalQuantity(1);
      setModalNotes('');
    }
  };

  const handleSaveModalItem = () => {
    if (selectedItemForModal) {
      onAddToCart(selectedItemForModal, modalQuantity, modalNotes);
      setSelectedItemForModal(null);
      setModalNotes('');
      setModalQuantity(1);
    }
  };

  return (
    <div className="flex-1 bg-[#0A0A0A] flex flex-col relative pb-20">
      
      <div className="relative w-full h-56 bg-neutral-950 select-none">
        <img
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-72"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
        
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <button
            onClick={onBack}
            className="w-9 h-9 bg-neutral-900/90 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/10 active:scale-90 hover:bg-neutral-800 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="w-9 h-9 bg-neutral-900/90 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/10 active:scale-95 transition-transform cursor-pointer"
            >
              <Heart className={`w-4.5 h-4.5 ${isLiked ? 'text-red-500 fill-red-500' : 'text-neutral-300'}`} />
            </button>
            <button className="w-9 h-9 bg-neutral-900/90 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/10 active:scale-95 transition-transform cursor-pointer">
              <Share2 className="w-4.5 h-4.5 text-neutral-300" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-5 right-5 text-white">
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {restaurant.tags.map((t) => (
              <span key={t} className="bg-brand text-white text-[9px] uppercase font-bold px-2.5 py-0.5 rounded-full">
                {t}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-0.5 drop-shadow-sm">
            {restaurant.name}
          </h1>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-white/5 bg-neutral-950/40">
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="p-2 bg-[#121212] rounded-2xl border border-white/5 flex flex-col items-center">
            <div className="flex items-center gap-0.5 text-brand">
              <Star className="w-4.5 h-4.5 fill-brand text-brand" />
              <span className="text-xs font-black">{restaurant.rating}</span>
            </div>
            <span className="text-[10px] text-neutral-500 font-medium mt-0.5">{restaurant.reviewsCount}+ Ratings</span>
          </div>

          <div className="p-2 bg-[#121212] rounded-2xl border border-white/5 flex flex-col items-center">
            <Clock className="w-4.5 h-4.5 text-emerald-400" />
            <span className="text-xs font-bold text-white">{restaurant.deliveryTime} mins</span>
            <span className="text-[10px] text-neutral-500 font-medium mt-0.5">Delivery ETA</span>
          </div>

          <div className="p-2 bg-[#121212] rounded-2xl border border-white/5 flex flex-col items-center">
            <span className="text-xs font-bold text-white">${restaurant.deliveryFee.toFixed(2)}</span>
            <span className="text-[10px] text-neutral-500 font-medium mt-0.5">Delivery Fee</span>
            <span className="text-[8px] text-emerald-400 font-bold mt-0.5">Saves $2</span>
          </div>

          <div className="p-2 bg-[#121212] rounded-2xl border border-white/5 flex flex-col items-center">
            <span className="text-xs font-bold text-white">{restaurant.distance} mi</span>
            <span className="text-[10px] text-neutral-500 font-medium mt-0.5">Distance</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-brand/10 rounded-2xl border border-brand/20 text-[11px] text-brand">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Minimum order for this restaurant is <strong>${restaurant.minOrder.toFixed(2)}</strong>.</span>
        </div>
      </div>

      <div className="px-5 pt-4 pb-2">
        <div className="relative">
          <Search className="absolute top-3 left-3.5 w-4 cursor-text h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search within menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs font-medium pl-10 pr-4 py-3 bg-[#121212] rounded-2xl border border-white/5 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-white placeholder-neutral-500 transition-colors"
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-2 scrollbar-none">
        <div className="flex gap-2 px-5 py-2">
          {subCategories.map((catName) => (
            <button
              key={catName}
              onClick={() => setSelectedSubCategory(catName)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                selectedSubCategory === catName
                  ? 'bg-brand border-brand text-white shadow-sm'
                  : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10 hover:bg-neutral-800'
              }`}
            >
              {catName}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-2 flex flex-col gap-4">
        {filteredMenu.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm font-semibold text-neutral-400">No matching dishes found</p>
            <p className="text-xs text-neutral-500 mt-1">Try resetting your category or search query.</p>
          </div>
        ) : (
          filteredMenu.map((item) => {
            const qty = getItemQuantityInCart(item.id);
            return (
              <div
                key={item.id}
                onClick={() => handleItemPress(item)}
                className="flex gap-4 p-3 bg-[#121212] rounded-2xl border border-white/5 hover:border-white/10 shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-[0.99] group relative"
              >
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="font-semibold text-white text-sm group-hover:text-brand transition-colors tracking-tight">
                        {item.name}
                      </h4>
                      {item.popular && (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-brand/10 text-brand px-1.5 py-0.2 rounded-xs">
                          POPULAR
                        </span>
                      )}
                    </div>
                    
                    <p className="text-[11px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="font-black text-white font-mono text-[13px]">
                      ${item.price.toFixed(2)}
                    </span>

                    {qty > 0 ? (
                      <span className="bg-brand/10 text-brand font-bold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
                        <ShoppingBag className="w-3 h-3" />
                        <span>{qty} added</span>
                      </span>
                    ) : (
                      <div className="w-7 h-7 bg-brand text-white rounded-full flex items-center justify-center hover:bg-brand-hover active:scale-90 shadow-sm shadow-brand/20 transition-all">
                        <Plus className="w-4.5 h-4.5 stroke-[2.5]" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-neutral-900 shrink-0 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {qty > 0 && (
                    <div className="absolute inset-0 bg-brand/10 border-2 border-brand rounded-2xl" />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <AnimatePresence>
        {selectedItemForModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItemForModal(null)}
              className="absolute inset-0 bg-black"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full bg-[#121212] rounded-t-[32px] shadow-2xl relative z-10 flex flex-col max-h-[85%] overflow-y-auto px-6 pt-5 pb-8 border-t border-white/5"
            >
              <div
                onClick={() => setSelectedItemForModal(null)}
                className="w-12 h-1 bg-neutral-800 rounded-full mx-auto cursor-pointer self-center mb-4"
              />

              <div className="flex gap-4">
                <div className="flex-1">
                  <span className="text-[10px] font-black uppercase text-brand tracking-wider font-mono">
                    {selectedItemForModal.category}
                  </span>
                  <h2 className="text-xl font-bold text-white tracking-tight mt-0.5">
                    {selectedItemForModal.name}
                  </h2>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                    {selectedItemForModal.description}
                  </p>
                </div>

                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-neutral-950 shrink-0 relative self-start">
                  <img
                    src={selectedItemForModal.image}
                    alt={selectedItemForModal.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {selectedItemForModal.dietaryTags && selectedItemForModal.dietaryTags.length > 0 && (
                <div className="mt-4 flex gap-1.5 flex-wrap">
                  {selectedItemForModal.dietaryTags.map(tag => (
                    <span key={tag} className="bg-neutral-900 border border-white/5 text-neutral-300 font-semibold text-[10px] px-2.5 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <label className="block text-neutral-300 text-xs font-bold mb-2 uppercase tracking-wide">
                  Special Instructions
                </label>
                <textarea
                  placeholder="E.g., No onions, extra cheese, sauce on the side..."
                  value={modalNotes}
                  onChange={(e) => setModalNotes(e.target.value)}
                  className="w-full text-xs font-semibold p-3 bg-neutral-950 border border-white/5 rounded-2xl h-20 resize-none focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-white placeholder-neutral-500"
                />
              </div>

              <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase text-neutral-500 tracking-wider">Total price</span>
                  <span className="text-xl font-black text-white font-mono">
                    ${(selectedItemForModal.price * modalQuantity).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-4 bg-neutral-950 border border-white/5 px-4 py-2 rounded-xl">
                  <button
                    onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                    disabled={modalQuantity <= 1}
                    className="text-neutral-400 hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <span className="font-bold text-sm text-white font-mono w-5 text-center">
                    {modalQuantity}
                  </span>
                  <button
                    onClick={() => setModalQuantity(modalQuantity + 1)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleSaveModalItem}
                className="w-full mt-6 bg-brand hover:bg-brand-hover text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-brand/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {getItemQuantityInCart(selectedItemForModal.id) > 0 ? 'Update Item quantity' : 'Add to Cart'}
                </span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCartWarning && (
          <div className="absolute inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCartWarning(null)}
              className="absolute inset-0 bg-black"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#121212] rounded-3xl p-5 shadow-2xl relative z-10 text-center max-w-[320px] border border-white/5"
            >
              <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-6 h-6" />
              </div>

              <h3 className="font-bold text-white text-base">Replace cart contents?</h3>
              <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                You already have items from a different restaurant in your cart. Adding this item will empty your current selection.
              </p>

              <div className="flex gap-2.5 mt-5">
                <button
                  onClick={() => setShowCartWarning(null)}
                  className="flex-1 text-neutral-300 hover:text-white bg-white/5 font-bold py-2.5 rounded-xl border border-white/5 text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmCartReplacement}
                  className="flex-1 bg-brand hover:bg-brand-hover text-white font-bold py-2.5 rounded-xl shadow-md shadow-brand/10 text-xs transition-colors cursor-pointer"
                >
                  Clear & Add
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
