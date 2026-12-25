import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
  Search,
  Download,
  Play,
  Pause,
  Terminal,
  Copy,
  ChevronRight,
  AlertCircle,
  TriangleAlert,
  Info,
  Bug,
} from "lucide-react";

type LogLevel = "ERROR" | "WARN" | "INFO" | "DEBUG";

interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: string;
  project: string;
  message: string;
  traceId: string;
  responseTime: number;
}

const logTemplates: Omit<
  LogEntry,
  "id" | "timestamp" | "traceId"
>[] = [
  {
    level: "ERROR",
    service: "payment-api",
    project: "Payment Gateway",
    message: "Payment request timed out after 5000ms",
    responseTime: 5000,
  },
  {
    level: "INFO",
    service: "auth-service",
    project: "Authentication Service",
    message: "User authentication completed successfully",
    responseTime: 92,
  },
  {
    level: "WARN",
    service: "database",
    project: "Payment Gateway",
    message: "Connection pool utilisation exceeded 85%",
    responseTime: 386,
  },
  {
    level: "DEBUG",
    service: "inventory-api",
    project: "E-Commerce API",
    message: "Inventory cache lookup completed",
    responseTime: 24,
  },
  {
    level: "INFO",
    service: "order-service",
    project: "E-Commerce API",
    message: "Order processing completed successfully",
    responseTime: 148,
  },
  {
    level: "ERROR",
    service: "auth-service",
    project: "Authentication Service",
    message: "Token refresh request failed",
    responseTime: 320,
  },
  {
    level: "WARN",
    service: "payment-api",
    project: "Payment Gateway",
    message: "Transaction retry scheduled",
    responseTime: 720,
  },
  {
    level: "INFO",
    service: "database",
    project: "Payment Gateway",
    message: "Database connection established",
    responseTime: 45,
  },
  {
    level: "DEBUG",
    service: "order-service",
    project: "E-Commerce API",
    message: "Order validation completed",
    responseTime: 18,
  },
  {
    level: "ERROR",
    service: "inventory-api",
    project: "E-Commerce API",
    message: "Inventory synchronisation failed",
    responseTime: 2100,
  },
];

const levelColors: Record<LogLevel, string> = {
  ERROR: "text-[#FF8585]",
  WARN: "text-[#F5C477]",
  INFO: "text-[#81D6B3]",
  DEBUG: "text-[#B9A2EF]",
};

const createLog = (
  index: number,
  timestamp: number
): LogEntry => {
  const template =
    logTemplates[index % logTemplates.length];

  return {
    ...template,
    id: crypto.randomUUID(),
    timestamp: new Date(timestamp).toISOString(),
    traceId: `TRC-${crypto.randomUUID().slice(0, 8)}`,
  };
};

