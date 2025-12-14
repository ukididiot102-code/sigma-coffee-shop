import React from 'react';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Footer = () => {
  // Fix: Use addToast instead of showToast
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    addToast('Thanks for subscribing! Stay energetic.', 'success');
  };

  return (
    <footer id="about" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-display font-bold mb-4">
              SIGMA<span className="text-sigma-orange">COFFEE</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We brew more than just coffee; we brew energy. Join the grind and elevate your day with the finest beans in town.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sigma-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sigma-orange transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sigma-orange transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-l-4 border-sigma-orange pl-3">Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#location" className="text-gray-400 hover:text-white transition-colors">Locations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-l-4 border-sigma-orange pl-3">Stay Updated</h4>
            <p className="text-gray-400 mb-4">Get the latest drops and offers straight to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-800 border-none rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-sigma-orange outline-none"
                required
              />
              <button 
                type="submit" 
                className="bg-sigma-orange text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
              >
                <Mail size={18} /> Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sigma Coffee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;