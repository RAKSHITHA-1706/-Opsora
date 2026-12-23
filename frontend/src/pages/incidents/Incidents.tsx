import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
  Search,
  TriangleAlert,
  CircleCheck,
  Clock,
  X,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

interface Incident {
  id: string;
  title: string;
  project: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Open" | "Investigating" | "Resolved";
  description: string;
  time: string;
  resolution: string;
}

const initialIncidents: Incident[] = [
  {
    id: "INC-1007",
    title: "Payment API timeout",
    project: "Payment Gateway",
    severity: "Critical",
    status: "Open",
    description:
      "Payment requests are exceeding the configured timeout.",
    time: "2 min ago",
    resolution: "",
  },
  {
    id: "INC-1006",
    title: "Database connection spike",
    project: "Payment Gateway",
    severity: "High",
    status: "Investigating",
    description:
      "Database connection usage has increased unexpectedly.",
    time: "8 min ago",
    resolution: "",
  },
  {
    id: "INC-1005",
    title: "Inventory sync delay",
    project: "E-Commerce API",
    severity: "Medium",
    status: "Open",
    description:
      "Inventory updates are taking longer than expected.",
    time: "15 min ago",
    resolution: "",
  },
  {
    id: "INC-1004",
    title: "Token refresh failures",
    project: "Authentication Service",
    severity: "High",
    status: "Investigating",
    description:
      "Multiple token refresh requests have failed.",
    time: "24 min ago",
    resolution: "",
  },
  {
    id: "INC-1003",
    title: "Order processing delay",
    project: "E-Commerce API",
    severity: "Medium",
    status: "Open",
    description:
      "Orders are waiting in the processing queue.",
    time: "36 min ago",
    resolution: "",
  },
  {
    id: "INC-1002",
    title: "Transaction retry failures",
    project: "Payment Gateway",
    severity: "High",
    status: "Open",
    description:
      "Automatic transaction retries are failing.",
    time: "48 min ago",
    resolution: "",
  },
  {
    id: "INC-1001",
    title: "Webhook delivery delay",
    project: "Payment Gateway",
    severity: "Low",
    status: "Open",
    description:
      "Webhook delivery is experiencing intermittent delays.",
    time: "1 hour ago",
    resolution: "",
  },
];

const severityColors = {
  Critical: "bg-red-50 text-red-700",
  High: "bg-orange-50 text-orange-700",
  Medium: "bg-amber-50 text-amber-800",
  Low: "bg-green-50 text-green-700",
};

const statusColors = {
  Open: "text-critical",
  Investigating: "text-warning",
  Resolved: "text-healthy",
};

const storageKey = "opsora-demo-incidents";

