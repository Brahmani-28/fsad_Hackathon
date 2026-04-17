"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Social Proof Badge */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
      >
        <div className="flex -space-x-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-6 h-6 rounded-full bg-indigo border-2 border-charcoal flex items-center justify-center text-[10px] text-white font-bold">
              ?
            </div>
          ))}
        </div>
        <span className="text-xs font-medium text-white/80">Trusted by 100+ Research Teams</span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="text-6xl md:text-8xl font-sans font-bold tracking-tight text-white mb-4"
      >
        Gathering deep insights
      </motion.h1>
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="text-4xl md:text-6xl font-serif italic text-white/80 mb-10"
      >
        with precision and care
      </motion.h2>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
        whileHover={{ scale: 1.05, transition: { duration: 0.4 } }}
        whileTap={{ scale: 0.95 }}
        className="bg-indigo text-white px-8 py-4 rounded-full text-lg font-medium shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] transition-shadow"
      >
        Start Surveying
      </motion.button>
    </section>
  );
}
