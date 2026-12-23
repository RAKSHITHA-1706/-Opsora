export interface DashboardData {
  requests: number;
  incidents: number;
  errors: number;
  latency: number;
  requestTrend: number[];
  incidentTrend: number[];
  errorTrend: number[];
  latencyTrend: number[];
}

export const dashboardData: Record<string, DashboardData> = {
  "All Projects": {
    requests: 128430,
    incidents: 7,
    errors: 1644,
    latency: 248,
    requestTrend: [32, 45, 38, 56, 48, 62, 55, 72, 68, 85],
    incidentTrend: [3, 5, 4, 6, 8, 5, 4, 7, 6, 7],
    errorTrend: [2, 4, 3, 5, 8, 4, 3, 2, 1.5, 1.28],
    latencyTrend: [180, 220, 190, 240, 320, 210, 260, 248],
  },

  "Payment Gateway": {
    requests: 58420,
    incidents: 4,
    errors: 1040,
    latency: 320,
    requestTrend: [22, 30, 28, 35, 42, 38, 45, 50],
    incidentTrend: [1, 2, 3, 2, 4, 3, 5, 4],
    errorTrend: [1, 2, 1.2, 3, 2.5, 2, 1.8, 1.78],
    latencyTrend: [220, 260, 240, 300, 380, 290, 340, 320],
  },

  "E-Commerce API": {
    requests: 42100,
    incidents: 2,
    errors: 464,
    latency: 198,
    requestTrend: [18, 23, 20, 29, 33, 28, 37, 42],
    incidentTrend: [1, 2, 1, 3, 2, 4, 3, 2],
    errorTrend: [2, 3, 1.5, 2, 1.8, 1.4, 1.2, 1.1],
    latencyTrend: [140, 165, 155, 200, 230, 180, 210, 198],
  },

  "Authentication Service": {
    requests: 27910,
    incidents: 1,
    errors: 140,
    latency: 126,
    requestTrend: [10, 14, 12, 18, 16, 20, 24, 28],
    incidentTrend: [0, 1, 2, 1, 0, 2, 1, 1],
    errorTrend: [1, 1.5, 0.8, 1.2, 0.7, 0.9, 0.6, 0.5],
    latencyTrend: [100, 120, 110, 150, 140, 115, 130, 126],
  },
};