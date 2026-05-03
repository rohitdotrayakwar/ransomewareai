"use client";

import { CheckCircle2, Lock, Activity } from "lucide-react";

export default function DetectionLogic() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Detection Logic</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-100">
          <span className="text-sm font-medium text-slate-600">Classification</span>
          <span className="text-sm font-bold text-red-600 uppercase">Critical (Ransomware)</span>
        </div>
        
        <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-100">
          <span className="text-sm font-medium text-slate-600">Pattern Detected</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1">
            <Lock className="w-4 h-4 text-purple-500" /> Pre-encryption Phase
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900 mb-2">Behavioral Markers</h3>
          <ul className="space-y-2">
            <li className="text-xs text-slate-600 flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-400" /> Rapid File Renaming (appends .crypto)
            </li>
            <li className="text-xs text-slate-600 flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-400" /> Shadow Copy Deletion attempt
            </li>
            <li className="text-xs text-slate-600 flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-400" /> Network connection to known C2 IP
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