const LogExplorer = () => {
  const { project } = useOutletContext<{
    project: string;
  }>();

  const [logs, setLogs] = useState<LogEntry[]>(() => {
    const now = Date.now();

    return Array.from({ length: 30 }, (_, index) =>
      createLog(index, now - index * 30000)
    );
  });

  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("ALL");
  const [service, setService] = useState("ALL");

  const [streaming, setStreaming] = useState(false);

  const [expandedLog, setExpandedLog] =
    useState<string | null>(null);

  const [copyMessage, setCopyMessage] = useState("");

  // Simulated live streaming
  useEffect(() => {
    if (!streaming) return;

    const interval = window.setInterval(() => {
      const index = Math.floor(
        Math.random() * logTemplates.length
      );

      const newLog = createLog(index, Date.now());

      setLogs((previous) =>
        [newLog, ...previous].slice(0, 200)
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, [streaming]);

  // Project filtering
  const projectLogs = logs.filter(
    (log) =>
      project === "All Projects" ||
      log.project === project
  );

  const services = [
    ...new Set(projectLogs.map((log) => log.service)),
  ];

  const activeService = services.includes(service)
    ? service
    : "ALL";

  // Search and level filtering
  const filteredLogs = projectLogs.filter((log) => {
    const query = search.trim().toLowerCase();

    return (
      (level === "ALL" || log.level === level) &&
      (activeService === "ALL" ||
        log.service === activeService) &&
      (
        log.message.toLowerCase().includes(query) ||
        log.service.toLowerCase().includes(query) ||
        log.traceId.toLowerCase().includes(query) ||
        log.project.toLowerCase().includes(query)
      )
    );
  });

  const stats = [
    {
      title: "Errors",
      level: "ERROR",
      icon: AlertCircle,
      color: "text-critical",
    },
    {
      title: "Warnings",
      level: "WARN",
      icon: TriangleAlert,
      color: "text-warning",
    },
    {
      title: "Information",
      level: "INFO",
      icon: Info,
      color: "text-healthy",
    },
    {
      title: "Debug",
      level: "DEBUG",
      icon: Bug,
      color: "text-primary",
    },
  ];

  // Export logs
  const downloadLogs = () => {
    const file = new Blob(
      [JSON.stringify(filteredLogs, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = `opsora-logs-${Date.now()}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // Copy individual log
  const copyLog = async (log: LogEntry) => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(log, null, 2)
      );

      setCopyMessage("Log copied successfully");
    } catch {
      setCopyMessage("Unable to access clipboard");
    }

    window.setTimeout(() => {
      setCopyMessage("");
    }, 2000);
  };

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-heading">
            Log Explorer
          </h1>

          <p className="text-sm text-muted mt-2">
            Search and investigate application events.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={downloadLogs}
            disabled={filteredLogs.length === 0}
            className="flex items-center gap-2
            px-4 py-3 rounded-xl bg-surface
            border border-border text-sm
            font-medium hover:bg-primary-light
            disabled:opacity-50 transition-colors"
          >
            <Download size={17} />
            Export JSON
          </button>

          <button
            type="button"
            onClick={() => setStreaming(!streaming)}
            className="flex items-center gap-2
            px-5 py-3 rounded-xl bg-primary
            text-white text-sm font-medium
            hover:bg-primary-hover transition-colors"
          >
            {streaming ? (
              <Pause size={17} />
            ) : (
              <Play size={17} />
            )}

            {streaming ? "Pause stream" : "Start stream"}
          </button>

        </div>
      </div>

      {/* Summary metrics */}
      <div
        className="grid grid-cols-2 xl:grid-cols-4
        bg-surface rounded-2xl border
        border-border overflow-hidden"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          const count = projectLogs.filter(
            (log) => log.level === stat.level
          ).length;

          return (
            <button
              type="button"
              key={stat.title}
              aria-pressed={level === stat.level}
              onClick={() =>
                setLevel(
                  level === stat.level
                    ? "ALL"
                    : stat.level
                )
              }
              className={`p-5 text-left
                border-r border-border last:border-r-0
                transition-colors
                ${
                  level === stat.level
                    ? "bg-primary-light"
                    : "hover:bg-background"
                }`}
            >

              <div className="flex items-center gap-2">

                <Icon
                  size={18}
                  className={stat.color}
                />

                <span className="text-sm text-muted">
                  {stat.title}
                </span>

              </div>

              <h2 className="text-3xl font-bold mt-3">
                {count}
              </h2>

            </button>
          );
        })}
      </div>

      {/* Search and filters */}
      <div
        className="flex flex-wrap items-center gap-3
        bg-surface border border-border
        rounded-2xl p-4"
      >

        <div className="relative flex-1 min-w-48">

          <Search
            size={18}
            className="absolute left-3 top-1/2
            -translate-y-1/2 text-muted"
          />

          <input
            type="text"
            aria-label="Search logs"
            placeholder="Search messages, services or trace IDs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3
            text-sm bg-background rounded-xl
            border border-border outline-none
            focus:border-primary"
          />

        </div>

        <select
          aria-label="Log level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="px-4 py-3 border border-border
          rounded-xl bg-surface text-sm"
        >
          <option value="ALL">All levels</option>
          <option value="ERROR">Error</option>
          <option value="WARN">Warning</option>
          <option value="INFO">Information</option>
          <option value="DEBUG">Debug</option>
        </select>

        <select
          aria-label="Service"
          value={activeService}
          onChange={(e) => setService(e.target.value)}
          className="px-4 py-3 border border-border
          rounded-xl bg-surface text-sm"
        >
          <option value="ALL">All services</option>

          {services.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setService("ALL");
            setLevel("ALL");
            setExpandedLog(null);
          }}
          className="text-primary font-semibold
          text-sm px-3 hover:underline"
        >
          Reset
        </button>

      </div>

      {/* Dark log console */}
      {/* Dark log console */}
<section className="opsora-console">

        {/* Console header */}
        <div
          className="flex flex-wrap justify-between
          items-center gap-3 px-5 py-4
          bg-[#2D242A] border-b border-white/10"
        >

          <div className="flex items-center gap-3">

            <Terminal
              size={19}
              className="text-[#E8B99A]"
            />

            <span className="text-sm font-medium">
              Application logs
            </span>

            <span
              className="text-xs bg-white/10
              px-2 py-1 rounded-md"
            >
              {filteredLogs.length}
            </span>

          </div>

          <div className="flex items-center gap-2">

            <span
              className={`w-2 h-2 rounded-full ${
                streaming
                  ? "bg-emerald-400 animate-pulse"
                  : "bg-gray-400"
              }`}
            />

            <span className="text-xs text-white/70">
              {streaming
                ? "Simulated live stream"
                : "Demo stream paused"}
            </span>

          </div>
        </div>

        {/* Log entries */}
        <div
          className="max-h-[520px] overflow-auto
          font-mono text-xs"
        >
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="border-b border-white/5"
            >

              <button
                type="button"
                aria-expanded={expandedLog === log.id}
                onClick={() =>
                  setExpandedLog(
                    expandedLog === log.id
                      ? null
                      : log.id
                  )
                }
                className="w-full min-w-[760px]
                grid grid-cols-[20px_90px_70px_150px_1fr]
                gap-3 items-start text-left
                px-5 py-3.5 hover:bg-white/5
                transition-colors"
              >

                <ChevronRight
                  size={14}
                  className={`text-white/40
                    transition-transform
                    ${
                      expandedLog === log.id
                        ? "rotate-90"
                        : ""
                    }`}
                />

                <span className="text-[#B9AFB5]">
                  {new Date(log.timestamp)
                    .toLocaleTimeString("en-GB")}
                </span>

                <span
                  className={`font-bold
                  ${levelColors[log.level]}`}
                >
                  {log.level}
                </span>

                <span className="text-[#E8B99A]">
                  {log.service}
                </span>

                <span className="text-[#E9E4E7]">
                  {log.message}
                </span>

              </button>

              {/* Expanded log details */}
              {expandedLog === log.id && (
                <div
                  className="mx-5 mb-4 p-5
                  bg-[#171317] rounded-xl
                  border border-white/10"
                >

                  <div
                    className="flex justify-between
                    items-center mb-4"
                  >
                    <span className="text-[#E8B99A]">
                      Event details
                    </span>

                    <button
                      type="button"
                      onClick={() => copyLog(log)}
                      className="flex items-center gap-2
                      text-white/70 hover:text-white"
                    >
                      <Copy size={15} />
                      Copy JSON
                    </button>
                  </div>

                  <pre
                    className="text-[#A9D8C4]
                    leading-6 overflow-x-auto"
                  >
                    {JSON.stringify(log, null, 2)}
                  </pre>

                </div>
              )}

            </div>
          ))}

          {filteredLogs.length === 0 && (
            <div className="text-center py-16 text-white/60">
              No matching logs found.
            </div>
          )}

        </div>

        {/* Console footer */}
        <div
          className="px-5 py-3 bg-[#2D242A]
          text-xs text-white/60
          flex justify-between gap-3"
        >
          <span>
            Showing {filteredLogs.length} of{" "}
            {projectLogs.length} events
          </span>

          <span>Simulated data</span>
        </div>

      </section>

      {copyMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6
          bg-primary text-white text-sm
          rounded-xl px-5 py-3
          shadow-lg z-50"
        >
          {copyMessage}
        </div>
      )}

    </div>
  );
};

export default LogExplorer;