"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "RansomGuard AI completely transformed our SOC capabilities. We reduced our ransomware risk by 90% within the first month of deployment.",
    author: "Sarah Jenkins",
    role: "CISO, TechCorp Financial"
  },
  {
    quote: "By far the best AI security platform we've used. The explainable AI insights make it incredibly easy for our analysts to understand what was blocked and why.",
    author: "David Chen",
    role: "Director of IT, Global Logistics"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Security Teams</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="p-10 rounded-2xl bg-slate-50 border border-slate-100 relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-200" />
              <p className="text-xl text-slate-700 font-medium leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>
              <div>
                <div className="font-bold text-slate-900">{t.author}</div>
                <div className="text-slate-500 text-sm">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
