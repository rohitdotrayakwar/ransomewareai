"use client";

import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, FileWarning, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ScenarioAnalyzer() {
  const [loading, setLoading] = useState<string | null>(null);

  const triggerScenario = async (type: string) => {
    setLoading(type);
    
    let payload = {
      endpoint_id: "win-sim-001",
      entropy_score: 4.1,
      process_name: "chrome.exe",
      api_calls: ["OpenProcess"],
      files_modified_per_sec: 0.5,
      network_bytes_sent: 15000,
      shadow_copies_deleted: false
    };

    if (type === "High Entropy Attack") {
      payload = {
        ...payload,
        entropy_score: 7.95,
        process_name: "unknown_encryptor.exe",
        api_calls: ["VirtualAlloc", "CreateRemoteThread", "WriteProcessMemory"],
        files_modified_per_sec: 450.0,
        shadow_copies_deleted: true
      };
    } else if (type === "LotL Execution") {
      payload = {
        ...payload,
        entropy_score: 5.8,
        process_name: "powershell.exe",
        api_calls: ["CreateProcess", "OpenProcessToken"],
        files_modified_per_sec: 12.0,
        shadow_copies_deleted: true
      };
    }

    try {
      await fetch("http://localhost:8000/api/v1/agent/telemetry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.error("Failed to send telemetry", e);
    } finally {
      setTimeout(() => setLoading(null), 500);
    }
  };

  const scenarios = [
    {
      type: "High Entropy Attack",
      status: "Critical",
      desc: "Mass encryption detected across user documents.",
      icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
      color: "red",
      bg: "bg-red-50 border-red-100"
    },
    {
      type: "LotL Execution",
      status: "Suspicious",
      desc: "PowerShell executing encoded commands via wmic.",
      icon: <FileWarning className="w-6 h-6 text-yellow-500" />,
      color: "yellow",
      bg: "bg-yellow-50 border-yellow-100"
    },
    {
      type: "Normal Operation",
      status: "Safe",
      desc: "Standard OS updates and background services.",
      icon: <ShieldCheck className="w-6 h-6 text-green-500" />,
      color: "green",
      bg: "bg-green-50 border-green-100"
    }
  ];

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4">Scenario Analyzer</h2>
      <div className="space-y-4">
        {scenarios.map((s, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => triggerScenario(s.type)}
            className={`p-4 rounded-xl border ${s.bg} flex items-center justify-between cursor-pointer transition-all ${loading === s.type ? 'opacity-50' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                {s.icon}
              </div>
              <div>
                <h3 className={`font-bold text-${s.color}-900`}>{s.type}</h3>
                <p className={`text-xs text-${s.color}-700 mt-0.5`}>{s.desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs font-bold uppercase tracking-wide px-2 py-1 rounded bg-white text-${s.color}-600 shadow-sm`}>
                {loading === s.type ? 'SENDING...' : s.status}
              </span>
              <ArrowRight className={`w-4 h-4 text-${s.color}-400`} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
