import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useForm, Controller } from 'react-hook-form';
import { useHazards } from '../context/HazardContext';
import { hazardAPI } from '../services/api';
import Toast from 'react-native-toast-message';

const ReportScreen = ({ navigation }) => {
  const { createHazard } = useHazards();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm();

  const hazardTypes = [
    { value: 'cyclone', label: 'Cyclone', icon: '🌪️' },
    { value: 'rough_seas', label: 'Rough Seas', icon: '🌊' },
    { value: 'oil_spill', label: 'Oil Spill', icon: '🛢️' },
    { value: 'tsunami', label: 'Tsunami', icon: '🌊' },
    { value: 'storm', label: 'Storm', icon: '⛈️' },
    { value: 'other', label: 'Other', icon: '⚠️' },
  ];

  const severityLevels = [
    { value: 'low', label: 'Low', color: '#22c55e' },
    { value: 'medium', label: 'Medium', color: '#eab308' },
    { value: 'high', label: 'High', color: '#f97316' },
    { value: 'critical', label: 'Critical', color: '#ef4444' },
  ];

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      
      setCurrentLocation({ latitude, longitude });
      setValue('latitude', latitude.toString());
      setValue('longitude', longitude.toString());
      
      Alert.alert('Success', 'Location captured successfully!');
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Error', 'Failed to get current location');
    }
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Camera roll permission is required');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Camera permission is required');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add an image',
      [
        { text: 'Camera', onPress: takePhoto },
        { text: 'Gallery', onPress: pickImage },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleSelectMockHazard = (hazard) => {
    // Auto-fill form with mock hazard data
    setValue('hazard_type', hazard.hazard_type);
    setValue('severity', hazard.severity);
    setValue('title', hazard.title);
    setValue('description', hazard.description);
    setValue('location_name', hazard.location_name);
    setValue('latitude', hazard.latitude.toString());
    setValue('longitude', hazard.longitude.toString());
    setValue('reported_by', hazard.reported_by);
    
    Toast.show({
      type: 'success',
      text1: 'Form Filled',
      text2: 'Mock hazard data loaded! You can modify any fields before submitting.',
    });
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      let imageUrl = null;
      
      // Upload image if selected
      if (selectedImage) {
        const formData = new FormData();
        formData.append('file', {
          uri: selectedImage.uri,
          type: 'image/jpeg',
          name: 'hazard_image.jpg',
        });
        
        const uploadResponse = await hazardAPI.uploadImage(formData);
        imageUrl = uploadResponse.data.url;
      }

      // Create hazard report
      const hazardData = {
        ...data,
        image_url: imageUrl,
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude),
      };

      await createHazard(hazardData);
      
      // Reset form
      reset();
      setSelectedImage(null);
      setCurrentLocation(null);
      
      Alert.alert('Success', 'Hazard reported successfully! Emergency alerts have been sent to demo numbers.');
    } catch (error) {
      console.error('Error reporting hazard:', error);
      Alert.alert('Error', 'Failed to report hazard. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Report Ocean Hazard</Text>
          <Text style={styles.subtitle}>
            Help protect your community by reporting hazards
          </Text>
        </View>

        <View style={styles.form}>
          {/* Hazard Type */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Hazard Type *</Text>
            <View style={styles.optionsGrid}>
              {hazardTypes.map((type) => (
                <Controller
                  key={type.value}
                  control={control}
                  name="hazard_type"
                  rules={{ required: 'Please select a hazard type' }}
                  render={({ field: { onChange, value } }) => (
                    <TouchableOpacity
                      style={[
                        styles.optionButton,
                        value === type.value && styles.optionButtonSelected,
                      ]}
                      onPress={() => onChange(type.value)}
                    >
                      <Text style={styles.optionEmoji}>{type.icon}</Text>
                      <Text style={[
                        styles.optionText,
                        value === type.value && styles.optionTextSelected,
                      ]}>
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              ))}
            </View>
            {errors.hazard_type && (
              <Text style={styles.errorText}>{errors.hazard_type.message}</Text>
            )}
          </View>

          {/* Severity Level */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Severity Level *</Text>
            <View style={styles.severityGrid}>
              {severityLevels.map((level) => (
                <Controller
                  key={level.value}
                  control={control}
                  name="severity"
                  rules={{ required: 'Please select severity level' }}
                  render={({ field: { onChange, value } }) => (
                    <TouchableOpacity
                      style={[
                        styles.severityButton,
                        value === level.value && styles.severityButtonSelected,
                      ]}
                      onPress={() => onChange(level.value)}
                    >
                      <View style={[styles.severityDot, { backgroundColor: level.color }]} />
                      <Text style={[
                        styles.severityText,
                        value === level.value && styles.severityTextSelected,
                      ]}>
                        {level.label}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              ))}
            </View>
            {errors.severity && (
              <Text style={styles.errorText}>{errors.severity.message}</Text>
            )}
          </View>

          {/* Title */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Title *</Text>
            <Controller
              control={control}
              name="title"
              rules={{ 
                required: 'Title is required',
                minLength: { value: 5, message: 'Title must be at least 5 characters' }
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Brief description of the hazard"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.title && (
              <Text style={styles.errorText}>{errors.title.message}</Text>
            )}
          </View>

          {/* Location Name */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location Name *</Text>
            <Controller
              control={control}
              name="location_name"
              rules={{ required: 'Location name is required' }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Chennai Beach, Mumbai Port"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.location_name && (
              <Text style={styles.errorText}>{errors.location_name.message}</Text>
            )}
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description *</Text>
            <Controller
              control={control}
              name="description"
              rules={{ 
                required: 'Description is required',
                minLength: { value: 20, message: 'Description must be at least 20 characters' }
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Provide detailed information about the hazard..."
                  value={value}
                  onChangeText={onChange}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              )}
            />
            {errors.description && (
              <Text style={styles.errorText}>{errors.description.message}</Text>
            )}
          </View>

          {/* Location Coordinates */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location Coordinates *</Text>
            <TouchableOpacity style={styles.locationButton} onPress={getCurrentLocation}>
              <Ionicons name="locate" size={20} color="#0ea5e9" />
              <Text style={styles.locationButtonText}>Use Current Location</Text>
            </TouchableOpacity>
            
            {currentLocation && (
              <View style={styles.locationStatus}>
                <Ionicons name="checkmark-circle" size={16} color="#22c55e" />
                <Text style={styles.locationStatusText}>Location captured</Text>
              </View>
            )}

            <View style={styles.coordinatesRow}>
              <View style={styles.coordinateInput}>
                <Text style={styles.coordinateLabel}>Latitude</Text>
                <Controller
                  control={control}
                  name="latitude"
                  rules={{ 
                    required: 'Latitude is required',
                    pattern: {
                      value: /^-?([1-8]?[0-9](\.[0-9]+)?|90(\.0+)?)$/,
                      message: 'Invalid latitude'
                    }
                  }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="12.9716"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                    />
                  )}
                />
                {errors.latitude && (
                  <Text style={styles.errorText}>{errors.latitude.message}</Text>
                )}
              </View>

              <View style={styles.coordinateInput}>
                <Text style={styles.coordinateLabel}>Longitude</Text>
                <Controller
                  control={control}
                  name="longitude"
                  rules={{ 
                    required: 'Longitude is required',
                    pattern: {
                      value: /^-?((1[0-7][0-9])|([1-9]?[0-9]))(\.[0-9]+)?$/,
                      message: 'Invalid longitude'
                    }
                  }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="77.5946"
                      value={value}
                      onChangeText={onChange}
                      keyboardType="numeric"
                    />
                  )}
                />
                {errors.longitude && (
                  <Text style={styles.errorText}>{errors.longitude.message}</Text>
                )}
              </View>
            </View>
          </View>

          {/* Image Upload */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Photo (Optional)</Text>
            {selectedImage ? (
              <View style={styles.imageContainer}>
                <Image source={{ uri: selectedImage.uri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Ionicons name="close" size={20} color="white" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.imageUploadButton} onPress={showImageOptions}>
                <Ionicons name="camera" size={32} color="#0ea5e9" />
                <Text style={styles.imageUploadText}>Add Photo</Text>
                <Text style={styles.imageUploadSubtext}>Tap to take photo or select from gallery</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Reporter Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Information (Optional)</Text>
            <View style={styles.reporterRow}>
              <View style={styles.reporterInput}>
                <Text style={styles.coordinateLabel}>Name</Text>
                <Controller
                  control={control}
                  name="reported_by"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="Your name"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
              </View>

              <View style={styles.reporterInput}>
                <Text style={styles.coordinateLabel}>Contact</Text>
                <Controller
                  control={control}
                  name="contact_info"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      placeholder="Phone or email"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? 'Reporting...' : 'Report Hazard'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Mock Hazard Suggestions */}
        <View style={styles.mockHazardsSection}>
          <View style={styles.sectionHeader}>
            <Ionicons name="bulb" size={20} color="#f59e0b" />
            <Text style={styles.sectionTitle}>Mock Hazard Examples</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Tap any example to auto-fill the form for testing:
          </Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mockHazardsScroll}>
            {[
              {
                title: "Rough Seas - Chennai",
                type: "rough_seas",
                severity: "high",
                location: "Marina Beach",
                description: "High waves and strong currents detected"
              },
              {
                title: "Oil Spill - Mumbai",
                type: "oil_spill", 
                severity: "critical",
                location: "Mumbai Port",
                description: "Oil spill affecting marine life"
              },
              {
                title: "Cyclone Warning",
                type: "cyclone",
                severity: "critical", 
                location: "Odisha Coast",
                description: "Cyclone approaching with 120 km/h winds"
              }
            ].map((hazard, index) => (
              <TouchableOpacity
                key={index}
                style={styles.mockHazardCard}
                onPress={() => handleSelectMockHazard({
                  hazard_type: hazard.type,
                  severity: hazard.severity,
                  title: hazard.title,
                  description: hazard.description,
                  location_name: hazard.location,
                  latitude: 12.9716 + (index * 0.1),
                  longitude: 77.5946 + (index * 0.1),
                  reported_by: "Demo User"
                })}
              >
                <Text style={styles.mockHazardTitle}>{hazard.title}</Text>
                <Text style={styles.mockHazardLocation}>{hazard.location}</Text>
                <View style={[
                  styles.mockHazardSeverity,
                  { backgroundColor: hazard.severity === 'critical' ? '#fef2f2' : 
                                   hazard.severity === 'high' ? '#fff7ed' : '#fefce8' }
                ]}>
                  <Text style={[
                    styles.mockHazardSeverityText,
                    { color: hazard.severity === 'critical' ? '#dc2626' :
                             hazard.severity === 'high' ? '#ea580c' : '#ca8a04' }
                  ]}>
                    {hazard.severity.toUpperCase()}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <View style={styles.demoAlertInfo}>
            <Ionicons name="warning" size={20} color="#3b82f6" />
            <View style={styles.demoAlertText}>
              <Text style={styles.demoAlertTitle}>Demo Alert System</Text>
              <Text style={styles.demoAlertDescription}>
                When you submit a hazard, the system will call your demo numbers with an emergency alert warning about dangerous activities.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#0ea5e9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#bae6fd',
  },
  form: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionButton: {
    width: '30%',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  optionButtonSelected: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  optionEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
    textAlign: 'center',
  },
  optionTextSelected: {
    color: '#0ea5e9',
  },
  severityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  severityButton: {
    width: '22%',
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  severityButtonSelected: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  severityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  severityText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
  },
  severityTextSelected: {
    color: '#0ea5e9',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  textArea: {
    height: 100,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#0ea5e9',
    marginBottom: 12,
  },
  locationButtonText: {
    marginLeft: 8,
    color: '#0ea5e9',
    fontWeight: '600',
  },
  locationStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationStatusText: {
    marginLeft: 8,
    color: '#22c55e',
    fontSize: 14,
  },
  coordinatesRow: {
    flexDirection: 'row',
    gap: 12,
  },
  coordinateInput: {
    flex: 1,
  },
  coordinateLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
    marginBottom: 8,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageUploadButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
  },
  imageUploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0ea5e9',
    marginTop: 12,
  },
  imageUploadSubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    textAlign: 'center',
  },
  reporterRow: {
    flexDirection: 'row',
    gap: 12,
  },
  reporterInput: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  mockHazardsSection: {
    padding: 20,
    backgroundColor: 'white',
    marginTop: 20,
    borderRadius: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginLeft: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  mockHazardsScroll: {
    marginBottom: 16,
  },
  mockHazardCard: {
    width: 200,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  mockHazardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  mockHazardLocation: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  mockHazardSeverity: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mockHazardSeverityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  demoAlertInfo: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  demoAlertText: {
    marginLeft: 12,
    flex: 1,
  },
  demoAlertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 4,
  },
  demoAlertDescription: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
});

export default ReportScreen;
