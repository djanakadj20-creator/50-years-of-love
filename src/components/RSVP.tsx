import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, Check, AlertCircle, Phone } from 'lucide-react';
import { RSVPResponse, Wish } from '../types';

interface RSVPProps {
  onRSVPSubmit: (wish: Omit<Wish, 'id' | 'timestamp'>) => void;
  recipientName: string;
}

export default function RSVP({ onRSVPSubmit, recipientName }: RSVPProps) {
  const [name, setName] = useState(recipientName || '');
  const [attendance, setAttendance] = useState<'attending' | 'not_attending'>('attending');
  const [guestsCount, setGuestsCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [relation, setRelation] = useState('Friend');
  const [submitted, setSubmitted] = useState(false);

  // Sync with recipient name when it loads or changes
  useEffect(() => {
    if (recipientName) {
      setName(recipientName);
    }
  }, [recipientName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Submit to local Guestbook list
    onRSVPSubmit({
      name: name.trim(),
      relation,
      message: message.trim() || 'Selamat Ulang Tahun Pernikahan Emas ke-50! Semoga sehat dan bahagia selalu.',
      attendance: attendance === 'attending' ? 'attending' : 'not_attending',
      guestsCount: attendance === 'attending' ? guestsCount : 0,
      hidden: false,
    });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);

    // Trigger WhatsApp redirect
    handleWhatsAppRedirect();

    // Clear message input after submission
    setMessage('');
  };

  const handleWhatsAppRedirect = () => {
    if (!name.trim()) return;

    const attendText = attendance === 'attending' 
      ? `akan HADIR dengan jumlah ${guestsCount} orang` 
      : 'TIDAK DAPAT HADIR';

    const textTemplate = `Halo Djanaka & Ernarytha, saya *${name.trim()}* (${relation}) ingin konfirmasi kehadiran untuk Acara Syukuran Pernikahan Emas ke-50.\n\nStatus: *${attendText}*\n\nUcapan Doa: "${message.trim() || 'Selamat Ulang Tahun Pernikahan yang ke-50! Semoga terus bahagia & selalu dalam lindungan-Nya.'}"\n\nTerima kasih.`;

    const encodedText = encodeURIComponent(textTemplate);
    const whatsappUrl = `https://wa.me/628119930094?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="rsvp" className="py-20 px-6 bg-[#faebde]/20 relative">
      <div className="max-w-xl mx-auto">
        <div className="relative z-10 bg-white/80 backdrop-blur-md border border-[#faebde] rounded-3xl p-8 md:p-10 shadow-xl shadow-[#855300]/5 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-[#855300] mb-4">
            We would be honored by your presence
          </h2>
          
          <p className="font-sans text-sm md:text-base text-[#524435]/80 max-w-sm mx-auto mb-8 leading-relaxed">
            Please confirm your attendance by completing the RSVP form below. You can also send the confirmation directly via WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="text-left space-y-5">
            {/* Guest Name */}
            <div>
              <label className="block font-sans text-xs font-bold text-[#855300] uppercase tracking-wider mb-2">
                Nama Tamu (Guest Name)
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap Anda"
                className="w-full bg-white border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl px-4 py-3 text-sm text-[#211a12] outline-none transition-all"
              />
            </div>

            {/* Hubungan (Relation) */}
            <div>
              <label className="block font-sans text-xs font-bold text-[#855300] uppercase tracking-wider mb-2">
                Hubungan (Relation)
              </label>
              <select
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full bg-white border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl px-4 py-3 text-sm text-[#211a12] outline-none transition-all"
              >
                <option value="Keluarga">Keluarga (Family)</option>
                <option value="Sahabat">Sahabat (Best Friend)</option>
                <option value="Teman Kerja">Teman Kerja (Colleague)</option>
                <option value="Kerabat">Kerabat (Relative)</option>
                <option value="Tetangga">Tetangga (Neighbor)</option>
              </select>
            </div>

            {/* Attendance Cards */}
            <div>
              <label className="block font-sans text-xs font-bold text-[#855300] uppercase tracking-wider mb-2">
                Konfirmasi Kehadiran
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttendance('attending')}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer ${
                    attendance === 'attending'
                      ? 'border-[#855300] bg-[#faebde]/30 text-[#855300] font-bold shadow-sm'
                      : 'border-[#d8c3ae]/50 bg-white text-[#524435]/70 hover:border-[#d8c3ae]'
                  }`}
                >
                  <Users className="w-5 h-5 mb-1.5" />
                  <span className="text-xs">Hadir (Attending)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('not_attending')}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer ${
                    attendance === 'not_attending'
                      ? 'border-[#855300] bg-[#faebde]/30 text-[#855300] font-bold shadow-sm'
                      : 'border-[#d8c3ae]/50 bg-white text-[#524435]/70 hover:border-[#d8c3ae]'
                  }`}
                >
                  <AlertCircle className="w-5 h-5 mb-1.5" />
                  <span className="text-xs">Berhalangan (Absent)</span>
                </button>
              </div>
            </div>

            {/* Number of Guests (Only show if attending) */}
            {attendance === 'attending' && (
              <div className="animate-fade-in">
                <label className="block font-sans text-xs font-bold text-[#855300] uppercase tracking-wider mb-2">
                  Jumlah Tamu
                </label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-white border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl px-4 py-3 text-sm text-[#211a12] outline-none transition-all"
                >
                  <option value={1}>1 Orang (Just me)</option>
                  <option value={2}>2 Orang (Me & Companion)</option>
                  <option value={3}>3 Orang (Family)</option>
                  <option value={4}>4 Orang (Family)</option>
                </select>
              </div>
            )}

            {/* Wishes/Ucapan */}
            <div>
              <label className="block font-sans text-xs font-bold text-[#855300] uppercase tracking-wider mb-2">
                Ucapan & Doa (Wishes)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis ucapan selamat & doa restu Anda di sini..."
                rows={4}
                className="w-full bg-white border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl px-4 py-3 text-sm text-[#211a12] outline-none transition-all resize-none"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full bg-[#25D366] text-white py-3.5 px-6 rounded-full font-sans font-bold text-sm hover:bg-[#20ba56] active:scale-95 transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                RSVP via WhatsApp
              </button>
            </div>
          </form>

          {/* Toast / Status banner */}
          {submitted && (
            <div className="mt-6 p-3.5 bg-green-50 border border-green-200 rounded-xl text-green-800 text-xs flex items-center gap-2 justify-center animate-fade-in">
              <Check className="w-4 h-4 text-green-600 shrink-0" />
              <span>Terima kasih! RSVP Anda telah disimpan dalam daftar Ucapan.</span>
            </div>
          )}

          <p className="text-xs text-[#524435]/70 italic mt-6">
            Click the button above to confirm your attendance and leave a blessing message.
          </p>
        </div>
      </div>
    </section>
  );
}
