import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:info@nepali-tas.org.au', label: 'Email' }
  ];

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Programs', href: '#programs' },
    { name: 'Events', href: '#events' },
    { name: 'Get Involved', href: '#get-involved' },
    { name: 'Contact', href: '#contact' }
  ];

  const programs = [
    { name: 'Nepali Language Classes', href: '#' },
    { name: 'Cultural Dance & Music', href: '#' },
    { name: 'Youth Leadership', href: '#' },
    { name: 'Community Kitchen', href: '#' },
    { name: 'Professional Networking', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About NEST */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <div>
                <h3 className="text-xl font-bold">NEST</h3>
                <p className="text-sm text-gray-400">Nepali Society of Tasmania</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Building bridges between Nepali heritage and Australian home in Tasmania. 
              Join our vibrant community celebrating culture, supporting families, 
              and creating lasting connections.
            </p>
            <div className="flex space-x-4 justify-center sm:justify-start">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-red-400 transition-colors duration-200 hover:scale-110 transform touch-manipulation"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Programs</h4>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <a
                    href={program.href}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-red-400 mt-1" size={20} />
                <div>
                  <p className="text-gray-300">Tasmania, Australia</p>
                  <p className="text-sm text-gray-400">Serving all regions</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-red-400" size={20} />
                <p className="text-gray-300">+61 XXX XXX XXX</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-red-400" size={20} />
                <p className="text-gray-300">info@nepali-tas.org.au</p>
              </div>
            </div>

            {/* Office Hours */}
            <div className="mt-4 sm:mt-6 p-4 bg-gray-800 rounded-lg">
              <h5 className="font-semibold mb-2">Office Hours</h5>
              <p className="text-sm text-gray-300">Monday - Friday: 9:00 AM - 5:00 PM</p>
              <p className="text-sm text-gray-300">Saturday: 10:00 AM - 2:00 PM</p>
              <p className="text-sm text-gray-300">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <p className="text-gray-400 text-sm text-center md:text-left">
                © 2025 Nepali Society of Tasmania (NEST). All rights reserved.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-400 text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <span className="text-gray-600 hidden sm:inline">|</span>
              <a href="#" className="text-gray-400 hover:text-red-400 text-sm transition-colors duration-200">
                Terms of Service
              </a>
              <span className="text-gray-600 hidden sm:inline">|</span>
              <div className="flex items-center space-x-1 text-gray-400">
                <span className="text-sm">Made with</span>
                <Heart size={14} className="text-red-400" />
                <span className="text-sm">in Tasmania</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;