import { useState, useEffect } from "react";
import AppCard from "../components/AppCard";
import Loading from "../components/Loading";
import { appsData } from "../data/appsData";
import { Search, SlidersHorizontal, Inbox } from "lucide-react";

export default function AllApps() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [filteredApps, setFilteredApps] = useState(appsData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchAndSort = (term, sortVal) => {
    setLoading(true);
    let result = appsData.filter((app) =>
      app.title.toLowerCase().includes(term.toLowerCase())
    );

    if (sortVal === "high-low") {
      result = result.sort((a, b) => b.downloads - a.downloads);
    } else if (sortVal === "low-high") {
      result = result.sort((a, b) => a.downloads - b.downloads);
    }

    setFilteredApps(result);
    // Slight delay to show loading state
    setTimeout(() => setLoading(false), 300);
  };

  const onSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    handleSearchAndSort(val, sortOrder);
  };

  const onSortChange = (e) => {
    const val = e.target.value;
    setSortOrder(val);
    handleSearchAndSort(searchTerm, val);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">All Applications</h1>
        <p className="text-lg text-gray-500 max-w-2xl">
          Browse through our complete collection of amazing productivity, social, and entertainment applications.
        </p>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="text-gray-600 font-semibold pl-2">
          Found: <span className="text-indigo-600">{filteredApps.length} Apps</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search apps by title..."
              value={searchTerm}
              onChange={onSearchChange}
              className="pl-10 pr-4 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
          </div>
          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-56">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <SlidersHorizontal size={18} />
            </div>
            <select
              value={sortOrder}
              onChange={onSortChange}
              className="pl-10 pr-8 py-2.5 w-full bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none cursor-pointer transition-all"
            >
              <option value="">Sort by Downloads</option>
              <option value="high-low">High-Low (Descending)</option>
              <option value="low-high">Low-High (Ascending)</option>
            </select>
          </div>
        </div>
      </div>

      {/* App Grid */}
      {loading ? (
        <Loading />
      ) : filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-16 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
          <Inbox size={64} className="text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">No App Found</h3>
          <p className="text-gray-500 text-center">
            We couldn't find any app matching "{searchTerm}". Try a different keyword!
          </p>
        </div>
      )}
    </div>
  );
}
