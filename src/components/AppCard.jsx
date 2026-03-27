import { Link } from "react-router-dom";

export default function AppCard({ app }) {
  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) {
      return (downloads / 1000000000).toFixed(1) + "B";
    } else if (downloads >= 1000000) {
      return (downloads / 1000000).toFixed(1) + "M";
    } else if (downloads >= 1000) {
      return (downloads / 1000).toFixed(1) + "K";
    }
    return downloads;
  };

  return (
    <Link to={`/app/${app.id}`} style={{ color: "inherit" }}>
      <div className="app-card">
        <img src={app.image} alt={app.title} className="app-card-image" />
        <div className="app-card-content">
          <div className="app-card-title">{app.title}</div>
          <div className="app-card-company">{app.companyName}</div>
          <div className="app-card-stats">
            <span>⬇️ {formatDownloads(app.downloads)}</span>
            <span>⭐ {app.ratingAvg}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
