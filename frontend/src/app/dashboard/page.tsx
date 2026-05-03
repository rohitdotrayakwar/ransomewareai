import StatsCards from "@/components/dashboard/StatsCards";
import MonitoringPanel from "@/components/dashboard/MonitoringPanel";
import ScenarioAnalyzer from "@/components/dashboard/ScenarioAnalyzer";
import AiInsightPanel from "@/components/dashboard/AiInsightPanel";
import DetectionLogic from "@/components/dashboard/DetectionLogic";
import AutoResponse from "@/components/dashboard/AutoResponse";

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Stats */}
      <StatsCards />

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left/Middle Column (Charts & Analysis) */}
        <div className="xl:col-span-2 space-y-6 flex flex-col">
          <MonitoringPanel />
          <ScenarioAnalyzer />
        </div>

        {/* Right Column (Insights & Controls) */}
        <div className="space-y-6">
          <AiInsightPanel />
          <DetectionLogic />
          <AutoResponse />
        </div>
        
      </div>
    </div>
  );
}
