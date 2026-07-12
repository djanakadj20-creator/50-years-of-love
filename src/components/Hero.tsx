import { motion } from 'motion/react';
import { ChevronDown, Heart } from 'lucide-react';
import { EVENT_DETAILS } from '../data';

interface HeroProps {
  guestName: string;
}

export default function Hero({ guestName }: HeroProps) {
  const { couple } = EVENT_DETAILS;

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-16"
    >
      {/* Megamendung Batik Decor - Top Left */}
      <div 
        className="absolute top-0 left-0 w-[180px] h-[180px] md:w-[260px] md:h-[260px] bg-no-repeat bg-contain pointer-events-none opacity-40 md:opacity-75 z-10 select-none origin-top-left"
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCIASeD0ULu7FqJ_iC7km7ytA038e5Eaa90tx3tEuNcgz6aZ3EqQadpevoROesD0k9X8jO3NKm8tklYa3rkvIO36lHePe1KdkphtoHP4OMVVn80JLALyw8GfXm-i1Jl41pPQKbGUxAE365SJJ36LWB2DSW2tWmoqoPtD_UlBZ2YJtxckYsvgi16_S-D5aMuZUvwiDCI7Qyli66Hg3lbr-pnkw-JcO-78MX7pyNJS6I5-f6GfBen-aCo')`,
          transform: 'scale(1.2)'
        }}
        aria-hidden="true"
      />

      {/* Traditional Floral Batik Decor - Bottom Right */}
      <div 
        className="absolute bottom-0 right-0 w-[180px] h-[180px] md:w-[260px] md:h-[260px] bg-no-repeat bg-contain pointer-events-none opacity-40 md:opacity-75 z-10 select-none origin-bottom-right"
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBxqJRVps5mgvjGokbCXK1zRVr6y6PbfCnstdAew3vjTonfRBzAkfT3Xlsvi6vfltrzGCfcuxGpis_7-OPDEMxlKNMxOX-pqw93i0qerlgHOd_x9ml9JV4dqJ50oYCNiti5tF4ZqXRn5-uPyOzz6POnI3RGGh39c1BRNkPIt6uCjAyoBHoha65IvM7ZGzznNsw3wbjTk-4iqM5gIPFjYq9ksGfc8GXgf4WYMWZel3EoNouPm_84mW5t')`,
          transform: 'scale(1.2)'
        }}
        aria-hidden="true"
      />

      {/* Hero Content Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-20 space-y-6 max-w-xl mx-auto py-12 flex flex-col items-center"
      >
        <span className="font-sans text-xs md:text-sm font-semibold text-brand-primary tracking-[0.25em] uppercase">
          Wedding Anniversary
        </span>

        {/* 50 Years Big Logo */}
        <div className="relative inline-block my-4">
          <motion.h1 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
            className="font-serif text-[100px] md:text-[130px] leading-none font-bold gold-gradient-text"
          >
            {couple.anniversaryYears}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="font-serif text-lg md:text-xl absolute bottom-1 right-2 text-brand-primary italic font-medium"
          >
            years
          </motion.p>
        </div>

        {/* Guest Personalized Greeting if present */}
        {guestName && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-brand-surface-low/60 backdrop-blur-sm border border-brand-primary/10 rounded-xl px-5 py-3 max-w-sm"
          >
            <p className="text-xs text-brand-secondary uppercase tracking-widest mb-1">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
            <p className="font-serif text-lg font-bold text-brand-primary">{guestName}</p>
          </motion.div>
        )}

        {/* Date line */}
        <div className="w-full max-w-xs py-2 border-y border-brand-outline/25">
          <p className="font-sans text-xs md:text-sm font-medium text-brand-on-surface tracking-widest uppercase">
            1976 | 8 AUGUST | 2026
          </p>
        </div>

        {/* Welcome Text */}
        <div className="space-y-3 pt-4">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-primary font-medium tracking-wide">
            Wilujeng Sumping
          </h2>
          <p className="italic text-brand-secondary text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Dalam Acara Peringatan &amp; Syukuran<br />
            Ulang Tahun Pernikahan yang ke-50
          </p>
        </div>

        {/* Couple names */}
        <div className="pt-6 space-y-2 flex flex-col items-center">
          <h3 className="font-serif text-2xl md:text-3xl text-brand-primary font-bold tracking-wide">
            {couple.husband}
          </h3>
          <div className="flex items-center gap-2 text-brand-secondary">
            <span className="h-[1px] w-8 bg-brand-outline/30"></span>
            <Heart size={14} className="fill-brand-gold text-brand-gold" />
            <span className="h-[1px] w-8 bg-brand-outline/30"></span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl text-brand-primary font-bold tracking-wide">
            {couple.wife}
          </h3>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="pt-12 cursor-pointer flex flex-col items-center gap-1"
          onClick={() => {
            const el = document.getElementById('countdown');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-xs text-brand-secondary uppercase tracking-widest">Gulir ke bawah</span>
          <ChevronDown size={20} className="text-brand-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
