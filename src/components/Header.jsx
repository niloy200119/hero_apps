import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Home as HomeIcon, DownloadCloud } from "lucide-react";

export default function Header() {
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path
      ? "text-indigo-600 font-semibold flex items-center gap-1"
      : "text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1";
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow py-3 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600 flex items-center gap-2 tracking-tight">
          <span className="text-3xl">🦸‍♂️</span> Hero IO
        </Link>
        <nav className="hidden md:flex gap-8">
          <Link to="/" className={getLinkClass("/")}>
            <HomeIcon size={18} /> Home
          </Link>
          <Link to="/apps" className={getLinkClass("/apps")}>
            <LayoutGrid size={18} /> Apps
          </Link>
          <Link to="/installation" className={getLinkClass("/installation")}>
            <DownloadCloud size={18} /> Installation
          </Link>
        </nav>
        <a
          href="https://github.com/niloy200119"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.1 5.1 0 0 0 19 5.8 5.09 5.09 0 0 0 19 3s-1.3-.4-4 1.5a14.1 14.1 0 0 0-8 0C4.3 3 3 3 3 3a5.09 5.09 0 0 0 0 2.8A5.1 5.1 0 0 0 1.5 9.6c0 5.76 3.35 6.78 6.5 7.17A4.7 4.7 0 0 0 7 20v2"/><path d="M9 20c-5 1.5-5-2.5-7-3"/></svg>
          Contribution
        </a>
      </div>
    </header>
  );
}
