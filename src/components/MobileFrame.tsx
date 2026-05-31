import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-0 md:p-6 font-sans selection:bg-brand/20 selection:text-brand">
      <div className="w-full h-screen md:h-[840px] md:max-w-[410px] md:rounded-[40px] md:border-8 md:border-neutral-900 bg-[#0A0A0A] md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] relative flex flex-col overflow-hidden transition-all duration-300">
        
        <div className="hidden md:flex absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-6 bg-neutral-900 rounded-b-2xl z-50 items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-neutral-800 border border-neutral-700 ml-auto mr-4" />
          <div className="w-12 h-1 bg-neutral-800 rounded-full mr-auto" />
        </div>

        <div className="w-full bg-[#0A0A0A] text-white px-6 pt-3 pb-1 md:pt-4 md:pb-1 flex items-center justify-between text-xs font-semibold z-40 select-none border-b border-white/5">
          <span className="text-[11px] font-bold tracking-tight text-white/90">{time}</span>
          
          <div className="flex items-center gap-1.5 text-white/85">
            <Signal className="w-3.5 h-3.5" strokeWidth={2.5} />
            <Wifi className="w-3.5 h-3.5" strokeWidth={2.5} />
            <div className="flex items-center gap-0.5">
              <span className="text-[9px] font-bold text-white/70">100%</span>
              <Battery className="w-4 h-4 text-emerald-500 fill-emerald-500/20" strokeWidth={2.5} />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col overflow-y-auto bg-[#0A0A0A] relative scrollbar-none">
          {children}
        </div>

        <div className="w-full bg-[#0A0A0A] py-2 flex justify-center items-center select-none border-t border-white/5 z-40">
          <div className="w-28 h-1 bg-neutral-800 rounded-full hover:bg-neutral-700 transition-colors" />
        </div>
      </div>
    </div>
  );
}
