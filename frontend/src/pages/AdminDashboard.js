import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Shield, 
  Send, 
  Phone, 
  MessageSquare, 
  AlertTriangle,
  Users,
  TrendingUp,
  Clock,
  Globe,
  Volume2,
  CheckCircle,
  X
} from 'lucide-react';
import { useAlerts } from '../context/AlertContext';
import { adminAPI } from '../services/api';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const { sendSMSAlert, triggerVoiceAlert, broadcastAlert, sendingAlert } = useAlerts();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedAlertType, setSelectedAlertType] = useState('both');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' }
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      const alertData = {
        ...data,
        alert_type: selectedAlertType,
        created_by: 'Admin'
      };

      if (selectedAlertType === 'sms') {
        await sendSMSAlert(alertData);
      } else if (selectedAlertType === 'voice') {
        await triggerVoiceAlert(alertData);
      } else {
        await broadcastAlert(alertData);
      }

      reset();
      toast.success('Alert sent successfully!');
    } catch (error) {
      console.error('Error sending alert:', error);
      toast.error('Failed to send alert');
    }
  };

  const stats = [
    {
      icon: AlertTriangle,
      label: 'Total Hazards',
      value: dashboardData?.total_hazards || 0,
      color: 'text-red-500',
      bg: 'bg-red-100'
    },
    {
      icon: MessageSquare,
      label: 'Active Alerts',
      value: dashboardData?.active_alerts || 0,
      color: 'text-orange-500',
      bg: 'bg-orange-100'
    },
    {
      icon: Users,
      label: 'Recent Reports',
      value: dashboardData?.recent_reports?.length || 0,
      color: 'text-blue-500',
      bg: 'bg-blue-100'
    },
    {
      icon: TrendingUp,
      label: 'Social Posts',
      value: dashboardData?.social_posts?.length || 0,
      color: 'text-green-500',
      bg: 'bg-green-100'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-ocean-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-wave-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold font-display gradient-text mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-wave-600 max-w-2xl mx-auto">
            Manage alerts, monitor hazards, and protect coastal communities
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <div key={index} className="card text-center">
              <div className={`w-12 h-12 mx-auto mb-4 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-wave-800 mb-2">{stat.value}</div>
              <div className="text-wave-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Send Alert Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-6 h-6 text-ocean-600" />
              <h2 className="text-2xl font-bold text-wave-800">Send Alert</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Alert Type */}
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-3">
                  Alert Type *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'sms', label: 'SMS Only', icon: MessageSquare },
                    { value: 'voice', label: 'Voice Only', icon: Volume2 },
                    { value: 'both', label: 'Both', icon: Send }
                  ].map((type) => (
                    <label
                      key={type.value}
                      className={`relative flex flex-col items-center space-y-2 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedAlertType === type.value
                          ? 'border-ocean-500 bg-ocean-50'
                          : 'border-ocean-200 hover:border-ocean-300'
                      }`}
                    >
                      <input
                        type="radio"
                        value={type.value}
                        checked={selectedAlertType === type.value}
                        onChange={(e) => setSelectedAlertType(e.target.value)}
                        className="sr-only"
                      />
                      <type.icon className="w-6 h-6 text-ocean-600" />
                      <span className="text-sm font-medium text-wave-700">{type.label}</span>
                      {selectedAlertType === type.value && (
                        <CheckCircle className="w-4 h-4 text-ocean-500 absolute top-2 right-2" />
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-3">
                  Language *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((lang) => (
                    <label
                      key={lang.code}
                      className={`relative flex items-center space-x-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                        watch('language') === lang.code
                          ? 'border-ocean-500 bg-ocean-50'
                          : 'border-ocean-200 hover:border-ocean-300'
                      }`}
                    >
                      <input
                        type="radio"
                        value={lang.code}
                        {...register('language', { required: 'Please select a language' })}
                        className="sr-only"
                      />
                      <span className="text-lg">{lang.flag}</span>
                      <span className="font-medium text-wave-700">{lang.name}</span>
                      {watch('language') === lang.code && (
                        <CheckCircle className="w-4 h-4 text-ocean-500 absolute top-2 right-2" />
                      )}
                    </label>
                  ))}
                </div>
                {errors.language && (
                  <p className="text-red-500 text-sm mt-2">{errors.language.message}</p>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Alert Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Rough Seas Alert - Chennai Coast"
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

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-wave-700 mb-2">
                  Alert Message *
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter the alert message that will be sent to fishermen..."
                  {...register('message', { 
                    required: 'Message is required',
                    minLength: { value: 20, message: 'Message must be at least 20 characters' }
                  })}
                  className="w-full p-3 border border-ocean-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-2">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sendingAlert}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {sendingAlert ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Alert...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Alert</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-6"
          >
            {/* Recent Reports */}
            <div className="card">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-5 h-5 text-ocean-600" />
                <h3 className="text-lg font-semibold text-wave-800">Recent Hazard Reports</h3>
              </div>
              <div className="space-y-3">
                {dashboardData?.recent_reports?.slice(0, 5).map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-ocean-50 rounded-lg">
                    <div>
                      <p className="font-medium text-wave-800 text-sm">{report.title}</p>
                      <p className="text-wave-500 text-xs">{report.location_name}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        report.severity === 'critical' ? 'bg-red-100 text-red-600' :
                        report.severity === 'high' ? 'bg-orange-100 text-orange-600' :
                        report.severity === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {report.severity}
                      </span>
                      <Clock className="w-3 h-3 text-wave-400" />
                    </div>
                  </div>
                )) || (
                  <p className="text-wave-500 text-center py-4">No recent reports</p>
                )}
              </div>
            </div>

            {/* Social Media Activity */}
            <div className="card">
              <div className="flex items-center space-x-3 mb-4">
                <MessageSquare className="w-5 h-5 text-ocean-600" />
                <h3 className="text-lg font-semibold text-wave-800">Social Media Activity</h3>
              </div>
              <div className="space-y-3">
                {dashboardData?.social_posts?.slice(0, 5).map((post, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-ocean-50 rounded-lg">
                    <div className="w-8 h-8 bg-ocean-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-ocean-600">
                        {post.platform.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-wave-800 line-clamp-2">{post.content}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-wave-500">@{post.author_handle}</span>
                        {post.is_hazard_related && (
                          <span className="px-1 py-0.5 text-xs font-medium bg-red-100 text-red-600 rounded">
                            Hazard
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )) || (
                  <p className="text-wave-500 text-center py-4">No social media activity</p>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-wave-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedAlertType('sms')}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-ocean-50 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-700">Send SMS Alert</span>
                </button>
                <button
                  onClick={() => setSelectedAlertType('voice')}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-ocean-50 rounded-lg transition-colors"
                >
                  <Volume2 className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-700">Trigger Voice Call</span>
                </button>
                <button
                  onClick={fetchDashboardData}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-ocean-50 rounded-lg transition-colors"
                >
                  <TrendingUp className="w-5 h-5 text-ocean-600" />
                  <span className="text-wave-700">Refresh Data</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

