import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <header>
      <div className="header-container">
        <Link to="/" className="logo">
          🦸‍♂️ Hero IO
        </Link>
        <nav>
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
          <Link to="/apps" className={isActive("/apps")}>
            Apps
          </Link>
          <Link to="/installation" className={isActive("/installation")}>
            Installation
          </Link>
          <a
            href="https://github.com/niloy200119"
            target="_blank"
            rel="noopener noreferrer"
            className="contribution-btn"
          >
            Contribute
          </a>
        </nav>
      </div>
    </header>
  );
}
