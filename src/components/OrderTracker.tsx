import React, { useState, useEffect, useRef } from 'react';
import { Order, OrderStatus } from '../types';
import { Clock, Phone, MapPin, CheckCircle, ChevronRight, MessageSquare, Send, ThumbsUp, HelpCircle, Star, Bike, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_DRIVER_MESSAGES } from '../data/mockData';

interface OrderTrackerProps {
  order: Order;
  onUpdateOrderStatus: (id: string, nextStatus: OrderStatus) => void;
  onAddDriverMessage: (id: string, sender: 'user' | 'driver', text: string) => void;
  onClose: () => void;
}

export default function OrderTracker({
  order,
  onUpdateOrderStatus,
  onAddDriverMessage,
  onClose
}: OrderTrackerProps) {
  const [activeTab, setActiveTab] = useState<'map' | 'chat'>('map');
  const [userMsgInput, setUserMsgInput] = useState('');
  const [etaState, setEtaState] = useState(order.eta);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [driverPos, setDriverPos] = useState({ x: 50, y: 150 });

  useEffect(() => {
    let stageTimer: NodeJS.Timeout;
    let etaInterval: NodeJS.Timeout;

    etaInterval = setInterval(() => {
      setEtaState((prev) => (prev > 1 ? prev - 1 : 1));
    }, 15000);

    if (order.status === 'placed') {
      stageTimer = setTimeout(() => {
        onUpdateOrderStatus(order.id, 'preparing');
      }, 7000);
    } else if (order.status === 'preparing') {
      stageTimer = setTimeout(() => {
        onUpdateOrderStatus(order.id, 'on_the_way');
        onAddDriverMessage(order.id, 'driver', MOCK_DRIVER_MESSAGES[0]);
      }, 9000);
    } else if (order.status === 'on_the_way') {
      const driverMessage1 = setTimeout(() => {
        onAddDriverMessage(order.id, 'driver', MOCK_DRIVER_MESSAGES[1]);
      }, 10000);
      
      const driverMessage2 = setTimeout(() => {
        onAddDriverMessage(order.id, 'driver', MOCK_DRIVER_MESSAGES[2]);
      }, 25000);

      stageTimer = setTimeout(() => {
        onUpdateOrderStatus(order.id, 'delivered');
        onAddDriverMessage(order.id, 'driver', MOCK_DRIVER_MESSAGES[3]);
        setEtaState(0);
      }, 40000);

      return () => {
        clearTimeout(stageTimer);
        clearTimeout(driverMessage1);
        clearTimeout(driverMessage2);
        clearInterval(etaInterval);
      };
    }

    return () => {
      clearTimeout(stageTimer);
      clearInterval(etaInterval);
    };
  }, [order.status]);

  useEffect(() => {
    if (order.status === 'placed' || order.status === 'preparing') {
      setDriverPos({ x: 50, y: 150 });
    } else if (order.status === 'delivered') {
      setDriverPos({ x: 320, y: 50 });
    } else if (order.status === 'on_the_way') {
      let tick = 0;
      const totalTicks = 40;
      
      const pathPoints = [
         { x: 50, y: 150 },
         { x: 120, y: 140 },
         { x: 190, y: 170 },
         { x: 260, y: 100 },
         { x: 320, y: 50 }
      ];

      const animInterval = setInterval(() => {
        tick++;
        if (tick >= totalTicks) {
          setDriverPos({ x: 320, y: 50 });
          clearInterval(animInterval);
        } else {
          const progress = tick / totalTicks;
          const segmentIndex = Math.min(
            pathPoints.length - 2,
            Math.floor(progress * (pathPoints.length - 1))
          );
          
          const startPt = pathPoints[segmentIndex];
          const endPt = pathPoints[segmentIndex + 1];
          const segProgress = (progress * (pathPoints.length - 1)) - segmentIndex;

          setDriverPos({
            x: startPt.x + (endPt.x - startPt.x) * segProgress,
            y: startPt.y + (endPt.y - startPt.y) * segProgress
          });
        }
      }, 1000);

      return () => clearInterval(animInterval);
    }
  }, [order.status]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [order.chatHistory, activeTab]);

  const handleSendMessage = () => {
    const text = userMsgInput.trim();
    if (!text) return;

    onAddDriverMessage(order.id, 'user', text);
    setUserMsgInput('');

    setTimeout(() => {
      let reply = "Got it! Thanks for letting me know. See you very soon! 👍";
      if (text.toLowerCase().includes('dog') || text.toLowerCase().includes('bark')) {
        reply = "Appreciate the warning! Sticking to instructions, I'll place the bag softly. 🐶";
      } else if (text.toLowerCase().includes('door') || text.toLowerCase().includes('leave')) {
        reply = "Sure thing! I will leave it safely right outside your door.";
      } else if (text.toLowerCase().includes('thanks') || text.toLowerCase().includes('thank')) {
        reply = "My pleasure! Safe and warm delivery coming up!";
      }
      onAddDriverMessage(order.id, 'driver', reply);
    }, 2500);
  };

  const handlePresetTap = (text: string) => {
    onAddDriverMessage(order.id, 'user', text);
    setTimeout(() => {
      onAddDriverMessage(order.id, 'driver', "Roger that! Handled with care. 🍲");
    }, 2000);
  };

  const getProgressPercentage = () => {
    switch (order.status) {
      case 'placed': return 10;
      case 'preparing': return 45;
      case 'on_the_way': return 75;
      case 'delivered': return 100;
      default: return 0;
    }
  };

  return (
    <div className="flex-1 bg-[#0A0A0A] flex flex-col min-h-full">
      
      <div className="bg-[#0A0A0A] px-5 pt-5 pb-4 border-b border-white/5 flex items-center justify-between z-10 sticky top-0">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider font-mono">Live Tracking</span>
          </div>
          <h2 className="text-base font-bold tracking-tight text-white mt-0.5">
            Order #{order.id.slice(-6).toUpperCase()}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-xs font-bold text-neutral-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:bg-neutral-800 transition-colors"
        >
          Close
        </button>
      </div>

      <div className="bg-[#121212] border-y border-white/5 px-5 py-4 mt-2">
        <div className="flex justify-between items-center mb-3">
          <div className="flex flex-col">
            <span className="text-[11px] text-neutral-500 font-bold uppercase tracking-wider font-mono">Estimated delivery</span>
            <span className="text-xl font-bold text-white tracking-tight">
              {order.status === 'delivered' ? 'Arrived!' : `${etaState} mins remaining`}
            </span>
          </div>
          <div className="w-10 h-10 bg-brand/10 text-brand rounded-full flex items-center justify-center">
            <Clock className="w-5 h-5 animate-pulse text-brand" />
          </div>
        </div>

        <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden relative mb-2">
          <div
            className="h-full bg-gradient-to-r from-brand to-emerald-500 rounded-full transition-all duration-1000"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>

        <div className="grid grid-cols-4 text-center mt-3 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          <span className={order.status !== 'cancelled' ? 'text-brand font-black' : ''}>Placed</span>
          <span className={['preparing', 'on_the_way', 'delivered'].includes(order.status) ? 'text-brand font-black' : ''}>Preparing</span>
          <span className={['on_the_way', 'delivered'].includes(order.status) ? 'text-brand font-black' : ''}>On Road</span>
          <span className={order.status === 'delivered' ? 'text-emerald-400 font-black' : ''}>Delivered</span>
        </div>
      </div>

      <div className="flex bg-[#0A0A0A] border-b border-white/5 sticky top-24 z-10">
        <button
          onClick={() => setActiveTab('map')}
          className={`flex-1 py-3 text-xs font-bold uppercase text-center transition-all border-b-2 cursor-pointer ${
            activeTab === 'map'
              ? 'border-brand text-brand bg-brand/5'
              : 'border-transparent text-neutral-500 hover:text-neutral-300'
          }`}
        >
          Delivery Map
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 text-xs font-bold uppercase text-center transition-all border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'chat'
              ? 'border-brand text-brand bg-brand/5'
              : 'border-transparent text-neutral-500 hover:text-neutral-300'
          }`}
        >
          Chat with Courier
          {order.chatHistory && order.chatHistory.length > 0 && (
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        
        {activeTab === 'map' ? (
          <div className="p-4 flex-1 flex flex-col bg-[#0A0A0A]">
            <div className="bg-[#121212] rounded-3xl overflow-hidden border border-white/5 flex-1 flex flex-col min-h-[280px] relative">
              
              <svg className="w-full h-full bg-neutral-950 min-h-[210px] select-none" viewBox="0 0 360 220">
                <line x1="20" y1="20" x2="340" y2="20" stroke="#1A1A1E" strokeWidth="15" />
                <line x1="50" y1="30" x2="50" y2="190" stroke="#1A1A1E" strokeWidth="18" />
                <line x1="20" y1="150" x2="340" y2="150" stroke="#222226" strokeWidth="20" />
                <line x1="200" y1="20" x2="200" y2="200" stroke="#1A1A1E" strokeWidth="16" />
                <line x1="320" y1="30" x2="320" y2="190" stroke="#222226" strokeWidth="22" strokeLinecap="round" />
                
                <polyline
                  points="50,150 120,140 190,170 260,100 320,50"
                  fill="none"
                  stroke="#FF5C00"
                  strokeWidth="3.5"
                  strokeDasharray="5,3"
                  strokeLinecap="round"
                  className="animate-pulse"
                />

                <circle cx="50" cy="150" r="14" fill="#FF5C00" className="opacity-15 animate-ping" />
                <circle cx="50" cy="150" r="10" fill="#FF5C00" />
                <text x="50" y="153" fill="white" fontSize="9" fontWeight="900" textAnchor="middle">🍕</text>
                <text x="50" y="172" fill="#FF5C00" fontSize="8" fontWeight="bold" textAnchor="middle">Shop</text>

                <circle cx="320" cy="50" r="15" fill="#10b981" className="opacity-15 animate-ping" />
                <circle cx="320" cy="50" r="10" fill="#10b981" />
                <text x="320" y="53" fill="white" fontSize="9" fontWeight="900" textAnchor="middle">🏠</text>
                <text x="320" y="72" fill="#10b981" fontSize="8" fontWeight="bold" textAnchor="middle">Home</text>

                {order.status !== 'delivered' && (
                  <g transform={`translate(${driverPos.x - 10}, ${driverPos.y - 12})`} className="transition-all duration-1000 ease-linear">
                    <circle cx="10" cy="12" r="11" fill="#FF5C00" className="shadow" />
                    <text x="10" y="16" fill="white" fontSize="11" textAnchor="middle">🛵</text>
                  </g>
                )}
              </svg>

              <div className="absolute top-3 left-3 bg-neutral-900 border border-white/5 text-white rounded-2xl px-3.5 py-2 text-[10px] font-bold pointer-events-none shadow backdrop-blur-sm flex items-center gap-1.5">
                <Bike className="w-3.5 h-3.5 text-brand" />
                <span>
                  {order.status === 'placed' && 'Awaiting Dispatcher'}
                  {order.status === 'preparing' && 'Preparing order'}
                  {order.status === 'on_the_way' && 'Courier on the road'}
                  {order.status === 'delivered' && 'Delivered successfully'}
                </span>
              </div>

              <div className="bg-[#121212] text-white p-3.5 flex items-center justify-between z-10 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-950 border border-brand shrink-0">
                    <img
                      src={order.driver?.avatar}
                      alt={order.driver?.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white tracking-tight flex items-center gap-1">
                      {order.driver?.name}
                      <span className="bg-brand text-white text-[8px] font-black px-1.5 py-0.2 rounded-md">PRO</span>
                    </span>
                    <span className="text-[10px] text-neutral-400 font-medium font-semibold">Driving a {order.driver?.vehicle}</span>
                    <span className="text-[9px] text-brand font-mono font-bold">★ {order.driver?.rating} (Rating)</span>
                  </div>
                </div>

                <a
                  href={`tel:${order.driver?.phone}`}
                  className="w-9 h-9 bg-[#0A0A0A] border border-white/5 text-brand rounded-full flex items-center justify-center active:scale-95 transition-transform shrink-0 hover:bg-neutral-800"
                >
                  <Phone className="w-4.5 h-4.5 fill-brand/10 text-brand" />
                </a>
              </div>
            </div>

            <div className="mt-4 p-4 bg-[#121212] rounded-3xl border border-white/5 shadow-sm text-xs flex flex-col gap-2">
              <span className="font-bold text-white tracking-tight flex items-center gap-1">
                <MapPin className="w-4 h-4 text-brand" />
                Delivery Instructions
              </span>
              <p className="text-neutral-400 text-[11px] leading-relaxed break-words italic pl-5">
                "{order.deliveryInstruction || 'Leave quietly at doorstep.'}"
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col bg-[#0A0A0A] min-h-0">
            <div className="p-3 bg-[#0A0A0A] border-b border-white/5 flex gap-2 overflow-x-auto scrollbar-none shrink-0 z-10 select-none">
              <button
                onClick={() => handlePresetTap("Please leave at the door.")}
                className="bg-[#121212] hover:bg-neutral-800 text-neutral-300 font-semibold text-[10px] px-3.5 py-2 rounded-full whitespace-nowrap border border-white/5 shrink-0 select-none cursor-pointer"
              >
                🚪 Leave at door
              </button>
              <button
                onClick={() => handlePresetTap("Beware of the dog.")}
                className="bg-[#121212] hover:bg-neutral-800 text-neutral-300 font-semibold text-[10px] px-3.5 py-2 rounded-full whitespace-nowrap border border-white/5 shrink-0 select-none cursor-pointer"
              >
                🐕 Beware of dog
              </button>
              <button
                onClick={() => handlePresetTap("Ring the bell twice, thank you!")}
                className="bg-[#121212] hover:bg-neutral-800 text-neutral-300 font-semibold text-[10px] px-3.5 py-2 rounded-full whitespace-nowrap border border-white/5 shrink-0 select-none cursor-pointer"
              >
                🔔 Ring bell twice
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-none"
            >
              {order.chatHistory && order.chatHistory.length === 0 ? (
                <div className="my-auto text-center py-10 text-neutral-500">
                  <MessageSquare className="w-10 h-10 mx-auto text-neutral-750 mb-2" />
                  <p className="text-xs font-semibold text-neutral-400">Start chat with {order.driver?.name}</p>
                </div>
              ) : (
                order.chatHistory?.map((msg, i) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={i}
                      className={`flex flex-col max-w-[80%] ${
                        isUser ? 'self-end items-end' : 'self-start items-start'
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl text-xs font-semibold leading-relaxed leading-snug ${
                          isUser
                            ? 'bg-brand text-white rounded-br-none shadow shadow-brand/10'
                            : 'bg-[#121212] border border-white/5 text-white rounded-bl-none'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-neutral-500 font-mono mt-1 font-bold">
                        {msg.time}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div className="bg-[#121212] border-t border-white/5 p-3 flex gap-2 items-center sticky bottom-0 z-10 shrink-0">
              <input
                type="text"
                placeholder="Write friendly message..."
                value={userMsgInput}
                onChange={(e) => setUserMsgInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                className="flex-1 text-xs font-semibold p-3 bg-neutral-950 border border-white/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-white placeholder-neutral-500"
              />
              <button
                onClick={handleSendMessage}
                className="w-10 h-10 bg-brand text-white rounded-2xl flex items-center justify-center hover:bg-brand-hover active:scale-95 shadow shadow-brand/10 shrink-0 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
