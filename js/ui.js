// عناصر واجهة مشتركة (القائمة الجانبية، الشارات، وإشعارات Toast)

const NAV_ITEMS = [
  { href: "index.html", label: "Overview", icon: "📊" },
  { href: "resources.html", label: "Resources", icon: "🖥️" },
  { href: "logs.html", label: "Alerts & Logs", icon: "📋" },
  { href: "settings.html", label: "Settings", icon: "⚙️" }
];

function getCurrentPageName() {
  const path = window.location.pathname.split("/").pop();
  return path || "index.html";
}

function renderSidebar() {
  const sidebarMount = document.getElementById("sidebar-mount");
  if (!sidebarMount) return;

  const currentPage = getCurrentPageName();
  const navHtml = NAV_ITEMS.map((item) => {
    const isActive = currentPage === item.href;
    const activeClasses = isActive
      ? "bg-sky-600 text-white font-semibold"
      : "text-slate-300 hover:bg-slate-800 hover:text-white";

    return `
      <a href="${item.href}"
         class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition ${activeClasses}">
        <span>${item.icon}</span>
        <span>${item.label}</span>
      </a>
    `;
  }).join("");

  sidebarMount.innerHTML = `
    <div id="mobile-backdrop"
         onclick="toggleSidebar(false)"
         class="fixed inset-0 bg-slate-950/60 z-30 hidden lg:hidden"></div>

    <aside id="app-sidebar"
           class="fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col justify-between transform -translate-x-full lg:translate-x-0 transition-transform duration-200 shrink-0">
      <div>
        <div class="px-5 py-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div class="text-base font-bold tracking-tight text-white">Cloud Tracker</div>
            <div class="text-xs text-slate-400">System & Resource Monitor</div>
          </div>
          <button type="button"
                  onclick="toggleSidebar(false)"
                  class="lg:hidden text-slate-400 hover:text-white text-lg px-2"
                  aria-label="Close menu">✕</button>
        </div>

        <nav class="p-3 space-y-1">
          ${navHtml}
        </nav>
      </div>

      <div class="p-4 border-t border-slate-800 text-xs text-slate-400">
        <div>Demo Environment</div>
        <div class="text-slate-300 font-medium mt-0.5">LocalStorage Mode</div>
      </div>
    </aside>
  `;
}

function toggleSidebar(forceState) {
  const sidebar = document.getElementById("app-sidebar");
  const backdrop = document.getElementById("mobile-backdrop");
  if (!sidebar || !backdrop) return;

  const shouldOpen =
    typeof forceState === "boolean" ? forceState : sidebar.classList.contains("-translate-x-full");

  if (shouldOpen) {
    sidebar.classList.remove("-translate-x-full");
    backdrop.classList.remove("hidden");
  } else {
    sidebar.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
  }
}

function getStatusBadge(status) {
  const map = {
    Running: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Warning: "bg-amber-100 text-amber-800 border-amber-200",
    Stopped: "bg-slate-200 text-slate-700 border-slate-300"
  };
  const cls = map[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}">${escapeHtml(status)}</span>`;
}

function getSeverityBadge(severity) {
  const isWarn = severity === "Warning";
  const cls = isWarn
    ? "bg-amber-100 text-amber-800 border-amber-200"
    : "bg-sky-100 text-sky-800 border-sky-200";
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}">${escapeHtml(severity)}</span>`;
}

function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  const bg = type === "error" ? "bg-rose-600" : "bg-slate-900";
  toast.className = `${bg} text-white text-sm px-4 py-3 rounded-lg shadow-lg border border-white/10 transition-opacity duration-300`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}