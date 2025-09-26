import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useHazards } from '../context/HazardContext';
import HazardCard from '../components/HazardCard';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { hazards, loading, fetchHazards } = useHazards();

  const onRefresh = () => {
    fetchHazards();
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low': return '#22c55e';
      default: return '#64748b';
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

  const recentHazards = hazards.slice(0, 5);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <LinearGradient
        colors={['#0ea5e9', '#0284c7', '#0369a1']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.logoContainer}>
            <Ionicons name="water" size={32} color="white" />
            <Text style={styles.logoText}>SeaSentinel</Text>
          </View>
          <Text style={styles.headerSubtitle}>
            Protecting Coastal Communities
          </Text>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Map')}
        >
          <LinearGradient
            colors={['#0ea5e9', '#0284c7']}
            style={styles.actionGradient}
          >
            <Ionicons name="map" size={24} color="white" />
            <Text style={styles.actionText}>Live Map</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Report')}
        >
          <LinearGradient
            colors={['#f97316', '#ea580c']}
            style={styles.actionGradient}
          >
            <Ionicons name="warning" size={24} color="white" />
            <Text style={styles.actionText}>Report</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Helpline')}
        >
          <LinearGradient
            colors={['#22c55e', '#16a34a']}
            style={styles.actionGradient}
          >
            <Ionicons name="call" size={24} color="white" />
            <Text style={styles.actionText}>Helpline</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{hazards.length}</Text>
          <Text style={styles.statLabel}>Total Hazards</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {hazards.filter(h => h.is_active).length}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {hazards.filter(h => h.severity === 'critical').length}
          </Text>
          <Text style={styles.statLabel}>Critical</Text>
        </View>
      </View>

      {/* Recent Hazards */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Hazards</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Map')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading hazards...</Text>
          </View>
        ) : recentHazards.length > 0 ? (
          recentHazards.map((hazard) => (
            <HazardCard
              key={hazard.id}
              hazard={hazard}
              onPress={() => navigation.navigate('Map', {
                screen: 'HazardDetail',
                params: { hazard }
              })}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="checkmark-circle" size={48} color="#22c55e" />
            <Text style={styles.emptyText}>No active hazards</Text>
            <Text style={styles.emptySubtext}>All clear for now!</Text>
          </View>
        )}
      </View>

      {/* Emergency Contact */}
      <View style={styles.emergencyContainer}>
        <LinearGradient
          colors={['#ef4444', '#dc2626']}
          style={styles.emergencyGradient}
        >
          <Ionicons name="call" size={24} color="white" />
          <View style={styles.emergencyText}>
            <Text style={styles.emergencyTitle}>Emergency Helpline</Text>
            <Text style={styles.emergencyNumber}>+91 98765 43210</Text>
          </View>
        </LinearGradient>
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
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#bae6fd',
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginTop: -15,
    marginBottom: 20,
  },
  actionButton: {
    width: (width - 60) / 3,
    height: 80,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0ea5e9',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  seeAllText: {
    fontSize: 14,
    color: '#0ea5e9',
    fontWeight: '600',
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    color: '#64748b',
    fontSize: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  emergencyContainer: {
    margin: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  emergencyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  emergencyText: {
    marginLeft: 12,
  },
  emergencyTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  emergencyNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default HomeScreen;

