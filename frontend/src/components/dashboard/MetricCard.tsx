import { useId } from "react";
import type { LucideIcon } from "lucide-react";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: string;
  data: number[];
}

const MetricCard = ({
  title,
  value,
  description,
  icon: Icon,
  color,
  data,
}: MetricCardProps) => {

  const gradientId = useId().replace(/:/g, "");

  const chartData = data.map((value) => ({
    value,
  }));

  return (
    <div
      className="relative min-w-0 p-5 xl:p-6
      transition-colors duration-300
      hover:bg-background/70"
    >
      {/* Metric title */}
      <div className="flex items-center gap-2 mb-4">

        <Icon
          size={18}
          strokeWidth={1.8}
          style={{ color }}
        />

        <p className="text-sm font-medium text-muted">
          {title}
        </p>

      </div>

      {/* Metric value */}
      <h2
        className="text-3xl font-bold
        tracking-tight text-heading"
      >
        {value}
      </h2>

      {/* Mini trend graph */}
      <div
        className="h-12 w-full mt-3 mb-2"
        aria-hidden="true"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>

            <defs>
              <linearGradient
                id={gradientId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={color}
                  stopOpacity={0.22}
                />

                <stop
                  offset="100%"
                  stopColor={color}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              animationDuration={1200}
            />

          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Description */}
      <p className="text-xs text-muted">
        {description}
      </p>

    </div>
  );
};

export default MetricCard;