import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageSquare, AlertCircle, Users, User, Share2 } from 'lucide-react';
import { EVENT_DETAILS } from '../data';

export default function RSVP() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | ''>('');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [showError, setShowError] = useState(false);

  const isFormValid = name.trim() !== '' && attendance !== '';

  const getWhatsAppLink = () => {
    if (!isFormValid) return '#';
    
    const statusText = attendance === 'yes' ? 'Hadir ✅' : 'Berhalangan Hadir ❌';
    const guestsText = attendance === 'yes' ? `membawa ${guests} orang` : '';
    const notesText = message.trim() ? `\nPesan: "${message}"` : '';
    
    const text = `Halo Bapak Djanaka & Ibu Ernarytha, saya ingin mengonfirmasi kehadiran saya untuk acara Pernikahan Emas:\n\nNama: ${name}\nStatus: ${statusText} ${guestsText}${notesText}\n\nTerima kasih!`;
    
    return `https://wa.me/${EVENT_DETAILS.ceremony.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFormValid) {
      e.preventDefault();
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <section id="rsvp" className="py-24 px-6 bg-brand-parchment relative overflow-hidden">
      {/* RSVP Translucent Background Batik */}
      <div 
        className="absolute top-0 right-0 w-[240px] h-[240px] opacity-[0.07] pointer-events-none select-none z-0 translate-x-1/4 -translate-y-1/4 bg-no-repeat bg-contain"
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUtFhT9ydHxyM6pi-3nC3yDfSVx9gffk6DeobsMu5j9oDTufabvnr-QlUDdOztnqtZDasTvEZZdNJD8VgaPxQtnBGoWbMO3yfWzI8vIDzUyRf-pJzjB3uvAX8GaHS0K__LMKxyoNHPQFzxPFrGiCrzMEcdb9axiR4O0XgO6XAy6peZPrrEcwd0SUplNTTonWDdpWxAr-uKlCrVdr8mGJv4WdYRghJGDhzZkFpR22Fsk4MxcTB1Xlx_')` 
        }}
        aria-hidden="true"
      />

      <div className="max-w-xl mx-auto space-y-10 relative z-10 text-center">
        <div className="space-y-3">
          <span className="font-sans text-xs md:text-sm font-semibold text-brand-primary tracking-[0.2em] uppercase">
            KONFIRMASI KEHADIRAN
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-primary font-medium">
            We would be honored by your presence
          </h2>
          <p className="text-sm md:text-base text-brand-secondary max-w-sm mx-auto leading-relaxed">
            Harap konfirmasi kehadiran Anda dengan mengisi formulir di bawah ini dan kirimkan via WhatsApp.
          </p>
          <div className="w-16 h-[2px] bg-brand-gold/50 mx-auto"></div>
        </div>

        {/* Interactive RSVP Form */}
        <div className="bg-brand-surface-low border border-brand-primary/15 rounded-2xl p-6 md:p-8 text-left space-y-5 shadow-sm">
          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="rsvp-name" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
              <User size={14} className="text-brand-gold" />
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input 
              id="rsvp-name"
              type="text" 
              placeholder="Contoh: Bapak Kurnia & Keluarga"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-brand-parchment border border-brand-outline/25 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-brand-on-surface outline-none transition-all placeholder:text-brand-outline/60"
            />
          </div>

          {/* Attendance Buttons */}
          <div className="space-y-2">
            <span className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
              <Check size={14} className="text-brand-gold" />
              Konfirmasi Kehadiran <span className="text-red-500">*</span>
            </span>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setAttendance('yes')}
                className={`py-3.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                  attendance === 'yes'
                    ? 'bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm'
                    : 'bg-brand-parchment border-brand-outline/25 text-brand-secondary hover:border-brand-primary/40'
                }`}
              >
                <span className="text-sm">Hadir</span>
                <span className="text-[10px] opacity-75">I will attend</span>
              </button>

              <button
                type="button"
                onClick={() => setAttendance('no')}
                className={`py-3.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                  attendance === 'no'
                    ? 'bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm'
                    : 'bg-brand-parchment border-brand-outline/25 text-brand-secondary hover:border-brand-primary/40'
                }`}
              >
                <span className="text-sm">Berhalangan</span>
                <span className="text-[10px] opacity-75">Cannot attend</span>
              </button>
            </div>
          </div>

          {/* Guest Count (Conditional on 'yes') */}
          {attendance === 'yes' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-2 overflow-hidden"
            >
              <label htmlFor="rsvp-guests" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
                <Users size={14} className="text-brand-gold" />
                Jumlah Tamu
              </label>
              <select 
                id="rsvp-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-brand-parchment border border-brand-outline/25 focus:border-brand-primary rounded-xl px-4 py-3 text-sm text-brand-on-surface outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>{num} Orang</option>
                ))}
              </select>
            </motion.div>
          )}

          {/* Short Note */}
          <div className="space-y-2">
            <label htmlFor="rsvp-message" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
              <MessageSquare size={14} className="text-brand-gold" />
              Pesan atau Ucapan (Opsional)
            </label>
            <textarea 
              id="rsvp-message"
              placeholder="Tulis ucapan selamat atau catatan untuk kami di sini..."
              value={message}
              rows={3}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-brand-parchment border border-brand-outline/25 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-3 text-sm text-brand-on-surface outline-none transition-all placeholder:text-brand-outline/60 resize-none"
            />
          </div>

          {/* Form Warning/Error feedback */}
          {showError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-xs flex items-center gap-2">
              <AlertCircle size={14} className="shrink-0" />
              <span>Harap masukkan Nama dan pilih Status Kehadiran terlebih dahulu.</span>
            </div>
          )}

          {/* Primary Action Button Link */}
          <div className="pt-2">
            <a 
              href={getWhatsAppLink()} 
              target={isFormValid ? "_blank" : undefined}
              rel={isFormValid ? "noopener noreferrer" : undefined}
              onClick={handleLinkClick}
              className={`gold-button-gradient text-brand-parchment rounded-full py-4 px-6 font-sans font-bold tracking-wider uppercase text-xs shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 hover:shadow-xl hover:brightness-105 active:scale-98 transition-all w-full text-center ${
                !isFormValid ? 'opacity-80' : ''
              }`}
            >
              <Share2 size={16} />
              RSVP via WhatsApp
            </a>
          </div>
        </div>

        <p className="text-xs text-brand-secondary italic max-w-xs mx-auto leading-relaxed">
          Klik tombol di atas untuk membuka WhatsApp dan mengirimkan konfirmasi kehadiran secara otomatis.
        </p>
      </div>
    </section>
  );
}
