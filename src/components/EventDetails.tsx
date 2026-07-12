import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ExternalLink, Map, Copy, Check } from 'lucide-react';

export default function EventDetails() {
  const [showMap, setShowMap] = useState(false);
  const [copied, setCopied] = useState(false);

  const mapQuery = "Bumi Sangkuriang, Jl. Kiputih No. 24, Bandung";
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0536417757913!2d107.60455517587428!3d-6.884190867360216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6584285df69%3A0xe54d852a46c303f!2sBumi%20Sangkuriang!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid";

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Golden Wedding Anniversary (50 Years of Love) - Djanaka & Ernarytha')}&dates=20260808T040000Z/20260808T070000Z&details=${encodeURIComponent('Syukuran & Peringatan Ulang Tahun Pernikahan Emas ke-50 Djanaka A.D. & Ernarytha')}&location=${encodeURIComponent('Bumi Sangkuriang, Jl. Kiputih No. 24, Bandung')}`;

  const copyAddress = () => {
    navigator.clipboard.writeText("Bumi Sangkuriang, Jl. Kiputih No. 24, Ciumbuleuit, Bandung");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="event" className="py-20 px-6 bg-[#fff8f4] relative">
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#d8c3ae]/40 to-transparent"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-serif text-3xl md:text-4xl text-[#855300] mb-3">
          Event Details
        </h2>
        
        <div className="flex justify-center mb-12">
          <div className="w-16 h-[0.5px] bg-[#d8c3ae]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-start mb-12">
          {/* Date Card */}
          <div className="bg-[#fff1e5]/40 border border-[#faebde] rounded-3xl p-6 flex flex-col items-center space-y-4 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-[#855300]/10 flex items-center justify-center text-[#855300]">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#524435]/70 font-semibold mb-1">
                Day & Date
              </p>
              <p className="font-serif text-lg font-bold text-[#855300]">
                Saturday
              </p>
              <p className="font-serif text-xl text-[#855300] font-bold">
                8 August 2026
              </p>
            </div>
          </div>

          {/* Time Card */}
          <div className="bg-[#fff1e5]/40 border border-[#faebde] rounded-3xl p-6 flex flex-col items-center space-y-4 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-[#855300]/10 flex items-center justify-center text-[#855300]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#524435]/70 font-semibold mb-1">
                Time Block
              </p>
              <p className="font-serif text-lg font-bold text-[#855300]">
                Waktu Indonesia Barat
              </p>
              <p className="font-serif text-xl text-[#855300] font-bold">
                11.00 - 14.00 WIB
              </p>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-[#fff1e5]/40 border border-[#faebde] rounded-3xl p-6 flex flex-col items-center space-y-4 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-[#855300]/10 flex items-center justify-center text-[#855300]">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#524435]/70 font-semibold mb-1">
                Celebration Venue
              </p>
              <p className="font-serif text-lg font-bold text-[#855300]">
                Bumi Sangkuriang
              </p>
              <p className="font-sans text-sm text-[#524435] leading-relaxed">
                Jl. Kiputih No. 24, Bandung
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center mt-8">
          <button
            onClick={() => setShowMap(!showMap)}
            className="flex items-center gap-2 border border-[#855300] text-[#855300] px-6 py-2.5 rounded-full font-sans font-semibold text-sm hover:bg-[#855300] hover:text-white transition-all bg-white/40 backdrop-blur-sm shadow-sm cursor-pointer"
          >
            <Map className="w-4 h-4" />
            {showMap ? 'Hide Map' : 'View Map'}
          </button>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-[#855300] text-[#855300] px-6 py-2.5 rounded-full font-sans font-semibold text-sm hover:bg-[#855300] hover:text-white transition-all bg-white/40 backdrop-blur-sm shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            Add to Calendar
          </a>

          <button
            onClick={copyAddress}
            className="flex items-center gap-2 border border-[#855300] text-[#855300] px-6 py-2.5 rounded-full font-sans font-semibold text-sm hover:bg-[#855300] hover:text-white transition-all bg-white/40 backdrop-blur-sm shadow-sm cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Address'}
          </button>
        </div>

        {/* Embedded Map Panel */}
        {showMap && (
          <div className="mt-8 rounded-2xl overflow-hidden border border-[#d8c3ae]/40 shadow-xl max-w-2xl mx-auto transition-all duration-500">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bumi Sangkuriang Map"
              className="w-full"
            ></iframe>
            <div className="bg-[#fff1e5] p-3 text-center border-t border-[#d8c3ae]/40">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#855300] hover:underline"
              >
                Open in Google Maps App
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
