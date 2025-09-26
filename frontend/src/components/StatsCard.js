import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ label, value, icon: Icon, color }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="card text-center"
    >
      <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-ocean-100 to-ocean-200 flex items-center justify-center`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className="text-3xl font-bold text-wave-800 mb-2">{value}</div>
      <div className="text-wave-600 font-medium">{label}</div>
    </motion.div>
  );
};

export default StatsCard;

