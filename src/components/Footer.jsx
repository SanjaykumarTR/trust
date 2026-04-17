import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Causes', path: '/causes' },
    { name: 'Donate', path: '/donate' },
    { name: 'Volunteer', path: '/volunteer' },
    { name: 'Contact', path: '/contact' },
  ];

  const causes = [
    'Child Education',
    'Food Distribution',
    'Medical Camps',
    'Women Empowerment',
    'Environment',
    'Disaster Relief',
  ];

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" fill="white" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading">Social Activities Trust</h3>
                <p className="text-sm text-gray-300">Registered NGO</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Dedicated to uplifting underprivileged communities through education,
              healthcare, food distribution, and sustainable development programs.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-secondary transition-colors flex items-center space-x-2 group"
                  >
                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Causes */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Our Causes</h4>
            <ul className="space-y-3">
              {causes.map((cause) => (
                <li key={cause}>
                  <Link
                    to="/causes"
                    className="text-gray-300 hover:text-secondary transition-colors flex items-center space-x-2 group"
                  >
                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>
                    <span>{cause}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  123 Trust Colony, City Center<br />
                  Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-secondary transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:info@socialtrust.org" className="text-gray-300 hover:text-secondary transition-colors">
                  info@socialtrust.org
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-gray-300">Mon - Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-primary-dark border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold mb-2">Subscribe to Our Newsletter</h4>
              <p className="text-gray-300">Stay updated with our latest activities and stories.</p>
            </div>
            <form className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-80 px-6 py-3 rounded-l-full bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-secondary text-white font-semibold rounded-r-full hover:bg-accent transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-primary-dark border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-300 text-sm text-center">
              © {currentYear} Social Activities Trust. All rights reserved. | Registered under NGO Act
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <Link to="/faq" className="text-gray-300 hover:text-secondary transition-colors">
                FAQ
              </Link>
              <span className="text-gray-500">|</span>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <span className="text-gray-500">|</span>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
