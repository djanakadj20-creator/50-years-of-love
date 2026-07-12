import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Map, X, CalendarPlus, Share2, Check } from 'lucide-react';
import { EVENT_DETAILS } from '../data';

export default function EventDetails() {
  const { ceremony } = EVENT_DETAILS;
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Generate Google Calendar Link
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent('Pernikahan Emas 50 Tahun - Djanaka & Ernarytha');
    const dates = '20260808T030000Z/20260808T100000Z'; // UTC equivalents of 10.00 AM to 5.00 PM GMT+7
    const details = encodeURIComponent('Acara Peringatan & Syukuran Ulang Tahun Pernikahan ke-50 (Golden Wedding Anniversary) Bapak Djanaka A.D. & Ibu Ernarytha.');
    const location = encodeURIComponent('Gedung Harmoni Abadi, Jl. Bahagia No. 50, Bandung');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  // Generate Yahoo Calendar Link or general ICS content
  const handleDownloadICS = () => {
    const icsContent = 
      "BEGIN:VCALENDAR\n" +
      "VERSION:2.0\n" +
      "BEGIN:VEVENT\n" +
      "SUMMARY:Pernikahan Emas 50 Tahun - Djanaka & Ernarytha\n" +
      "LOCATION:Gedung Harmoni Abadi, Jl. Bahagia No. 50, Bandung\n" +
      "DESCRIPTION:Acara Peringatan & Syukuran Ulang Tahun Pernikahan ke-50 (Golden Wedding Anniversary) Bapak Djanaka A.D. & Ibu Ernarytha.\n" +
      "DTSTART:20260808T100000\n" +
      "DTEND:20260808T170000\n" +
      "END:VEVENT\n" +
      "END:VCALENDAR";

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'anniversary-djanaka-ernarytha.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(ceremony.address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="event" className="py-24 px-6 bg-brand-surface-low relative">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <span className="font-sans text-xs md:text-sm font-semibold text-brand-primary tracking-[0.2em] uppercase">
            INFORMASI ACARA
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-primary font-medium">Event Details</h2>
          <div className="w-16 h-[2px] bg-brand-gold/50 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          {/* Date Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-parchment rounded-2xl p-6 border border-brand-primary/10 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-all space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary">
              <Calendar size={28} />
            </div>
            <div className="space-y-1">
              <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-secondary">Day &amp; Date</p>
              <p className="font-serif text-xl font-bold text-brand-primary">{ceremony.day}</p>
              <p className="font-serif text-lg text-brand-primary">{ceremony.date}</p>
            </div>
            <div className="w-full pt-2">
              <button 
                onClick={handleDownloadICS}
                className="w-full inline-flex items-center justify-center gap-1.5 border border-brand-primary/20 hover:border-brand-primary/60 text-brand-primary text-xs font-semibold tracking-wider uppercase py-2 px-4 rounded-full bg-brand-surface-low hover:bg-brand-surface-high transition-colors cursor-pointer"
              >
                <CalendarPlus size={14} />
                Unduh .ICS File
              </button>
            </div>
          </motion.div>

          {/* Time Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-brand-parchment rounded-2xl p-6 border border-brand-primary/10 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-all space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary">
              <Clock size={28} />
            </div>
            <div className="space-y-1">
              <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-secondary">Time</p>
              <p className="font-serif text-xl font-bold text-brand-primary">Waktu</p>
              <p className="font-serif text-lg text-brand-primary">{ceremony.time}</p>
            </div>
            <div className="w-full pt-2">
              <a 
                href={getGoogleCalendarUrl()}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 border border-brand-primary/20 hover:border-brand-primary/60 text-brand-primary text-xs font-semibold tracking-wider uppercase py-2 px-4 rounded-full bg-brand-surface-low hover:bg-brand-surface-high transition-colors text-center"
              >
                <CalendarPlus size={14} />
                Google Calendar
              </a>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-brand-parchment rounded-2xl p-6 border border-brand-primary/10 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-all space-y-4 md:col-span-1"
          >
            <div className="w-16 h-16 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary">
              <MapPin size={28} />
            </div>
            <div className="space-y-1">
              <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-secondary">Venue</p>
              <p className="font-serif text-xl font-bold text-brand-primary">{ceremony.venue}</p>
              <p className="text-sm text-brand-secondary">{ceremony.address}</p>
            </div>
            <div className="w-full pt-2">
              <button 
                onClick={handleCopyAddress}
                className="w-full inline-flex items-center justify-center gap-1.5 border border-brand-primary/20 hover:border-brand-primary/60 text-brand-primary text-xs font-semibold tracking-wider uppercase py-2 px-4 rounded-full bg-brand-surface-low hover:bg-brand-surface-high transition-colors cursor-pointer"
              >
                {isCopied ? <Check size={14} /> : <Share2 size={14} />}
                {isCopied ? 'Salin Berhasil' : 'Salin Alamat'}
              </button>
            </div>
          </motion.div>
        </div>

        {/* View Map Action Button */}
        <div className="pt-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsMapOpen(true)}
            className="inline-flex items-center gap-2 border border-brand-primary text-brand-primary hover:text-brand-parchment hover:bg-brand-primary px-8 py-3 rounded-full font-sans font-semibold tracking-wider uppercase text-sm transition-all shadow-sm cursor-pointer"
          >
            <Map size={16} />
            Buka Peta Lokasi (Map)
          </motion.button>
        </div>
      </div>

      {/* Google Maps Modal dialog */}
      <AnimatePresence>
        {isMapOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMapOpen(false)}
              className="absolute inset-0 bg-brand-on-surface/60 backdrop-blur-sm"
            />

            {/* Modal content frame */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-brand-parchment rounded-2xl border border-brand-primary/20 overflow-hidden w-full max-w-2xl shadow-2xl relative z-10 flex flex-col"
            >
              <div className="p-4 bg-brand-surface-high border-b border-brand-primary/10 flex justify-between items-center">
                <div className="text-left">
                  <h3 className="font-serif text-lg font-bold text-brand-primary">{ceremony.venue}</h3>
                  <p className="text-xs text-brand-secondary">{ceremony.address}</p>
                </div>
                <button 
                  onClick={() => setIsMapOpen(false)}
                  className="p-1 rounded-full hover:bg-brand-primary/10 text-brand-primary transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Iframe wrapper */}
              <div className="w-full aspect-[16/9] md:aspect-[21/9] min-h-[300px] bg-brand-surface-low relative">
                <iframe 
                  src={ceremony.mapsIframeUrl}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gedung Harmoni Abadi Map"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

              {/* Action Footer */}
              <div className="p-4 bg-brand-surface-high border-t border-brand-primary/10 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-xs text-brand-secondary">Kota Bandung, Jawa Barat, Indonesia</span>
                <a 
                  href={ceremony.mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="gold-button-gradient text-brand-parchment px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase hover:shadow-lg transition-all"
                >
                  Buka di Google Maps
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
