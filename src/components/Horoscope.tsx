import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, Waves, Wind, Mountain, 
  ChevronLeft, ChevronRight,
  Sun, Star
} from 'lucide-react';

const signs = [
  { name: "Aries", element: "Fire", icon: <Flame className="text-orange-500" />, date: "Mar 21 - Apr 19", horoscope: "Today brings a surge of creative energy. Trust your instincts on a new project." },
  { name: "Taurus", element: "Earth", icon: <Mountain className="text-emerald-600" />, date: "Apr 20 - May 20", horoscope: "Stability is your superpower today. Focus on grounding your long-term goals." },
  { name: "Gemini", element: "Air", icon: <Wind className="text-sky-400" />, date: "May 21 - Jun 20", horoscope: "Communications are highlighted. Reach out to someone you haven't spoken to in a while." },
  { name: "Cancer", element: "Water", icon: <Waves className="text-blue-500" />, date: "Jun 21 - Jul 22", horoscope: "Emotional intelligence is key today. Listen to your heart when making decisions." },
  { name: "Leo", element: "Fire", icon: <Sun className="text-yellow-500" />, date: "Jul 23 - Aug 22", horoscope: "Your natural charisma is at its peak. Lead with kindness and confidence." },
  { name: "Virgo", element: "Earth", icon: <Star className="text-indigo-400" />, date: "Aug 23 - Sep 22", horoscope: "Attention to detail serves you well today. A small adjustment leads to big results." },
  { name: "Libra", element: "Air", icon: <Wind className="text-pink-400" />, date: "Sep 23 - Oct 22", horoscope: "Balance is within reach. Find harmony in your personal and professional spaces." },
  { name: "Scorpio", element: "Water", icon: <Waves className="text-purple-600" />, date: "Oct 23 - Nov 21", horoscope: "Insightful revelations come through meditation. Trust the hidden truths." },
  { name: "Sagittarius", element: "Fire", icon: <Flame className="text-red-500" />, date: "Nov 22 - Dec 21", horoscope: "Adventure calls! Even a small change in routine can spark massive inspiration." },
  { name: "Capricorn", element: "Earth", icon: <Mountain className="text-amber-800" />, date: "Dec 22 - Jan 19", horoscope: "Ambition is your driver today. Take a calculated risk toward your summit." },
  { name: "Aquarius", element: "Air", icon: <Wind className="text-cyan-400" />, date: "Jan 20 - Feb 18", horoscope: "Innovation is effortless today. Share your unique perspective with the world." },
  { name: "Pisces", element: "Water", icon: <Waves className="text-blue-300" />, date: "Feb 19 - Mar 20", horoscope: "Dream big today. Your intuition is leading you toward a significant breakthrough." },
];

  const AUTO_PLAY_INTERVAL = 6000;

  const Horoscope = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
  
    const nextSlide = useCallback(() => {
      setActiveIndex((prev) => (prev + 1) % signs.length);
    }, []);
  
    const prevSlide = useCallback(() => {
      setActiveIndex((prev) => (prev - 1 + signs.length) % signs.length);
    }, []);
  
    useEffect(() => {
      if (isPaused) return;
  
      const timer = setInterval(() => {
        nextSlide();
      }, AUTO_PLAY_INTERVAL);
  
      return () => clearInterval(timer);
    }, [isPaused, nextSlide]);

  return (
    <section className="py-24 bg-primary overflow-hidden border-y border-gold/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        {/* Header */}
        <div className="mb-16">
          <span className="text-gold text-2xl mb-4 block font-serif">✧</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Daily <span className="italic">Horoscope</span></h2>
          <p className="text-text/60 max-w-2xl mx-auto">
            The movement of the planets affects us all. Follow the cosmic rhythm as it guides each sign through today's specific energy.
          </p>
        </div>

        {/* Carousel Card */}
        <div 
          className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gold/10 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-8 shadow-inner border border-gold/5">
                <div className="scale-150">
                   {signs[activeIndex].icon}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-3xl font-serif font-bold text-text mb-2">{signs[activeIndex].name}</h3>
                <span className="text-gold/60 text-xs uppercase tracking-widest font-medium">{signs[activeIndex].date} • {signs[activeIndex].element}</span>
              </div>

              <p className="text-xl text-text/80 font-serif italic leading-relaxed max-w-xl mx-auto mb-8">
                "{signs[activeIndex].horoscope}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-12 mt-4 relative z-10">
            <button 
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold transition-all duration-300"
              aria-label="Previous sign"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="text-text/20 font-serif text-sm">
              {activeIndex + 1} <span className="mx-2">/</span> {signs.length}
            </div>

            <button 
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold transition-all duration-300"
              aria-label="Next sign"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Quick Select Dots */}
        <div className="flex flex-wrap justify-center gap-2 mt-12 px-4">
          {signs.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveIndex(i);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${i === activeIndex ? 'bg-gold w-6' : 'bg-gold/20 hover:bg-gold/40'}`}
              aria-label={`Go to ${signs[i].name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Horoscope;
