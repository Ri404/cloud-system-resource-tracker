// البيانات التجريبية الأولية لنظام متابعة الموارد السحابية

const INITIAL_RESOURCES = [
  {
    id: "res-01",
    name: "app-server-prod-01",
    type: "Compute",
    environment: "Production",
    region: "me-riyadh-1",
    status: "Running",
    cpu: "4 vCPU (22% usage)",
    memory: "16 GB RAM (58% usage)",
    storage: "120 GB NVMe",
    updatedAt: "2026-12-15 14:20",
    notes: "Primary application node hosting core web APIs."
  },
  {
    id: "res-02",
    name: "core-db-primary",
    type: "Database",
    environment: "Production",
    region: "me-riyadh-1",
    status: "Warning",
    cpu: "8 vCPU (78% usage)",
    memory: "32 GB RAM (84% usage)",
    storage: "500 GB SSD",
    updatedAt: "2026-12-15 13:55",
    notes: "High connection count during peak hours; check slow queries."
  },
  {
    id: "res-03",
    name: "backups-object-bucket",
    type: "Storage",
    environment: "Production",
    region: "me-jeddah-1",
    status: "Running",
    cpu: "N/A",
    memory: "N/A",
    storage: "2.4 TB Object Storage",
    updatedAt: "2026-12-15 11:10",
    notes: "Automated daily snapshots replicated to secondary region."
  },
  {
    id: "res-04",
    name: "api-gateway-edge",
    type: "Network",
    environment: "Production",
    region: "me-riyadh-1",
    status: "Running",
    cpu: "2 vCPU (19% usage)",
    memory: "8 GB RAM (41% usage)",
    storage: "40 GB SSD",
    updatedAt: "2026-12-15 09:40",
    notes: "Handles TLS termination and rate limiting for external traffic."
  },
  {
    id: "res-05",
    name: "worker-queue-staging",
    type: "Compute",
    environment: "Staging",
    region: "me-riyadh-1",
    status: "Stopped",
    cpu: "2 vCPU (0% usage)",
    memory: "8 GB RAM (0% usage)",
    storage: "60 GB SSD",
    updatedAt: "2026-12-14 21:05",
    notes: "Stopped overnight to optimize staging compute costs."
  },
  {
    id: "res-06",
    name: "analytics-db-stage",
    type: "Database",
    environment: "Staging",
    region: "me-riyadh-1",
    status: "Running",
    cpu: "4 vCPU (31% usage)",
    memory: "16 GB RAM (52% usage)",
    storage: "250 GB SSD",
    updatedAt: "2026-12-14 18:30",
    notes: "Used for schema migration testing before production release."
  },
  {
    id: "res-07",
    name: "sandbox-vm-dev",
    type: "Compute",
    environment: "Development",
    region: "me-jeddah-1",
    status: "Warning",
    cpu: "2 vCPU (88% usage)",
    memory: "4 GB RAM (91% usage)",
    storage: "50 GB SSD",
    updatedAt: "2026-12-14 16:15",
    notes: "Memory spike detected during local container build test."
  },
  {
    id: "res-08",
    name: "vpn-tunnel-core",
    type: "Network",
    environment: "Production",
    region: "me-riyadh-1",
    status: "Running",
    cpu: "2 vCPU (14% usage)",
    memory: "4 GB RAM (35% usage)",
    storage: "30 GB SSD",
    updatedAt: "2026-12-14 10:00",
    notes: "Site-to-site encrypted tunnel active and healthy."
  }
];

const INITIAL_LOGS = [
  {
    id: "log-01",
    resourceId: "res-02",
    resourceName: "core-db-primary",
    severity: "Warning",
    message: "Memory usage reached 84% on primary database.",
    timestamp: "2026-12-15 13:55",
    resolved: false
  },
  {
    id: "log-02",
    resourceId: "res-07",
    resourceName: "sandbox-vm-dev",
    severity: "Warning",
    message: "High CPU (88%) and RAM (91%) detected on dev VM.",
    timestamp: "2026-12-14 16:15",
    resolved: false
  },
  {
    id: "log-03",
    resourceId: "res-05",
    resourceName: "worker-queue-staging",
    severity: "Info",
    message: "Instance status changed to Stopped for cost savings.",
    timestamp: "2026-12-14 21:05",
    resolved: true
  },
  {
    id: "log-04",
    resourceId: "res-03",
    resourceName: "backups-object-bucket",
    severity: "Info",
    message: "Daily automated backup snapshot completed.",
    timestamp: "2026-12-15 11:10",
    resolved: true
  }
];