const Incidents = () => {
  const { project } = useOutletContext<{
    project: string;
  }>();

  const [incidents, setIncidents] = useState<Incident[]>(
    () => {
      try {
        const saved = localStorage.getItem(storageKey);

        if (saved) {
          const parsed = JSON.parse(saved);

          if (Array.isArray(parsed)) {
            return parsed;
          }
        }
      } catch {
        return initialIncidents;
      }

      return initialIncidents;
    }
  );

  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [status, setStatus] = useState("All");

  const [selected, setSelected] =
    useState<Incident | null>(null);

  const [resolution, setResolution] = useState("");

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const projectIncidents = incidents.filter(
    (incident) =>
      project === "All Projects" ||
      incident.project === project
  );

  const filteredIncidents = projectIncidents.filter(
    (incident) => {
      const query = search.toLowerCase();

      return (
        (
          incident.title.toLowerCase().includes(query) ||
          incident.id.toLowerCase().includes(query) ||
          incident.project.toLowerCase().includes(query)
        ) &&
        (severity === "All" ||
          incident.severity === severity) &&
        (status === "All" ||
          incident.status === status)
      );
    }
  );

  const openIncident = (incident: Incident) => {
    setSelected(incident);
    setResolution(incident.resolution);
    setError("");
    setMessage("");
  };

  const updateStatus = (
    newStatus: Incident["status"]
  ) => {
    if (!selected) return;

    if (
      newStatus === "Resolved" &&
      !resolution.trim()
    ) {
      setError("Please enter resolution notes.");
      return;
    }

    const updated = incidents.map((incident) =>
      incident.id === selected.id
        ? {
            ...incident,
            status: newStatus,
            resolution: resolution.trim(),
          }
        : incident
    );

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(updated)
      );

      setIncidents(updated);
      setSelected(null);
      setError("");

      setMessage(
        `${selected.id} updated to ${newStatus}.`
      );
    } catch {
      setError("Unable to save changes in this browser.");
    }
  };

  const stats = [
    {
      title: "Total Incidents",
      value: projectIncidents.length,
      icon: AlertCircle,
      color: "text-primary",
    },
    {
      title: "Open",
      value: projectIncidents.filter(
        (item) => item.status === "Open"
      ).length,
      icon: TriangleAlert,
      color: "text-critical",
    },
    {
      title: "Investigating",
      value: projectIncidents.filter(
        (item) => item.status === "Investigating"
      ).length,
      icon: Clock,
      color: "text-warning",
    },
    {
      title: "Resolved",
      value: projectIncidents.filter(
        (item) => item.status === "Resolved"
      ).length,
      icon: CircleCheck,
      color: "text-healthy",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold text-heading">
          Incidents
        </h1>

        <p className="text-sm text-muted mt-2">
          Investigate, manage and resolve application issues.
        </p>
      </div>

      {/* Summary metrics */}
      <div
        className="grid grid-cols-2 xl:grid-cols-4
        bg-surface border border-border
        rounded-2xl overflow-hidden"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="p-5 border-r border-border
              last:border-r-0"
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
                className="text-3xl font-bold
                text-heading mt-3"
              >
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {message && (
        <p
          role="status"
          className="bg-green-50 text-healthy
          rounded-xl p-4 text-sm"
        >
          {message}
        </p>
      )}

      {/* Incident management panel */}
      <section
        className="bg-surface rounded-2xl
        border border-border overflow-hidden"
      >

        {/* Search and filters */}
        <div
          className="flex flex-wrap gap-3
          items-center justify-between p-5"
        >
          <div className="relative flex-1 min-w-48">

            <Search
              size={18}
              className="absolute left-3 top-1/2
              -translate-y-1/2 text-muted"
            />

            <input
              type="text"
              aria-label="Search incidents"
              placeholder="Search incidents or IDs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3
              bg-background border border-border
              rounded-xl text-sm outline-none
              focus:border-primary"
            />
          </div>

          <select
            aria-label="Filter severity"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            className="border border-border rounded-xl
            px-4 py-3 text-sm bg-surface"
          >
            <option value="All">All severity</option>
            <option>Critical</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            aria-label="Filter status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-border rounded-xl
            px-4 py-3 text-sm bg-surface"
          >
            <option value="All">All status</option>
            <option>Open</option>
            <option>Investigating</option>
            <option>Resolved</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSeverity("All");
              setStatus("All");
            }}
            className="text-sm font-semibold
            text-primary hover:underline"
          >
            Reset
          </button>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead
              className="bg-background text-muted
              text-xs border-y border-border"
            >
              <tr>
                <th className="px-5 py-4">Incident ID</th>
                <th className="px-5 py-4">Incident</th>
                <th className="px-5 py-4">Severity</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Detected</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredIncidents.map((incident) => (
                <tr
                  key={incident.id}
                  className="hover:bg-background
                  transition-colors"
                >
                  <td
                    className="px-5 py-5 text-sm
                    font-semibold text-primary whitespace-nowrap"
                  >
                    {incident.id}
                  </td>

                  <td className="px-5 py-5">
                    <p
                      className="text-sm font-semibold
                      text-heading whitespace-nowrap"
                    >
                      {incident.title}
                    </p>

                    <p className="text-xs text-muted mt-1">
                      {incident.project}
                    </p>
                  </td>

                  <td className="px-5 py-5">
                    <span
                      className={`px-3 py-1 rounded-md
                      text-xs font-medium
                      ${severityColors[incident.severity]}`}
                    >
                      {incident.severity}
                    </span>
                  </td>

                  <td
                    className={`px-5 py-5 text-sm
                    font-medium
                    ${statusColors[incident.status]}`}
                  >
                    {incident.status}
                  </td>

                  <td
                    className="px-5 py-5 text-xs
                    text-muted whitespace-nowrap"
                  >
                    {incident.time}
                  </td>

                  <td className="px-5 py-5">
                    <button
                      type="button"
                      onClick={() => openIncident(incident)}
                      className="flex items-center gap-1
                      text-primary text-sm font-semibold
                      hover:underline"
                    >
                      View
                      <ArrowRight size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredIncidents.length === 0 && (
            <p className="text-center py-12 text-muted">
              No matching incidents found.
            </p>
          )}
        </div>

        <div
          className="p-4 border-t border-border
          text-xs text-muted"
        >
          Showing {filteredIncidents.length} of{" "}
          {projectIncidents.length} incidents · Demo data
        </div>

      </section>

      {/* Incident details panel */}
      {selected && (
        <div
          className="fixed inset-0 z-[60]
          bg-black/30 backdrop-blur-sm
          flex justify-end"
          onClick={() => setSelected(null)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Incident details"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full
            bg-surface shadow-2xl
            overflow-y-auto p-7"
          >
            <div
              className="flex justify-between
              items-center mb-8"
            >
              <h2 className="text-xl font-bold">
                Incident details
              </h2>

              <button
                type="button"
                aria-label="Close incident details"
                onClick={() => setSelected(null)}
                className="p-2 hover:bg-background rounded-lg"
              >
                <X size={22} />
              </button>
            </div>

            <p className="text-primary text-sm font-semibold">
              {selected.id}
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {selected.title}
            </h2>

            <p className="text-muted text-sm mt-2">
              {selected.project} · {selected.time}
            </p>

            <div className="flex items-center gap-4 mt-5">

              <span
                className={`px-3 py-1 rounded-lg
                text-sm font-medium
                ${severityColors[selected.severity]}`}
              >
                {selected.severity}
              </span>

              <span
                className={`text-sm font-semibold
                ${statusColors[selected.status]}`}
              >
                {selected.status}
              </span>
            </div>

            <div
              className="mt-8 p-5 rounded-xl
              bg-background border border-border"
            >
              <h3 className="font-semibold text-sm">
                Description
              </h3>

              <p
                className="text-sm text-muted
                leading-relaxed mt-2"
              >
                {selected.description}
              </p>
            </div>

            <div className="mt-8">
              <label
                htmlFor="resolution"
                className="block text-sm font-semibold mb-3"
              >
                Resolution notes
              </label>

              <textarea
                id="resolution"
                rows={5}
                value={resolution}
                readOnly={selected.status === "Resolved"}
                onChange={(e) => {
                  setResolution(e.target.value);
                  setError("");
                }}
                placeholder="Describe the cause and steps taken to resolve this incident..."
                className="w-full p-4 rounded-xl
                border border-border text-sm
                outline-none focus:border-primary
                focus:ring-4 focus:ring-primary/10
                resize-none"
              />

              {error && (
                <p
                  role="alert"
                  className="text-critical text-xs mt-2"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 mt-7">

              {selected.status === "Open" && (
                <button
                  type="button"
                  onClick={() =>
                    updateStatus("Investigating")
                  }
                  className="w-full py-3 rounded-xl
                  border border-primary text-primary
                  font-semibold text-sm
                  hover:bg-primary-light"
                >
                  Start investigation
                </button>
              )}

              {selected.status !== "Resolved" && (
                <button
                  type="button"
                  onClick={() => updateStatus("Resolved")}
                  className="w-full py-3 rounded-xl
                  bg-primary text-white
                  font-semibold text-sm
                  hover:bg-primary-hover"
                >
                  Mark as resolved
                </button>
              )}

              {selected.status === "Resolved" && (
                <button
                  type="button"
                  onClick={() => updateStatus("Open")}
                  className="w-full py-3 rounded-xl
                  bg-primary text-white
                  font-semibold text-sm"
                >
                  Reopen incident
                </button>
              )}

            </div>
          </aside>
        </div>
      )}

    </div>
  );
};

export default Incidents;