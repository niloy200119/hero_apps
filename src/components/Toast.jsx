import { useEffect, useState } from "react";

export default function Toast({ message, type = "success", duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  return (
    <div className="toast" style={{ background: type === "success" ? "#10b981" : "#ef4444" }}>
      {message}
    </div>
  );
}
