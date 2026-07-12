import React from 'react';
import { Menu, Heart } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'event', label: 'Event' },
    { id: 'rsvp', label: 'RSVP' },
    { id: 'wishes', label: 'Wishes' },
  ];

  return (
    <header className="bg-[#fff8f4]/90 backdrop-blur-md border-b border-[#d8c3ae]/30 flex justify-between items-center px-6 md:px-12 h-16 w-full z-50 fixed top-0 left-0 shadow-sm">
      <div className="flex items-center gap-2">
        <Heart className="w-5 h-5 text-[#855300] fill-[#855300]/20 animate-pulse" />
        <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#855300]">
          50 Years of Love
        </span>
      </div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`font-sans text-[15px] font-medium tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
              activeSection === item.id
                ? 'text-[#855300] border-[#855300] font-bold'
                : 'text-[#524435]/70 border-transparent hover:text-[#855300] hover:border-[#855300]/30'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="md:hidden flex items-center">
        <Menu className="w-6 h-6 text-[#855300]" />
      </div>
    </header>
  );
}
