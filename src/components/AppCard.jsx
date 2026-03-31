import { Link } from "react-router-dom";
import { Star, Download } from "lucide-react";

export default function AppCard({ app }) {
  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) return (downloads / 1000000000).toFixed(1) + "B";
    if (downloads >= 1000000) return (downloads / 1000000).toFixed(1) + "M";
    if (downloads >= 1000) return (downloads / 1000).toFixed(1) + "K";
    return downloads;
  };

  return (
    <Link to={`/apps/${app.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 border border-gray-100 flex flex-col h-full">
        <div className="relative">
          <img
            src={app.image}
            alt={app.title}
            className="w-full h-48 object-cover bg-gray-100"
          />
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-semibold shadow-sm flex items-center gap-1 text-gray-800">
            <Star size={14} className="text-yellow-500 fill-yellow-500" /> {app.ratingAvg}
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{app.title}</h3>
          <p className="text-sm text-gray-500 mb-4">{app.companyName}</p>
          <div className="mt-auto flex justify-between items-center text-sm font-medium text-gray-600 bg-gray-50 p-2 rounded-lg">
            <span className="flex items-center gap-1.5">
              <Download size={16} className="text-indigo-500" />
              {formatDownloads(app.downloads)}
            </span>
            <span className="text-indigo-600 group-hover:underline">View Details →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
