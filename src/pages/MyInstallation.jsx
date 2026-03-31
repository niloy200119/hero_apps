import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getInstalledApps, removeInstalledApp } from "../utils/localStorage";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
import { PackageOpen, Trash2, Smartphone } from "lucide-react";

export default function MyInstallation() {
  const [installedApps, setInstalledApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInstalledApps(getInstalledApps());
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleUninstall = (appId, appTitle) => {
    removeInstalledApp(appId);
    setInstalledApps((prev) => prev.filter((app) => app.id !== appId));
    toast.success(`${appTitle} uninstalled!`, {
      icon: '🗑️',
      style: {
        background: '#333',
        color: '#fff',
      },
    });
  };

  const formatDownloads = (num) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B";
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 flex items-center md:justify-start justify-center gap-3">
          <Smartphone className="text-indigo-600" size={36} /> My Devices
        </h1>
        <p className="text-lg text-gray-500">
          Manage your currently installed applications.
        </p>
      </div>

      {installedApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {installedApps.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col h-full hover:shadow-lg transition-shadow">
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-40 object-cover bg-gray-50 border-b border-gray-100"
              />
              <div className="p-5 flex-1 flex flex-col">
                <Link to={`/apps/${app.id}`} className="hover:text-indigo-600 transition">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1">{app.title}</h3>
                </Link>
                <p className="text-sm text-gray-500 mb-4">{app.companyName}</p>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-600 mb-5 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <div>DL: {formatDownloads(app.downloads)}</div>
                  <div>Rating: {app.ratingAvg}★</div>
                </div>
                <button
                  onClick={() => handleUninstall(app.id, app.title)}
                  className="mt-auto w-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} /> Uninstall
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-16 bg-white rounded-3xl border border-dashed border-gray-300 mt-10">
          <PackageOpen size={80} className="text-gray-300 mb-6" />
          <h3 className="text-2xl font-bold text-gray-700 mb-3">No Installed Apps</h3>
          <p className="text-gray-500 max-w-md text-center mb-8">
            You haven't installed any apps yet. Browse our app store to find awesome tools to boost your productivity.
          </p>
          <Link
            to="/apps"
            className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:bg-indigo-700 transition"
          >
            Explore Apps
          </Link>
        </div>
      )}
    </div>
  );
}
