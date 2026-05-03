export default function AlertsPage() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm min-h-[500px]">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Security Alerts</h2>
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <p>No new alerts at this time.</p>
        <p className="text-sm mt-2">Historical alerts will appear here.</p>
      </div>
    </div>
  );
}
