import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Heart, Star, Sparkles, Users } from 'lucide-react';

export default function Story() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const milestones = [
    {
      year: '1976',
      title: 'Awal Pertemuan & Pernikahan',
      description: 'Di bawah indahnya kota Bandung, dua insan mengikrarkan janji suci pernikahan pada 8 Agustus 1976. Dengan niat yang luhur dan restu dari kedua keluarga besar, mereka memulai perjalanan hidup bersama.',
      icon: Heart,
    },
    {
      year: '1986',
      title: 'Satu Dekade & Buah Hati',
      description: 'Dikaruniai anak-anak yang berbakti, mengisi hari-hari awal dengan tawa, tangis, serta petualangan membesarkan buah hati tercinta dalam suasana penuh kehangatan dan kesederhanaan.',
      icon: Users,
    },
    {
      year: '2001',
      title: 'Pernikahan Perak (25 Tahun)',
      description: 'Merayakan seperempat abad kebersamaan. Melewati rintangan, suka, dan duka secara berdampingan. Menjadi pilar kekuatan satu sama lain, mengokohkan pondasi keluarga yang harmonis.',
      icon: Star,
    },
    {
      year: '2016',
      title: 'Kehadiran Cucu & Kedamaian',
      description: 'Memasuki masa pensiun dengan penuh rasa syukur. Rumah kembali diramaikan oleh canda tawa para cucu tercinta yang menjadi penyejuk hati dan kebanggaan kakek-nenek.',
      icon: Sparkles,
    },
    {
      year: '2026',
      title: 'Pernikahan Emas (50 Tahun)',
      description: 'Lima puluh tahun kesetiaan tanpa pamrih. Perjalanan emas yang membuktikan bahwa cinta sejati melampaui waktu dan usia. Bersama merayakan berkah cinta yang abadi.',
      icon: Calendar,
    },
  ];

  const ActiveIcon = milestones[activeTab].icon;

  return (
    <section id="story" className="py-24 px-6 bg-brand-parchment relative">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Photo with ornate frames */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 relative"
        >
          {/* Main frame container */}
          <div className="frame-ornament max-w-md mx-auto">
            <img 
              className="w-full aspect-[4/5] object-cover rounded-sm shadow-md transition-all hover:scale-[1.01]" 
              alt="Djanaka and Ernarytha 50th anniversary portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9uIh96bHtxpH3mINMT_j2OHLkiYHsjxbIbjBYCn_38owuGYq1y4cte_rsZrFInQS72JbRIu6xbJ1wyqXQGND6hqs_fA-rv1nA9f8OKi7c8SRiYbjil1tf6-K3cY68WyxiUPvQxsX3URZafVTGeCdaFWrDDuUY-4B83nIHPOMxyV9-DeniBtV8TrmBi4xxHc2syW_YWz9pmYvxkB5e7S1D2AFQ7jNB9SSUQSS5UwalIxQE4ZlCZvW"
            />
          </div>

          {/* Decorative Batik Overlay Badge */}
          <div 
            className="absolute -bottom-8 -right-4 w-[110px] h-[110px] md:w-[130px] md:h-[130px] bg-no-repeat bg-contain pointer-events-none drop-shadow-md z-10 select-none animate-pulse"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGLqJmqmAHkfCPyCsJWRVV32hVTfG6I_HMmFBdWsRFqoUsdO0HiKDqwfD9I5uD54bGTcNQ4YNELGmvF2YSuWzBdKy_s-BUMOyePZUnqN1tISsvhDAr_QDJvPtk09EmQT5BkPROztwM94kS93PYdOLaWe-3dUueha7Yr7TRNAWQBBbJGY7KgUc4XJtREm80camjH08Fz8vVC0UL895ywEX7feWg7YOfQylnWRuuLjLwtE2H0tftM1z6')` 
            }}
            aria-hidden="true"
          />
        </motion.div>

        {/* Right Side: Love Story Text and Interactive Milestones */}
        <div className="w-full lg:w-1/2 space-y-8 flex flex-col">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 text-center lg:text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-brand-primary">Our Love Story</h2>
            <div className="flex justify-center lg:justify-start">
              <div className="w-16 h-[2px] bg-brand-gold/50"></div>
            </div>
            
            <div className="space-y-4 text-brand-secondary italic leading-relaxed text-sm md:text-base max-w-xl mx-auto lg:mx-0">
              <p>
                "Lima puluh tahun bukanlah waktu yang singkat, namun cinta, kesetiaan, dan kebersamaan telah membawa kami hingga hari ini."
              </p>
              <p>
                "Terima kasih atas doa dan dukungan keluarga, sahabat, dan orang-orang terkasih yang selalu menyertai perjalanan kami."
              </p>
            </div>
          </motion.div>

          {/* Interactive Milestone Tabs */}
          <div className="bg-brand-surface-low border border-brand-primary/10 rounded-2xl p-5 md:p-6 space-y-6 shadow-sm">
            <h4 className="font-serif text-lg font-bold text-brand-primary text-center lg:text-left">
              Linimasa Perjalanan Cinta kami
            </h4>

            {/* Horizontal Timeline of Tabs */}
            <div className="flex justify-between items-center relative py-2 overflow-x-auto no-scrollbar scroll-smooth gap-2">
              <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-brand-outline/20 -translate-y-1/2 z-0"></div>
              {milestones.map((milestone, idx) => {
                const Icon = milestone.icon;
                const isSelected = activeTab === idx;
                return (
                  <button
                    key={milestone.year}
                    onClick={() => setActiveTab(idx)}
                    className="relative z-10 flex flex-col items-center gap-1 min-w-[70px] focus:outline-none group cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isSelected 
                        ? 'bg-brand-primary text-brand-parchment shadow-md scale-110 border border-brand-primary' 
                        : 'bg-brand-surface-high text-brand-secondary border border-brand-outline/30 hover:border-brand-primary/60 hover:scale-105'
                    }`}>
                      <Icon size={16} />
                    </div>
                    <span className={`text-xs font-bold font-sans tracking-wider ${
                      isSelected ? 'text-brand-primary scale-105' : 'text-brand-secondary group-hover:text-brand-primary'
                    }`}>
                      {milestone.year}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detail Panel of Selected Milestone */}
            <div className="min-h-[140px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <ActiveIcon size={18} className="text-brand-gold" />
                    <span className="font-serif text-base font-bold text-brand-primary">
                      {milestones[activeTab].title}
                    </span>
                  </div>
                  <p className="text-sm text-brand-secondary leading-relaxed">
                    {milestones[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
