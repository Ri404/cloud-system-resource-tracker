// منطق صفحة سجل التنبيهات والأحداث (logs.html)

function getFilteredLogs() {
  const severityFilter = document.getElementById("filter-severity")?.value || "ALL";
  const stateFilter = document.getElementById("filter-state")?.value || "ALL";
  const query = (document.getElementById("log-search")?.value || "").trim().toLowerCase();

  return getLogs().filter((log) => {
    const matchesSeverity = severityFilter === "ALL" || log.severity === severityFilter;

    let matchesState = true;
    if (stateFilter === "OPEN_WARNINGS") {
      matchesState = log.severity === "Warning" && !log.resolved;
    } else if (stateFilter === "RESOLVED") {
      matchesState = Boolean(log.resolved);
    }

    const matchesQuery =
      !query ||
      (log.resourceName || "").toLowerCase().includes(query) ||
      (log.message || "").toLowerCase().includes(query);

    return matchesSeverity && matchesState && matchesQuery;
  });
}

function renderLogsTable() {
  const tbody = document.getElementById("logs-table-body");
  const countEl = document.getElementById("logs-count");
  if (!tbody) return;

  const logs = getFilteredLogs();
  if (countEl) {
    countEl.textContent = `${logs.length} log entr${logs.length === 1 ? "y" : "ies"} shown`;
  }

  if (logs.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="py-10 text-center text-sm text-slate-500">
          No logs match the selected filters.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = logs
    .map((log) => {
      const stateBadge = log.resolved
        ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">Resolved</span>`
        : `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">Open</span>`;

      const actionBtn =
        log.severity === "Warning" && !log.resolved
          ? `<button type="button"
                     onclick="handleResolveLog('${escapeHtml(log.id)}')"
                     class="px-2.5 py-1 rounded border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800 hover:bg-emerald-100">
                 Resolve
               </button>`
          : `<span class="text-xs text-slate-400">—</span>`;

      const resourceCell = log.resourceId
        ? `<a href="details.html?id=${encodeURIComponent(log.resourceId)}" class="font-semibold text-sm text-sky-700 hover:underline">${escapeHtml(log.resourceName)}</a>`
        : `<span class="font-semibold text-sm text-slate-800">${escapeHtml(log.resourceName)}</span>`;

      return `
        <tr class="border-b border-slate-100 hover:bg-slate-50/70 transition">
          <td class="py-3.5 px-4">${resourceCell}</td>
          <td class="py-3.5 px-4">${getSeverityBadge(log.severity)}</td>
          <td class="py-3.5 px-4 text-sm text-slate-700">${escapeHtml(log.message)}</td>
          <td class="py-3.5 px-4">${stateBadge}</td>
          <td class="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(log.timestamp)}</td>
          <td class="py-3.5 px-4 text-right whitespace-nowrap">${actionBtn}</td>
        </tr>
      `;
    })
    .join("");
}

function handleResolveLog(logId) {
  resolveLog(logId);
  showToast("Warning marked as resolved.");
  renderLogsTable();
}

function handleClearLogs() {
  if (!window.confirm("Clear all log entries? This cannot be undone.")) return;
  clearLogs();
  showToast("All logs cleared.");
  renderLogsTable();
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderLogsTable();

  ["filter-severity", "filter-state", "log-search"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", renderLogsTable);
      el.addEventListener("change", renderLogsTable);
    }
  });
});