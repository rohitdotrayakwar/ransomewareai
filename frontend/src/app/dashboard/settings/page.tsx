export default function SettingsPage() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm min-h-[500px]">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Platform Settings</h2>
      <div className="max-w-2xl space-y-6">
        <div className="pb-6 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-2">Endpoint Configuration</h3>
          <p className="text-sm text-slate-500 mb-4">Manage agent deployment and monitoring intervals.</p>
          <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
            Manage Endpoints
          </button>
        </div>
        <div className="pb-6 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-2">Auto-Response (EDR)</h3>
          <p className="text-sm text-slate-500 mb-4">Configure automatic actions taken when a critical threat is detected.</p>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="kill_process" className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900" defaultChecked />
            <label htmlFor="kill_process" className="text-sm text-slate-700 font-medium">Kill malicious process automatically</label>
          </div>
        </div>
      </div>
    </div>
  );
}
