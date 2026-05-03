"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity, Lock } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
          Enterprise-Grade EDR Platform
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6"
        >
          Stop Ransomware <br/>
          <span className="text-slate-400">Before It Starts.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-slate-600 mb-10 max-w-2xl px-4"
        >
          AI-powered behavioral detection with real-time response. Protect your critical infrastructure from polymorphic and zero-day threats instantly.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
        >
          <Link href="/dashboard" className="inline-flex justify-center items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
            View Live Demo <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/dashboard" className="inline-flex justify-center items-center gap-2 bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-full font-medium hover:bg-slate-50 transition-colors shadow-sm w-full sm:w-auto">
            Start Free Trial
          </Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-8 text-slate-500 text-sm font-medium"
        >
          <div className="flex items-center justify-center gap-2"><ShieldCheck className="w-5 h-5 text-green-500" /> Real-time Protection</div>
          <div className="flex items-center justify-center gap-2"><Activity className="w-5 h-5 text-blue-500" /> AI-Powered Analysis</div>
          <div className="flex items-center justify-center gap-2"><Lock className="w-5 h-5 text-indigo-500" /> Zero Trust Architecture</div>
        </motion.div>
      </div>

      {/* Mockup Preview */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-16 sm:mt-20 relative mx-auto max-w-5xl"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white z-10 bottom-0 h-1/2" />
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden mx-4 sm:mx-0">
          <div className="flex items-center px-4 py-3 border-b border-slate-100 bg-slate-50 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="p-4 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/50">
            <div className="md:col-span-2 bg-white p-4 sm:p-6 rounded-xl border border-slate-100 shadow-sm h-64 flex flex-col">
              <h3 className="font-semibold mb-4 text-slate-900">Entropy Analysis</h3>
              <div className="flex-1 border-b-2 border-l-2 border-slate-100 relative">
                 {/* Fake line chart using simple divs */}
                 <div className="absolute bottom-0 left-0 right-0 h-full flex items-end">
                    <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <path d="M0,80 L20,75 L40,85 L60,30 L80,10 L100,5" fill="none" stroke="#ef4444" strokeWidth="2" />
                      <path d="M0,80 L20,75 L40,85 L60,30 L80,10 L100,5 100,100 0,100 Z" fill="#fecaca" opacity="0.3" />
                    </svg>
                 </div>
              </div>
            </div>
            <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="font-bold text-xl text-slate-900">Critical Threat</h3>
              <p className="text-sm text-slate-500 mt-2">vssadmin.exe anomaly detected</p>
              <Link href="/dashboard" className="mt-4 w-full bg-slate-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-slate-800 transition-colors block text-center">
                Kill Process
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
