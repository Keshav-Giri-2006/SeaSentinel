import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, User, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const HazardCard = ({ hazard, onClick }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'hazard-critical';
      case 'high': return 'hazard-high';
      case 'medium': return 'hazard-medium';
      case 'low': return 'hazard-low';
      default: return 'hazard-medium';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '🟡';
    }
  };

  const getHazardTypeIcon = (type) => {
    switch (type) {
      case 'cyclone': return '🌀';
      case 'rough_seas': return '🌊';
      case 'oil_spill': return '🛢️';
      case 'tsunami': return '🌊';
      case 'storm': return '⛈️';
      default: return '⚠️';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className={`hazard-card ${getSeverityColor(hazard.severity)} cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{getHazardTypeIcon(hazard.hazard_type)}</span>
          <div>
            <h3 className="font-semibold text-wave-800 capitalize">
              {hazard.hazard_type.replace('_', ' ')}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getSeverityIcon(hazard.severity)}</span>
              <span className="text-sm font-medium capitalize text-wave-600">
                {hazard.severity} Risk
              </span>
            </div>
          </div>
        </div>
        {hazard.is_verified && (
          <div className="flex items-center space-x-1 text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs font-medium">Verified</span>
          </div>
        )}
      </div>

      <h4 className="font-semibold text-wave-800 mb-2 line-clamp-2">
        {hazard.title}
      </h4>
      
      <p className="text-wave-600 text-sm mb-4 line-clamp-3">
        {hazard.description}
      </p>

      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-wave-500 text-sm">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{hazard.location_name}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-wave-500 text-sm">
          <Clock className="w-4 h-4" />
          <span>{formatDistanceToNow(new Date(hazard.created_at), { addSuffix: true })}</span>
        </div>
        
        {hazard.reported_by && (
          <div className="flex items-center space-x-2 text-wave-500 text-sm">
            <User className="w-4 h-4" />
            <span>Reported by {hazard.reported_by}</span>
          </div>
        )}
      </div>

      {hazard.image_url && (
        <div className="mt-4">
          <img
            src={hazard.image_url}
            alt={hazard.title}
            className="w-full h-32 object-cover rounded-lg"
          />
        </div>
      )}
    </motion.div>
  );
};

export default HazardCard;

