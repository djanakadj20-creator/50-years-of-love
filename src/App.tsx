import React, { useState, useEffect, useRef } from 'react';
import { Heart, Home, Calendar, MessageSquare, Sparkles, Volume2, VolumeX, ChevronUp } from 'lucide-react';
import { Wish } from './types';

// Importing custom components
import CoverOverlay from './components/CoverOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Story from './components/Story';
import EventDetails from './components/EventDetails';
import RSVP from './components/RSVP';
import Wishes from './components/Wishes';
import AdminDashboard from './components/AdminDashboard';

// Pre-seeded messages for the digital guestbook
const INITIAL_WISHES: Wish[] = [
  {
    id: 'wish-1',
    name: 'Keluarga Besar H. Wijaya',
    relation: 'Keluarga',
    message: 'Selamat atas Ulang Tahun Pernikahan Emas yang ke-50 untuk Om Djanaka dan Tante Ernarytha! Sungguh teladan kebersamaan, kesetiaan, dan cinta kasih sejati bagi kami semua. Semoga selalu dilimpahkan kesehatan, kebahagiaan, dan berkah melimpah bersama anak-cucu tercinta.',
    attendance: 'attending',
    timestamp: new Date('2026-07-01T10:30:00Z').toISOString(),
  },
  {
    id: 'wish-2',
    name: 'Amelia & Bram',
    relation: 'Sahabat',
    message: 'Happy Golden Wedding Anniversary! 50 tahun mengarungi samudra kehidupan bersama adalah pencapaian luar biasa. Terima kasih telah menunjukkan kepada dunia bahwa cinta sejati itu nyata. Semoga selalu bahagia bersama setiap hari!',
    attendance: 'attending',
    timestamp: new Date('2026-07-05T14:15:00Z').toISOString(),
  },
  {
    id: 'wish-3',
    name: 'Budi Santoso',
    relation: 'Teman Kerja',
    message: 'Selamat menyambut pernikahan emas, Pak Djanaka & Ibu! Doa kami yang terbaik agar dilancarkan acaranya dan senantiasa dikaruniai kesehatan prima serta kerukunan yang abadi.',
    attendance: 'attending',
    timestamp: new Date('2026-07-09T09:45:00Z').toISOString(),
  }
];

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [recipientName, setRecipientName] = useState('Tamu Undangan');
  const [activeSection, setActiveSection] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [currentView, setCurrentView] = useState<'invitation' | 'admin'>('invitation');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Extract recipient name from query parameter 'to'
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      // Decode and replace plus signs with spaces
      setRecipientName(toParam.replace(/\+/g, ' '));
    }
  }, []);

  // Sync Wishes from Local Storage, or seed initial ones if empty
  useEffect(() => {
    const storedWishes = localStorage.getItem('wedding_gold_wishes');
    if (storedWishes) {
      try {
        setWishes(JSON.parse(storedWishes));
      } catch (err) {
        setWishes(INITIAL_WISHES);
      }
    } else {
      localStorage.setItem('wedding_gold_wishes', JSON.stringify(INITIAL_WISHES));
      setWishes(INITIAL_WISHES);
    }
  }, []);

  // Dynamic active section observer on scroll
  useEffect(() => {
    if (!isOpened) return;

    const handleScroll = () => {
      const sections = ['home', 'story', 'event', 'rsvp', 'wishes'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Scroll to Top visibility
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpened]);

  // Handle open invitation
  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsPlaying(true);
    
    // Play background music
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Handle standard browser blockages
        setIsPlaying(false);
      });
    }
  };

  // Toggle audio play/pause
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Smooth scroll to a section
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Handle adding a new wish
  const handleAddWish = (newWishData: Omit<Wish, 'id' | 'timestamp'>) => {
    const newWish: Wish = {
      ...newWishData,
      id: `wish-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem('wedding_gold_wishes', JSON.stringify(updatedWishes));
  };

  // Handle deleting a wish (Moderation)
  const handleDeleteWish = (id: string) => {
    const updatedWishes = wishes.filter(wish => wish.id !== id);
    setWishes(updatedWishes);
    localStorage.setItem('wedding_gold_wishes', JSON.stringify(updatedWishes));
  };

  // Handle toggling wish visibility (Show/Hide)
  const handleToggleVisibility = (id: string) => {
    const updatedWishes = wishes.map(wish => 
      wish.id === id ? { ...wish, hidden: !wish.hidden } : wish
    );
    setWishes(updatedWishes);
    localStorage.setItem('wedding_gold_wishes', JSON.stringify(updatedWishes));
  };

  // Handle resetting wishes to pre-seeded list
  const handleResetWishes = () => {
    setWishes(INITIAL_WISHES);
    localStorage.setItem('wedding_gold_wishes', JSON.stringify(INITIAL_WISHES));
  };

  return (
    <>
      {/* Background Audio (always mounted to prevent unmounting/play state loss) */}
      <audio 
        ref={audioRef}
        src="/romantic_song.mp3" 
        loop 
      />

      {currentView === 'admin' ? (
        <AdminDashboard 
          wishes={wishes}
          onToggleVisibility={handleToggleVisibility}
          onDeleteWish={handleDeleteWish}
          onResetWishes={handleResetWishes}
          onClose={() => setCurrentView('invitation')}
        />
      ) : !isOpened ? (
        <CoverOverlay recipientName={recipientName} onOpen={handleOpenInvitation} />
      ) : (
        <div className="min-h-screen bg-[#fff8f4] text-[#211a12] pb-24 md:pb-0 relative">
          {/* Header Navigation */}
          <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

          {/* Main Content Layout */}
          <main className="pt-16">
            {/* Hero Banner Section */}
            <Hero />

            {/* Countdown Segment */}
            <Countdown />

            {/* Narrative / Story Segment */}
            <Story />

            {/* Schedule & Event Segment */}
            <EventDetails />

            {/* Guest registry RSVP form */}
            <RSVP onRSVPSubmit={handleAddWish} recipientName={recipientName} />

            {/* Guestbook Greetings wall */}
            <Wishes 
              wishes={wishes} 
              onAdminAccess={() => setCurrentView('admin')} 
            />
          </main>

          {/* Footer Branding Area */}
          <footer className="bg-[#2b1f1a]/95 backdrop-blur-sm w-full py-12 px-6 flex flex-col items-center text-center gap-4 relative z-20">
            <p className="text-white/95 font-serif text-lg tracking-wide">
              Thank you for your love and prayers.
            </p>
            <p className="text-white/70 text-sm font-sans max-w-xs leading-relaxed italic">
              We look forward to celebrating this special moment with you.
            </p>
            <div className="text-[#ffb95f] pt-4 animate-bounce">
              <Heart className="w-5 h-5 fill-[#ffb95f]" />
            </div>
            
            <p className="text-white/50 text-[11px] font-sans tracking-widest uppercase pt-4 border-t border-white/10 w-48 mt-4">
              © 2026 Wedding Anniversary
            </p>
            <p className="text-white/30 text-[10px] font-sans">
              Digital Invitation by Heritage
            </p>
          </footer>

          {/* Bottom Navigation for Mobile devices */}
          <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-3 bg-white/95 backdrop-blur-md border-t border-[#855300]/10 shadow-[0_-4px_20px_rgba(133,83,0,0.08)] md:hidden rounded-t-2xl">
            <button 
              onClick={() => scrollToSection('home')}
              className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all duration-200 cursor-pointer ${
                activeSection === 'home' 
                  ? 'text-[#855300] bg-[#faebde]/50 rounded-2xl font-bold' 
                  : 'text-[#524435]/60'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] tracking-wide font-semibold mt-1">Home</span>
            </button>

            <button 
              onClick={() => scrollToSection('story')}
              className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all duration-200 cursor-pointer ${
                activeSection === 'story' 
                  ? 'text-[#855300] bg-[#faebde]/50 rounded-2xl font-bold' 
                  : 'text-[#524435]/60'
              }`}
            >
              <Heart className={`w-5 h-5 ${activeSection === 'story' ? 'fill-[#855300]' : ''}`} />
              <span className="text-[10px] tracking-wide font-semibold mt-1">Story</span>
            </button>

            <button 
              onClick={() => scrollToSection('event')}
              className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all duration-200 cursor-pointer ${
                activeSection === 'event' 
                  ? 'text-[#855300] bg-[#faebde]/50 rounded-2xl font-bold' 
                  : 'text-[#524435]/60'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-[10px] tracking-wide font-semibold mt-1">Event</span>
            </button>

            <button 
              onClick={() => scrollToSection('rsvp')}
              className={`flex flex-col items-center justify-center px-4 py-1.5 transition-all duration-200 cursor-pointer ${
                activeSection === 'rsvp' 
                  ? 'text-[#855300] bg-[#faebde]/50 rounded-2xl font-bold' 
                  : 'text-[#524435]/60'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[10px] tracking-wide font-semibold mt-1">RSVP</span>
            </button>
          </nav>

          {/* Floating Audio controller */}
          <button
            onClick={toggleAudio}
            className="fixed bottom-24 right-6 z-50 p-3.5 bg-white border border-[#faebde] rounded-full shadow-lg text-[#855300] hover:scale-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
            title={isPlaying ? 'Mute Music' : 'Play Music'}
          >
            {isPlaying ? (
              <Volume2 className="w-5 h-5 animate-pulse" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>

          {/* Floating Scroll-to-Top Button */}
          {showScrollTop && (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-40 right-6 z-48 p-3 bg-[#855300]/90 text-white rounded-full shadow-lg hover:bg-[#855300] active:scale-95 transition-all cursor-pointer flex items-center justify-center"
              title="Scroll to Top"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
