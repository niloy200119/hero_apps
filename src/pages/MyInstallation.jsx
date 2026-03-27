import { useState, useEffect } from "react";
import { getInstalledApps, removeInstalledApp } from "../utils/localStorage";
import Toast from "../components/Toast";

export default function MyInstallation() {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("high-low");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const apps = getInstalledApps();
      setInstalledApps(apps);
      setLoading(false);
    }, 500);
  }, []);

  const handleUninstall = (appId, appTitle) => {
    removeInstalledApp(appId);
    setInstalledApps(installedApps.filter((app) => app.id !== appId));
    setToast(appTitle);
    setTimeout(() => setToast(null), 3000);
  };

  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortOrder === "high-low") {
      return b.downloads - a.downloads;
    } else {
      return a.downloads - b.downloads;
    }
  });

  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) {
      return (downloads / 1000000000).toFixed(1) + "B";
    } else if (downloads >= 1000000) {
      return (downloads / 1000000).toFixed(1) + "M";
    }
    return downloads;
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>My Installation</h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
        Manage your installed apps here
      </p>

      {installedApps.length > 0 ? (
        <>
          <div className="search-section">
            <div style={{ color: "#6b7280", fontWeight: "600" }}>
              Total Installed: {installedApps.length}
            </div>
            <select
              className="sort-dropdown"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="high-low">Sort: High to Low Downloads</option>
              <option value="low-high">Sort: Low to High Downloads</option>
            </select>
          </div>

          <div className="apps-grid">
            {sortedApps.map((app) => (
              <div key={app.id} className="app-card">
                <img src={app.image} alt={app.title} className="app-card-image" />
                <div className="app-card-content">
                  <div className="app-card-title">{app.title}</div>
                  <div className="app-card-company">{app.companyName}</div>
                  <div className="app-card-stats">
                    <span>⬇️ {formatDownloads(app.downloads)}</span>
                    <span>⭐ {app.ratingAvg}</span>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleUninstall(app.id, app.title)}
                    style={{ width: "100%", marginTop: "1rem" }}
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ fontSize: "1.2rem", color: "#6b7280" }}>
            📱 No Apps Installed Yet
          </p>
          <p style={{ color: "#9ca3af", marginBottom: "2rem" }}>
            Install apps from the Apps page to see them here
          </p>
          <a href="/apps" className="btn btn-primary">
            Browse Apps →
          </a>
        </div>
      )}

      {toast && <Toast message={`${toast} uninstalled successfully!`} />}
    </div>
  );
}
