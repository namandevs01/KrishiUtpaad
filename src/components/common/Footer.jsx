import React from 'react';
import { 
  Leaf, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  ArrowRight,
  Shield,
  Award,
  Globe
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    marketplace: [
      { name: "Browse Crops", href: "#" },
      { name: "Sell Your Produce", href: "#" },
      { name: "Price Analytics", href: "#" },
      { name: "Market Trends", href: "#" },
      { name: "Quality Assurance", href: "#" }
    ],
    farmers: [
      { name: "Join as Farmer", href: "#" },
      { name: "Farmer Resources", href: "#" },
      { name: "Success Stories", href: "#" },
      { name: "Training Programs", href: "#" },
      { name: "Certification Help", href: "#" }
    ],
    buyers: [
      { name: "Bulk Purchase", href: "#" },
      { name: "Corporate Solutions", href: "#" },
      { name: "Quality Standards", href: "#" },
      { name: "Logistics Support", href: "#" },
      { name: "Custom Orders", href: "#" }
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "API Documentation", href: "#" },
      { name: "Developer Tools", href: "#" },
      { name: "System Status", href: "#" }
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Our Mission", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press Kit", href: "#" },
      { name: "Investor Relations", href: "#" }
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Data Protection", href: "#" },
      { name: "Compliance", href: "#" }
    ]
  };

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#", color: "hover:text-blue-600" },
    { name: "Twitter", icon: Twitter, href: "#", color: "hover:text-blue-400" },
    { name: "Instagram", icon: Instagram, href: "#", color: "hover:text-pink-600" },
    { name: "LinkedIn", icon: Linkedin, href: "#", color: "hover:text-blue-700" },
    { name: "YouTube", icon: Youtube, href: "#", color: "hover:text-red-600" }
  ];

  const trustBadges = [
    { icon: Shield, text: "SSL Secured", color: "text-green-600" },
    { icon: Award, text: "ISO Certified", color: "text-blue-600" },
    { icon: Globe, text: "Global Trade", color: "text-purple-600" }
  ];

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-500 via-blue-500 to-purple-500"></div>
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Stay Updated with Market Insights
              </h3>
              <p className="text-gray-400">
                Get the latest crop prices, market trends, and farming tips delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-green-500 transition-colors text-white placeholder-gray-400"
                />
              </div>
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center space-x-2 whitespace-nowrap">
                <span>Subscribe</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-8">
            
            {/* Company Info */}
            <div className="xl:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <Leaf className="h-10 w-10 text-green-500" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <span className="text-2xl font-bold text-white">CropConnect</span>
                  <span className="block text-sm text-green-400 font-medium">Farming Marketplace</span>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                Connecting farmers with global markets through innovative technology, 
                sustainable practices, and trusted partnerships. Building the future of agriculture.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone className="h-4 w-4 text-green-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail className="h-4 w-4 text-green-500" />
                  <span>support@cropconnect.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin className="h-4 w-4 text-green-500" />
                  <span>San Francisco, CA 94105</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4">
                {trustBadges.map((badge, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg">
                    <badge.icon className={`h-4 w-4 ${badge.color}`} />
                    <span className="text-xs text-gray-300">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Marketplace Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <span className="w-2 h-6 bg-green-500 rounded mr-3"></span>
                Marketplace
              </h4>
              <ul className="space-y-3">
                {footerLinks.marketplace.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-green-400 transition-colors text-sm flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Farmers Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <span className="w-2 h-6 bg-blue-500 rounded mr-3"></span>
                For Farmers
              </h4>
              <ul className="space-y-3">
                {footerLinks.farmers.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Buyers Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <span className="w-2 h-6 bg-purple-500 rounded mr-3"></span>
                For Buyers
              </h4>
              <ul className="space-y-3">
                {footerLinks.buyers.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Company Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 flex items-center">
                <span className="w-2 h-6 bg-orange-500 rounded mr-3"></span>
                Support & Company
              </h4>
              <ul className="space-y-3 mb-6">
                {footerLinks.support.slice(0, 3).map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors text-sm flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
              
              <ul className="space-y-3">
                {footerLinks.company.slice(0, 3).map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors text-sm flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              <p>&copy; {currentYear} CropConnect. All rights reserved.</p>
              <p className="text-xs mt-1">
                Built with React, Django REST Framework, PostgreSQL & ❤️
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {footerLinks.legal.slice(0, 3).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`text-gray-400 ${social.color} transition-colors p-2 hover:bg-gray-800 rounded-lg`}
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;