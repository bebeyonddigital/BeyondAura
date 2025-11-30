import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-lg border-b border-teal-500/20">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/9973F514-AC89-4AA8-9CF4-64D86094EC72.png"
              alt="BeyondAura"
              className="w-10 h-10 object-contain"
            />
            <span className="text-xl font-light text-white">
              Beyond<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Aura</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-light transition-colors ${
                isActive('/') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              Home
            </Link>
            <Link
              to="/ai-money-lab"
              className={`font-light transition-colors ${
                isActive('/ai-money-lab') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              AI Money Lab
            </Link>
            <Link
              to="/ai-twins"
              className={`font-light transition-colors ${
                isActive('/ai-twins') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              AI Twins Studio
            </Link>
            <Link
              to="/digital-products"
              className={`font-light transition-colors ${
                isActive('/digital-products') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              Digital Products & Books
            </Link>
            <Link
              to="/communities"
              className={`font-light transition-colors ${
                isActive('/communities') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              Communities
            </Link>
            <Link
              to="/book"
              className={`font-light transition-colors ${
                isActive('/book') ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
              }`}
            >
              Book With Kristine
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 py-4 space-y-4 border-t border-teal-500/20">
            <Link
              to="/"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/ai-money-lab"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              AI Money Lab
            </Link>
            <Link
              to="/ai-twins"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              AI Twins Studio
            </Link>
            <Link
              to="/digital-products"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              Digital Products & Books
            </Link>
            <Link
              to="/communities"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              Communities
            </Link>
            <Link
              to="/book"
              className="block text-gray-300 hover:text-teal-400 font-light"
              onClick={() => setIsOpen(false)}
            >
              Book With Kristine
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
