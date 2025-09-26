import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  MapPin, 
  AlertTriangle, 
  Copy,
  Check
} from 'lucide-react';

const MockHazardSuggestions = ({ onSelectHazard }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const mockHazards = [
    {
      title: "Rough Seas - Chennai Marina Beach",
      description: "High waves and strong currents detected near Marina Beach. Wind speeds reaching 25 km/h with 3-4 meter wave heights. Swimming and boating activities are extremely dangerous.",
      hazard_type: "rough_seas",
      severity: "high",
      location_name: "Marina Beach, Chennai",
      latitude: 13.0418,
      longitude: 80.2831,
      reported_by: "Coastal Safety Team"
    },
    {
      title: "Oil Spill Alert - Mumbai Port",
      description: "Oil spill detected near Mumbai Port area. Approximately 500 liters of oil leaked from cargo ship. Environmental hazard affecting marine life and water quality.",
      hazard_type: "oil_spill",
      severity: "critical",
      location_name: "Mumbai Port, Maharashtra",
      latitude: 18.9204,
      longitude: 72.8301,
      reported_by: "Port Authority"
    },
    {
      title: "Cyclone Warning - Odisha Coast",
      description: "Cyclone Biparjoy approaching Odisha coast. Wind speeds expected to reach 120 km/h. Heavy rainfall and storm surge predicted. Evacuation recommended.",
      hazard_type: "cyclone",
      severity: "critical",
      location_name: "Puri Beach, Odisha",
      latitude: 19.8134,
      longitude: 85.8312,
      reported_by: "IMD Weather Station"
    },
    {
      title: "Storm Conditions - Goa Beaches",
      description: "Thunderstorm with lightning activity over Goa beaches. Heavy rainfall expected. Beach activities suspended due to safety concerns.",
      hazard_type: "storm",
      severity: "medium",
      location_name: "Calangute Beach, Goa",
      latitude: 15.5439,
      longitude: 73.7553,
      reported_by: "Goa Tourism Department"
    },
    {
      title: "Tsunami Alert - Andaman Islands",
      description: "Tsunami warning issued for Andaman and Nicobar Islands. Earthquake magnitude 7.2 detected in Bay of Bengal. Immediate evacuation to higher ground required.",
      hazard_type: "tsunami",
      severity: "critical",
      location_name: "Port Blair, Andaman Islands",
      latitude: 11.6234,
      longitude: 92.7265,
      reported_by: "National Disaster Management Authority"
    },
    {
      title: "Rough Seas - Kerala Backwaters",
      description: "Unusual rough conditions in Kerala backwaters. High wind speeds and choppy waters making boat travel dangerous. Tour operators advised to suspend services.",
      hazard_type: "rough_seas",
      severity: "medium",
      location_name: "Alleppey Backwaters, Kerala",
      latitude: 9.4981,
      longitude: 76.3388,
      reported_by: "Kerala Tourism Board"
    },
    {
      title: "Storm Surge - West Bengal Coast",
      description: "Storm surge warning for West Bengal coast. Sea levels expected to rise 2-3 meters above normal. Coastal areas at risk of flooding.",
      hazard_type: "storm",
      severity: "high",
      location_name: "Digha Beach, West Bengal",
      latitude: 21.6280,
      longitude: 87.5280,
      reported_by: "West Bengal Disaster Management"
    },
    {
      title: "Marine Pollution - Gujarat Coast",
      description: "Industrial waste discharge detected near Gujarat coast. Water quality severely affected. Fishing activities suspended in affected areas.",
      hazard_type: "oil_spill",
      severity: "high",
      location_name: "Dwarka Beach, Gujarat",
      latitude: 22.2403,
      longitude: 68.9686,
      reported_by: "Gujarat Pollution Control Board"
    }
  ];

  const copyToClipboard = async (hazard, index) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(hazard, null, 2));
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHazardTypeIcon = (type) => {
    switch (type) {
      case 'cyclone': return '🌪️';
      case 'rough_seas': return '🌊';
      case 'oil_spill': return '🛢️';
      case 'tsunami': return '🌊';
      case 'storm': return '⛈️';
      default: return '⚠️';
    }
  };

  return (
    <div className="mt-8">
      <div className="flex items-center space-x-2 mb-4">
        <Lightbulb className="w-5 h-5 text-yellow-500" />
        <h3 className="text-lg font-semibold text-wave-800">Mock Hazard Examples</h3>
      </div>
      <p className="text-wave-600 mb-6">
        Click on any example below to auto-fill the form for testing the alert system:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockHazards.map((hazard, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-xl border border-ocean-200 p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => onSelectHazard(hazard)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getHazardTypeIcon(hazard.hazard_type)}</span>
                <div>
                  <h4 className="font-semibold text-wave-800 group-hover:text-ocean-600 transition-colors">
                    {hazard.title}
                  </h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(hazard.severity)}`}>
                      {hazard.severity.toUpperCase()}
                    </span>
                    <span className="text-xs text-wave-500 capitalize">
                      {hazard.hazard_type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(hazard, index);
                }}
                className="p-2 text-wave-400 hover:text-ocean-600 transition-colors"
              >
                {copiedIndex === index ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            
            <p className="text-wave-600 text-sm mb-3 line-clamp-3">
              {hazard.description}
            </p>
            
            <div className="flex items-center space-x-4 text-xs text-wave-500">
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{hazard.location_name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <AlertTriangle className="w-3 h-3" />
                <span>{hazard.reported_by}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-800 mb-1">Demo Alert System</h4>
            <p className="text-blue-700 text-sm">
              When you submit a hazard report, the system will automatically call your demo phone numbers 
              (+91 9884481027, +91 9884481025, +91 9884415499) with an emergency alert message warning 
              about dangerous activities like boating and swimming in the affected area.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockHazardSuggestions;

