import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particleContainerRef.current) return;

    // Create random particles
    const particleCount = 20;
    const particles: HTMLDivElement[] = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = `absolute rounded-full bg-gold opacity-30`;
        const size = Math.random() * 4 + 1; // 1px to 5px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random initial position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;

        particleContainerRef.current.appendChild(particle);
        particles.push(particle);

        // GSAP Floating Animation
        gsap.to(particle, {
            y: `random(-50, 50)`,
            x: `random(-30, 30)`,
            opacity: `random(0.1, 0.6)`,
            duration: `random(3, 8)`,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: Math.random() * 5
        });
    }

    return () => {
        // Cleanup particles
        particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <section 
        ref={containerRef}
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary via-secondary to-primary"
    >
        {/* Radial Glow Background */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            <div className="w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-gold/5 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        {/* GSAP Particles Container */}
        <div ref={particleContainerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Particles injected here */}
        </div>

        {/* Decorative Constellation Lines (Static SVG with subtle pulse) */}
        <svg className="absolute inset-0 w-full h-full z-0 opacity-10 pointer-events-none" width="100%" height="100%">
             {/* Simple geometric lines representing a constellation */}
            <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
                d="M100 100 L300 200 L500 100 L700 300" 
                stroke="#C6A75E" strokeWidth="1" fill="none"
            />
             <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeInOut", delay: 1 }}
                d="M800 500 L600 600 L400 500" 
                stroke="#C6A75E" strokeWidth="1" fill="none"
            />
            <circle cx="100" cy="100" r="2" fill="#C6A75E" />
            <circle cx="300" cy="200" r="2" fill="#C6A75E" />
            <circle cx="500" cy="100" r="2" fill="#C6A75E" />
            <circle cx="700" cy="300" r="2" fill="#C6A75E" />
        </svg>

        {/* Main Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
            
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-6"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-gold/30 backdrop-blur-sm shadow-sm mb-6">
                    <Sparkles size={14} className="text-gold" />
                    <span className="text-xs uppercase tracking-[0.2em] font-medium text-text/70">
                        Divine Guidance Awaits
                    </span>
                    <Sparkles size={14} className="text-gold" />
                </div>
                
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-text leading-[1.05] mb-8 tracking-tighter">
                    Align with <br/>
                    <span className="italic text-text/90 relative inline-block">
                        the Cosmos
                        <svg className="absolute w-full h-3 -bottom-2 left-0 text-gold/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>
                    </span>
                </h1>
            </motion.div>

            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-lg md:text-xl text-text/50 max-w-2xl mx-auto mb-12 font-light leading-relaxed font-sans"
            >
                Connect with the celestial energies that shape your path. Experience clarity, purpose, and spiritual awakening through personalized readings.
            </motion.p>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-5"
            >
                <button 
                  className="relative overflow-hidden group px-8 py-4 bg-gold text-white font-medium rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        Get Your Reading <ArrowRight size={18} />
                    </span>
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                </button>

                <button className="px-8 py-4 border border-text/20 text-text font-medium rounded-sm hover:bg-text hover:text-white transition-all duration-300">
                    Explore Services
                </button>
            </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-[10px] uppercase tracking-widest text-text/40">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-text/20 to-transparent"></div>
        </motion.div>
    </section>
  );
};

export default Hero;
