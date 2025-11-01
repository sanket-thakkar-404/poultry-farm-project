// Footer.jsx
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-white">🐔 PoultryCrest</h2>
          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            Manage your poultry, purchases, feed stock, and records in one
            smart dashboard. Designed for modern poultry farmers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li>
              <a
                href="#"
                className="hover:text-[#8B4513] transition-colors duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#8B4513] transition-colors duration-300"
              >
                Dashboard
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-[#8B4513] transition-colors duration-300"
              >
                Purchase
              </a>
            </li>
            <li>
              <a
                href="/purchase"
                className="hover:text-[#8B4513] transition-colors duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-5">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#8B4513] transition-colors duration-300"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#8B4513] transition-colors duration-300"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#8B4513] transition-colors duration-300"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-[#8B4513] transition-colors duration-300"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} PoultryCrest. All rights reserved.
      </div>
    </footer>
  );
}