import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, 
  MessageSquare, 
  Globe, 
  Clock,
  MapPin,
  Volume2,
  Mic,
  MicOff,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { helplineAPI } from '../services/api';
import { toast } from 'react-hot-toast';

const Helpline = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [location, setLocation] = useState('');
  const [hazardInfo, setHazardInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' }
  ];

  const helplineNumber = '+91 98765 43210';

  const getLanguageMessage = (lang) => {
    const messages = {
      en: {
        welcome: 'Welcome to SeaSentinel Helpline',
        instruction: 'Please enter your location or PIN code to get hazard information',
        placeholder: 'Enter location or PIN code...',
        button: 'Get Hazard Info'
      },
      ta: {
        welcome: 'SeaSentinel ஹெல்ப்லைனுக்கு வரவேற்கிறோம்',
        instruction: 'ஆபத்து தகவலைப் பெற உங்கள் இருப்பிடம் அல்லது பின் குறியீட்டை உள்ளிடவும்',
        placeholder: 'இருப்பிடம் அல்லது பின் குறியீட்டை உள்ளிடவும்...',
        button: 'ஆபத்து தகவலைப் பெறு'
      },
      te: {
        welcome: 'SeaSentinel హెల్ప్‌లైన్‌కు స్వాగతం',
        instruction: 'ప్రమాద సమాచారం పొందడానికి దయచేసి మీ స్థానం లేదా పిన్ కోడ్‌ను నమోదు చేయండి',
        placeholder: 'స్థానం లేదా పిన్ కోడ్‌ను నమోదు చేయండి...',
        button: 'ప్రమాద సమాచారం పొందండి'
      },
      hi: {
        welcome: 'SeaSentinel हेल्पलाइन में आपका स्वागत है',
        instruction: 'खतरे की जानकारी प्राप्त करने के लिए कृपया अपना स्थान या पिन कोड दर्ज करें',
        placeholder: 'स्थान या पिन कोड दर्ज करें...',
        button: 'खतरे की जानकारी प्राप्त करें'
      }
    };
    return messages[lang] || messages.en;
  };

  const getHazardSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHazardSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const handleGetHazardInfo = async () => {
    if (!location.trim()) {
      toast.error('Please enter a location');
      return;
    }

    setLoading(true);
    try {
      const response = await helplineAPI.getStatus(location);
      setHazardInfo(response.data);
      toast.success('Hazard information retrieved successfully!');
    } catch (error) {
      console.error('Error fetching hazard info:', error);
      toast.error('Failed to fetch hazard information');
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = selectedLanguage === 'en' ? 'en-US' : 'hi-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        toast.success('Listening... Speak your location');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setLocation(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        toast.error('Speech recognition failed');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      toast.error('Speech recognition not supported in this browser');
    }
  };

  const stopVoiceInput = () => {
    setIsListening(false);
  };

  const currentLang = getLanguageMessage(selectedLanguage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold font-display gradient-text mb-4">
            AI Helpline
          </h1>
          <p className="text-xl text-wave-600 max-w-2xl mx-auto">
            Get real-time ocean hazard information in your preferred language
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Language Selection & Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Language Selection */}
            <div className="card">
              <h3 className="text-lg font-semibold text-wave-800 mb-4">
                Select Language
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedLanguage === lang.code
                        ? 'border-ocean-500 bg-ocean-50'
                        : 'border-ocean-200 hover:border-ocean-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{lang.flag}</div>
                    <div className="text-sm font-medium text-wave-700">{lang.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location Input */}
            <div className="card">
              <h3 className="text-lg font-semibold text-wave-800 mb-4">
                {currentLang.welcome}
              </h3>
              <p className="text-wave-600 mb-4">
                {currentLang.instruction}
              </p>
              
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={currentLang.placeholder}
                    className="w-full p-3 pr-20 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  />
                  <button
                    onClick={isListening ? stopVoiceInput : startVoiceInput}
                    className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-colors ${
                      isListening 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'bg-ocean-100 text-ocean-600 hover:bg-ocean-200'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>

                <button
                  onClick={handleGetHazardInfo}
                  disabled={loading || !location.trim()}
                  className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Getting Info...</span>
                    </>
                  ) : (
                    <>
                      <MapPin className="w-4 h-4" />
                      <span>{currentLang.button}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Number */}
            <div className="card bg-gradient-to-r from-ocean-500 to-ocean-600 text-white">
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6" />
                <div>
                  <h3 className="font-semibold">Call Helpline</h3>
                  <p className="text-ocean-100">Available 24/7</p>
                </div>
              </div>
              <div className="mt-4">
                <a
                  href={`tel:${helplineNumber}`}
                  className="text-2xl font-bold hover:text-ocean-200 transition-colors"
                >
                  {helplineNumber}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hazard Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {hazardInfo ? (
              <div className="card">
                <div className="flex items-center space-x-3 mb-6">
                  <MapPin className="w-6 h-6 text-ocean-600" />
                  <h3 className="text-xl font-semibold text-wave-800">
                    Hazard Information for {hazardInfo.location}
                  </h3>
                </div>

                {hazardInfo.hazards && hazardInfo.hazards.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                      <span className="font-medium text-wave-700">
                        {hazardInfo.hazards.length} Active Hazard{hazardInfo.hazards.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    {hazardInfo.hazards.map((hazard, index) => (
                      <div key={index} className="border border-ocean-200 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{getHazardSeverityIcon(hazard.severity)}</span>
                            <span className="font-medium text-wave-800 capitalize">
                              {hazard.type.replace('_', ' ')}
                            </span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getHazardSeverityColor(hazard.severity)}`}>
                            {hazard.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-wave-600 text-sm">{hazard.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-green-600 mb-2">
                      All Clear!
                    </h4>
                    <p className="text-wave-600">
                      No active hazards reported for this location.
                    </p>
                  </div>
                )}

                {hazardInfo.recommendation && (
                  <div className="mt-6 p-4 bg-ocean-50 rounded-xl border-l-4 border-ocean-500">
                    <h4 className="font-semibold text-wave-800 mb-2">Recommendation:</h4>
                    <p className="text-wave-600">{hazardInfo.recommendation}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="card text-center py-12">
                <Globe className="w-16 h-16 text-wave-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-wave-600 mb-2">
                  No Location Selected
                </h3>
                <p className="text-wave-500">
                  Enter a location or PIN code to get hazard information
                </p>
              </div>
            )}

            {/* Features */}
            <div className="card">
              <h3 className="text-lg font-semibold text-wave-800 mb-4">
                Helpline Features
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-600">AI Voice Assistant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-600">Multi-language Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-600">24/7 Availability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-600">Location-based Alerts</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Helpline;

