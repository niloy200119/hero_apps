import { useState, useEffect } from "react";
import AppCard from "../components/AppCard";
import { appsData } from "../data/appsData";

export default function AllApps() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredApps, setFilteredApps] = useState(appsData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const handleSearch = (value) => {
    setSearchTerm(value);
    setLoading(true);
    setTimeout(() => {
      const filtered = appsData.filter((app) =>
        app.title.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredApps(filtered);
      setLoading(false);
    }, 300);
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
      {/* Title Section */}
      <h1 style={{ marginBottom: "0.5rem" }}>All Apps</h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
        Browse through our complete collection of amazing applications
      </p>

      {/* Search & Stats */}
      <div className="search-section">
        <div style={{ color: "#6b7280", fontWeight: "600" }}>
          Total Apps: {filteredApps.length}
        </div>
        <input
          type="text"
          className="search-bar"
          placeholder="Search apps..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Apps Grid */}
      {filteredApps.length > 0 ? (
        <div className="apps-grid">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ fontSize: "1.2rem", color: "#6b7280" }}>
            📱 No App Found
          </p>
          <p style={{ color: "#9ca3af" }}>
            Try searching with different keywords
          </p>
        </div>
      )}
    </div>
  );
}
