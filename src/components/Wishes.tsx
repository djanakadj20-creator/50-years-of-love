import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Send, User, MessageCircle, Filter, Sparkles, Smile } from 'lucide-react';
import { Wish } from '../types';
import { INITIAL_WISHES } from '../data';

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Umum');
  const [message, setMessage] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [likedWishes, setLikedWishes] = useState<string[]>([]);
  const [formError, setFormError] = useState('');

  // Load from LocalStorage or fallback to INITIAL_WISHES
  useEffect(() => {
    const savedWishes = localStorage.getItem('anniversary_wishes');
    if (savedWishes) {
      try {
        setWishes(JSON.parse(savedWishes));
      } catch (e) {
        setWishes(INITIAL_WISHES);
      }
    } else {
      setWishes(INITIAL_WISHES);
      localStorage.setItem('anniversary_wishes', JSON.stringify(INITIAL_WISHES));
    }

    const savedLikes = localStorage.getItem('anniversary_liked_wishes');
    if (savedLikes) {
      try {
        setLikedWishes(JSON.parse(savedLikes));
      } catch (e) {}
    }
  }, []);

  // Save to LocalStorage helper
  const saveWishesToStorage = (updatedWishes: Wish[]) => {
    setWishes(updatedWishes);
    localStorage.setItem('anniversary_wishes', JSON.stringify(updatedWishes));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError('Harap isi Nama dan Pesan ucapan Anda.');
      setTimeout(() => setFormError(''), 3000);
      return;
    }

    const now = new Date();
    const dateOptions: Intl.DateTimeFormatOptions = { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    };
    const timeOptions: Intl.DateTimeFormatOptions = { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    };
    
    const formattedDate = `${now.toLocaleDateString('en-GB', dateOptions)}, ${now.toLocaleTimeString('en-GB', timeOptions)}`;

    const newWish: Wish = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      relation: relation,
      message: message.trim(),
      timestamp: formattedDate,
      likes: 0,
    };

    const updated = [newWish, ...wishes];
    saveWishesToStorage(updated);
    
    // Reset form
    setName('');
    setMessage('');
    setRelation('Umum');
    setFormError('');
  };

  const handleLike = (id: string) => {
    let newLiked = [...likedWishes];
    const updatedWishes = wishes.map((wish) => {
      if (wish.id === id) {
        const isAlreadyLiked = likedWishes.includes(id);
        if (isAlreadyLiked) {
          newLiked = newLiked.filter((item) => item !== id);
          return { ...wish, likes: Math.max(0, wish.likes - 1) };
        } else {
          newLiked.push(id);
          return { ...wish, likes: wish.likes + 1 };
        }
      }
      return wish;
    });

    setLikedWishes(newLiked);
    localStorage.setItem('anniversary_liked_wishes', JSON.stringify(newLiked));
    saveWishesToStorage(updatedWishes);
  };

  const handleDelete = (id: string) => {
    const filtered = wishes.filter(wish => wish.id !== id);
    saveWishesToStorage(filtered);
  };

  const relationsOptions = ['Keluarga', 'Sahabat Karib', 'Tetangga', 'Rekan Kerja', 'Umum'];
  const filters = ['Semua', 'Keluarga', 'Sahabat Karib', 'Tetangga', 'Rekan Kerja', 'Umum'];

  const filteredWishes = wishes.filter((wish) => {
    if (activeFilter === 'Semua') return true;
    return wish.relation.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <section id="wishes" className="py-24 px-6 bg-brand-surface-low relative">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="font-sans text-xs md:text-sm font-semibold text-brand-primary tracking-[0.2em] uppercase">
            KOTAK UCAPAN &amp; DOA
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-primary font-medium">Warm Wishes</h2>
          <div className="w-16 h-[2px] bg-brand-gold/50 mx-auto"></div>
          <p className="text-sm md:text-base text-brand-secondary max-w-md mx-auto">
            Berikan ucapan selamat, doa terbaik, atau kenangan indah Anda untuk Bapak Djanaka &amp; Ibu Ernarytha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Column - Width 5/12 */}
          <div className="lg:col-span-5 bg-brand-parchment border border-brand-primary/15 rounded-2xl p-6 shadow-sm space-y-5 sticky top-24">
            <h3 className="font-serif text-lg font-bold text-brand-primary flex items-center gap-2">
              <Smile size={18} className="text-brand-gold" />
              Kirim Ucapan Anda
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Guest Name */}
              <div className="space-y-1.5">
                <label htmlFor="wish-name" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
                  <User size={13} className="text-brand-gold" />
                  Nama Anda
                </label>
                <input 
                  id="wish-name"
                  type="text" 
                  placeholder="Contoh: Anita Larasati"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-surface-low border border-brand-outline/20 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-2.5 text-sm text-brand-on-surface outline-none transition-all"
                />
              </div>

              {/* Relation with Couple */}
              <div className="space-y-1.5">
                <label htmlFor="wish-relation" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
                  <Sparkles size={13} className="text-brand-gold" />
                  Hubungan / Kategori
                </label>
                <select 
                  id="wish-relation"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  className="w-full bg-brand-surface-low border border-brand-outline/20 focus:border-brand-primary rounded-xl px-4 py-2.5 text-sm text-brand-on-surface outline-none cursor-pointer"
                >
                  {relationsOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="wish-msg" className="text-xs font-bold font-sans uppercase tracking-wider text-brand-on-surface flex items-center gap-1.5">
                  <MessageCircle size={13} className="text-brand-gold" />
                  Ucapan &amp; Doa
                </label>
                <textarea 
                  id="wish-msg"
                  placeholder="Tulis ucapan selamat & doa restu di sini..."
                  value={message}
                  rows={4}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-brand-surface-low border border-brand-outline/20 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary rounded-xl px-4 py-2.5 text-sm text-brand-on-surface outline-none transition-all resize-none"
                />
              </div>

              {formError && (
                <div className="text-red-500 text-xs font-medium flex items-center gap-1">
                  <span>⚠️</span> {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full gold-button-gradient text-brand-parchment font-sans font-bold uppercase text-xs tracking-wider py-3.5 px-6 rounded-full flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-98 transition-all cursor-pointer"
              >
                <Send size={14} />
                Kirim Ucapan
              </button>
            </form>
          </div>

          {/* Messages Column - Width 7/12 */}
          <div className="lg:col-span-7 space-y-6">
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 pb-2 overflow-x-auto no-scrollbar scroll-smooth">
              <span className="text-xs font-bold text-brand-secondary uppercase flex items-center gap-1 shrink-0">
                <Filter size={12} />
                Filter:
              </span>
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-colors shrink-0 cursor-pointer ${
                    activeFilter === f
                      ? 'bg-brand-primary text-brand-parchment'
                      : 'bg-brand-parchment hover:bg-brand-surface-high text-brand-secondary border border-brand-outline/20'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Wishes Scrollable List Container */}
            <div className="space-y-4 max-h-[560px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence initial={false}>
                {filteredWishes.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 text-center bg-brand-parchment/60 rounded-2xl border border-dashed border-brand-outline/30"
                  >
                    <p className="text-sm text-brand-secondary italic">Belum ada ucapan untuk kategori ini.</p>
                  </motion.div>
                ) : (
                  filteredWishes.map((wish) => {
                    const isLiked = likedWishes.includes(wish.id);
                    return (
                      <motion.div
                        key={wish.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="bg-brand-parchment border border-brand-primary/10 rounded-2xl p-5 text-left relative shadow-sm hover:shadow-md hover:border-brand-primary/20 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          {/* Card Header */}
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h4 className="font-serif text-base font-bold text-brand-primary">{wish.name}</h4>
                              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-brand-primary/10 text-brand-primary">
                                {wish.relation}
                              </span>
                            </div>
                            <span className="text-[10px] text-brand-outline font-medium tracking-wide">
                              {wish.timestamp}
                            </span>
                          </div>

                          {/* Message Body */}
                          <p className="text-sm text-brand-on-surface leading-relaxed italic whitespace-pre-wrap">
                            "{wish.message}"
                          </p>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="flex justify-between items-center mt-4 pt-3 border-t border-brand-primary/5">
                          <button
                            onClick={() => handleLike(wish.id)}
                            className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                              isLiked
                                ? 'bg-red-500/10 border-red-500/20 text-red-500 font-bold'
                                : 'bg-brand-surface-low border-brand-outline/15 text-brand-secondary hover:text-red-500 hover:border-red-500/30'
                            }`}
                          >
                            <Heart size={13} className={isLiked ? 'fill-red-500 text-red-500' : ''} />
                            <span>{wish.likes} Likes</span>
                          </button>

                          {/* Allow deleting test wishes if they aren't initials (or enable all for demo convenience) */}
                          <button 
                            onClick={() => handleDelete(wish.id)}
                            className="text-[10px] text-brand-outline hover:text-red-500 transition-colors cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
