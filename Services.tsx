"use client";

import { motion } from "framer-motion";
import { LineChart, Briefcase, Webhook, ShieldCheck, Clock } from "lucide-react";

const services = [
  { name: "Smart Analytics", icon: LineChart },
  { name: "Custom Branding", icon: Briefcase },
  { name: "API Integration", icon: Webhook },
  { name: "Secure Hosting", icon: ShieldCheck },
  { name: "Real-time Reports", icon: Clock },
];

export default function Services() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="flex flex-col items-center text-center mb-16">
        <motion.h3 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-serif italic text-white mb-4"
        >
          Everything you need
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-white/60 max-w-xl"
        >
          Powerful tools designed to help research teams extract maximum value from every response.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 + (i * 0.15) }}
            className="flex flex-col items-center p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-indigo/20 flex items-center justify-center text-indigo mb-4">
              <service.icon size={24} strokeWidth={1.5} />
            </div>
            <h4 className="text-white font-medium text-center">{service.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
