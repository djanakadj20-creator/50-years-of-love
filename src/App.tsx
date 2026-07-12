import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Home, BookOpen, Calendar, MessageSquare, Heart, Sparkles } from 'lucide-react';

import Cover from './components/Cover';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Story from './components/Story';
import EventDetails from './components/EventDetails';
import RSVP from './components/RSVP';
import Wishes from './components/Wishes';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(true);
  const [guestName, setGuestName] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [isMusicTriggered, setIsMusicTriggered] = useState(false);

  // Retrieve guest name from URL parameters on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to') || params.get('guest') || params.get('nama') || '';
    setGuestName(to);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sections = ['home', 'countdown', 'story', 'event', 'rsvp', 'wishes'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180; // offset for nav header
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenInvitation = () => {
    setIsCoverOpen(false);
    setIsMusicTriggered(true);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Nav item list for mobile and desktop
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'story', label: 'Story', icon: BookOpen },
    { id: 'event', label: 'Event', icon: Calendar },
    { id: 'rsvp', label: 'RSVP', icon: MessageSquare },
    { id: 'wishes', label: 'Wishes', icon: Sparkles },
  ];

  return (
    <div className="parchment-bg min-h-screen text-brand-on-surface antialiased font-sans pb-20 md:pb-0 select-none">
      <AnimatePresence>
        {isCoverOpen ? (
          <Cover key="cover" guestName={guestName} onOpen={handleOpenInvitation} />
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full flex flex-col"
          >
            {/* Top Navigation Bar (Desktop) */}
            <header className="bg-brand-parchment/80 backdrop-blur-md border-b border-brand-primary/10 flex justify-between items-center px-6 md:px-12 h-16 w-full z-30 fixed top-0 left-0">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollToSection('home')}>
                <Heart size={20} className="fill-brand-gold text-brand-primary animate-pulse" />
                <span className="font-serif text-lg md:text-xl font-bold text-brand-primary">
                  50 Years of Love
                </span>
              </div>
              
              {/* Desktop links */}
              <div className="hidden md:flex gap-8">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id || (item.id === 'home' && activeSection === 'countdown');
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleScrollToSection(item.id)}
                      className={`text-sm font-semibold tracking-wider uppercase border-b-2 py-1 transition-all cursor-pointer ${
                        isActive 
                          ? 'text-brand-primary border-brand-primary font-bold' 
                          : 'text-brand-secondary border-transparent hover:text-brand-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Decorative Icon */}
              <div className="md:hidden">
                <Menu size={22} className="text-brand-primary" />
              </div>
            </header>

            {/* Main Sections */}
            <main className="w-full pt-16 flex-grow">
              <Hero guestName={guestName} />
              <Countdown />
              <Story />
              <EventDetails />
              <RSVP />
              <Wishes />
            </main>

            {/* Footer */}
            <footer className="bg-brand-on-surface w-full py-16 px-6 flex flex-col items-center text-center gap-5 relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-[0.03] bg-repeat pointer-events-none select-none"
                style={{ 
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUtFhT9ydHxyM6pi-3nC3yDfSVx9gffk6DeobsMu5j9oDTufabvnr-QlUDdOztnqtZDasTvEZZdNJD8VgaPxQtnBGoWbMO3yfWzI8vIDzUyRf-pJzjB3uvAX8GaHS0K__LMKxyoNHPQFzxPFrGiCrzMEcdb9axiR4O0XgO6XAy6peZPrrEcwd0SUplNTTonWDdpWxAr-uKlCrVdr8mGJv4WdYRghJGDhzZkFpR22Fsk4MxcTB1Xlx_')` 
                }}
              />
              <p className="text-brand-surface-low text-base font-serif leading-relaxed max-w-sm">
                "Thank you for your love and prayers.<br />We look forward to celebrating this special moment with you."
              </p>
              
              <div className="text-brand-lightgold pt-2 animate-bounce">
                <Heart size={20} className="fill-brand-gold text-brand-gold" />
              </div>

              <div className="space-y-1">
                <p className="text-brand-outline text-xs md:text-sm tracking-wide font-medium">
                  © 2026 Djanaka &amp; Ernarytha Wedding Anniversary
                </p>
                <p className="text-brand-outline/60 text-[10px] tracking-widest uppercase">
                  Digital Invitation by Heritage
                </p>
              </div>
            </footer>

            {/* Mobile Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center h-20 pb-safe px-3 bg-brand-surface-container shadow-[0_-4px_16px_rgba(133,83,0,0.06)] md:hidden rounded-t-2xl border-t border-brand-primary/5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id || (item.id === 'home' && activeSection === 'countdown');
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollToSection(item.id)}
                    className={`flex flex-col items-center justify-center transition-all duration-300 py-1.5 px-3 rounded-full cursor-pointer ${
                      isActive 
                        ? 'text-brand-primary bg-brand-lightgold/20 font-bold scale-105' 
                        : 'text-brand-secondary hover:text-brand-primary'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'} />
                    <span className="font-sans text-[10px] mt-1 font-semibold tracking-wider">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Background Music Player Floater */}
            <MusicPlayer autoPlayTriggered={isMusicTriggered} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
