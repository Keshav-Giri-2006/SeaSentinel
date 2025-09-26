import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  MapPin, 
  Camera, 
  Send,
  CheckCircle,
  X
} from 'lucide-react';
import { useHazards } from '../context/HazardContext';
import { hazardAPI } from '../services/api';
import { toast } from 'react-hot-toast';
import MockHazardSuggestions from '../components/MockHazardSuggestions';

const ReportHazard = () => {
  const { createHazard } = useHazards();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm();

  const hazardTypes = [
    { value: 'cyclone', label: 'Cyclone', icon: '🌀' },
    { value: 'rough_seas', label: 'Rough Seas', icon: '🌊' },
    { value: 'oil_spill', label: 'Oil Spill', icon: '🛢️' },
    { value: 'tsunami', label: 'Tsunami', icon: '🌊' },
    { value: 'storm', label: 'Storm', icon: '⛈️' },
    { value: 'other', label: 'Other', icon: '⚠️' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low', color: 'text-green-600', bg: 'bg-green-100' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { value: 'high', label: 'High', color: 'text-orange-600', bg: 'bg-orange-100' },
    { value: 'critical', label: 'Critical', color: 'text-red-600', bg: 'bg-red-100' }
  ];

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentLocation({ latitude, longitude });
        setValue('latitude', latitude);
        setValue('longitude', longitude);
        toast.success('Location captured successfully!');
      },
      (error) => {
        toast.error('Failed to get current location');
        console.error('Error getting location:', error);
      }
    );
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size must be less than 5MB');
        return;
      }
      
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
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
    
    toast.success('Form filled with mock hazard data! You can modify any fields before submitting.');
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      let imageUrl = null;
      
      // Upload image if selected
      if (selectedImage) {
        const formData = new FormData();
        formData.append('file', selectedImage);
        const uploadResponse = await hazardAPI.uploadImage(formData);
        imageUrl = uploadResponse.data.url;
      }

      // Create hazard report
      const hazardData = {
        ...data,
        image_url: imageUrl,
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude)
      };

      await createHazard(hazardData);
      
      // Reset form
      reset();
      setSelectedImage(null);
      setImagePreview(null);
      setCurrentLocation(null);
      
      toast.success('Hazard reported successfully! Emergency alerts have been sent to demo numbers.');
    } catch (error) {
      console.error('Error reporting hazard:', error);
      toast.error('Failed to report hazard. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold font-display gradient-text mb-4">
            Report Ocean Hazard
          </h1>
          <p className="text-xl text-wave-600 max-w-2xl mx-auto">
            Help protect your community by reporting ocean hazards. Your report could save lives.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Hazard Type */}
            <div>
              <label className="block text-sm font-medium text-wave-700 mb-3">
                Hazard Type *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hazardTypes.map((type) => (
                  <label
                    key={type.value}
                    className={`relative flex items-center space-x-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      watch('hazard_type') === type.value
                        ? 'border-ocean-500 bg-ocean-50'
                        : 'border-ocean-200 hover:border-ocean-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={type.value}
                      {...register('hazard_type', { required: 'Please select a hazard type' })}
                      className="sr-only"
                    />
                    <span className="text-2xl">{type.icon}</span>
                    <span className="font-medium text-wave-700">{type.label}</span>
                    {watch('hazard_type') === type.value && (
                      <CheckCircle className="w-5 h-5 text-ocean-500 absolute top-2 right-2" />
                    )}
                  </label>
                ))}
              </div>
              {errors.hazard_type && (
                <p className="text-red-500 text-sm mt-2">{errors.hazard_type.message}</p>
              )}
            </div>

            {/* Severity Level */}
            <div>
              <label className="block text-sm font-medium text-wave-700 mb-3">
                Severity Level *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {severityLevels.map((level) => (
                  <label
                    key={level.value}
                    className={`relative flex flex-col items-center space-y-2 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      watch('severity') === level.value
                        ? 'border-ocean-500 bg-ocean-50'
                        : 'border-ocean-200 hover:border-ocean-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={level.value}
                      {...register('severity', { required: 'Please select severity level' })}
                      className="sr-only"
                    />
                    <div className={`w-3 h-3 rounded-full ${level.bg}`}></div>
                    <span className={`font-medium ${level.color}`}>{level.label}</span>
                    {watch('severity') === level.value && (
                      <CheckCircle className="w-4 h-4 text-ocean-500 absolute top-2 right-2" />
                    )}
                  </label>
                ))}
              </div>
              {errors.severity && (
                <p className="text-red-500 text-sm mt-2">{errors.severity.message}</p>
              )}
            </div>

            {/* Title and Description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  placeholder="Brief description of the hazard"
                  {...register('title', { 
                    required: 'Title is required',
                    minLength: { value: 5, message: 'Title must be at least 5 characters' }
                  })}
                  className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-2">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Location Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Chennai Beach, Mumbai Port"
                  {...register('location_name', { required: 'Location name is required' })}
                  className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
                {errors.location_name && (
                  <p className="text-red-500 text-sm mt-2">{errors.location_name.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-wave-700 mb-2">
                Description *
              </label>
              <textarea
                rows={4}
                placeholder="Provide detailed information about the hazard..."
                {...register('description', { 
                  required: 'Description is required',
                  minLength: { value: 20, message: 'Description must be at least 20 characters' }
                })}
                className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent resize-none"
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-2">{errors.description.message}</p>
              )}
            </div>

            {/* Location Coordinates */}
            <div>
              <label className="block text-sm font-medium text-wave-700 mb-3">
                Location Coordinates *
              </label>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="flex items-center space-x-2 px-4 py-2 bg-ocean-100 text-ocean-600 rounded-lg hover:bg-ocean-200 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Use Current Location</span>
                </button>
                {currentLocation && (
                  <span className="text-sm text-green-600 flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Location captured</span>
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-wave-700 mb-2">
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    placeholder="12.9716"
                    {...register('latitude', { 
                      required: 'Latitude is required',
                      min: { value: -90, message: 'Invalid latitude' },
                      max: { value: 90, message: 'Invalid latitude' }
                    })}
                    className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  />
                  {errors.latitude && (
                    <p className="text-red-500 text-sm mt-2">{errors.latitude.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-wave-700 mb-2">
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    placeholder="77.5946"
                    {...register('longitude', { 
                      required: 'Longitude is required',
                      min: { value: -180, message: 'Invalid longitude' },
                      max: { value: 180, message: 'Invalid longitude' }
                    })}
                    className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  />
                  {errors.longitude && (
                    <p className="text-red-500 text-sm mt-2">{errors.longitude.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-wave-700 mb-3">
                Photo (Optional)
              </label>
              
              {!imagePreview ? (
                <div className="border-2 border-dashed border-ocean-300 rounded-xl p-8 text-center hover:border-ocean-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center space-y-3"
                  >
                    <Camera className="w-12 h-12 text-ocean-400" />
                    <div>
                      <p className="text-wave-600 font-medium">Click to upload photo</p>
                      <p className="text-sm text-wave-500">PNG, JPG up to 5MB</p>
                    </div>
                  </label>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Hazard preview"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Reporter Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  {...register('reported_by')}
                  className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Contact Info (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Phone or email"
                  {...register('contact_info')}
                  className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Reporting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Report Hazard</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Mock Hazard Suggestions */}
        <MockHazardSuggestions onSelectHazard={handleSelectMockHazard} />
      </div>
    </div>
  );
};

export default ReportHazard;
