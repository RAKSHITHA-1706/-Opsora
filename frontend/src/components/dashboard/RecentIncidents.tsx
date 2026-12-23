import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  TriangleAlert,
} from "lucide-react";

interface RecentIncidentsProps {
  project: string;
}

const incidents = [
  {
    id: "INC-1007",
    title: "Payment API timeout",
    project: "Payment Gateway",
    severity: "Critical",
    status: "Open",
    time: "2 min ago",
  },
  {
    id: "INC-1006",
    title: "Database connection spike",
    project: "Payment Gateway",
    severity: "High",
    status: "Investigating",
    time: "8 min ago",
  },
  {
    id: "INC-1005",
    title: "Inventory sync delay",
    project: "E-Commerce API",
    severity: "Medium",
    status: "Open",
    time: "15 min ago",
  },
  {
    id: "INC-1004",
    title: "Token refresh failures",
    project: "Authentication Service",
    severity: "High",
    status: "Investigating",
    time: "24 min ago",
  },
  {
    id: "INC-1003",
    title: "Order processing delay",
    project: "E-Commerce API",
    severity: "Medium",
    status: "Open",
    time: "36 min ago",
  },
  {
    id: "INC-1002",
    title: "Transaction retry failures",
    project: "Payment Gateway",
    severity: "High",
    status: "Open",
    time: "48 min ago",
  },
  {
    id: "INC-1001",
    title: "Webhook delivery delay",
    project: "Payment Gateway",
    severity: "Low",
    status: "Open",
    time: "1 hour ago",
  },
];

const severityStyles: Record<string, string> = {
  Critical: "bg-[#FDECEC] text-[#B83232]",
  High: "bg-[#FFF0E2] text-[#A45D12]",
  Medium: "bg-[#F7EBD9] text-[#8B621D]",
  Low: "bg-[#E9F5EE] text-[#287553]",
};

const statusStyles: Record<string, string> = {
  Open: "bg-[#B83232]",
  Investigating: "bg-[#D4933B]",
  Resolved: "bg-[#287553]",
};

const RecentIncidents = ({
  project,
}: RecentIncidentsProps) => {

  const filteredIncidents =
    project === "All Projects"
      ? incidents
      : incidents.filter(
          (incident) => incident.project === project
        );

  return (
    <section
      className="bg-surface border border-border
      rounded-2xl overflow-hidden h-full
      shadow-[0_2px_8px_rgba(48,37,40,0.03)]"
    >

      {/* Header */}
      <div
        className="flex items-center justify-between
        gap-3 p-5 md:p-6"
      >
        <div>

          <div className="flex items-center gap-2">

            <TriangleAlert
              size={19}
              className="text-primary"
            />

            <h2
              className="text-lg font-bold text-heading"
            >
              Recent incidents
            </h2>

          </div>

          <p className="text-sm text-muted mt-1">
            Latest issues requiring attention
          </p>

        </div>

        <Link
          to="/incidents"
          className="flex items-center gap-1
          text-primary text-sm font-semibold
          hover:underline whitespace-nowrap"
        >
          View all

          <ArrowUpRight size={16} />
        </Link>

      </div>

      {/* Incident table */}
      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead>
            <tr
              className="bg-background
              text-muted text-xs
              border-y border-border"
            >
              <th className="px-5 py-3 font-medium">
                Incident
              </th>

              <th className="px-4 py-3 font-medium">
                Severity
              </th>

              <th className="px-4 py-3 font-medium">
                Status
              </th>

              <th className="px-5 py-3 font-medium">
                Detected
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">

            {filteredIncidents.slice(0, 5).map((incident) => (
              <tr
                key={incident.id}
                className="hover:bg-background/70
                transition-colors duration-200"
              >

                <td className="px-5 py-4">

                  <p
                    className="text-sm font-semibold
                    text-heading whitespace-nowrap"
                  >
                    {incident.title}
                  </p>

                  <p
                    className="text-xs text-muted mt-1"
                  >
                    {incident.id}
                  </p>

                </td>

                <td className="px-4 py-4">

                  <span
                    className={`
                      px-2.5 py-1 rounded-md
                      text-xs font-medium
                      ${severityStyles[incident.severity]}
                    `}
                  >
                    {incident.severity}
                  </span>

                </td>

                <td className="px-4 py-4">

                  <div
                    className="flex items-center
                    gap-2 text-xs text-heading
                    whitespace-nowrap"
                  >

                    <span
                      className={`
                        w-2 h-2 rounded-full
                        ${statusStyles[incident.status]}
                      `}
                    />

                    {incident.status}

                  </div>

                </td>

                <td
                  className="px-5 py-4 text-xs
                  text-muted whitespace-nowrap"
                >
                  {incident.time}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {filteredIncidents.length === 0 && (
          <p className="p-8 text-center text-sm text-muted">
            No incidents found.
          </p>
        )}

      </div>

    </section>
  );
};

export default RecentIncidents;