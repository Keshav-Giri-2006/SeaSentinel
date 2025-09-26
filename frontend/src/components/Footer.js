import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Phone, Mail, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-ocean-800 to-ocean-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Waves className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display">SeaSentinel</h3>
                <p className="text-ocean-200">Protecting Coastal Communities</p>
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-ocean-200 max-w-md"
            >
              Real-time ocean hazard alerts for fishermen and coastal communities. 
              Stay safe with our advanced monitoring and alert system.
            </motion.p>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/map" className="text-ocean-200 hover:text-white transition-colors">
                  Live Hazard Map
                </a>
              </li>
              <li>
                <a href="/report" className="text-ocean-200 hover:text-white transition-colors">
                  Report Hazard
                </a>
              </li>
              <li>
                <a href="/social" className="text-ocean-200 hover:text-white transition-colors">
                  Social Feed
                </a>
              </li>
              <li>
                <a href="/helpline" className="text-ocean-200 hover:text-white transition-colors">
                  Emergency Helpline
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-ocean-300" />
                <span className="text-ocean-200">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-ocean-300" />
                <span className="text-ocean-200">help@seasentinel.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-ocean-300" />
                <span className="text-ocean-200">Chennai, India</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-ocean-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-ocean-200 text-sm">
            © 2024 SeaSentinel. All rights reserved.
          </p>
          <div className="flex items-center space-x-1 text-ocean-200 text-sm mt-4 md:mt-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>for coastal communities</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

