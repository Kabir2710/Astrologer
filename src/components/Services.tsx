import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Star, Compass, Heart, Zap } from 'lucide-react';

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Natal Chart Readings",
      description: "Discover the blueprint of your soul with a deep dive into your birth chart.",
      icon: <Sun className="w-6 h-6" />,
    },
    {
      title: "Relationship Synergy",
      description: "Understand the dynamics of your connections through synastry analysis.",
      icon: <Heart className="w-6 h-6" />,
    },
    {
      title: "Career & Purpose",
      description: "Align your professional path with your true calling and cosmic potential.",
      icon: <Compass className="w-6 h-6" />,
    },
    {
      title: "Year Ahead Forecast",
      description: "Navigate the upcoming transit cycles with clarity and foresight.",
      icon: <Moon className="w-6 h-6" />,
    },
     {
      title: "Spiritual Coaching",
      description: "Ongoing guidance to integrate astrological wisdom into daily life.",
      icon: <Zap className="w-6 h-6" />,
    },
  ];

  const AUTO_PLAY_INTERVAL = 4000;

  // Scroll to specific slide index
  const scrollToSlide = useCallback((index: number) => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    
    if (container.children.length === 0) return;

    const card = container.children[0] as HTMLElement;
    const cardWidth = card.clientWidth || 0;
    const gap = 24; // gap-6
    
    // Simpler scroll position for 3-card layout
    const scrollPos = index * (cardWidth + gap);
    
    container.scrollTo({
        left: scrollPos,
        behavior: 'smooth'
    });
  }, []);

  // Sync state with scroll position
  useEffect(() => {
    const handleScroll = () => {
        if (!carouselRef.current) return;
        
        const container = carouselRef.current;
        const scrollLeft = container.scrollLeft;
        
        if (container.children.length === 0) return;
        const card = container.children[0] as HTMLElement;
        const cardWidth = card.clientWidth || 0;
        const gap = 24; 
        
        if (cardWidth > 0) {
            const index = Math.round(scrollLeft / (cardWidth + gap));
            
            if (index >= 0 && index < services.length && index !== activeIndex) {
                 setActiveIndex(index);
            }
        }
    };

    const ref = carouselRef.current;
    if (ref) {
        ref.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
        if (ref) {
            ref.removeEventListener('scroll', handleScroll);
        }
    };
  }, [activeIndex, services.length]); 

  // Automation Logic: Simplified Auto-play
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
        setActiveIndex((prev) => {
            const next = (prev + 1) > 2 ? 0 : prev + 1;
            scrollToSlide(next);
            return next;
        });
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused, scrollToSlide]);

  const handleManualNavigation = (index: number) => {
      // Ensure index is within 0-2 range for the 3 dots
      const target = Math.min(index, 2);
      setActiveIndex(target);
      scrollToSlide(target);
  };

  return (
    <section className="py-32 bg-primary overflow-hidden" aria-label="Services Carousel">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
           <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium block mb-4">Our Offerings</span>
           <h2 className="text-4xl md:text-5xl font-serif text-text mb-6">
              Cosmic <span className="italic">Services</span>
           </h2>
           <div className="flex items-center justify-center gap-4">
               <div className="h-[1px] w-12 bg-gold/30"></div>
               <Star size={12} className="text-gold" />
               <div className="h-[1px] w-12 bg-gold/30"></div>
           </div>
        </div>

        {/* Carousel Container */}
        <div 
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)} 
            onBlur={() => setIsPaused(false)}
            role="region" 
            aria-live="polite"
        >
            <motion.div 
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto pb-12 scrollbar-hide px-4 md:px-0 scroll-smooth snap-x snap-mandatory"
                whileTap={{ cursor: "grabbing" }}
            >
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        className="w-[85vw] md:w-[calc((100%-3rem)/3)] flex-shrink-0 bg-white p-8 rounded-sm shadow-sm border border-transparent hover:border-gold/30 transition-all duration-300 group/card snap-start flex flex-col items-start text-left"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                    >
                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover/card:bg-gold/10 transition-colors duration-300 text-text group-hover/card:text-gold">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-serif font-medium mb-3 text-text">{service.title}</h3>
                        <p className="text-text/60 leading-relaxed text-sm mb-6 flex-grow">{service.description}</p>
                        
                        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gold opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover/card:translate-y-0 mt-auto">
                            <span>Learn More</span>
                            <span className="text-lg">→</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

             {/* Custom Pagination Dots - Limited to 3 */}
             <div className="flex justify-center gap-2 mt-4">
                {[0, 1, 2].map((i) => {
                    // Map activeIndex to a 0-2 range for dot highlighting
                    // For 5 items, indices 0, 1, 2 are valid "leftmost" positions showing 3 cards
                    const isDotActive = Math.min(activeIndex, 2) === i;
                    
                    return (
                        <button 
                            key={i} 
                            onClick={() => handleManualNavigation(i)}
                            className={`transition-all duration-300 rounded-full ${isDotActive ? 'w-8 bg-gold' : 'w-2 bg-gold/20 hover:bg-gold/40'} h-2`}
                            aria-label={`Go to section ${i + 1}`}
                            aria-current={isDotActive ? "true" : "false"}
                        />
                    );
                })}
             </div>
             
             <p className="text-center text-xs text-text/40 mt-4 md:hidden">Swipe to explore</p>
        </div>

      </div>
    </section>
  );
};

export default Services;
