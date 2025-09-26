import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { 
  Filter, 
  Search, 
  AlertTriangle, 
  MapPin, 
  Eye,
  EyeOff,
  RefreshCw
} from 'lucide-react';
import { useHazards } from '../context/HazardContext';
import HazardCard from '../components/HazardCard';
import { weatherAPI } from '../services/api';
import { toast } from 'react-hot-toast';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapComponent = ({ hazards, selectedHazard, onHazardSelect }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedHazard) {
      map.setView([selectedHazard.latitude, selectedHazard.longitude], 13);
    }
  }, [selectedHazard, map]);

  const getHazardIcon = (severity) => {
    const colors = {
      critical: '#ef4444',
      high: '#f97316',
      medium: '#eab308',
      low: '#22c55e'
    };
    
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
          <path fill="${colors[severity] || colors.medium}" stroke="#fff" stroke-width="2" d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z"/>
          <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
        </svg>
      `)}`,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [0, -41]
    });
  };

  return (
    <>
      {hazards.map((hazard) => (
        <Marker
          key={hazard.id}
          position={[hazard.latitude, hazard.longitude]}
          icon={getHazardIcon(hazard.severity)}
          eventHandlers={{
            click: () => onHazardSelect(hazard)
          }}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold text-wave-800 mb-2">
                {hazard.title}
              </h3>
              <p className="text-sm text-wave-600 mb-2">
                {hazard.description.substring(0, 100)}...
              </p>
              <div className="flex items-center space-x-2 text-xs text-wave-500">
                <MapPin className="w-3 h-3" />
                <span>{hazard.location_name}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

const LiveMap = () => {
  const { hazards, loading, setFilters, filters } = useHazards();
  const [selectedHazard, setSelectedHazard] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const [weatherHazards, setWeatherHazards] = useState([]);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [lastWeatherUpdate, setLastWeatherUpdate] = useState(null);
  const [region, setRegion] = useState({
    latitude: 12.9716,
    longitude: 77.5946
  });

  const hazardTypes = ['all', 'cyclone', 'rough_seas', 'oil_spill', 'tsunami', 'storm', 'other'];
  const severityLevels = ['all', 'low', 'medium', 'high', 'critical'];

  const handleFilterChange = (type, value) => {
    setFilters({ [type]: value });
  };

  const fetchWeatherHazards = async (lat, lon) => {
    try {
      setWeatherLoading(true);
      const response = await weatherAPI.getHazards(lat, lon);
      setWeatherHazards(response.data.hazards || []);
      setLastWeatherUpdate(new Date());
    } catch (error) {
      console.error('Error fetching weather hazards:', error);
      toast.error('Failed to fetch weather data');
    } finally {
      setWeatherLoading(false);
    }
  };

  const updateWeatherData = async () => {
    try {
      await weatherAPI.updateMap();
      toast.success('Weather data updated successfully!');
      setLastWeatherUpdate(new Date());
    } catch (error) {
      console.error('Error updating weather data:', error);
      toast.error('Failed to update weather data');
    }
  };

  const filteredHazards = hazards.filter(hazard => {
    if (filters.type !== 'all' && hazard.hazard_type !== filters.type) return false;
    if (filters.severity !== 'all' && hazard.severity !== filters.severity) return false;
    if (searchTerm && !hazard.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !hazard.location_name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // Auto-update weather data every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (region.latitude && region.longitude) {
        fetchWeatherHazards(region.latitude, region.longitude);
      }
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [region.latitude, region.longitude]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100">
      <div className="flex h-screen">
        {/* Sidebar */}
        <motion.div
          initial={{ x: showSidebar ? 0 : -400 }}
          animate={{ x: showSidebar ? 0 : -400 }}
          transition={{ duration: 0.3 }}
          className="w-96 bg-white/90 backdrop-blur-sm border-r border-ocean-200/50 overflow-y-auto"
        >
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold gradient-text">Live Hazard Map</h1>
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2 rounded-lg text-wave-600 hover:bg-ocean-50 hover:text-ocean-600 transition-colors"
              >
                <EyeOff className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-wave-400" />
              <input
                type="text"
                placeholder="Search hazards or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Weather Update */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={updateWeatherData}
                  disabled={weatherLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-ocean-100 text-ocean-600 rounded-lg hover:bg-ocean-200 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${weatherLoading ? 'animate-spin' : ''}`} />
                  <span className="font-medium">Update Weather</span>
                </button>
                {lastWeatherUpdate && (
                  <span className="text-xs text-wave-500">
                    Updated {lastWeatherUpdate.toLocaleTimeString()}
                  </span>
                )}
              </div>
              
              {weatherHazards.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">Weather Alerts</h4>
                  <div className="space-y-2">
                    {weatherHazards.map((hazard, index) => (
                      <div key={index} className="text-sm">
                        <span className="font-medium text-blue-700">{hazard.type.replace('_', ' ')}</span>
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                          hazard.severity === 'critical' ? 'bg-red-100 text-red-600' :
                          hazard.severity === 'high' ? 'bg-orange-100 text-orange-600' :
                          hazard.severity === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                          'bg-green-100 text-green-600'
                        }`}>
                          {hazard.severity}
                        </span>
                        <p className="text-blue-600 mt-1">{hazard.description}</p>
                        <p className="text-xs text-blue-500">Source: {hazard.source}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Filters */}
            <div className="mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 text-wave-600 hover:text-ocean-600 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span className="font-medium">Filters</span>
              </button>
              
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-4"
                >
                  {/* Hazard Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-wave-700 mb-2">
                      Hazard Type
                    </label>
                    <select
                      value={filters.type}
                      onChange={(e) => handleFilterChange('type', e.target.value)}
                      className="w-full p-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                    >
                      {hazardTypes.map(type => (
                        <option key={type} value={type}>
                          {type === 'all' ? 'All Types' : type.replace('_', ' ').toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Severity Filter */}
                  <div>
                    <label className="block text-sm font-medium text-wave-700 mb-2">
                      Severity
                    </label>
                    <select
                      value={filters.severity}
                      onChange={(e) => handleFilterChange('severity', e.target.value)}
                      className="w-full p-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                    >
                      {severityLevels.map(level => (
                        <option key={level} value={level}>
                          {level === 'all' ? 'All Levels' : level.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Hazard List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-wave-800">
                  Hazards ({filteredHazards.length})
                </h3>
                {loading && (
                  <div className="w-4 h-4 border-2 border-ocean-500 border-t-transparent rounded-full animate-spin"></div>
                )}
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredHazards.map((hazard) => (
                  <motion.div
                    key={hazard.id}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HazardCard
                      hazard={hazard}
                      onClick={() => setSelectedHazard(hazard)}
                    />
                  </motion.div>
                ))}
                
                {filteredHazards.length === 0 && !loading && (
                  <div className="text-center py-8 text-wave-500">
                    <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No hazards found matching your criteria</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <div className="flex-1 relative">
          {!showSidebar && (
            <button
              onClick={() => setShowSidebar(true)}
              className="absolute top-4 left-4 z-10 p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:bg-white transition-colors"
            >
              <Eye className="w-5 h-5 text-wave-600" />
            </button>
          )}
          
          <MapContainer
            center={[12.9716, 77.5946]} // Default to Bangalore
            zoom={6}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {/* Weather Overlay Layers */}
            <TileLayer
              url="https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=demo"
              attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
              opacity={0.6}
            />
            <TileLayer
              url="https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=demo"
              attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
              opacity={0.4}
            />
            <TileLayer
              url="https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=demo"
              attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
              opacity={0.5}
            />
            <MapComponent
              hazards={filteredHazards}
              selectedHazard={selectedHazard}
              onHazardSelect={setSelectedHazard}
            />
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
