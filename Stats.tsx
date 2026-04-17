"use client";

import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section className="w-full px-6 flex justify-center mt-12 mb-24 cursor-default">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl bg-white rounded-3xl py-10 px-8 lg:px-16"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {[
            { label: "Responses", value: "+ 50k" },
            { label: "Countries", value: "+ 120" },
            { label: "Enterprise Tools", value: "+ 15" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center md:items-start"
            >
              <span className="text-5xl lg:text-6xl font-sans font-light text-charcoal tracking-tight mb-2">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-charcoal/60 uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
