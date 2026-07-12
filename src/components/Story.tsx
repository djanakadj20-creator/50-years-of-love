import React, { useState } from 'react';
import { Heart, BookOpen, Sparkles, Star } from 'lucide-react';

export default function Story() {
  const [activeTab, setActiveTab] = useState<'narrative' | 'timeline'>('narrative');

  const timelineEvents = [
    {
      year: '1976',
      title: 'The Beginning / Pernikahan',
      desc: 'Djanaka A.D. & Ernarytha melangsungkan pernikahan kudus mereka di Bandung pada tanggal 8 Agustus 1976.',
    },
    {
      year: '1977',
      title: 'Family & Foundation / Kehadiran Buah Hati',
      desc: 'Satu dekade penuh canda, tawa, dan berkat dengan bertumbuhnya keluarga kecil yang penuh cinta kasih.',
    },
    {
      year: '2001',
      title: 'Silver Anniversary / Ulang Tahun Perak',
      desc: '25 tahun mengarungi bahtera rumah tangga bersama dengan kesetiaan yang tak luntur oleh waktu.',
    },
    {
      year: '2026',
      title: 'Golden Jubilee / 50 Tahun Cinta',
      desc: 'Setengah abad kebersamaan penuh berkah. Merayakan 50 tahun pernikahan emas yang penuh ketulusan.',
    },
  ];

  return (
    <section id="story" className="py-20 px-6 bg-[#faebde]/20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Couple Image Frame */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative p-3 bg-white border border-[#d8c3ae] rounded-2xl shadow-xl max-w-sm">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#855300] -translate-x-1 -translate-y-1"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#855300] translate-x-1 -translate-y-1"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#855300] -translate-x-1 translate-y-1"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#855300] translate-x-1 translate-y-1"></div>

              <img 
                className="w-full aspect-[4/5] object-cover rounded-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXhnbTf98jgR6DhsXQiSZ6_XLNBN-BRTS0s-pcALQyuR_7bo4aCTi1tKcda5mVcyjXvfKAMW9_W-GADzPOA4Z4UHuI2heOfkDNL7Y3njZklTbFk72C5GkWb-ykDwI3CNKug4bS0FwuLTMIYY1ixGnISFs3FqGAn8ToQe6Y3FvjzJXkf01jyC4fvhO13OxEyRoEHrgIl2HiSag2UEWbb7Su2uY0Lkr1jxA6pWHpFSdDmxJy9Vtyan_RZgCt24y4MjmNlmSVyscU6Heb0Q"
                alt="Portrait of Djanaka & Ernarytha"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Love Story Content */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
            <h2 className="font-serif text-4xl md:text-5xl text-[#855300]">
              Our Love Story
            </h2>
            
            <div className="flex justify-center md:justify-start items-center gap-3">
              <div className="w-16 h-[1px] bg-[#d8c3ae]"></div>
              <Heart className="text-[#855300] w-4 h-4 fill-[#855300]" />
              <div className="w-16 h-[1px] bg-[#d8c3ae]"></div>
            </div>

            {/* Selection Tabs */}
            <div className="flex justify-center md:justify-start gap-3 my-4">
              <button 
                onClick={() => setActiveTab('narrative')}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  activeTab === 'narrative' 
                    ? 'bg-[#855300] text-white shadow-md' 
                    : 'bg-white border border-[#d8c3ae] text-[#524435] hover:bg-[#faebde]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Kisah Kami
              </button>
              <button 
                onClick={() => setActiveTab('timeline')}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  activeTab === 'timeline' 
                    ? 'bg-[#855300] text-white shadow-md' 
                    : 'bg-white border border-[#d8c3ae] text-[#524435] hover:bg-[#faebde]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Timeline Perjalanan
              </button>
            </div>

            {/* Active Content */}
            {activeTab === 'narrative' ? (
              <div className="space-y-4 text-[#524435] italic leading-relaxed text-sm md:text-base">
                <p>
                  "Lima puluh tahun bukanlah waktu yang singkat, namun cinta, kesetiaan, dan kebersamaan telah membawa kami hingga hari ini."
                </p>
                <p>
                  "Terima kasih atas doa dan dukungan keluarga, sahabat, dan orang-orang terkasih yang selalu menyertai perjalanan hidup dan rumah tangga kami selama setengah abad ini."
                </p>
                <p className="not-italic text-xs text-[#855300] font-semibold tracking-wider uppercase pt-2">
                  — Djanaka A.D. & Ernarytha
                </p>
              </div>
            ) : (
              <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 md:before:left-3 before:w-0.5 before:bg-[#d8c3ae]/40 text-left pt-2">
                {timelineEvents.map((item, idx) => (
                  <div key={idx} className="relative pl-8 pb-3 last:pb-0">
                    <div className="absolute left-1.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#855300] bg-white flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#855300]"></div>
                    </div>
                    <div>
                      <span className="font-serif font-bold text-base text-[#855300] block">
                        {item.year} - {item.title}
                      </span>
                      <p className="text-xs md:text-sm text-[#524435]/80 mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
