import { useNavigate } from "react-router-dom";

export default function Error() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="container">
      <div className="error-page">
        <div className="error-code">404</div>
        <div className="error-message">Page Not Found</div>
        <p className="error-description">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button className="btn btn-primary" onClick={handleGoHome}>
          Go Back Home
        </button>
      </div>
    </div>
  );
}
