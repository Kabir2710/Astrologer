import { motion } from 'framer-motion';
import { Shield, Sparkles, Globe, Compass, Star, Zap } from 'lucide-react';

const TrustedBy = () => {
  const logos = [
    { name: "Cosmic Guild", icon: <Shield size={24} /> },
    { name: "Astro Media", icon: <Globe size={24} /> },
    { name: "Nebula Insights", icon: <Sparkles size={24} /> },
    { name: "Star Compass", icon: <Compass size={24} /> },
    { name: "Zenith Astrology", icon: <Star size={24} /> },
    { name: "Spirit Wire", icon: <Zap size={24} /> },
  ];

  // Double the logos for a seamless marquee effect
  const marqueeLogos = [...logos, ...logos];

  return (
    <section className="bg-primary border-y border-gold/10 py-12 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-8 font-medium">Trusted by leading cosmic institutions</span>
            
            {/* Infinite Marquee Container - Symmetrical Side Fading */}
            <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-primary before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:from-primary after:to-transparent mt-8">
                <motion.div 
                    className="flex shrink-0 gap-16 w-max"
                    animate={{
                        x: [0, "-50%"],
                    }}
                    transition={{
                        duration: 25, // Slightly adjusted for smoothness
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {marqueeLogos.map((logo, index) => (
                        <div 
                            key={index} 
                            className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default group py-4"
                        >
                            <div className="text-text group-hover:text-gold transition-colors duration-500 transform group-hover:scale-110">
                                {logo.icon}
                            </div>
                            <span className="text-sm font-serif font-semibold tracking-wider text-text group-hover:text-gold transition-all duration-500">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
