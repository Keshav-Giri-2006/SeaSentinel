import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Map, 
  AlertTriangle, 
  MessageSquare, 
  Phone 
} from 'lucide-react';

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/map', label: 'Map', icon: Map },
    { path: '/report', label: 'Report', icon: AlertTriangle },
    { path: '/social', label: 'Social', icon: MessageSquare },
    { path: '/helpline', label: 'Help', icon: Phone },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      <div className="bg-white/90 backdrop-blur-md border-t border-ocean-200/50">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-ocean-100 text-ocean-600'
                      : 'text-wave-500 hover:bg-ocean-50 hover:text-ocean-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                <span
                  className={`text-xs font-medium transition-colors ${
                    active ? 'text-ocean-600' : 'text-wave-500'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default MobileNav;

