import React from 'react';
import { Mail, Heart } from 'lucide-react';

interface CoverOverlayProps {
  recipientName: string;
  onOpen: () => void;
}

export default function CoverOverlay({ recipientName, onOpen }: CoverOverlayProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fff8f4] text-center px-6 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#faebde]/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#faebde]/50 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#d8c3ae] rounded-tl-xl pointer-events-none"></div>
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[#d8c3ae] rounded-tr-xl pointer-events-none"></div>
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[#d8c3ae] rounded-bl-xl pointer-events-none"></div>
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#d8c3ae] rounded-br-xl pointer-events-none"></div>

      <div className="max-w-lg mx-auto bg-white/60 backdrop-blur-md border border-[#faebde] rounded-3xl p-8 md:p-12 shadow-2xl shadow-[#855300]/10 flex flex-col items-center space-y-6 relative">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#855300] font-bold">
          The Wedding Anniversary of
        </p>

        <div className="space-y-1">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#855300] tracking-tight">
            Djanaka A.D.
          </h1>
          <p className="font-serif text-lg text-[#524435] italic font-medium my-1">&</p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#855300] tracking-tight">
            Ernarytha
          </h1>
        </div>

        <div className="py-2.5 px-6 bg-[#855300]/5 rounded-full inline-flex items-center gap-2">
          <Heart className="w-4 h-4 text-[#855300] fill-[#855300]" />
          <span className="font-serif text-sm font-semibold text-[#855300]">
            50 Years of Marriage / Pernikahan Emas
          </span>
        </div>

        {/* Recipient Details */}
        <div className="w-full py-6 border-y border-[#d8c3ae]/40 space-y-2 my-4">
          <p className="font-sans text-[11px] uppercase tracking-wider text-[#524435]/70 font-bold">
            Kepada Yth. Bapak/Ibu/Saudara/i:
          </p>
          <p className="font-serif text-xl md:text-2xl font-bold text-[#855300] tracking-tight">
            {recipientName || 'Tamu Undangan'}
          </p>
          <p className="font-sans text-xs text-[#524435]/60 italic">
            *Mohon maaf apabila ada kesalahan penulisan nama/gelar
          </p>
        </div>

        {/* Open Button */}
        <button
          onClick={onOpen}
          className="gold-button-gradient flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-white font-sans font-bold text-sm shadow-lg shadow-[#855300]/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          Buka Undangan (Open Invitation)
        </button>
      </div>
    </div>
  );
}
