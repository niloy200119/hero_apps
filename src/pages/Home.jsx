import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AppCard from "../components/AppCard";
import Loading from "../components/Loading";
import { appsData } from "../data/appsData";
import { Smartphone, DownloadCloud, Star } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  const topApps = appsData.slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Banner */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Discover Amazing Apps
          </h1>
          <p className="text-lg md:text-xl font-medium mb-10 text-indigo-100 max-w-2xl mx-auto">
            Explore millions of highly-rated apps and download them instantly to empower your daily workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-indigo-600 hover:bg-gray-50 font-bold py-3 px-8 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
            >
              <Smartphone size={20} />
              App Store
            </a>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-800 hover:bg-indigo-900 border border-indigo-400 text-white font-bold py-3 px-8 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
            >
              <DownloadCloud size={20} />
              Play Store
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="bg-indigo-100 p-4 rounded-xl text-indigo-600">
            <Smartphone size={32} />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900">20+</h3>
            <p className="text-gray-500 font-medium">Amazing Apps</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="bg-green-100 p-4 rounded-xl text-green-600">
            <DownloadCloud size={32} />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900">100M+</h3>
            <p className="text-gray-500 font-medium">Total Downloads</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="bg-yellow-100 p-4 rounded-xl text-yellow-600">
            <Star size={32} className="fill-yellow-600" />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900">4.5★</h3>
            <p className="text-gray-500 font-medium">Average Rating</p>
          </div>
        </div>
      </section>

      {/* Top Apps Grid */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Top Apps</h2>
            <p className="text-gray-500">Must-have applications for your devices</p>
          </div>
          <Link to="/apps" className="hidden sm:inline-flex text-indigo-600 font-semibold hover:text-indigo-800 transition-colors items-center gap-1">
            Show All Apps &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link to="/apps" className="inline-block bg-indigo-50 text-indigo-600 font-bold py-3 px-8 rounded-xl hover:bg-indigo-100 transition-colors">
            Show All Apps
          </Link>
        </div>
      </section>
    </div>
  );
}
