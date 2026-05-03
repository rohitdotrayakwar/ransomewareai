"use client";

import { BrainCircuit, CheckCircle2 } from "lucide-react";

export default function AiInsightPanel() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-blue-500" /> AI Insights
        </h2>
        <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md border border-blue-100">
          Model: LSTM + RF
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
          <div className="text-sm text-slate-500 mb-1">Risk Level</div>
          <div className="text-2xl font-black text-red-500">98%</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
          <div className="text-sm text-slate-500 mb-1">Confidence</div>
          <div className="text-2xl font-black text-slate-900">High</div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Top Detection Reasons:</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-2 text-sm text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <span>Sudden spike in directory traversal velocity (&gt;500 req/sec).</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <span>Abnormal entropy level (7.98) indicating encrypted payloads.</span>
          </li>
          <li className="flex items-start gap-2 text-sm text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
            <span>Attempt to execute <code>vssadmin.exe Delete Shadows /All</code></span>
          </li>
        </ul>
      </div>
    </div>
  );
}
