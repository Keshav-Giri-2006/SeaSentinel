import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const HazardDetailScreen = ({ route, navigation }) => {
  const { hazard } = route.params;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low': return '#22c55e';
      default: return '#64748b';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const handleCallEmergency = () => {
    Linking.openURL('tel:+919876543210');
  };

  const handleViewOnMap = () => {
    // In a real app, this would open the map with the hazard location
    navigation.navigate('Map');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      {hazard.image_url && (
        <Image source={{ uri: hazard.image_url }} style={styles.headerImage} />
      )}

      {/* Header Info */}
      <View style={styles.header}>
        <View style={styles.hazardTypeContainer}>
          <Text style={styles.hazardTypeIcon}>{getHazardTypeIcon(hazard.hazard_type)}</Text>
          <View style={styles.hazardTypeInfo}>
            <Text style={styles.hazardType}>
              {hazard.hazard_type.replace('_', ' ').toUpperCase()}
            </Text>
            <View style={styles.severityContainer}>
              <Text style={styles.severityIcon}>{getSeverityIcon(hazard.severity)}</Text>
              <Text style={[styles.severity, { color: getSeverityColor(hazard.severity) }]}>
                {hazard.severity.toUpperCase()} RISK
              </Text>
            </View>
          </View>
        </View>

        {hazard.is_verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>

      {/* Title and Description */}
      <View style={styles.content}>
        <Text style={styles.title}>{hazard.title}</Text>
        <Text style={styles.description}>{hazard.description}</Text>

        {/* Location and Time */}
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Ionicons name="location" size={20} color="#0ea5e9" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{hazard.location_name}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="time" size={20} color="#0ea5e9" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Reported</Text>
              <Text style={styles.infoValue}>{formatDate(hazard.created_at)}</Text>
            </View>
          </View>

          {hazard.reported_by && (
            <View style={styles.infoItem}>
              <Ionicons name="person" size={20} color="#0ea5e9" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Reported By</Text>
                <Text style={styles.infoValue}>{hazard.reported_by}</Text>
              </View>
            </View>
          )}

          {hazard.contact_info && (
            <View style={styles.infoItem}>
              <Ionicons name="call" size={20} color="#0ea5e9" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Contact</Text>
                <Text style={styles.infoValue}>{hazard.contact_info}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Coordinates */}
        <View style={styles.coordinatesSection}>
          <Text style={styles.sectionTitle}>Coordinates</Text>
          <View style={styles.coordinatesContainer}>
            <View style={styles.coordinateItem}>
              <Text style={styles.coordinateLabel}>Latitude</Text>
              <Text style={styles.coordinateValue}>{hazard.latitude}</Text>
            </View>
            <View style={styles.coordinateItem}>
              <Text style={styles.coordinateLabel}>Longitude</Text>
              <Text style={styles.coordinateValue}>{hazard.longitude}</Text>
            </View>
          </View>
        </View>

        {/* Safety Recommendations */}
        <View style={styles.recommendationsSection}>
          <Text style={styles.sectionTitle}>Safety Recommendations</Text>
          <View style={styles.recommendationsList}>
            {hazard.severity === 'critical' && (
              <>
                <View style={styles.recommendationItem}>
                  <Ionicons name="warning" size={16} color="#ef4444" />
                  <Text style={styles.recommendationText}>
                    Avoid the area immediately
                  </Text>
                </View>
                <View style={styles.recommendationItem}>
                  <Ionicons name="call" size={16} color="#ef4444" />
                  <Text style={styles.recommendationText}>
                    Contact emergency services if in immediate danger
                  </Text>
                </View>
              </>
            )}
            {hazard.severity === 'high' && (
              <>
                <View style={styles.recommendationItem}>
                  <Ionicons name="alert-circle" size={16} color="#f97316" />
                  <Text style={styles.recommendationText}>
                    Exercise extreme caution
                  </Text>
                </View>
                <View style={styles.recommendationItem}>
                  <Ionicons name="boat" size={16} color="#f97316" />
                  <Text style={styles.recommendationText}>
                    Avoid boating or fishing in the area
                  </Text>
                </View>
              </>
            )}
            {hazard.severity === 'medium' && (
              <>
                <View style={styles.recommendationItem}>
                  <Ionicons name="eye" size={16} color="#eab308" />
                  <Text style={styles.recommendationText}>
                    Stay alert and monitor conditions
                  </Text>
                </View>
                <View style={styles.recommendationItem}>
                  <Ionicons name="shield-checkmark" size={16} color="#eab308" />
                  <Text style={styles.recommendationText}>
                    Take necessary safety precautions
                  </Text>
                </View>
              </>
            )}
            {hazard.severity === 'low' && (
              <View style={styles.recommendationItem}>
                <Ionicons name="checkmark-circle" size={16} color="#22c55e" />
                <Text style={styles.recommendationText}>
                  Conditions are generally safe, but stay informed
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={handleViewOnMap}>
            <Ionicons name="map" size={20} color="#0ea5e9" />
            <Text style={styles.actionButtonText}>View on Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.emergencyButton} onPress={handleCallEmergency}>
            <LinearGradient
              colors={['#ef4444', '#dc2626']}
              style={styles.emergencyGradient}
            >
              <Ionicons name="call" size={20} color="white" />
              <Text style={styles.emergencyButtonText}>Emergency</Text>
            </LinearGradient>
          </TouchableOpacity>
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
  headerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    backgroundColor: 'white',
  },
  hazardTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  hazardTypeIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  hazardTypeInfo: {
    flex: 1,
  },
  hazardType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  severityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  severityIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  severity: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  verifiedText: {
    fontSize: 12,
    color: '#22c55e',
    fontWeight: '600',
    marginLeft: 6,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
    marginBottom: 24,
  },
  infoSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  coordinatesSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  coordinateItem: {
    flex: 1,
  },
  coordinateLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  coordinateValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  recommendationsSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  recommendationsList: {
    gap: 12,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recommendationText: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0ea5e9',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0ea5e9',
    marginLeft: 8,
  },
  emergencyButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  emergencyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  emergencyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
});

export default HazardDetailScreen;

