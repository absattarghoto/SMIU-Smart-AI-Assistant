import { Link } from 'react-router-dom';
import { Bot, Globe, Mail, Phone, MapPin, MessageSquare, Share2, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  { name: 'Website', icon: Globe, href: 'https://smiu.edu.pk' },
  { name: 'Support', icon: MessageSquare, href: '#' },
  { name: 'News', icon: Info, href: '#' },
  { name: 'Share', icon: Share2, href: '#' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { isAuthenticated } = useAuth();

  return (
    <footer className="relative bg-dark-900 pt-24 pb-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-2.5 rounded-2xl shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                <Bot className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                SMIU <span className="text-primary-400">Assistant</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-lg">
              Empowering the SMIU community with next-generation AI assistance. Available 24/7 to help you navigate your academic journey.
            </p>
            <div className="flex space-x-5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white hover:scale-110 hover:-translate-y-1 transition-all duration-300 border border-white/10"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-white tracking-wider uppercase">Exploration</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-all duration-200 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-primary-400 mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
              {isAuthenticated && (
                <li>
                  <Link
                    to="/admin"
                    className="text-gray-400 hover:text-primary-400 transition-all duration-200 flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-primary-400 mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Admin Dashboard
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* University Info */}
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-white tracking-wider uppercase">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors duration-300">
                  <MapPin className="text-primary-400 w-5 h-5 group-hover:text-white" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">Aiwan-e-Tijarat Road, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors duration-300">
                  <Phone className="text-primary-400 w-5 h-5 group-hover:text-white" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">+92 21 99217501-3</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors duration-300">
                  <Mail className="text-primary-400 w-5 h-5 group-hover:text-white" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">info@smiu.edu.pk</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-white tracking-wider uppercase">Stay Updated</h3>
            <p className="text-gray-400">Join our newsletter to receive the latest updates and academic news.</p>
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300"
              />
              <button className="absolute right-2 top-2 px-6 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all duration-300 shadow-lg shadow-primary-600/20 active:scale-95">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-gray-500 text-sm">
          <p>© {currentYear} SMIU Smart AI Assistant. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
