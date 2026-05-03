"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from "recharts";
import { AlertTriangle } from "lucide-react";

// Mock data showing an entropy spike over time
const data = [
  { time: "10:00", entropy: 3.2, files: 10 },
  { time: "10:05", entropy: 3.4, files: 12 },
  { time: "10:10", entropy: 3.1, files: 8 },
  { time: "10:15", entropy: 3.3, files: 15 },
  { time: "10:20", entropy: 3.5, files: 20 },
  { time: "10:25", entropy: 4.8, files: 150 }, // Spike begins
  { time: "10:30", entropy: 7.9, files: 800 }, // Ransomware
  { time: "10:35", entropy: 7.9, files: 1200 },
];

export default function MonitoringPanel() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Live File Activity & Entropy</h2>
          <p className="text-sm text-slate-500">Real-time monitoring across all endpoints</p>
        </div>
        <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Anomaly Detected</span>
        </div>
      </div>

      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 8]} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
            />
            {/* Highlight anomaly area */}
            <ReferenceArea x1="10:25" x2="10:35" strokeOpacity={0.3} fill="#fef2f2" />
            
            <Line 
              type="monotone" 
              dataKey="entropy" 
              name="File Entropy"
              stroke="#ef4444" 
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 2, fill: "#fff", stroke: "#ef4444" }} 
              activeDot={{ r: 6, strokeWidth: 0, fill: "#ef4444" }}
            />
            <Line 
              type="monotone" 
              dataKey="files" 
              name="Modified Files/min"
              stroke="#cbd5e1" 
              strokeWidth={2}
              dot={false}
              yAxisId="right"
            />
            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
