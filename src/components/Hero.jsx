import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-sigma-dark">
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sigma-orange rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sigma-yellow rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-display font-black text-white leading-none tracking-tighter mb-6"
        >
          FUEL YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sigma-orange to-sigma-yellow">
            GRIND
          </span>
        </motion.h1>

        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-medium"
        >
          High-energy caffeine for high-performance people. 
          Experience the Sigma vibe today.
        </motion.p>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <a 
            href="#menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-sigma-orange text-white font-bold text-lg uppercase tracking-wide rounded-full hover:bg-white hover:text-sigma-orange transition-all duration-300 transform hover:scale-105 shadow-lg shadow-sigma-orange/30"
          >
            Order Now
            <ArrowRight size={24} />
          </a>
        </motion.div>
      </div>

      {/* Decorative Text */}
      <div className="absolute bottom-10 w-full text-center z-10">
        <p className="text-white/20 text-sm tracking-[0.5em] font-bold">EST. 2024</p>
      </div>
    </section>
  );
};

export default Hero;