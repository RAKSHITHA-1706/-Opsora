import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  ChartNoAxesCombined,
  Activity,
  Timer,
  TriangleAlert,
  CalendarDays,
} from "lucide-react";

import { dashboardData } from "../../data/mockData";

const colors = [
  "#792E43",
  "#C58B62",
  "#48776A",
];

const Analytics = () => {
  const { project } = useOutletContext<{
    project: string;
  }>();

  const [metric, setMetric] = useState<
    "requests" | "errors" | "latency"
  >("requests");

  const projects = Object.entries(dashboardData)
    .filter(([name]) => name !== "All Projects")
    .map(([name, data], index) => ({
      name,
      requests: data.requests,
      errors: data.errors,
      latency: data.latency,
      incidents: data.incidents,
      color: colors[index % colors.length],
      errorRate:
        data.requests > 0
          ? (data.errors / data.requests) * 100
          : null,
    }));

  const filteredProjects =
    project === "All Projects"
      ? projects
      : projects.filter((item) => item.name === project);

  const selectedData =
    dashboardData[project] ?? dashboardData["All Projects"];

  const totalRequests = selectedData.requests;

  const totalErrors = selectedData.errors;

  const successRate =
    totalRequests > 0
      ? (
          ((totalRequests - totalErrors) / totalRequests) *
          100
        ).toFixed(2)
      : null;

  const stats = [
    {
      title: "Total Requests",
      value: totalRequests.toLocaleString("en-US"),
      icon: ChartNoAxesCombined,
      color: "text-primary",
    },
    {
      title: "Success Rate",
      value: successRate ? `${successRate}%` : "N/A",
      icon: Activity,
      color: "text-healthy",
    },
    {
      title: "Failed Requests",
      value: totalErrors.toLocaleString("en-US"),
      icon: TriangleAlert,
      color: "text-critical",
    },
    {
      title: "P95 Latency",
      value: `${selectedData.latency} ms`,
      icon: Timer,
      color: "text-warning",
    },
  ];

  const metricLabels = {
    requests: "Requests",
    errors: "Errors",
    latency: "Latency (ms)",
  };

  const distributionData =
    project === "All Projects"
      ? projects.map((item) => ({
          name: item.name,
          value: item.requests,
          color: item.color,
        }))
      : [
          {
            name: "Successful",
            value: totalRequests - totalErrors,
            color: "#48776A",
          },
          {
            name: "Failed",
            value: totalErrors,
            color: "#B83232",
          },
        ];

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>

          <div className="flex items-center gap-3">

            <h1
              className="text-3xl font-bold text-heading"
            >
              Analytics
            </h1>

            <span
              className="bg-primary-light text-primary
              text-xs px-3 py-1 rounded-md"
            >
              Demo data
            </span>

          </div>

          <p className="text-sm text-muted mt-2">
            Analyse application performance and reliability.
          </p>

        </div>

        <div
          className="flex items-center gap-2
          bg-surface border border-border
          px-4 py-3 rounded-xl text-sm"
        >
          <CalendarDays
            size={17}
            className="text-primary"
          />

          Last 24 hours
        </div>
      </div>

      {/* Summary metrics */}
      <motion.div
        key={project}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-2 xl:grid-cols-4
        bg-surface border border-border
        rounded-2xl overflow-hidden"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="p-5 md:p-6 border-r
              border-border last:border-r-0"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={18}
                  className={stat.color}
                />

                <p className="text-sm text-muted">
                  {stat.title}
                </p>
              </div>

              <h2
                className="text-2xl xl:text-3xl
                font-bold text-heading mt-4"
              >
                {stat.value}
              </h2>

            </div>
          );
        })}
      </motion.div>

      {/* Charts */}
      <div
        className="grid grid-cols-1
        xl:grid-cols-3 gap-6"
      >

        {/* Bar chart */}
        <section
          className="xl:col-span-2 bg-surface
          border border-border rounded-2xl
          p-5 md:p-6 min-w-0"
        >

          <div
            className="flex flex-wrap items-center
            justify-between gap-4 mb-8"
          >
            <div>

              <h2 className="text-lg font-bold">
                Project performance
              </h2>

              <p className="text-xs text-muted mt-1">
                Compare application metrics
              </p>

            </div>

            <div
              className="flex flex-wrap gap-1
              bg-background rounded-xl
              border border-border p-1"
            >
              {(["requests", "errors", "latency"] as const)
                .map((item) => (
                  <button
                    type="button"
                    key={item}
                    aria-pressed={metric === item}
                    onClick={() => setMetric(item)}
                    className={`
                      px-3 py-2 rounded-lg
                      text-xs font-medium
                      transition-colors
                      ${
                        metric === item
                          ? "bg-primary text-white"
                          : "text-muted hover:text-primary"
                      }
                    `}
                  >
                    {metricLabels[item]}
                  </button>
                ))}
            </div>

          </div>

          <div className="h-72 w-full">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={filteredProjects}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 20,
                }}
              >

                <CartesianGrid
                  stroke="#E8DFDA"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "#746568",
                  }}
                  tickMargin={12}
                  interval={0}
                  tickFormatter={(name: string) =>
                    name === "Authentication Service"
                      ? "Auth Service"
                      : name === "Payment Gateway"
                      ? "Payment"
                      : "E-Commerce"
                  }
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "#746568",
                  }}
                  tickFormatter={(value: number) =>
                    value >= 1000
                      ? `${value / 1000}k`
                      : String(value)
                  }
                />

                <Tooltip
                  cursor={{ fill: "#F9F6F3" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E8DFDA",
                    backgroundColor: "#FFFFFF",
                    fontSize: "13px",
                  }}
                />

                <Bar
                  dataKey={metric}
                  name={metricLabels[metric]}
                  radius={[8, 8, 0, 0]}
                  maxBarSize={75}
                  animationDuration={800}
                >
                  {filteredProjects.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Bar>

              </BarChart>

            </ResponsiveContainer>

          </div>

        </section>

        {/* Donut chart */}
        <section
          className="bg-surface border border-border
          rounded-2xl p-6 min-w-0"
        >

          <h2 className="text-lg font-bold">
            Request distribution
          </h2>

          <p className="text-xs text-muted mt-1">
            {project === "All Projects"
              ? "Traffic contribution by project"
              : "Successful and failed requests"}
          </p>

          <div className="relative h-56">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>

                <Pie
                  data={distributionData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={3}
                  stroke="none"
                  animationDuration={900}
                >
                  {distributionData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E8DFDA",
                    fontSize: "13px",
                  }}
                />

              </PieChart>
            </ResponsiveContainer>

            <div
              className="absolute inset-0
              flex flex-col items-center justify-center
              pointer-events-none"
            >
              <h3 className="text-xl font-bold">
                {totalRequests.toLocaleString("en-US")}
              </h3>

              <p className="text-xs text-muted">
                Requests
              </p>
            </div>

          </div>

          {/* Chart legend */}
          <div className="space-y-3">

            {distributionData.map((item) => (
              <div
                key={item.name}
                className="flex items-center
                justify-between gap-3"
              >
                <div className="flex items-center gap-2">

                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  <span className="text-xs text-muted">
                    {item.name}
                  </span>

                </div>

                <span className="text-xs font-semibold">
                  {totalRequests > 0
                    ? `${(
                        (item.value / totalRequests) *
                        100
                      ).toFixed(1)}%`
                    : "N/A"}
                </span>

              </div>
            ))}

          </div>

        </section>

      </div>

      {/* Performance table */}
      <section
        className="bg-surface border border-border
        rounded-2xl overflow-hidden"
      >

        <div className="p-6">

          <h2 className="text-lg font-bold">
            Performance breakdown
          </h2>

          <p className="text-sm text-muted mt-1">
            Detailed application performance metrics
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead
              className="bg-background text-muted
              text-xs border-y border-border"
            >
              <tr>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Requests</th>
                <th className="px-6 py-4">Errors</th>
                <th className="px-6 py-4">Error rate</th>
                <th className="px-6 py-4">P95 latency</th>
                <th className="px-6 py-4">Incidents</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">

              {filteredProjects.map((item) => (
                <tr
                  key={item.name}
                  className="text-sm hover:bg-background
                  transition-colors"
                >

                  <td
                    className="px-6 py-5 font-semibold
                    whitespace-nowrap"
                  >
                    {item.name}
                  </td>

                  <td className="px-6 py-5">
                    {item.requests.toLocaleString("en-US")}
                  </td>

                  <td className="px-6 py-5 text-critical">
                    {item.errors.toLocaleString("en-US")}
                  </td>

                  <td className="px-6 py-5">

                    <span
                      className={`font-semibold ${
                        item.errorRate === null
                          ? "text-muted"
                          : item.errorRate > 1.5
                          ? "text-critical"
                          : item.errorRate > 1
                          ? "text-warning"
                          : "text-healthy"
                      }`}
                    >
                      {item.errorRate === null
                        ? "N/A"
                        : `${item.errorRate.toFixed(2)}%`}
                    </span>

                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {item.latency} ms
                  </td>

                  <td className="px-6 py-5">
                    {item.incidents}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
};

export default Analytics;