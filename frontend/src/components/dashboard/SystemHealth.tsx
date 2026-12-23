import {
  Server,
  Database,
  ShieldCheck,
  CreditCard,
  ShoppingBag,
  Activity,
} from "lucide-react";

interface SystemHealthProps {
  project: string;
}

const services = [
  {
    name: "Payment API",
    project: "Payment Gateway",
    status: "Critical",
    latency: 820,
    uptime: 97.82,
    icon: CreditCard,
  },
  {
    name: "Order Service",
    project: "E-Commerce API",
    status: "Healthy",
    latency: 124,
    uptime: 99.98,
    icon: ShoppingBag,
  },
  {
    name: "Authentication API",
    project: "Authentication Service",
    status: "Healthy",
    latency: 98,
    uptime: 99.99,
    icon: ShieldCheck,
  },
  {
    name: "Payment Database",
    project: "Payment Gateway",
    status: "Degraded",
    latency: 386,
    uptime: 99.12,
    icon: Database,
  },
  {
    name: "Inventory API",
    project: "E-Commerce API",
    status: "Healthy",
    latency: 156,
    uptime: 99.95,
    icon: Server,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Healthy":
      return "text-healthy";

    case "Degraded":
      return "text-warning";

    case "Critical":
      return "text-critical";

    default:
      return "text-muted";
  }
};

const getStatusDot = (status: string) => {
  switch (status) {
    case "Healthy":
      return "bg-healthy";

    case "Degraded":
      return "bg-warning";

    case "Critical":
      return "bg-critical";

    default:
      return "bg-muted";
  }
};

const SystemHealth = ({
  project,
}: SystemHealthProps) => {

  const filteredServices =
    project === "All Projects"
      ? services
      : services.filter(
          (service) => service.project === project
        );

  const healthyCount = filteredServices.filter(
    (service) => service.status === "Healthy"
  ).length;

  return (
    <section
      className="bg-surface border border-border
      rounded-2xl p-5 md:p-6 h-full min-w-0
      shadow-[0_2px_8px_rgba(48,37,40,0.03)]"
    >

      {/* Header */}
      <div
        className="flex items-center
        justify-between gap-3 mb-5"
      >
        <div className="flex items-center gap-2">

          <Activity
            size={20}
            className="text-primary"
          />

          <h2 className="text-lg font-bold text-heading">
            Service health
          </h2>

        </div>

        <span
          className="text-xs font-medium
          text-muted whitespace-nowrap"
        >
          {filteredServices.length} services
        </span>

      </div>

      {/* Health summary */}
      <div className="mb-5">

        <div
          className="flex justify-between
          items-center mb-3"
        >
          <p className="text-sm text-muted">
            Operational services
          </p>

          <p className="text-sm font-semibold text-heading">
            {healthyCount} / {filteredServices.length}
          </p>
        </div>

        <div className="flex gap-1.5">

          {filteredServices.map((service) => (
            <div
              key={service.name}
              title={`${service.name} — ${service.status}`}
              className={`
                flex-1 h-2 rounded-full
                ${getStatusDot(service.status)}
              `}
            />
          ))}

        </div>

      </div>

      {/* Service list */}
      <div className="divide-y divide-border">

        {filteredServices.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.name}
              className="flex items-center
              justify-between gap-3 py-3
              transition-colors duration-200
              hover:bg-background"
            >
              <div
                className="flex items-center
                gap-3 min-w-0"
              >

                <div
                  className="w-9 h-9 rounded-lg
                  bg-background flex items-center
                  justify-center shrink-0"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className="text-primary"
                  />
                </div>

                <div className="min-w-0">

                  <p
                    className="text-sm font-medium
                    text-heading truncate"
                    title={service.name}
                  >
                    {service.name}
                  </p>

                  <p className="text-xs text-muted mt-1">
                    {service.uptime}% uptime
                  </p>

                </div>
              </div>

              <div className="text-right shrink-0">

                <div
                  className={`flex items-center
                  justify-end gap-1.5 text-xs font-semibold
                  ${getStatusColor(service.status)}`}
                >

                  <span
                    className={`
                      w-2 h-2 rounded-full
                      ${getStatusDot(service.status)}
                    `}
                  />

                  {service.status}

                </div>

                <p className="text-xs text-muted mt-1">
                  {service.latency} ms
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default SystemHealth;