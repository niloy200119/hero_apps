export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-section">
          <h4>🦸‍♂️ Hero IO</h4>
          <p>Your ultimate app discovery and installation platform.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/apps">All Apps</a></li>
            <li><a href="/installation">My Installation</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Developer</h4>
          <ul>
            <li><a href="https://github.com/niloy200119" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://linkedin.com/in/niloy" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://twitter.com/niloy" target="_blank" rel="noopener noreferrer">Twitter</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Hero IO. All rights reserved. Built with passion.</p>
      </div>
    </footer>
  );
}
