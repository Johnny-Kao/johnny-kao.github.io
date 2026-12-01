/**
 * Flight Archive — manual sync for Cloudflare Access-authenticated owners.
 */
(() => {
  const syncBtn = document.getElementById("nav-sync-btn");
  if (!syncBtn) return;

  syncBtn.addEventListener("click", async () => {
    const workerUrl = (window.FLIGHT_WORKER_URL || "").replace(/\/$/, "");
    if (!workerUrl) return;

    syncBtn.classList.add("is-syncing");
    syncBtn.disabled = true;

    try {
      const response = await fetch(`${workerUrl}/api/sync`, {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error(`Sync failed (${response.status})`);

      window.__FLIGHT_ARCHIVE_DATA__ = null;
      syncBtn.classList.remove("is-syncing");
      syncBtn.classList.add("is-sync-done");
      setTimeout(() => location.reload(), 800);
    } catch (error) {
      console.error("Flight Archive sync error:", error);
      syncBtn.classList.remove("is-syncing");
      syncBtn.disabled = false;
      alert("Sync failed. Please try again.");
    }
  });
})();
