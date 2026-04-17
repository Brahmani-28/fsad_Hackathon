"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function PricingFAQ() {
  return (
    <section id="pricing" className="bg-white rounded-t-[60px] pt-32 pb-40 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h3 className="text-5xl font-sans font-bold text-charcoal tracking-tight mb-4">
            Simple, transparent pricing
          </h3>
          <p className="text-charcoal/60 text-lg max-w-xl mx-auto">
            Scale your research with confidence. No hidden fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {/* Starter Card */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="bg-yellow rounded-[40px] p-10 flex flex-col shadow-lg"
          >
            <h4 className="text-2xl font-bold text-charcoal mb-2">Starter</h4>
            <p className="text-charcoal/70 mb-8 font-medium">Perfect for small teams and individuals</p>
            <div className="mb-8">
              <span className="text-6xl font-sans font-bold text-charcoal tracking-tight">$49</span>
              <span className="text-charcoal/60 font-medium">/mo</span>
            </div>
            <ul className="flex flex-col gap-4 mb-10 flex-grow">
              {['Up to 5,000 responses', 'Basic analytics export', '3 teammate accounts', 'Standard support'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-charcoal font-medium">
                  <div className="w-6 h-6 rounded-full bg-charcoal/10 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-charcoal" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 text-center rounded-full bg-charcoal text-white font-medium hover:bg-black transition-colors">
              Get Started
            </button>
          </motion.div>

          {/* Pro Card */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="bg-indigo rounded-[40px] p-10 flex flex-col shadow-xl ring-4 ring-indigo/30"
          >
            <h4 className="text-2xl font-bold text-white mb-2">Pro</h4>
            <p className="text-white/80 mb-8 font-medium">For scaling organizations and enterprises</p>
            <div className="mb-8">
              <span className="text-6xl font-sans font-bold text-white tracking-tight">$149</span>
              <span className="text-white/80 font-medium">/mo</span>
            </div>
            <ul className="flex flex-col gap-4 mb-10 flex-grow">
              {['Unlimited responses', 'Advanced ML insights', 'Unlimited teammate accounts', '24/7 Priority support', 'API & Webhooks'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-white" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 text-center rounded-full bg-white text-indigo font-bold hover:bg-gray-50 transition-colors shadow-lg shadow-white/10">
              Upgrade to Pro
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
