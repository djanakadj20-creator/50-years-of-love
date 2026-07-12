import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { EVENT_DETAILS } from '../data';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false,
  });

  useEffect(() => {
    const targetDate = new Date(EVENT_DETAILS.couple.targetDate).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isOver: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="py-20 px-6 text-center relative overflow-hidden bg-brand-parchment">
      {/* Decorative center accent */}
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="font-serif text-2xl md:text-3xl text-brand-primary font-medium">
          Countdown to Our Special Day
        </h2>
        
        <div className="flex justify-center items-center gap-4 py-2">
          <div className="w-16 h-[1px] bg-brand-outline/30"></div>
          <Heart size={14} className="fill-brand-gold text-brand-gold animate-pulse" />
          <div className="w-16 h-[1px] bg-brand-outline/30"></div>
        </div>

        {timeLeft.isOver ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-2xl bg-brand-surface-high border border-brand-primary/10 max-w-md mx-auto"
          >
            <p className="font-serif text-xl font-bold text-brand-primary mb-2">Hari Istimewa Telah Tiba!</p>
            <p className="text-sm text-brand-secondary">Selamat merayakan 50 tahun pernikahan emas Bapak Djanaka &amp; Ibu Ernarytha!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto pt-4">
            {timeBlocks.map((block, idx) => (
              <motion.div 
                key={block.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-brand-surface-low border border-brand-primary/10 rounded-xl p-4 shadow-sm hover:border-brand-primary/30 transition-all group"
              >
                <span className="block font-serif text-3xl md:text-4xl text-brand-primary font-bold tracking-tight group-hover:scale-105 transition-transform">
                  {String(block.value).padStart(2, '0')}
                </span>
                <span className="font-sans text-xs md:text-sm text-brand-secondary font-medium uppercase tracking-widest mt-1 block">
                  {block.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
