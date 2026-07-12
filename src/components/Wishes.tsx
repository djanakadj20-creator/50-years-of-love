import React, { useState, useEffect } from 'react';
import { Heart, Shield, Lock, X } from 'lucide-react';
import { Wish } from '../types';

interface WishesProps {
  wishes: Wish[];
  onAdminAccess: () => void;
}

export default function Wishes({ wishes, onAdminAccess }: WishesProps) {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [headerClicks, setHeaderClicks] = useState(0);
  const [isAdminUrlParam, setIsAdminUrlParam] = useState(false);

  // Check for admin URL query parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || params.get('moderasi') === 'true') {
      setIsAdminUrlParam(true);
    }
  }, []);

  // Only display wishes that are NOT hidden by the admin/moderator
  const visibleWishes = wishes.filter(wish => !wish.hidden);

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '2650') {
      onAdminAccess();
      setShowAdminLogin(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('PIN salah! Silakan coba lagi');
    }
  };

  const handleHeaderClick = () => {
    const nextClicks = headerClicks + 1;
    setHeaderClicks(nextClicks);
    if (nextClicks >= 5) {
      setShowAdminLogin(true);
      setHeaderClicks(0); // reset click counter
    }
  };

  return (
    <section id="wishes" className="py-20 px-6 bg-[#fff8f4] relative">
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#d8c3ae]/40 to-transparent"></div>

      <div className="max-w-3xl mx-auto">
        <div 
          className="text-center mb-12 select-none cursor-default" 
          onClick={handleHeaderClick}
          title="Klik 5 kali untuk membuka akses admin secara rahasia"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-[#855300] mb-3">
            Wishes & Prayers
          </h2>
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#524435]/70 font-semibold mb-4">
            Ucapan & Doa Restu
          </p>
          
          <div className="flex justify-center items-center">
            <div className="w-16 h-[0.5px] bg-[#d8c3ae]"></div>
            <Heart className="mx-3 text-[#855300] w-3 h-3 fill-[#855300]" />
            <div className="w-16 h-[0.5px] bg-[#d8c3ae]"></div>
          </div>
        </div>

        {/* Wishes List Board (Only showing visible/unhidden ones) */}
        <div className="bg-[#fff1e5]/40 border border-[#faebde] rounded-3xl p-6 md:p-8 shadow-sm max-h-[500px] overflow-y-auto space-y-4 custom-scrollbar">
          {visibleWishes.length === 0 ? (
            <div className="text-center py-12 text-[#524435]/50 italic text-sm">
              Belum ada ucapan yang ditampilkan. Jadilah yang pertama memberikan doa restu!
            </div>
          ) : (
            visibleWishes.map((wish) => (
              <div 
                key={wish.id}
                className="bg-white/80 p-5 rounded-2xl border border-[#faebde] shadow-sm hover:border-[#855300]/30 transition-all duration-300 relative animate-fade-in"
              >
                <div className="flex justify-between items-start gap-4 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-serif font-bold text-[#855300] text-base">
                        {wish.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="bg-[#855300]/10 text-[#855300] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {wish.relation}
                      </span>
                      {wish.attendance === 'attending' ? (
                        <span className="bg-green-50 text-green-700 border border-green-200/50 text-[10px] px-2 py-0.5 rounded-full font-medium">
                          Hadir
                        </span>
                      ) : (
                        <span className="bg-gray-50 text-gray-500 border border-gray-200/50 text-[10px] px-2 py-0.5 rounded-full font-medium">
                          Berhalangan
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <span className="font-mono text-[11px] text-[#524435]/50 shrink-0">
                    {new Date(wish.timestamp).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                <p className="font-sans text-[#524435] text-sm italic leading-relaxed mt-2 pl-2 border-l-2 border-[#855300]/20">
                  "{wish.message}"
                </p>
              </div>
            ))
          )}
        </div>

        {/* Footer Admin Action */}
        <div className="mt-8 flex flex-col items-center">
          {isAdminUrlParam && !showAdminLogin && (
            <button
              onClick={() => setShowAdminLogin(true)}
              className="text-xs text-[#855300]/40 hover:text-[#855300]/80 transition-all font-sans flex items-center gap-1.5 cursor-pointer py-2 px-4 rounded-full hover:bg-[#faebde]/30"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Kelola RSVP & Ucapan (Admin)</span>
            </button>
          )}

          {showAdminLogin && (
            <form 
              onSubmit={handleAdminLoginSubmit}
              className="bg-white border border-[#faebde] rounded-2xl p-5 w-full max-w-sm shadow-md animate-fade-in text-center"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#855300] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Masuk Halaman Admin
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminLogin(false);
                    setPinInput('');
                    setPinError('');
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-3">
                <input
                  type="password"
                  placeholder="Masukkan PIN Admin"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full bg-[#fff8f4] border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl px-4 py-2 text-sm text-[#211a12] outline-none text-center tracking-widest font-bold"
                  autoFocus
                />
                {pinError && (
                  <p className="text-[11px] text-red-600">{pinError}</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-[#855300] hover:bg-[#6e4400] text-white py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                >
                  Buka Panel Admin
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
