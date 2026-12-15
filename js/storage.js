// إدارة البيانات والتخزين المحلي (localStorage)

const STORAGE_KEYS = {
  RESOURCES: "crt_resources_v1",
  LOGS: "crt_logs_v1"
};

function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function initStorageIfNeeded() {
  if (!localStorage.getItem(STORAGE_KEYS.RESOURCES)) {
    localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(INITIAL_RESOURCES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.LOGS)) {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(INITIAL_LOGS));
  }
}

function getResources() {
  initStorageIfNeeded();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESOURCES)) || [];
  } catch {
    return [];
  }
}

function saveResources(resources) {
  localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(resources));
}

function getLogs() {
  initStorageIfNeeded();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGS)) || [];
  } catch {
    return [];
  }
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
}

function addLogEntry({ resourceId = "", resourceName = "System", severity = "Info", message = "" }) {
  const logs = getLogs();
  const newLog = {
    id: `log-${Date.now()}`,
    resourceId,
    resourceName,
    severity,
    message,
    timestamp: formatNow(),
    resolved: severity !== "Warning"
  };
  logs.unshift(newLog);
  saveLogs(logs);
  return newLog;
}

function getResourceById(id) {
  return getResources().find((item) => item.id === id) || null;
}

function addResource(data) {
  const resources = getResources();
  const newResource = {
    id: `res-${Date.now()}`,
    name: data.name.trim(),
    type: data.type,
    environment: data.environment,
    region: data.region.trim() || "me-riyadh-1",
    status: data.status,
    cpu: data.cpu?.trim() || "N/A",
    memory: data.memory?.trim() || "N/A",
    storage: data.storage?.trim() || "N/A",
    updatedAt: formatNow(),
    notes: data.notes?.trim() || ""
  };

  resources.unshift(newResource);
  saveResources(resources);

  addLogEntry({
    resourceId: newResource.id,
    resourceName: newResource.name,
    severity: newResource.status === "Warning" ? "Warning" : "Info",
    message: `Resource created with status: ${newResource.status}.`
  });

  return newResource;
}

function updateResource(id, updates) {
  const resources = getResources();
  const index = resources.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const prevStatus = resources[index].status;
  const updated = {
    ...resources[index],
    ...updates,
    name: (updates.name ?? resources[index].name).trim(),
    region: (updates.region ?? resources[index].region).trim(),
    updatedAt: formatNow()
  };

  resources[index] = updated;
  saveResources(resources);

  const statusChanged = prevStatus !== updated.status;
  addLogEntry({
    resourceId: updated.id,
    resourceName: updated.name,
    severity: updated.status === "Warning" ? "Warning" : "Info",
    message: statusChanged
      ? `Status updated from ${prevStatus} to ${updated.status}.`
      : `Resource configuration/details updated.`
  });

  return updated;
}

function deleteResource(id) {
  const resources = getResources();
  const target = resources.find((item) => item.id === id);
  if (!target) return false;

  const filtered = resources.filter((item) => item.id !== id);
  saveResources(filtered);

  addLogEntry({
    resourceId: target.id,
    resourceName: target.name,
    severity: "Info",
    message: `Resource deleted from tracker.`
  });

  return true;
}

function resolveLog(logId) {
  const logs = getLogs().map((log) =>
    log.id === logId ? { ...log, resolved: true } : log
  );
  saveLogs(logs);
}

function clearLogs() {
  saveLogs([]);
}

function resetDemoData() {
  localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(INITIAL_RESOURCES));
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(INITIAL_LOGS));
}

function exportAllDataAsJSON() {
  const payload = {
    exportedAt: new Date().toISOString(),
    resources: getResources(),
    logs: getLogs()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "cloud-resource-tracker-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}