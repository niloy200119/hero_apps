import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { appsData } from "../data/appsData";
import { isAppInstalled, addInstalledApp } from "../utils/localStorage";
import Toast from "../components/Toast";

export default function AppDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const selectedApp = appsData.find((a) => a.id === parseInt(id));
      if (selectedApp) {
        setApp(selectedApp);
        setIsInstalled(isAppInstalled(selectedApp.id));
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleInstall = () => {
    if (app && !isInstalled) {
      addInstalledApp(app);
      setIsInstalled(true);
      setToast(true);
      setTimeout(() => setToast(false), 3000);
    }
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

  if (!app) {
    return (
      <div className="container">
        <div className="error-page">
          <div className="error-code">404</div>
          <div className="error-message">App Not Found</div>
          <p className="error-description">The app you're looking for doesn't exist.</p>
          <button className="btn btn-primary" onClick={() => navigate("/apps")}>
            Go Back to Apps
          </button>
        </div>
      </div>
    );
  }

  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) {
      return (downloads / 1000000000).toFixed(1) + "B";
    } else if (downloads >= 1000000) {
      return (downloads / 1000000).toFixed(1) + "M";
    }
    return downloads;
  };

  return (
    <div className="container">
      {/* App Info */}
      <div className="app-details">
        <div className="details-grid">
          <div>
            <img src={app.image} alt={app.title} className="details-image" />
          </div>
          <div className="details-info">
            <h1>{app.title}</h1>
            <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
              by {app.companyName}
            </p>
            <div className="details-meta">
              <div className="meta-item">
                <div className="meta-item-label">Rating</div>
                <div className="meta-item-value">⭐ {app.ratingAvg}</div>
              </div>
              <div className="meta-item">
                <div className="meta-item-label">Downloads</div>
                <div className="meta-item-value">⬇️ {formatDownloads(app.downloads)}</div>
              </div>
              <div className="meta-item">
                <div className="meta-item-label">Reviews</div>
                <div className="meta-item-value">💬 {app.reviews.toLocaleString()}</div>
              </div>
              <div className="meta-item">
                <div className="meta-item-label">Size</div>
                <div className="meta-item-value">📦 {app.size}MB</div>
              </div>
            </div>
            <button
              className="btn btn-success"
              onClick={handleInstall}
              disabled={isInstalled}
              style={{ marginTop: "1rem" }}
            >
              {isInstalled ? "✓ Installed" : "Install"}
            </button>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-section">
        <h2>Review Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={app.ratings}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#6366f1" name="Number of Reviews" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description */}
      <div className="description-section">
        <h3>About {app.title}</h3>
        <p>{app.description}</p>
        <p style={{ marginTop: "1rem", color: "#6b7280" }}>
          📊 <strong>{app.reviews.toLocaleString()}</strong> people have reviewed this app
        </p>
      </div>

      {toast && <Toast message={`${app.title} installed successfully!`} />}
    </div>
  );
}
