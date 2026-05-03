"use client";

import { motion } from "framer-motion";
import { Activity, BrainCircuit, ShieldAlert, FileSearch, HelpCircle, Zap } from "lucide-react";

const features = [
  {
    icon: <Activity className="w-6 h-6 text-blue-500" />,
    title: "Behavioral Detection",
    description: "Detects anomalies using file entropy & deep system behavior analysis rather than static signatures."
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-purple-500" />,
    title: "AI-Powered Engine",
    description: "Utilizes Random Forest & LSTM models for high accuracy in identifying zero-day ransomware."
  },
  {
    icon: <ShieldAlert className="w-6 h-6 text-green-500" />,
    title: "Real-Time Protection",
    description: "Intervenes and stops attacks milliseconds before the encryption payload can execute."
  },
  {
    icon: <FileSearch className="w-6 h-6 text-yellow-500" />,
    title: "LotL Attack Detection",
    description: "Identifies and blocks Living-off-the-Land techniques, including PowerShell and WMIC misuse."
  },
  {
    icon: <HelpCircle className="w-6 h-6 text-indigo-500" />,
    title: "Explainable AI",
    description: "Provides transparent 'why detected' insights for SOC analysts to understand the threat."
  },
  {
    icon: <Zap className="w-6 h-6 text-red-500" />,
    title: "Auto Response (EDR)",
    description: "Automatically kills malicious processes and blocks network threats instantly."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Enterprise Protection Built for the Modern Era</h2>
          <p className="text-lg text-slate-600">RansomGuard AI goes beyond traditional antivirus, using behavioral modeling to stop threats that others miss.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
