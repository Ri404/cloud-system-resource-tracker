// منطق صفحة الإعدادات وإدارة البيانات (settings.html)

function renderStorageStats() {
  const resources = getResources();
  const logs = getLogs();

  const resCountEl = document.getElementById("settings-res-count");
  const logCountEl = document.getElementById("settings-log-count");

  if (resCountEl) resCountEl.textContent = resources.length;
  if (logCountEl) logCountEl.textContent = logs.length;
}

function handleExportJson() {
  exportAllDataAsJSON();
  showToast("Backup JSON exported.");
}

function handleImportJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed.resources) || !Array.isArray(parsed.logs)) {
        showToast("Invalid backup format. Expected resources and logs arrays.", "error");
        return;
      }
      saveResources(parsed.resources);
      saveLogs(parsed.logs);
      renderStorageStats();
      showToast("Backup data imported successfully.");
    } catch {
      showToast("Failed to parse JSON file.", "error");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function handleResetDemo() {
  const confirmed = window.confirm(
    "Reset all resources and logs back to the default demo dataset?"
  );
  if (!confirmed) return;

  resetDemoData();
  renderStorageStats();
  showToast("Demo data has been reset.");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderStorageStats();

  const importInput = document.getElementById("import-json-input");
  if (importInput) {
    importInput.addEventListener("change", handleImportJson);
  }
});