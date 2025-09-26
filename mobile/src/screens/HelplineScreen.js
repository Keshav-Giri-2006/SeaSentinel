import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { helplineAPI } from '../services/api';

const HelplineScreen = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [location, setLocation] = useState('');
  const [hazardInfo, setHazardInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  ];

  const helplineNumber = '+91 98765 43210';

  const getLanguageMessage = (lang) => {
    const messages = {
      en: {
        welcome: 'Welcome to SeaSentinel Helpline',
        instruction: 'Enter your location or PIN code to get hazard information',
        placeholder: 'Enter location or PIN code...',
        button: 'Get Hazard Info',
      },
      ta: {
        welcome: 'SeaSentinel ஹெல்ப்லைனுக்கு வரவேற்கிறோம்',
        instruction: 'ஆபத்து தகவலைப் பெற உங்கள் இருப்பிடம் அல்லது பின் குறியீட்டை உள்ளிடவும்',
        placeholder: 'இருப்பிடம் அல்லது பின் குறியீட்டை உள்ளிடவும்...',
        button: 'ஆபத்து தகவலைப் பெறு',
      },
      te: {
        welcome: 'SeaSentinel హెల్ప్‌లైన్‌కు స్వాగతం',
        instruction: 'ప్రమాద సమాచారం పొందడానికి దయచేసి మీ స్థానం లేదా పిన్ కోడ్‌ను నమోదు చేయండి',
        placeholder: 'స్థానం లేదా పిన్ కోడ్‌ను నమోదు చేయండి...',
        button: 'ప్రమాద సమాచారం పొందండి',
      },
      hi: {
        welcome: 'SeaSentinel हेल्पलाइन में आपका स्वागत है',
        instruction: 'खतरे की जानकारी प्राप्त करने के लिए कृपया अपना स्थान या पिन कोड दर्ज करें',
        placeholder: 'स्थान या पिन कोड दर्ज करें...',
        button: 'खतरे की जानकारी प्राप्त करें',
      },
    };
    return messages[lang] || messages.en;
  };

  const getHazardSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low': return '#22c55e';
      default: return '#64748b';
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
      Alert.alert('Error', 'Please enter a location');
      return;
    }

    setLoading(true);
    try {
      const response = await helplineAPI.getStatus(location);
      setHazardInfo(response.data);
      Alert.alert('Success', 'Hazard information retrieved successfully!');
    } catch (error) {
      console.error('Error fetching hazard info:', error);
      Alert.alert('Error', 'Failed to fetch hazard information');
    } finally {
      setLoading(false);
    }
  };

  const handleCallHelpline = () => {
    Linking.openURL(`tel:${helplineNumber}`);
  };

  const currentLang = getLanguageMessage(selectedLanguage);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#0ea5e9', '#0284c7', '#0369a1']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Ionicons name="call" size={32} color="white" />
          <Text style={styles.title}>AI Helpline</Text>
          <Text style={styles.subtitle}>
            Get real-time ocean hazard information
          </Text>
        </View>
      </LinearGradient>

      {/* Language Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Language</Text>
        <View style={styles.languageGrid}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.languageButton,
                selectedLanguage === lang.code && styles.languageButtonActive,
              ]}
              onPress={() => setSelectedLanguage(lang.code)}
            >
              <Text style={styles.languageFlag}>{lang.flag}</Text>
              <Text
                style={[
                  styles.languageText,
                  selectedLanguage === lang.code && styles.languageTextActive,
                ]}
              >
                {lang.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Location Input */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{currentLang.welcome}</Text>
        <Text style={styles.instruction}>{currentLang.instruction}</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder={currentLang.placeholder}
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity
            style={[
              styles.submitButton,
              (!location.trim() || loading) && styles.submitButtonDisabled,
            ]}
            onPress={handleGetHazardInfo}
            disabled={!location.trim() || loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Getting Info...' : currentLang.button}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hazard Information */}
      {hazardInfo && (
        <View style={styles.section}>
          <View style={styles.hazardInfoCard}>
            <View style={styles.hazardInfoHeader}>
              <Ionicons name="location" size={24} color="#0ea5e9" />
              <Text style={styles.hazardInfoTitle}>
                Hazard Information for {hazardInfo.location}
              </Text>
            </View>

            {hazardInfo.hazards && hazardInfo.hazards.length > 0 ? (
              <View style={styles.hazardsList}>
                <View style={styles.hazardsHeader}>
                  <Ionicons name="warning" size={20} color="#ef4444" />
                  <Text style={styles.hazardsCount}>
                    {hazardInfo.hazards.length} Active Hazard{hazardInfo.hazards.length > 1 ? 's' : ''}
                  </Text>
                </View>

                {hazardInfo.hazards.map((hazard, index) => (
                  <View key={index} style={styles.hazardItem}>
                    <View style={styles.hazardHeader}>
                      <Text style={styles.hazardIcon}>
                        {getHazardSeverityIcon(hazard.severity)}
                      </Text>
                      <Text style={styles.hazardType}>
                        {hazard.type.replace('_', ' ').toUpperCase()}
                      </Text>
                      <View
                        style={[
                          styles.severityBadge,
                          { backgroundColor: getHazardSeverityColor(hazard.severity) + '20' },
                        ]}
                      >
                        <Text
                          style={[
                            styles.severityText,
                            { color: getHazardSeverityColor(hazard.severity) },
                          ]}
                        >
                          {hazard.severity.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.hazardDescription}>{hazard.description}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.allClearContainer}>
                <Ionicons name="checkmark-circle" size={48} color="#22c55e" />
                <Text style={styles.allClearTitle}>All Clear!</Text>
                <Text style={styles.allClearText}>
                  No active hazards reported for this location.
                </Text>
              </View>
            )}

            {hazardInfo.recommendation && (
              <View style={styles.recommendationContainer}>
                <Text style={styles.recommendationTitle}>Recommendation:</Text>
                <Text style={styles.recommendationText}>
                  {hazardInfo.recommendation}
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* Emergency Contact */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.emergencyButton} onPress={handleCallHelpline}>
          <LinearGradient
            colors={['#ef4444', '#dc2626']}
            style={styles.emergencyGradient}
          >
            <Ionicons name="call" size={24} color="white" />
            <View style={styles.emergencyText}>
              <Text style={styles.emergencyTitle}>Emergency Helpline</Text>
              <Text style={styles.emergencyNumber}>{helplineNumber}</Text>
              <Text style={styles.emergencySubtext}>Available 24/7</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Helpline Features</Text>
        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Ionicons name="volume-high" size={20} color="#0ea5e9" />
            <Text style={styles.featureText}>AI Voice Assistant</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="globe" size={20} color="#0ea5e9" />
            <Text style={styles.featureText}>Multi-language Support</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="time" size={20} color="#0ea5e9" />
            <Text style={styles.featureText}>24/7 Availability</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="location" size={20} color="#0ea5e9" />
            <Text style={styles.featureText}>Location-based Alerts</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#bae6fd',
    textAlign: 'center',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  instruction: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20,
    lineHeight: 24,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  languageButton: {
    width: '22%',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  languageButtonActive: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  languageFlag: {
    fontSize: 24,
    marginBottom: 8,
  },
  languageText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
  },
  languageTextActive: {
    color: '#0ea5e9',
  },
  inputContainer: {
    gap: 16,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  submitButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  hazardInfoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hazardInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  hazardInfoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginLeft: 12,
  },
  hazardsList: {
    marginBottom: 20,
  },
  hazardsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  hazardsCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
    marginLeft: 8,
  },
  hazardItem: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  hazardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  hazardIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  hazardType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    flex: 1,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  hazardDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  allClearContainer: {
    alignItems: 'center',
    padding: 20,
  },
  allClearTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#22c55e',
    marginTop: 12,
    marginBottom: 8,
  },
  allClearText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  recommendationContainer: {
    backgroundColor: '#f0f9ff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#0ea5e9',
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  recommendationText: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  emergencyButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  emergencyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  emergencyText: {
    marginLeft: 16,
  },
  emergencyTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  emergencyNumber: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 4,
  },
  emergencySubtext: {
    color: 'white',
    fontSize: 14,
    opacity: 0.9,
    marginTop: 2,
  },
  featuresList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#1e293b',
    marginLeft: 12,
  },
});

export default HelplineScreen;

