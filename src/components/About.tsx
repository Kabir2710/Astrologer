import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1 },
    },
  };

  return (
    <section 
      ref={ref}
      className="relative py-24 md:py-32 bg-secondary overflow-hidden"
    >
      {/* Decorative Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[10%] text-gold/20"
      >
        <Star size={40} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-[5%] text-gold/20"
      >
        <Star size={24} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Column */}
          <motion.div 
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-full md:w-1/2 relative"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-sm border border-gold/30 p-2">
                <div className="w-full h-full bg-primary overflow-hidden">
                    {/* Placeholder for Astrology Image - Replace with actual image */}
                   <div className="w-full h-full bg-gradient-to-br from-white to-secondary flex items-center justify-center relative">
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-gold"></div>
                        <div className="w-32 h-32 rounded-full border border-gold/20 flex items-center justify-center animate-spin-slow">
                            <div className="w-24 h-24 border border-gold/40 rotate-45"></div>
                        </div>
                   </div>
                </div>
            </div>
            {/* Background Offset Border */}
            <div className="absolute top-6 -left-6 w-full h-full border border-gold/20 -z-0"></div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-full md:w-1/2"
          >
             <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-gold"></div>
                <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">About Celestia</span>
             </motion.div>

             <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif font-medium text-text mb-8 leading-tight">
                Guiding Your Path Through <span className="italic relative inline-block">Cosmic Wisdom
                <span className="absolute bottom-1 left-0 w-full h-[2px] bg-gold/50"></span>
                </span>
             </motion.h2>

             <motion.p variants={itemVariants} className="text-text/70 text-lg leading-relaxed mb-8 font-light">
                We believe that the stars hold the blueprint to your soul's journey. Our mission is to translate the ancient language of the cosmos into clear, actionable guidance for your modern life.
             </motion.p>

             <motion.p variants={itemVariants} className="text-text/70 text-lg leading-relaxed mb-10 font-light">
                Whether you seek clarity in love, career, or personal growth, our readings bridge the gap between celestial insight and earthly experience.
             </motion.p>

             <motion.div variants={itemVariants}>
                <button className="text-text font-medium border-b border-gold pb-1 hover:text-gold transition-colors duration-300">
                    Read Our Full Story
                </button>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
