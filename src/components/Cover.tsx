import { motion } from 'motion/react';
import { MailOpen, Heart, Music } from 'lucide-react';
import { EVENT_DETAILS } from '../data';

interface CoverProps {
  key?: string;
  guestName: string;
  onOpen: () => void;
}

export default function Cover({ guestName, onOpen }: CoverProps) {
  const { couple } = EVENT_DETAILS;

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100vh' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center text-center px-6 parchment-bg overflow-hidden"
    >
      {/* Decorative corner batiks */}
      <div 
        className="absolute top-0 left-0 w-[180px] h-[180px] md:w-[240px] md:h-[240px] bg-no-repeat bg-contain pointer-events-none opacity-40 md:opacity-80 select-none origin-top-left"
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCIASeD0ULu7FqJ_iC7km7ytA038e5Eaa90tx3tEuNcgz6aZ3EqQadpevoROesD0k9X8jO3NKm8tklYa3rkvIO36lHePe1KdkphtoHP4OMVVn80JLALyw8GfXm-i1Jl41pPQKbGUxAE365SJJ36LWB2DSW2tWmoqoPtD_UlBZ2YJtxckYsvgi16_S-D5aMuZUvwiDCI7Qyli66Hg3lbr-pnkw-JcO-78MX7pyNJS6I5-f6GfBen-aCo')`,
          transform: 'scale(1.15)'
        }}
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 right-0 w-[180px] h-[180px] md:w-[240px] md:h-[240px] bg-no-repeat bg-contain pointer-events-none opacity-40 md:opacity-80 select-none origin-bottom-right"
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBxqJRVps5mgvjGokbCXK1zRVr6y6PbfCnstdAew3vjTonfRBzAkfT3Xlsvi6vfltrzGCfcuxGpis_7-OPDEMxlKNMxOX-pqw93i0qerlgHOd_x9ml9JV4dqJ50oYCNiti5tF4ZqXRn5-uPyOzz6POnI3RGGh39c1BRNkPIt6uCjAyoBHoha65IvM7ZGzznNsw3wbjTk-4iqM5gIPFjYq9ksGfc8GXgf4WYMWZel3EoNouPm_84mW5t')`,
          transform: 'scale(1.15)'
        }}
        aria-hidden="true"
      />

      <div className="relative z-20 space-y-8 max-w-lg mx-auto flex flex-col items-center">
        {/* Label */}
        <div className="space-y-1">
          <p className="font-sans text-xs md:text-sm font-semibold text-brand-primary tracking-[0.25em] uppercase">
            The Wedding Anniversary of
          </p>
        </div>

        {/* Big Names */}
        <div className="space-y-2">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-primary tracking-wide">
            {couple.husband}
          </h1>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-brand-outline/30"></span>
            <Heart size={16} className="fill-brand-gold text-brand-gold animate-bounce" />
            <span className="h-[1px] w-12 bg-brand-outline/30"></span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-primary tracking-wide">
            {couple.wife}
          </h1>
        </div>

        {/* Big 50 Years badge */}
        <div className="py-2 px-6 bg-brand-primary/5 border border-brand-primary/10 rounded-full flex items-center gap-2">
          <span className="font-serif text-2xl font-bold gold-gradient-text">50 Years</span>
          <span className="text-xs text-brand-secondary font-sans uppercase tracking-widest font-medium">Golden Jubilee</span>
        </div>

        {/* Guest box */}
        <div className="bg-brand-surface-low border border-brand-primary/15 rounded-2xl p-5 w-full max-w-sm shadow-sm space-y-3">
          <p className="font-sans text-xs text-brand-secondary uppercase tracking-widest font-bold">
            Kepada Yth. Bapak/Ibu/Saudara/i:
          </p>
          <p className="font-serif text-xl font-bold text-brand-primary">
            {guestName || 'Tamu Undangan Istimewa'}
          </p>
          <p className="font-sans text-[11px] text-brand-secondary leading-relaxed">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk merayakan kebahagiaan kami.
          </p>
        </div>

        {/* Open Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="gold-button-gradient text-brand-parchment font-sans font-bold uppercase tracking-widest text-xs py-4 px-8 rounded-full flex items-center gap-2.5 shadow-lg shadow-brand-primary/15 hover:shadow-xl transition-all cursor-pointer"
        >
          <MailOpen size={16} />
          Buka Undangan
        </motion.button>

        <div className="flex items-center gap-1.5 text-[10px] text-brand-outline uppercase tracking-wider">
          <Music size={10} />
          <span>With Instrumental Music</span>
        </div>
      </div>
    </motion.div>
  );
}
