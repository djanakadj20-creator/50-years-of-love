import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  autoPlayTriggered: boolean;
}

export default function MusicPlayer({ autoPlayTriggered }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio
  useEffect(() => {
    // Elegant mellow track: SoundHelix Song 8 is extremely peaceful and fits the wedding mood perfectly.
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Trigger play when cover screen is opened
  useEffect(() => {
    if (autoPlayTriggered && audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log('Autoplay blocked by browser. Guest will need to manually click music player.', err);
        });
    }
  }, [autoPlayTriggered]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error(err);
        });
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className="relative w-12 h-12 rounded-full gold-button-gradient shadow-lg flex items-center justify-center text-brand-parchment focus:outline-none cursor-pointer group"
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {/* Spinning Outer Ring */}
        {isPlaying && (
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-brand-parchment/40 pointer-events-none scale-110"
          />
        )}

        {isPlaying ? (
          <Volume2 size={18} className="animate-pulse" />
        ) : (
          <VolumeX size={18} />
        )}

        {/* Mini Soundwave Equalizer Visualization */}
        {isPlaying && (
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-end gap-[2px] h-3 px-1.5 py-0.5 rounded-full bg-brand-primary/80 backdrop-blur-xs">
            <motion.div 
              animate={{ height: [4, 10, 4] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
              className="w-[2px] bg-brand-parchment" 
            />
            <motion.div 
              animate={{ height: [6, 12, 6] }}
              transition={{ repeat: Infinity, duration: 0.4, ease: 'easeInOut' }}
              className="w-[2px] bg-brand-parchment" 
            />
            <motion.div 
              animate={{ height: [3, 8, 3] }}
              transition={{ repeat: Infinity, duration: 0.5, ease: 'easeInOut' }}
              className="w-[2px] bg-brand-parchment" 
            />
          </div>
        )}
      </motion.button>
    </div>
  );
}
