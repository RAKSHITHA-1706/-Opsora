import { useState } from "react";
import { Activity } from "lucide-react";

import {
  Area,
  Line,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { dashboardData } from "../../data/mockData";

interface PerformanceChartProps {
  project: string;
}

const requestWeights = [
  18, 15, 12, 10, 14, 20,
  28, 38, 45, 56, 48, 62,
  55, 70, 60, 75, 68, 85,
  74, 62, 78, 65, 48, 38,
];

const errorWeights = [
  4, 3, 2, 4, 3, 5,
  8, 6, 10, 14, 9, 12,
  18, 32, 15, 11, 8, 12,
  20, 10, 8, 6, 5, 4,
];

const distribute = (total: number, weights: number[]) => {
  const sum = weights.reduce((a, b) => a + b, 0);

  let cumulative = 0;
  let previous = 0;

  return weights.map((weight) => {
    cumulative += weight;

    const current = Math.round((total * cumulative) / sum);
    const value = current - previous;

    previous = current;

    return value;
  });
};

const PerformanceChart = ({
  project,
}: PerformanceChartProps) => {

  const [range, setRange] = useState(24);

  const selectedData =
    dashboardData[project] ?? dashboardData["All Projects"];

  const requests = distribute(
    selectedData.requests,
    requestWeights
  );

  const errors = distribute(
    selectedData.errors,
    errorWeights
  );

  const chartData = requests.map((value, index) => ({
    time: index === 23 ? "Now" : `${23 - index}h ago`,
    requests: value,
    errors: errors[index],
  }));

  const filteredData = chartData.slice(-range);

  return (
    <section
      className="bg-surface border border-border
      rounded-2xl p-5 md:p-6 min-w-0
      shadow-[0_2px_8px_rgba(48,37,40,0.03)]"
    >
      {/* Chart header */}
      <div
        className="flex flex-wrap items-center
        justify-between gap-4 mb-6"
      >
        <div>

          <div className="flex items-center gap-2">

            <Activity
              size={20}
              className="text-primary"
            />

            <h2 className="text-lg font-bold text-heading">
              Traffic overview
            </h2>

          </div>

          <p className="text-sm text-muted mt-1">
            Request volume and application errors
          </p>

        </div>

        {/* Time range selector */}
        <div
          className="flex items-center gap-1
          bg-background rounded-xl p-1
          border border-border"
        >
          {[6, 12, 24].map((hours) => (
            <button
              type="button"
              key={hours}
              onClick={() => setRange(hours)}
              aria-pressed={range === hours}
              className={`
                px-3 py-1.5 rounded-lg
                text-xs font-semibold
                transition-all duration-200
                ${
                  range === hours
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted hover:text-primary"
                }
              `}
            >
              {hours}H
            </button>
          ))}
        </div>
      </div>

      {/* Chart legend */}
      <div className="flex flex-wrap items-center gap-6 mb-6">

        <div className="flex items-center gap-2">

          <span
            className="w-3 h-3 rounded-sm bg-primary"
          />

          <span className="text-xs text-muted">
            Requests · Left axis
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span
            className="w-3 h-3 rounded-sm bg-accent"
          />

          <span className="text-xs text-muted">
            Errors · Right axis
          </span>

        </div>

      </div>

      {/* Main graph */}
      <div className="w-full h-64">

        <ResponsiveContainer width="100%" height="100%">

          <ComposedChart
            data={filteredData}
            margin={{
              top: 10,
              right: 0,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>

              <linearGradient
                id="trafficGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#792E43"
                  stopOpacity={0.28}
                />

                <stop
                  offset="100%"
                  stopColor="#792E43"
                  stopOpacity={0.01}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#E8DFDA"
              strokeDasharray="4 5"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#746568",
                fontSize: 11,
              }}
              minTickGap={20}
              tickMargin={12}
            />

            <YAxis
              yAxisId="requests"
              axisLine={false}
              tickLine={false}
              width={48}
              tick={{
                fill: "#746568",
                fontSize: 11,
              }}
              tickFormatter={(value) =>
                value >= 1000
                  ? `${(value / 1000).toFixed(1)}k`
                  : String(value)
              }
            />

            <YAxis
              yAxisId="errors"
              orientation="right"
              axisLine={false}
              tickLine={false}
              width={36}
              allowDecimals={false}
              tick={{
                fill: "#A45D12",
                fontSize: 11,
              }}
            />

            <Tooltip
              cursor={{
                stroke: "#792E43",
                strokeDasharray: "4 4",
              }}
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E8DFDA",
                borderRadius: "12px",
                boxShadow: "0 8px 24px rgba(48,37,40,0.08)",
                fontSize: "13px",
                padding: "12px",
              }}
              labelStyle={{
                color: "#302528",
                fontWeight: 600,
                marginBottom: "6px",
              }}
            />

            <Area
              yAxisId="requests"
              type="monotone"
              dataKey="requests"
              name="Requests"
              stroke="#792E43"
              strokeWidth={2.5}
              fill="url(#trafficGradient)"
              animationDuration={1200}
              activeDot={{
                r: 5,
                fill: "#792E43",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
            />

            <Line
              yAxisId="errors"
              type="monotone"
              dataKey="errors"
              name="Errors"
              stroke="#C58B62"
              strokeWidth={2.5}
              dot={false}
              animationDuration={1200}
              activeDot={{
                r: 5,
                fill: "#C58B62",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
            />

          </ComposedChart>

        </ResponsiveContainer>

      </div>

    </section>
  );
};

export default PerformanceChart;