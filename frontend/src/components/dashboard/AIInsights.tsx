import { useState } from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  ArrowUpRight,
  ChevronDown,
  Activity,
  Database,
  ShieldAlert,
  Lightbulb,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

interface AIInsightsProps {
  project: string;
}

const insights = [
  {
    id: 1,
    project: "Payment Gateway",
    title: "Unusual latency spike",
    description:
      "Payment API response time increased significantly.",
    recommendation:
      "Inspect database connections and slow queries. Compare recent deployments with the latency spike.",
    icon: Activity,
    color: "#B83232",
  },
  {
    id: 2,
    project: "Payment Gateway",
    title: "Database pressure",
    description:
      "Repeated connection delays may indicate resource saturation.",
    recommendation:
      "Review connection pool utilisation, active queries and database resource consumption.",
    icon: Database,
    color: "#A45D12",
  },
  {
    id: 3,
    project: "Authentication Service",
    title: "Authentication failures",
    description:
      "Token refresh errors are occurring more frequently.",
    recommendation:
      "Review token expiry configuration and authentication service error logs.",
    icon: ShieldAlert,
    color: "#792E43",
  },
  {
    id: 4,
    project: "E-Commerce API",
    title: "Inventory sync delays",
    description:
      "Inventory updates are taking longer than expected.",
    recommendation:
      "Check pending inventory jobs and processing queue delays.",
    icon: Activity,
    color: "#A45D12",
  },
];

const AIInsights = ({
  project,
}: AIInsightsProps) => {
  const [expanded, setExpanded] = useState<number | null>(
    null
  );

  const filteredInsights =
    project === "All Projects"
      ? insights
      : insights.filter(
          (insight) => insight.project === project
        );

  return (
    <section
      className="relative overflow-hidden
      bg-linear-to-br from-white to-[#F8EEF1]
      border border-border rounded-2xl
      p-5 md:p-6 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">

        <div className="flex items-center gap-2">

          <div
            className="w-10 h-10 rounded-xl
            bg-primary text-white
            flex items-center justify-center"
          >
            <BrainCircuit size={21} />
          </div>

          <div>
            <h2 className="font-bold text-lg text-heading">
              AI Insights
            </h2>

            <p className="text-xs text-muted">
              Sample analysis
            </p>
          </div>

        </div>

        <Link
          to="/insights"
          aria-label="View all AI insights"
          className="p-2 rounded-lg text-primary
          hover:bg-primary-light transition-colors"
        >
          <ArrowUpRight size={19} />
        </Link>

      </div>

      {/* Insights list */}
      <div className="divide-y divide-border">

        {filteredInsights.slice(0, 3).map((insight) => {
          const Icon = insight.icon;

          const isExpanded = expanded === insight.id;

          return (
            <div key={insight.id} className="py-4">

              <div className="flex items-start gap-3">

                <Icon
                  size={19}
                  style={{ color: insight.color }}
                  className="mt-0.5 shrink-0"
                />

                <div className="flex-1 min-w-0">

                  <h3 className="text-sm font-semibold text-heading">
                    {insight.title}
                  </h3>

                  <p
                    className="text-xs text-muted
                    leading-relaxed mt-1.5"
                  >
                    {insight.description}
                  </p>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpanded(
                        isExpanded ? null : insight.id
                      )
                    }
                    className="flex items-center gap-1
                    text-xs font-semibold text-primary mt-3"
                  >
                    {isExpanded
                      ? "Hide recommendation"
                      : "View recommendation"}

                    <ChevronDown
                      size={14}
                      className={`transition-transform
                        duration-300
                        ${isExpanded ? "rotate-180" : ""}
                      `}
                    />
                  </button>

                  <AnimatePresence>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="mt-3 p-3 bg-white/80
                          rounded-lg border border-border
                          flex items-start gap-2"
                        >
                          <Lightbulb
                            size={16}
                            className="text-accent
                            shrink-0 mt-0.5"
                          />

                          <p className="text-xs text-heading leading-relaxed">
                            {insight.recommendation}
                          </p>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>
              </div>
            </div>
          );
        })}

      </div>

      {filteredInsights.length === 0 && (
        <p className="text-sm text-muted py-6">
          No insights available.
        </p>
      )}

    </section>
  );
};

export default AIInsights;