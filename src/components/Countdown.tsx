import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { TimeLeft } from '../types';

export default function Countdown() {
  const targetDate = new Date('2026-08-08T11:00:00+07:00').getTime(); // WIB (UTC+7)
  
  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;
    
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-6 text-center relative overflow-hidden bg-[#fff8f4]">
      {/* Soft circular background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#faebde]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-[#855300] mb-3">
          Countdown to Our Special Day
        </h2>
        
        <div className="flex justify-center items-center mb-8">
          <div className="w-16 h-[1px] bg-[#d8c3ae]"></div>
          <Heart className="mx-4 text-[#855300] w-4 h-4 fill-[#855300]" />
          <div className="w-16 h-[1px] bg-[#d8c3ae]"></div>
        </div>

        <div className="grid grid-cols-4 gap-3 md:gap-4 max-w-md mx-auto">
          {/* Days */}
          <div className="bg-white/80 backdrop-blur-sm border border-[#855300]/15 rounded-2xl p-3 md:p-4 shadow-md transition-all duration-300 hover:scale-[1.03]">
            <span className="block font-serif text-3xl md:text-4xl font-bold text-[#855300]">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-sans text-[11px] md:text-xs font-semibold text-[#524435]/70 tracking-wider">
              Days
            </span>
          </div>

          {/* Hours */}
          <div className="bg-white/80 backdrop-blur-sm border border-[#855300]/15 rounded-2xl p-3 md:p-4 shadow-md transition-all duration-300 hover:scale-[1.03]">
            <span className="block font-serif text-3xl md:text-4xl font-bold text-[#855300]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-sans text-[11px] md:text-xs font-semibold text-[#524435]/70 tracking-wider">
              Hours
            </span>
          </div>

          {/* Minutes */}
          <div className="bg-white/80 backdrop-blur-sm border border-[#855300]/15 rounded-2xl p-3 md:p-4 shadow-md transition-all duration-300 hover:scale-[1.03]">
            <span className="block font-serif text-3xl md:text-4xl font-bold text-[#855300]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-sans text-[11px] md:text-xs font-semibold text-[#524435]/70 tracking-wider">
              Minutes
            </span>
          </div>

          {/* Seconds */}
          <div className="bg-white/80 backdrop-blur-sm border border-[#855300]/15 rounded-2xl p-3 md:p-4 shadow-md transition-all duration-300 hover:scale-[1.03]">
            <span className="block font-serif text-3xl md:text-4xl font-bold text-[#855300]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-sans text-[11px] md:text-xs font-semibold text-[#524435]/70 tracking-wider">
              Seconds
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
