import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Entrepreneur",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    text: "The natal chart reading was transformative. I finally understand the recurring patterns in my life and feel empowered to move forward with clarity.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    text: "Remarkable accuracy in the year-ahead forecast. Every major transit mentioned has played out with surprising precision in my professional life.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Wellness Coach",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    text: "The relationship synergy session helped us navigate a difficult period. We now have a cosmic map for our communication and growth as a couple.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Tech Executive",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
    text: "I was skeptical at first, but the depth of insight provided into my career path was undeniable. It's a powerful tool for strategic planning.",
    rating: 4,
  },
  {
    name: "Jessica Miller",
    role: "Creative Strategist",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    text: "The guidance I received was spot on. It helped me reframe my creative approach and find a deeper sense of purpose in my work.",
    rating: 5,
  },
  {
    name: "Robert Garcia",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    text: "An incredibly enlightening experience. The precision with which my strengths and challenges were identified was truly remarkable.",
    rating: 5,
  },
  {
    name: "Sophia Lee",
    role: "Spiritual Life Coach",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=150&h=150",
    text: "The synastry analysis provided profound insights into my personal relationships. It's transformed how I connect with those closest to me.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Software Architect",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150",
    text: "A masterclass in astrological insight. The depth and clarity of the reading exceeded all my expectations. Highly recommended.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Group testimonials for 2-column view on desktop
  const desktopGroups = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    desktopGroups.push(testimonials.slice(i, i + 2));
  }

  const AUTO_PLAY_INTERVAL = 4000; // Unified with services

  const scrollToSlide = useCallback((index: number) => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    
    if (container.children.length === 0) return;

    const card = container.children[0] as HTMLElement;
    const cardWidth = card.clientWidth || 0;
    const gap = 24; // gap-6 to match services
    
    const scrollPos = index * (cardWidth + gap);
    
    container.scrollTo({
        left: scrollPos,
        behavior: 'smooth',
    });
  }, []);

  // Sync state with scroll position - same as services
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
            
            if (index >= 0 && index < testimonials.length && index !== activeIndex) {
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
  }, [activeIndex]); 

  // Automation Logic: Simplified Auto-play
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
        setActiveIndex((prev) => {
            // Map current position to logical dot 0, 1, 2
            const currentDot = prev === 0 ? 0 : prev === 3 ? 1 : 2;
            const nextDot = (currentDot + 1) > 2 ? 0 : currentDot + 1;
            
            const dotToIndex = [0, 3, 5]; 
            const nextIndex = dotToIndex[nextDot];
            
            scrollToSlide(nextIndex);
            return nextIndex;
        });
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused, scrollToSlide]); 

  const handleManualNavigation = (dotIndex: number) => {
      const dotToIndex = [0, 3, 5];
      const targetIndex = dotToIndex[dotIndex];
      setActiveIndex(targetIndex);
      scrollToSlide(targetIndex);
  };

  return (
    <section className="py-32 bg-white overflow-hidden" aria-label="Client Testimonials" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
           <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium block mb-4">Kind Words</span>
           <h2 className="text-4xl md:text-5xl font-serif text-text mb-6">
              What My <span className="italic">Clients Say</span>
           </h2>
           <div className="h-[1px] w-12 bg-gold/30 mx-auto"></div>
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
                {testimonials.map((testimonial, index) => (
                    <Card 
                        key={index} 
                        testimonial={testimonial} 
                        className="w-[85vw] md:w-[calc((100%-3rem)/3)] flex-shrink-0 snap-start" 
                    />
                ))}
            </motion.div>

            {/* Custom Pagination Dots - Unified Logic */}
            <div className="flex justify-center gap-2 mt-4">
              {[0, 1, 2].map((i) => {
                  const currentDot = activeIndex <= 1 ? 0 : activeIndex <= 4 ? 1 : 2;
                  const isDotActive = currentDot === i;
                  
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

const Card = ({ testimonial, className }: { testimonial: typeof testimonials[0], className?: string }) => (
    <motion.div
        className={`bg-white p-10 rounded-xl shadow-lg border-t-2 border-gold relative flex flex-col items-start ${className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(184, 153, 94, 0.15)" }}
        transition={{ duration: 0.5 }}
    >
        <div className="absolute top-6 right-8 text-gold/10">
            <Quote size={48} fill="currentColor" />
        </div>
        
        {/* Rating */}
        <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
                <Star 
                    key={i} 
                    size={14} 
                    className={i < testimonial.rating ? "text-gold fill-gold" : "text-gold/20"} 
                />
            ))}
        </div>

        {/* Text */}
        <p className="text-text/70 italic leading-relaxed mb-8 text-lg font-serif">
            "{testimonial.text}"
        </p>

        {/* Client Info */}
        <div className="flex items-center gap-4 mt-auto">
            <div className="w-14 h-14 rounded-full border-2 border-gold/30 p-1 flex-shrink-0">
                <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full rounded-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                />
            </div>
            <div>
                <h4 className="font-serif font-bold text-text text-lg">{testimonial.name}</h4>
                <p className="text-gold/60 text-xs uppercase tracking-widest font-medium">{testimonial.role}</p>
            </div>
        </div>
    </motion.div>
);

export default Testimonials;
