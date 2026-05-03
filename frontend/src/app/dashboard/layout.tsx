"use client";

import Link from "next/link";
import { Shield, LayoutDashboard, Settings, Bell, LogOut, Search, Menu, X, PlayCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-30 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-slate-900 p-1.5 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">RansomGuard AI</span>
          </Link>
          <button className="lg:hidden p-2 text-slate-500" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/dashboard" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${pathname === '/dashboard' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/dashboard/alerts" className={`flex items-center justify-between px-3 py-2.5 rounded-lg font-medium transition-colors ${pathname === '/dashboard/alerts' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
            <div className="flex items-center gap-3"><Bell className="w-5 h-5" /> Alerts</div>
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
          </Link>
          <Link href="/dashboard/settings" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${pathname === '/dashboard/settings' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </nav>
        
        <div className="p-4 border-t border-slate-100">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors w-full">
            <LogOut className="w-5 h-5" /> Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top Header */}
        <header className="h-auto min-h-[5rem] py-4 lg:py-0 lg:h-20 bg-white border-b border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between px-6 lg:px-8 z-10 gap-4 lg:gap-0">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <button className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg lg:text-xl font-bold truncate">Real-Time Detection</h1>
          </div>
          
          <div className="flex items-center justify-between w-full lg:w-auto gap-4 lg:gap-6">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search endpoints..." 
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all w-48 lg:w-64"
              />
            </div>

            {/* Simulate Attack Button */}
            <button 
              onClick={async () => {
                const btn = document.getElementById('sim-attack-btn');
                if (btn) btn.innerHTML = '<span class="hidden sm:inline">Sending...</span>';
                try {
                  await fetch("http://localhost:8000/api/v1/agent/telemetry", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      endpoint_id: "win-sim-001",
                      entropy_score: 8.5,
                      process_name: "unknown_ransomware.exe",
                      api_calls: ["VirtualAlloc", "CreateRemoteThread", "WriteProcessMemory"],
                      files_modified_per_sec: 500.0,
                      network_bytes_sent: 1024,
                      shadow_copies_deleted: true
                    })
                  });
                } catch(e) { console.error(e); }
                setTimeout(() => {
                  if (btn) btn.innerHTML = '<span class="hidden sm:inline">Simulate Attack</span>';
                }, 1000);
              }}
              id="sim-attack-btn"
              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-bold border border-red-200 transition-colors shrink-0"
            >
              <PlayCircle className="w-4 h-4" /> <span className="hidden sm:inline">Simulate Attack</span>
            </button>
            
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-sm shadow-sm border-2 border-white ring-2 ring-slate-100">
                A
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold">Admin User</div>
                <div className="text-xs text-slate-500">SOC Analyst</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
