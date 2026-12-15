// منطق صفحة إدارة الموارد (resources.html)

let editingResourceId = null;

function getFilteredResources() {
  const query = (document.getElementById("search-input")?.value || "").trim().toLowerCase();
  const statusFilter = document.getElementById("filter-status")?.value || "ALL";
  const typeFilter = document.getElementById("filter-type")?.value || "ALL";
  const envFilter = document.getElementById("filter-env")?.value || "ALL";

  return getResources().filter((res) => {
    const matchesQuery =
      !query ||
      res.name.toLowerCase().includes(query) ||
      res.region.toLowerCase().includes(query) ||
      res.type.toLowerCase().includes(query) ||
      (res.notes || "").toLowerCase().includes(query);

    const matchesStatus = statusFilter === "ALL" || res.status === statusFilter;
    const matchesType = typeFilter === "ALL" || res.type === typeFilter;
    const matchesEnv = envFilter === "ALL" || res.environment === envFilter;

    return matchesQuery && matchesStatus && matchesType && matchesEnv;
  });
}

function renderResourcesTable() {
  const tbody = document.getElementById("resources-table-body");
  const countLabel = document.getElementById("resources-count");
  if (!tbody) return;

  const list = getFilteredResources();
  if (countLabel) {
    countLabel.textContent = `${list.length} resource${list.length === 1 ? "" : "s"} shown`;
  }

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-10 text-center text-sm text-slate-500">
          No matching resources found. Try clearing your search or filters.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list
    .map(
      (res) => `
      <tr class="border-b border-slate-100 hover:bg-slate-50/70 transition">
        <td class="py-3.5 px-4">
          <a href="details.html?id=${encodeURIComponent(res.id)}"
             class="font-semibold text-sm text-sky-700 hover:underline">
            ${escapeHtml(res.name)}
          </a>
          <div class="text-xs text-slate-500 mt-0.5">${escapeHtml(res.cpu)} • ${escapeHtml(res.memory)}</div>
        </td>
        <td class="py-3.5 px-4 text-sm text-slate-700">${escapeHtml(res.type)}</td>
        <td class="py-3.5 px-4 text-sm text-slate-700">${escapeHtml(res.environment)}</td>
        <td class="py-3.5 px-4 text-xs font-mono text-slate-600">${escapeHtml(res.region)}</td>
        <td class="py-3.5 px-4">${getStatusBadge(res.status)}</td>
        <td class="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(res.updatedAt)}</td>
        <td class="py-3.5 px-4 text-right whitespace-nowrap">
          <div class="inline-flex items-center gap-2">
            <a href="details.html?id=${encodeURIComponent(res.id)}"
               class="px-2.5 py-1 rounded border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100">
              Details
            </a>
            <button type="button"
                    onclick="openResourceModal('${escapeHtml(res.id)}')"
                    class="px-2.5 py-1 rounded border border-sky-200 bg-sky-50 text-xs font-medium text-sky-700 hover:bg-sky-100">
              Edit
            </button>
            <button type="button"
                    onclick="handleDeleteResource('${escapeHtml(res.id)}')"
                    class="px-2.5 py-1 rounded border border-rose-200 bg-rose-50 text-xs font-medium text-rose-700 hover:bg-rose-100">
              Delete
            </button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openResourceModal(resourceId = null) {
  const modal = document.getElementById("resource-modal");
  const title = document.getElementById("modal-title");
  const form = document.getElementById("resource-form");
  if (!modal || !form) return;

  editingResourceId = resourceId;
  form.reset();

  if (resourceId) {
    const res = getResourceById(resourceId);
    if (!res) return;
    title.textContent = "Edit Resource";
    document.getElementById("res-name").value = res.name;
    document.getElementById("res-type").value = res.type;
    document.getElementById("res-env").value = res.environment;
    document.getElementById("res-region").value = res.region;
    document.getElementById("res-status").value = res.status;
    document.getElementById("res-cpu").value = res.cpu === "N/A" ? "" : res.cpu;
    document.getElementById("res-memory").value = res.memory === "N/A" ? "" : res.memory;
    document.getElementById("res-storage").value = res.storage === "N/A" ? "" : res.storage;
    document.getElementById("res-notes").value = res.notes || "";
  } else {
    title.textContent = "Add New Resource";
    document.getElementById("res-region").value = "me-riyadh-1";
    document.getElementById("res-status").value = "Running";
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeResourceModal() {
  const modal = document.getElementById("resource-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  editingResourceId = null;
}

function handleFormSubmit(event) {
  event.preventDefault();

  const payload = {
    name: document.getElementById("res-name").value,
    type: document.getElementById("res-type").value,
    environment: document.getElementById("res-env").value,
    region: document.getElementById("res-region").value,
    status: document.getElementById("res-status").value,
    cpu: document.getElementById("res-cpu").value,
    memory: document.getElementById("res-memory").value,
    storage: document.getElementById("res-storage").value,
    notes: document.getElementById("res-notes").value
  };

  if (!payload.name.trim()) {
    showToast("Please enter a resource name.", "error");
    return;
  }

  if (editingResourceId) {
    updateResource(editingResourceId, payload);
    showToast("Resource updated successfully.");
  } else {
    addResource(payload);
    showToast("Resource added successfully.");
  }

  closeResourceModal();
  renderResourcesTable();
}

function handleDeleteResource(id) {
  const res = getResourceById(id);
  if (!res) return;

  const confirmed = window.confirm(`Delete "${res.name}"? This will also log the removal.`);
  if (!confirmed) return;

  deleteResource(id);
  showToast(`Deleted "${res.name}".`);
  renderResourcesTable();
}

function resetFilters() {
  document.getElementById("search-input").value = "";
  document.getElementById("filter-status").value = "ALL";
  document.getElementById("filter-type").value = "ALL";
  document.getElementById("filter-env").value = "ALL";
  renderResourcesTable();
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderResourcesTable();

  ["search-input", "filter-status", "filter-type", "filter-env"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", renderResourcesTable);
      el.addEventListener("change", renderResourcesTable);
    }
  });

  const form = document.getElementById("resource-form");
  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }
});