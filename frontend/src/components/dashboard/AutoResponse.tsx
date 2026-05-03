"use client";

import { Shield, Power, Network, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function AutoResponse() {
  const [autoMode, setAutoMode] = useState(true);

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Auto Response (EDR)</h2>
          <p className="text-sm text-slate-500">Endpoint intervention controls</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600">Manual</span>
          <button 
            onClick={() => setAutoMode(!autoMode)}
            className={`w-12 h-6 rounded-full relative transition-colors ${autoMode ? 'bg-blue-500' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${autoMode ? 'left-7' : 'left-1'}`} />
          </button>
          <span className="text-sm font-medium text-slate-900">Auto</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-red-100 bg-red-50 hover:bg-red-100 transition-colors text-red-600 group">
          <Power className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-sm">Kill Process</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-yellow-100 bg-yellow-50 hover:bg-yellow-100 transition-colors text-yellow-600 group">
          <Network className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-sm">Block Network</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors text-blue-600 group">
          <Shield className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-sm">Stop Encryption</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-slate-600 group shadow-sm">
          <RefreshCw className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-sm">Reboot Agent</span>
        </button>
      </div>
    </div>
  );
}
