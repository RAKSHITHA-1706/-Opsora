import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Activity,
  TriangleAlert,
  CircleAlert,
  Timer,
  CalendarDays,
} from "lucide-react";

import MetricCard from "../../components/dashboard/MetricCard";
import PerformanceChart from "../../components/charts/PerformanceChart";
import SystemHealth from "../../components/dashboard/SystemHealth";
import RecentIncidents from "../../components/dashboard/RecentIncidents";
import AIInsights from "../../components/dashboard/AIInsights";

import { dashboardData } from "../../data/mockData";

interface DashboardContext {
  project: string;
}

const Dashboard = () => {

  const { project } = useOutletContext<DashboardContext>();

  const data =
    dashboardData[project] ?? dashboardData["All Projects"];

  const errorRate =
    data.requests > 0
      ? ((data.errors / data.requests) * 100).toFixed(2)
      : null;

  const metrics = [
    {
      title: "Total Requests",
      value: data.requests.toLocaleString("en-US"),
      icon: Activity,
      color: "#792E43",
      description: "Requests in the last 24 hours",
      data: data.requestTrend,
    },
    {
      title: "Active Incidents",
      value: data.incidents.toString(),
      icon: TriangleAlert,
      color: "#A45D12",
      description: "Currently unresolved",
      data: data.incidentTrend,
    },
    {
      title: "Error Rate",
      value: errorRate === null ? "N/A" : `${errorRate}%`,
      icon: CircleAlert,
      color: "#B83232",
      description: `${data.errors.toLocaleString()} failed requests`,
      data: data.errorTrend,
    },
    {
      title: "P95 Latency",
      value: `${data.latency} ms`,
      icon: Timer,
      color: "#287553",
      description: "95th percentile response time",
      data: data.latencyTrend,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Dashboard heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center
        justify-between gap-4"
      >

        <div>

          <div className="flex items-center gap-3">

            <h1
              className="text-3xl font-bold
              text-heading tracking-tight"
            >
              Overview
            </h1>

            <span
              className="text-xs font-medium
              text-primary bg-primary-light
              px-2.5 py-1 rounded-md"
            >
              Demo data
            </span>

          </div>

          <p className="text-sm text-muted mt-2">
            Monitor application performance and incidents
            across {project === "All Projects"
              ? "your projects"
              : project}.
          </p>

        </div>

        <div
          className="flex items-center gap-2
          bg-surface border border-border
          rounded-xl px-4 py-2.5
          text-sm font-medium text-heading"
        >

          <CalendarDays
            size={17}
            className="text-primary"
          />

          Last 24 hours

        </div>

      </motion.div>

      {/* Row 1 - Metrics */}
      <motion.section
        key={project}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 bg-surface
        border border-border rounded-2xl
        overflow-hidden
        shadow-[0_2px_8px_rgba(48,37,40,0.03)]"
      >

        {metrics.map((metric, index) => (

          <div
            key={metric.title}
            className={`
              min-w-0 border-border
              ${index !== 3 ? "border-b" : ""}
              ${index % 2 === 0 ? "sm:border-r" : ""}
              ${index >= 2 ? "sm:border-b-0" : ""}
              xl:border-b-0
              ${index !== 3 ? "xl:border-r" : ""}
            `}
          >
            <MetricCard {...metric} />
          </div>

        ))}

      </motion.section>

      {/* Row 2 - Graph and service health */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1
        xl:grid-cols-3 gap-6"
      >

        <div className="xl:col-span-2 min-w-0">
          <PerformanceChart project={project} />
        </div>

        <div className="xl:col-span-1 min-w-0">
          <SystemHealth project={project} />
        </div>

      </motion.div>

      {/* Row 3 - Incidents and AI insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1
        xl:grid-cols-3 gap-6"
      >

        <div className="xl:col-span-2 min-w-0">
          <RecentIncidents project={project} />
        </div>

        <div className="xl:col-span-1 min-w-0">
          <AIInsights project={project} />
        </div>

      </motion.div>

    </div>
  );
};

export default Dashboard;