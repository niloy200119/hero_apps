import { Link } from "react-router-dom";
import { AlertOctagon } from "lucide-react";

export default function Error() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[70vh]">
      <div className="bg-red-50 p-6 rounded-full inline-block mb-6">
        <AlertOctagon size={80} className="text-red-500" />
      </div>
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Page Not Found</h2>
      <p className="text-lg text-gray-500 max-w-md mx-auto mb-10">
        Oops! The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="bg-indigo-600 text-white font-bold py-3.5 px-10 rounded-full shadow-lg hover:bg-indigo-700 transition"
      >
        Return Home
      </Link>
    </div>
  );
}
