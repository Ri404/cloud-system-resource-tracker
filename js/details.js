// منطق صفحة تفاصيل المورد (details.html?id=...)

function getQueryResourceId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderDetailsPage() {
  const id = getQueryResourceId();
  const container = document.getElementById("details-content");
  if (!container) return;

  if (!id) {
    container.innerHTML = `
      <div class="bg-white p-6 rounded-xl border border-slate-200 text-sm text-slate-600">
        No resource ID specified in URL. Go back to <a href="resources.html" class="text-sky-600 font-medium hover:underline">Resources</a>.
      </div>
    `;
    return;
  }

  const resource = getResourceById(id);
  if (!resource) {
    container.innerHTML = `
      <div class="bg-white p-6 rounded-xl border border-slate-200 text-sm text-slate-600">
        Resource not found. It may have been deleted. Return to <a href="resources.html" class="text-sky-600 font-medium hover:underline">Resources</a>.
      </div>
    `;
    return;
  }

  const resourceLogs = getLogs().filter((l) => l.resourceId === resource.id);

  container.innerHTML = `
    <section class="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div class="flex items-center gap-3">
            <h2 class="text-xl font-bold text-slate-900">${escapeHtml(resource.name)}</h2>
            ${getStatusBadge(resource.status)}
          </div>
          <p class="text-xs text-slate-500 mt-1">ID: <span class="font-mono">${escapeHtml(resource.id)}</span> • Last updated: ${escapeHtml(resource.updatedAt)}</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button type="button"
                  onclick="quickChangeStatus('${escapeHtml(resource.id)}', 'Running')"
                  class="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800 hover:bg-emerald-100">
            Set Running
          </button>
          <button type="button"
                  onclick="quickChangeStatus('${escapeHtml(resource.id)}', 'Warning')"
                  class="px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-xs font-medium text-amber-800 hover:bg-amber-100">
            Set Warning
          </button>
          <button type="button"
                  onclick="quickChangeStatus('${escapeHtml(resource.id)}', 'Stopped')"
                  class="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-100 text-xs font-medium text-slate-700 hover:bg-slate-200">
            Set Stopped
          </button>
          <button type="button"
                  onclick="handleDetailsDelete('${escapeHtml(resource.id)}')"
                  class="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-xs font-medium text-rose-700 hover:bg-rose-100">
            Delete
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <div class="text-xs text-slate-500">Type</div>
          <div class="text-sm font-semibold text-slate-900 mt-1">${escapeHtml(resource.type)}</div>
        </div>
        <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <div class="text-xs text-slate-500">Environment</div>
          <div class="text-sm font-semibold text-slate-900 mt-1">${escapeHtml(resource.environment)}</div>
        </div>
        <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <div class="text-xs text-slate-500">Region</div>
          <div class="text-sm font-semibold font-mono text-slate-900 mt-1">${escapeHtml(resource.region)}</div>
        </div>
        <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <div class="text-xs text-slate-500">Storage</div>
          <div class="text-sm font-semibold text-slate-900 mt-1">${escapeHtml(resource.storage)}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="p-3.5 rounded-lg border border-slate-200">
          <div class="text-xs text-slate-500">CPU Utilization</div>
          <div class="text-sm font-semibold text-slate-900 mt-1">${escapeHtml(resource.cpu)}</div>
        </div>
        <div class="p-3.5 rounded-lg border border-slate-200">
          <div class="text-xs text-slate-500">Memory Utilization</div>
          <div class="text-sm font-semibold text-slate-900 mt-1">${escapeHtml(resource.memory)}</div>
        </div>
      </div>

      <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
        <div class="text-xs font-semibold text-slate-600 mb-1">Operational Notes</div>
        <p class="text-sm text-slate-800">${escapeHtml(resource.notes || "No operational notes added.")}</p>
      </div>
    </section>

    <section class="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
      <h3 class="text-base font-bold text-slate-900 mb-3">Resource Activity & Alerts</h3>
      ${
        resourceLogs.length === 0
          ? `<p class="text-sm text-slate-500">No events recorded for this resource yet.</p>`
          : `<div class="divide-y divide-slate-100">
              ${resourceLogs
                .map(
                  (log) => `
                  <div class="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2">
                        ${getSeverityBadge(log.severity)}
                        <span class="text-sm text-slate-800">${escapeHtml(log.message)}</span>
                      </div>
                      <div class="text-xs text-slate-500 mt-1">${escapeHtml(log.timestamp)}</div>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>`
      }
    </section>
  `;
}

function quickChangeStatus(id, newStatus) {
  const updated = updateResource(id, { status: newStatus });
  if (!updated) return;
  showToast(`Status set to ${newStatus}.`);
  renderDetailsPage();
}

function handleDetailsDelete(id) {
  const res = getResourceById(id);
  if (!res) return;
  if (!window.confirm(`Delete "${res.name}"?`)) return;
  deleteResource(id);
  showToast(`Deleted "${res.name}".`);
  window.location.href = "resources.html";
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderDetailsPage();
});