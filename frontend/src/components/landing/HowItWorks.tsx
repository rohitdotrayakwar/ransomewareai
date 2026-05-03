"use client";

import { motion } from "framer-motion";
import { Search, Brain, ShieldX } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How RansomGuard Works</h2>
          <p className="text-lg text-slate-600">A seamless three-step pipeline that secures your endpoints without impacting performance.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-start gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 z-0"></div>

          {/* Step 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 relative z-10 flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-md flex items-center justify-center mb-6 z-10 relative">
              <Search className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">1. Monitor Behavior</h3>
            <p className="text-slate-600">The lightweight agent continuously monitors file entropy, API calls, and system processes in real-time.</p>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 relative z-10 flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-md flex items-center justify-center mb-6 z-10 relative">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">2. Detect Anomalies</h3>
            <p className="text-slate-600">Our Random Forest and LSTM models analyze the telemetry to instantly identify malicious behavioral patterns.</p>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex-1 relative z-10 flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 shadow-md flex items-center justify-center mb-6 z-10 relative">
              <ShieldX className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">3. Auto Respond & Protect</h3>
            <p className="text-slate-600">Upon detection, the agent automatically kills the offending processes, preventing payload execution.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
