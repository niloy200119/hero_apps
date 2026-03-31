export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-12 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h4 className="text-white text-lg font-bold mb-4 flex items-center gap-2">🦸‍♂️ Hero IO</h4>
          <p className="text-sm">Your ultimate app discovery and installation platform to seamlessly manage top-tier apps.</p>
        </div>
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-indigo-400 transition-colors">Home</a></li>
            <li><a href="/apps" className="hover:text-indigo-400 transition-colors">All Apps</a></li>
            <li><a href="/installation" className="hover:text-indigo-400 transition-colors">My Installation</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Developer</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="https://github.com/niloy200119" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">GitHub</a></li>
            <li><a href="https://linkedin.com/in/mostakim-niloy-abm200119" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a></li>
            <li><a href="mailto:niloy200116@yahoo.com" className="hover:text-indigo-400 transition-colors">Email Me</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm pt-8 border-t border-gray-800">
        <p>&copy; {new Date().getFullYear()} Hero IO. Developed by Mostakim Niloy. All rights reserved.</p>
      </div>
    </footer>
  );
}
