import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-64 w-full">
      <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
      <p className="text-gray-500 font-medium">Loading content...</p>
    </div>
  );
}
