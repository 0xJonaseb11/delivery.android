import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, Plus, Minus, Tag, MapPin, Truck, ChevronRight, MessageSquare, ShieldCheck, Ticket } from 'lucide-react';
import { PROMO_CODES, USER_PRESET_ADDRESSES } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface CartScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (menuItemId: string, newQuantity: number) => void;
  onRemoveItem: (menuItemId: string) => void;
  onCheckout: (address: string, instructions: string, discount: number, appliedPromo: string, deliveryFeeOverride: number) => void;
  onClose: () => void;
}

export default function CartScreen({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onClose
}: CartScreenProps) {
  const [addressIndex, setAddressIndex] = useState(0);
  const [customAddress, setCustomAddress] = useState('');
  const [showAddressSelector, setShowAddressSelector] = useState(false);
  
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  
  const [deliveryInstruction, setDeliveryInstruction] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + (item.menuItem.price * item.quantity), 0);
  const baseDeliveryFee = cartItems.length > 0 ? 2.99 : 0;
  
  let discount = 0;
  let deliveryFee = baseDeliveryFee;
  let promoMessage = '';

  if (appliedPromo) {
    const promo = PROMO_CODES[appliedPromo];
    if (promo) {
      if (promo.freeDelivery) {
        deliveryFee = 0;
        promoMessage = 'Free Delivery Applied!';
      } else if (promo.discountRate) {
        if (appliedPromo === 'EATS20') {
          discount = Math.min(15, subtotal * promo.discountRate);
          promoMessage = '20% Off Food Applied!';
        } else {
          discount = subtotal * promo.discountRate;
          promoMessage = `${promo.discountRate * 100}% Discount Applied!`;
        }
      }
    }
  }

  const serviceFee = subtotal > 0 ? Math.max(1.50, Number((subtotal * 0.05).toFixed(2))) : 0;
  const grandTotal = Math.max(0, subtotal + deliveryFee + serviceFee - discount);

  const activeAddress = customAddress || USER_PRESET_ADDRESSES[addressIndex];

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    
    const code = promoInput.toUpperCase().trim();
    if (!code) return;

    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoSuccess(`Promo Code "${code}" Applied Successfully!`);
    } else {
      setPromoError('Invalid promo code. Note: try WELCOME10, EATS20 or FREEFEED');
    }
  };

  const handleClearPromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoSuccess('');
    setPromoError('');
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    onCheckout(
      activeAddress,
      deliveryInstruction,
      discount,
      appliedPromo || '',
      deliveryFee
    );
  };

  return (
    <div className="flex-1 bg-[#0A0A0A] flex flex-col min-h-full pb-10">
      
      <div className="flex-1 overflow-y-auto">
        <h2 className="text-xl font-bold text-white px-5 pt-5 pb-3 bg-[#0A0A0A] tracking-tight">
          Checkout Basket
        </h2>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center select-none bg-[#121212] border-y border-white/5 mx-5 rounded-3xl mt-5">
            <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mb-5 animate-pulse">
              <Trash2 className="w-10 h-10" />
            </div>
            <h3 className="text-white font-bold text-base">Your cart is feeling light</h3>
            <p className="text-neutral-400 text-xs mt-1.5 max-w-[240px] leading-relaxed">
              Browse meals and add items to place a fresh order!
            </p>
            <button
              onClick={onClose}
              className="mt-6 bg-brand hover:bg-brand-hover text-white font-bold text-xs px-6 py-3 rounded-xl cursor-pointer transition-colors"
            >
              Start Exploring Foods
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            
            <div className="bg-[#121212] mx-5 mt-3 rounded-2xl border border-white/5 px-5 py-3.5 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest font-mono">Ordering from</span>
                <span className="text-sm font-bold text-white tracking-tight">{cartItems[0].restaurantName}</span>
              </div>
              <button
                onClick={onClose}
                className="text-brand font-bold text-xs cursor-pointer hover:underline"
              >
                Add more items
              </button>
            </div>

            <div className="bg-[#121212] mx-5 rounded-2xl border border-white/5 px-5 py-2 flex flex-col divide-y divide-white/5">
              {cartItems.map((item) => (
                <div key={item.menuItem.id} className="py-4.5 flex gap-3.5 items-start">
                  
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-14 h-14 object-cover rounded-xl bg-neutral-900 shrink-0 border border-white/5"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-bold text-white text-xs tracking-tight leading-tight">
                        {item.menuItem.name}
                      </h4>
                      <span className="text-xs font-black text-white font-mono">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {item.customNotes && (
                      <p className="text-[10px] text-brand bg-brand/10 border border-brand/20 px-2 py-0.5 rounded-md mt-1 italic inline-block font-semibold">
                        Note: "{item.customNotes}"
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 bg-[#0A0A0A] px-3 py-1.5 rounded-xl border border-white/5">
                        <button
                          onClick={() => {
                            if (item.quantity > 1) {
                              onUpdateQuantity(item.menuItem.id, item.quantity - 1);
                            } else {
                              onRemoveItem(item.menuItem.id);
                            }
                          }}
                          className="text-neutral-400 hover:text-red-500 cursor-pointer transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-black text-white font-mono w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                          className="text-neutral-400 hover:text-white cursor-pointer transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.menuItem.id)}
                        className="text-neutral-500 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            <div className="bg-[#121212] mx-5 rounded-2xl border border-white/5 px-5 py-4">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4.5 h-4.5 text-neutral-400" />
                  <span className="font-bold text-white text-[13px] tracking-tight">Delivery Location</span>
                </div>
                <button
                  onClick={() => setShowAddressSelector(!showAddressSelector)}
                  className="text-brand font-bold text-xs flex items-center cursor-pointer hover:underline"
                >
                  Change
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showAddressSelector ? 'rotate-90' : ''}`} />
                </button>
              </div>

              <div className="text-xs font-semibold text-neutral-300 bg-neutral-950 p-3 rounded-2xl border border-white/5 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-[11px] leading-snug break-words">{activeAddress}</span>
              </div>

              {showAddressSelector && (
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1 block">Choose a preset site:</span>
                  {USER_PRESET_ADDRESSES.map((preset, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setAddressIndex(idx);
                        setCustomAddress('');
                        setShowAddressSelector(false);
                      }}
                      className={`text-xs font-medium p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                        addressIndex === idx && !customAddress
                          ? 'border-brand bg-brand/10 text-brand font-semibold'
                          : 'border-white/5 bg-[#0A0A0A] hover:border-white/10 text-neutral-300'
                      }`}
                    >
                      <span className="line-clamp-1">{preset}</span>
                      {addressIndex === idx && !customAddress && (
                        <div className="w-1.5 h-1.5 rounded-full bg-brand shrink-0 ml-2" />
                      )}
                    </div>
                  ))}

                  <div className="mt-2">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2 block">Or Enter a different address:</span>
                    <input
                      type="text"
                      placeholder="e.g., 455 Castro Street, San Francisco, CA"
                      value={customAddress}
                      onChange={(e) => setCustomAddress(e.target.value)}
                      className="w-full text-xs font-semibold p-3 bg-neutral-950 border border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-[#121212] mx-5 rounded-2xl border border-white/5 px-5 py-4">
              <div className="flex items-center gap-2 mb-2.5">
                <MessageSquare className="w-4.5 h-4.5 text-neutral-400" />
                <span className="font-bold text-white text-[13px] tracking-tight">Delivery Instructions</span>
              </div>
              <input
                type="text"
                placeholder="E.g., Ring bell, leave on front porch chair..."
                value={deliveryInstruction}
                onChange={(e) => setDeliveryInstruction(e.target.value)}
                className="w-full text-xs font-semibold p-3 bg-neutral-950 border border-white/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-white placeholder-neutral-500"
              />
            </div>

            <div className="bg-[#121212] mx-5 rounded-2xl border border-white/5 px-5 py-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4.5 h-4.5 text-neutral-400" />
                <span className="font-bold text-white text-[13px] tracking-tight">Coupons & Promo Codes</span>
              </div>

              {!appliedPromo ? (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="absolute left-3 top-3.5 w-4 h-4 text-neutral-500" />
                    <input
                      type="text"
                      placeholder="E.g., EATS20, WELCOME10"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full text-xs font-bold font-mono pl-9 pr-3 py-3 bg-neutral-950 border border-white/5 rounded-2xl uppercase tracking-wider text-white placeholder:normal-case placeholder:font-sans placeholder:font-medium placeholder-neutral-500"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="bg-brand hover:bg-brand-hover text-white font-bold text-xs uppercase px-5 py-3 rounded-2xl active:scale-95 transition-transform cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-3.5 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-emerald-400" />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-emerald-400 font-mono uppercase tracking-widest">{appliedPromo}</span>
                      <span className="text-[10px] text-emerald-400 font-medium">{promoMessage}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleClearPromo}
                    className="text-xs font-bold text-emerald-400 hover:text-red-500 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              {promoError && (
                <p className="text-[10px] font-semibold text-rose-500 mt-2 ml-1">{promoError}</p>
              )}
              {promoSuccess && !appliedPromo && (
                <p className="text-[10px] font-semibold text-emerald-400 mt-2 ml-1">{promoSuccess}</p>
              )}

              <div className="mt-3.5 flex gap-1.5 flex-wrap items-center">
                <span className="text-[9px] font-semibold text-neutral-500 uppercase tracking-wider">Try codes:</span>
                {['EATS20', 'WELCOME10', 'FREEFEED'].map((code) => (
                  <span
                    key={code}
                    onClick={() => { setPromoInput(code); setPromoError(''); }}
                    className="text-[9px] font-bold font-mono text-brand bg-brand/15 px-2.5 py-1 rounded-md cursor-pointer hover:bg-brand/25 transition-all"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#121212] mx-5 rounded-2xl border border-white/5 px-5 py-4 flex flex-col gap-2.5 text-xs text-neutral-400 font-medium">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-white">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-400 font-bold font-mono flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </span>
                ) : (
                  <span className="font-mono text-white">${deliveryFee.toFixed(2)}</span>
                )}
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  Service Fee (5%)
                </span>
                <span className="font-mono text-white">${serviceFee.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold bg-emerald-500/10 p-2.5 rounded-xl mt-1 select-none">
                  <span>Discount Applied ({appliedPromo})</span>
                  <span className="font-mono">-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-white font-bold text-sm pt-3 border-t border-white/5 mt-2.5">
                <span>Grand Total</span>
                <span className="font-mono text-brand text-base font-black">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="px-5 py-2.5 flex items-center gap-2 text-[10px] text-neutral-500 text-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Checkout protection standards.</span>
            </div>

          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="bg-[#0A0A0A]/95 backdrop-blur-md border-t border-white/5 p-4 sticky bottom-0 z-10 select-none">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handlePlaceOrder}
            className="w-full bg-brand hover:bg-brand-hover text-white font-black py-4 rounded-2xl shadow-lg shadow-brand/15 text-sm tracking-wide uppercase transition-all flex items-center justify-between px-6 cursor-pointer"
          >
            <span>Place Delivery Order</span>
            <span className="bg-white/20 text-white px-3 py-1 rounded-xl text-xs font-mono">
              ${grandTotal.toFixed(2)}
            </span>
          </motion.button>
        </div>
      )}

    </div>
  );
}
