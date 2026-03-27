import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AppCard from "../components/AppCard";
import { appsData } from "../data/appsData";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const topApps = appsData.slice(0, 8);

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
      {/* Banner */}
      <div className="banner">
        <h1>Discover Amazing Apps</h1>
        <p>Explore millions of apps and download them instantly</p>
        <div className="button-group">
          <a
            href="https://apps.apple.com"
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            App Store
          </a>
          <a
            href="https://play.google.com"
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Play Store
          </a>
        </div>
      </div>

      {/* States Section */}
      <div className="states-section">
        <div className="state-card">
          <h3>20+</h3>
          <p>Amazing Apps Available</p>
        </div>
        <div className="state-card">
          <h3>100M+</h3>
          <p>Total Downloads</p>
        </div>
        <div className="state-card">
          <h3>4.5★</h3>
          <p>Average Rating</p>
        </div>
      </div>

      {/* Top Apps Section */}
      <h2 style={{ marginBottom: "2rem" }}>Top Apps</h2>
      <div className="apps-grid">
        {topApps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <Link to="/apps" className="btn btn-primary">
          Show All Apps →
        </Link>
      </div>
    </div>
  );
}
