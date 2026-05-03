"use client";

import { useEffect, useState } from "react";
import { Target, Activity, CheckCircle, XCircle } from "lucide-react";
import useWebSocket from "react-use-websocket";

export default function StatsCards() {
  const [metrics, setMetrics] = useState({
    accuracy: 100.0,
    total_predictions: 0,
    success: 0,
    failure: 0
  });

  // Fetch initial metrics on mount
  useEffect(() => {
    fetch("http://localhost:8000/api/v1/metrics")
      .then(res => res.json())
      .then(data => {
        if (data && typeof data.accuracy !== "undefined") {
          setMetrics(data);
        }
      })
      .catch(err => console.error("Failed to fetch initial metrics:", err));
  }, []);

  // Listen for real-time updates
  const { lastJsonMessage } = useWebSocket("ws://localhost:8000/api/v1/ws/alerts", {
    shouldReconnect: () => true,
  });

  useEffect(() => {
    if (lastJsonMessage && (lastJsonMessage as any).metrics) {
      setMetrics((lastJsonMessage as any).metrics);
    }
  }, [lastJsonMessage]);

  const stats = [
    { title: "AI Accuracy", value: `${metrics.accuracy}%`, icon: <Target className="w-5 h-5 text-blue-500" />, trend: "Real-time confidence", trendColor: "text-blue-500", bg: "bg-blue-50 border-blue-100" },
    { title: "Total Predictions", value: metrics.total_predictions.toLocaleString(), icon: <Activity className="w-5 h-5 text-purple-500" />, trend: "Analyzed events", trendColor: "text-purple-500", bg: "bg-purple-50 border-purple-100" },
    { title: "Successful Detections", value: metrics.success.toLocaleString(), icon: <CheckCircle className="w-5 h-5 text-green-500" />, trend: "High confidence hits", trendColor: "text-green-500", bg: "bg-green-50 border-green-100" },
    { title: "Failed / Low Confidence", value: metrics.failure.toLocaleString(), icon: <XCircle className="w-5 h-5 text-red-500" />, trend: "Needs review", trendColor: "text-red-500", bg: "bg-red-50 border-red-100" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-500 font-medium text-sm">{stat.title}</h3>
            <div className={`p-2 rounded-lg border ${stat.bg}`}>
              {stat.icon}
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
            <div className={`text-xs font-medium ${stat.trendColor}`}>{stat.trend}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
