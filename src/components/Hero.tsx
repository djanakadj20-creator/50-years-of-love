import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-12 overflow-hidden bg-gradient-to-b from-[#fff8f4] to-[#faebde]/30"
    >
      {/* Decorative background vectors or shapes */}
      <div className="absolute top-10 left-10 w-24 h-24 border-t-2 border-l-2 border-[#d8c3ae]/40 rounded-tl-2xl pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-24 h-24 border-t-2 border-r-2 border-[#d8c3ae]/40 rounded-tr-2xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 border-b-2 border-l-2 border-[#d8c3ae]/40 rounded-bl-2xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b-2 border-r-2 border-[#d8c3ae]/40 rounded-br-2xl pointer-events-none"></div>

      <div className="relative z-10 max-w-xl mx-auto bg-white/70 backdrop-blur-md border border-[#faebde] rounded-3xl p-8 md:p-12 shadow-xl shadow-[#855300]/5 flex flex-col items-center">
        <p className="font-sans text-[12px] md:text-sm font-bold text-[#855300] tracking-[0.2em] uppercase mb-4">
          Wedding Anniversary
        </p>
        
        <div className="relative inline-block mb-2">
          <h1 className="font-serif text-[110px] md:text-[130px] leading-none gold-gradient-text drop-shadow-md font-bold tracking-tight">
            50
          </h1>
          <p className="font-serif text-2xl md:text-3xl absolute -bottom-2 right-1 text-[#855300] italic font-medium">
            years
          </p>
        </div>

        <div className="w-full py-4 mb-6">
          <p className="font-sans text-[11px] md:text-xs tracking-[0.25em] text-[#524435] border-y border-[#d8c3ae]/60 py-2.5 font-bold">
            1976 | 8 AUGUST | 2026
          </p>
        </div>

        <h2 className="font-serif text-4xl md:text-5xl text-[#855300] tracking-wide mb-3">
          Undangan
        </h2>
        
        <p className="font-sans text-sm md:text-base italic text-[#524435]/80 leading-relaxed max-w-xs mx-auto mb-8">
          Acara Peringatan & Syukuran<br />
          Ulang Tahun Pernikahan yang ke-50
        </p>

        <div className="space-y-1 mb-10">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#855300] tracking-tight">
            Djanaka A.D.
          </h3>
          <p className="font-serif text-xl text-[#524435] italic font-medium my-1">&</p>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#855300] tracking-tight">
            Ernarytha
          </h3>
        </div>

        <div className="animate-float cursor-pointer mt-4">
          <ChevronDown className="w-8 h-8 text-[#855300]" />
        </div>
      </div>
    </section>
  );
}
