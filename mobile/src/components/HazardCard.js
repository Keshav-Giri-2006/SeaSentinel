import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HazardCard = ({ hazard, onPress }) => {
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
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.emoji}>{getHazardTypeIcon(hazard.hazard_type)}</Text>
          <View style={styles.titleText}>
            <Text style={styles.hazardType}>
              {hazard.hazard_type.replace('_', ' ').toUpperCase()}
            </Text>
            <View style={styles.severityContainer}>
              <Text style={styles.severityIcon}>{getSeverityIcon(hazard.severity)}</Text>
              <Text style={[styles.severity, { color: getSeverityColor(hazard.severity) }]}>
                {hazard.severity.toUpperCase()}
              </Text>
            </View>
          </View>
        </View>
        {hazard.is_verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={16} color="#22c55e" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {hazard.title}
      </Text>
      
      <Text style={styles.description} numberOfLines={3}>
        {hazard.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={14} color="#64748b" />
          <Text style={styles.location} numberOfLines={1}>
            {hazard.location_name}
          </Text>
        </View>
        
        <View style={styles.timeContainer}>
          <Ionicons name="time" size={14} color="#64748b" />
          <Text style={styles.time}>
            {formatDate(hazard.created_at)}
          </Text>
        </View>
      </View>

      {hazard.image_url && (
        <Image
          source={{ uri: hazard.image_url }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  emoji: {
    fontSize: 24,
    marginRight: 12,
  },
  titleText: {
    flex: 1,
  },
  hazardType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  severityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  severityIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  severity: {
    fontSize: 12,
    fontWeight: '600',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 10,
    color: '#22c55e',
    fontWeight: '600',
    marginLeft: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  location: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 4,
    flex: 1,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 4,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginTop: 12,
  },
});

export default HazardCard;

