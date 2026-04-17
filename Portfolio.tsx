"use client";

import { motion } from "framer-motion";

const cases = [
  { id: 1, title: "Product Analysis", height: "h-80", color: "bg-indigo/20" },
  { id: 2, title: "Market Survey", height: "h-96", color: "bg-white/10" },
  { id: 3, title: "Customer Feedback", height: "h-96", color: "bg-white/5" },
  { id: 4, title: "Brand Tracking", height: "h-80", color: "bg-yellow/20" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="max-w-7xl mx-auto px-6 mb-40">
      <div className="flex flex-col items-center text-center mb-16">
        <motion.h3 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-serif italic text-white mb-4"
        >
          Selected Case Studies
        </motion.h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
          {cases.slice(0, 2).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.2 }}
              className={`w-full ${item.height} ${item.color} rounded-[30px] flex items-center justify-center border border-white/5 relative overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/80 to-transparent pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-4 bg-charcoal/50 backdrop-blur-md rounded-2xl border border-white/10 mb-3 shadow-xl">
                  <span className="text-white font-medium px-4 py-2 block">Dashboard Mockup</span>
                </div>
                <p className="text-white/80 font-serif italic">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col gap-8 md:mt-16">
          {cases.slice(2, 4).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.2 }}
              className={`w-full ${item.height} ${item.color} rounded-[30px] flex items-center justify-center border border-white/5 relative overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/80 to-transparent pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-4 bg-charcoal/50 backdrop-blur-md rounded-2xl border border-white/10 mb-3 shadow-xl">
                  <span className="text-white font-medium px-4 py-2 block">Dashboard Mockup</span>
                </div>
                <p className="text-white/80 font-serif italic">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
