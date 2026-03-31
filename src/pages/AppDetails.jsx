import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { appsData } from "../data/appsData";
import { isAppInstalled, addInstalledApp } from "../utils/localStorage";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
import { Star, DownloadCloud, Box, MessageSquare, ShieldCheck, Info } from "lucide-react";

export default function AppDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const selectedApp = appsData.find((a) => a.id === parseInt(id));
      if (selectedApp) {
        setApp(selectedApp);
        setIsInstalled(isAppInstalled(selectedApp.id));
      }
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [id]);

  const handleInstall = () => {
    if (app && !isInstalled) {
      addInstalledApp(app);
      setIsInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    }
  };

  const formatDownloads = (num) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B";
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    return num.toString();
  };

  if (loading) return <Loading />;

  if (!app) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Info className="mx-auto text-gray-300 mb-6" size={80} />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Relevant App Not Found</h2>
        <p className="text-gray-500 mb-8">The application ID "{id}" does not exist in our system.</p>
        <button
          onClick={() => navigate("/apps")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
        >
          Browse All Apps
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* App Info Hero */}
      <section className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="w-full md:w-1/3 max-w-[300px] flex-shrink-0">
          <img src={app.image} alt={app.title} className="w-full rounded-2xl shadow-md border bg-gray-50 border-gray-100" />
        </div>
        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{app.title}</h1>
            <p className="text-xl text-indigo-600 font-medium">{app.companyName}</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100">
            <div className="text-center sm:text-left border-r border-gray-100 last:border-0 sm:border-0">
              <span className="text-gray-500 text-sm flex items-center justify-center sm:justify-start gap-1"><Star size={14}/> Rating</span>
              <p className="text-2xl font-bold text-gray-900">{app.ratingAvg}</p>
            </div>
            <div className="text-center sm:text-left border-r border-gray-100 last:border-0 sm:border-0 hidden sm:block">
              <span className="text-gray-500 text-sm flex items-center justify-center sm:justify-start gap-1"><MessageSquare size={14}/> Reviews</span>
              <p className="text-2xl font-bold text-gray-900">{app.reviews.toLocaleString()}</p>
            </div>
            <div className="text-center sm:text-left border-r border-gray-100 sm:border-l sm:border-gray-100 sm:pl-4">
              <span className="text-gray-500 text-sm flex items-center justify-center sm:justify-start gap-1"><DownloadCloud size={14}/> Downloads</span>
              <p className="text-2xl font-bold text-gray-900">{formatDownloads(app.downloads)}+</p>
            </div>
            <div className="text-center sm:text-left sm:border-l sm:border-gray-100 sm:pl-4">
              <span className="text-gray-500 text-sm flex items-center justify-center sm:justify-start gap-1"><Box size={14}/> Size</span>
              <p className="text-2xl font-bold text-gray-900">{app.size} MB</p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`w-full sm:w-auto px-10 py-3.5 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-md
                ${isInstalled 
                  ? "bg-green-100 text-green-700 cursor-not-allowed shadow-none" 
                  : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg"}`}
            >
              {isInstalled ? <ShieldCheck size={20} /> : <DownloadCloud size={20} />}
              {isInstalled ? "Installed" : "Install Application"}
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Description */}
        <section className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">About this app</h3>
          <p className="text-gray-600 leading-relaxed text-lg">{app.description}</p>
        </section>

        {/* Chart */}
        <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Ratings & Reviews</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={app.ratings} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{fill: '#6B7280', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#6B7280', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#F3F4F6'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
