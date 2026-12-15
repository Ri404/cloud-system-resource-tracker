// منطق صفحة النظرة العامة (index.html)

function renderOverviewPage() {
  const resources = getResources();
  const logs = getLogs();

  const totalCount = resources.length;
  const runningCount = resources.filter((r) => r.status === "Running").length;
  const warningCount = resources.filter((r) => r.status === "Warning").length;
  const stoppedCount = resources.filter((r) => r.status === "Stopped").length;

  document.getElementById("stat-total").textContent = totalCount;
  document.getElementById("stat-running").textContent = runningCount;
  document.getElementById("stat-warning").textContent = warningCount;
  document.getElementById("stat-stopped").textContent = stoppedCount;

  renderActiveAlerts(logs);
  renderRecentActivity(logs);
}

function renderActiveAlerts(logs) {
  const container = document.getElementById("active-alerts-list");
  if (!container) return;

  const openWarnings = logs.filter((l) => l.severity === "Warning" && !l.resolved);

  if (openWarnings.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
        No unresolved warning alerts right now. All monitored systems look steady.
      </div>
    `;
    return;
  }

  container.innerHTML = openWarnings
    .slice(0, 4)
    .map(
      (alert) => `
      <div class="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 flex items-start justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            ${getSeverityBadge(alert.severity)}
            <span class="text-sm font-semibold text-slate-900">${escapeHtml(alert.resourceName)}</span>
          </div>
          <p class="text-sm text-slate-700 mt-1">${escapeHtml(alert.message)}</p>
          <span class="text-xs text-slate-500">${escapeHtml(alert.timestamp)}</span>
        </div>
        ${
          alert.resourceId
            ? `<a href="details.html?id=${encodeURIComponent(alert.resourceId)}" class="text-xs font-medium text-sky-700 hover:underline shrink-0">Inspect →</a>`
            : ""
        }
      </div>
    `
    )
    .join("");
}

function renderRecentActivity(logs) {
  const tbody = document.getElementById("recent-activity-body");
  if (!tbody) return;

  const recent = logs.slice(0, 5);

  if (recent.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="py-6 text-center text-sm text-slate-500">No activity recorded yet.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = recent
    .map(
      (log) => `
      <tr class="border-b border-slate-100 last:border-none">
        <td class="py-3 px-4 text-sm font-medium text-slate-900">${escapeHtml(log.resourceName)}</td>
        <td class="py-3 px-4">${getSeverityBadge(log.severity)}</td>
        <td class="py-3 px-4 text-sm text-slate-700">${escapeHtml(log.message)}</td>
        <td class="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(log.timestamp)}</td>
      </tr>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderOverviewPage();
});