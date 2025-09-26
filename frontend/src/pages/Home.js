import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Map, 
  AlertTriangle, 
  MessageSquare, 
  Phone, 
  Shield,
  Users,
  Globe,
  Zap
} from 'lucide-react';
import { useHazards } from '../context/HazardContext';
import HazardCard from '../components/HazardCard';
import StatsCard from '../components/StatsCard';

const Home = () => {
  const { hazards, loading } = useHazards();

  const features = [
    {
      icon: Map,
      title: 'Live Hazard Map',
      description: 'Real-time visualization of ocean hazards with detailed information',
      link: '/map',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: AlertTriangle,
      title: 'Report Hazards',
      description: 'Citizens can report hazards with photos and location data',
      link: '/report',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: MessageSquare,
      title: 'Social Feed',
      description: 'Monitor social media for hazard-related posts and updates',
      link: '/social',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Phone,
      title: 'AI Helpline',
      description: '24/7 AI voice assistant for hazard information in multiple languages',
      link: '/helpline',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const stats = [
    { label: 'Active Hazards', value: hazards.filter(h => h.is_active).length, icon: AlertTriangle, color: 'text-red-500' },
    { label: 'Reports Today', value: hazards.filter(h => new Date(h.created_at).toDateString() === new Date().toDateString()).length, icon: MessageSquare, color: 'text-blue-500' },
    { label: 'Communities Protected', value: '50+', icon: Users, color: 'text-green-500' },
    { label: 'Languages Supported', value: '4', icon: Globe, color: 'text-purple-500' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ocean-600 via-ocean-700 to-ocean-800 text-white">
        <div className="absolute inset-0 wave-bg opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl lg:text-6xl font-bold font-display leading-tight"
                >
                  Protect Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                    Coastal Community
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl text-ocean-100 max-w-lg"
                >
                  Real-time ocean hazard alerts for fishermen and coastal communities. 
                  Stay informed, stay safe with SeaSentinel.
                </motion.p>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/map"
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <Map className="w-5 h-5" />
                  <span>View Live Map</span>
                </Link>
                <Link
                  to="/report"
                  className="btn-secondary flex items-center justify-center space-x-2"
                >
                  <AlertTriangle className="w-5 h-5" />
                  <span>Report Hazard</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="relative z-10">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Live Alerts</span>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Rough Seas</span>
                          <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-full">High</span>
                        </div>
                        <p className="text-sm text-ocean-100">Chennai Coast - 2-3 meter waves</p>
                      </div>
                      <div className="bg-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Oil Spill</span>
                          <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-full">Critical</span>
                        </div>
                        <p className="text-sm text-ocean-100">Mumbai Port - Environmental hazard</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-400/20 rounded-full animate-pulse delay-1000"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display gradient-text mb-4">
              How SeaSentinel Works
            </h2>
            <p className="text-xl text-wave-600 max-w-3xl mx-auto">
              Our comprehensive platform combines real-time monitoring, citizen reporting, 
              and AI-powered alerts to keep coastal communities safe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link to={feature.link} className="block">
                  <div className="card hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-wave-800 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-wave-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Hazards Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-50 to-wave-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display gradient-text mb-4">
              Recent Hazard Reports
            </h2>
            <p className="text-xl text-wave-600 max-w-3xl mx-auto">
              Stay updated with the latest hazard reports from our community
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-4 bg-wave-200 rounded mb-4"></div>
                  <div className="h-3 bg-wave-200 rounded mb-2"></div>
                  <div className="h-3 bg-wave-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hazards.slice(0, 6).map((hazard, index) => (
                <motion.div
                  key={hazard.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <HazardCard hazard={hazard} />
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              to="/map"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Map className="w-5 h-5" />
              <span>View All Hazards</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-ocean-600 to-ocean-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold font-display">
              Ready to Protect Your Community?
            </h2>
            <p className="text-xl text-ocean-100 max-w-2xl mx-auto">
              Join thousands of fishermen and coastal communities who trust SeaSentinel 
              for their safety and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/report"
                className="btn-primary bg-amber-500 text-ocean-900 hover:bg-amber-400 focus:ring-2 focus:ring-white/60"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>Report a Hazard</span>
              </Link>
              <Link
                to="/helpline"
                className="btn-secondary bg-sky-500 text-white hover:bg-sky-400 focus:ring-2 focus:ring-white/60"
              >
                <Phone className="w-5 h-5" />
                <span>Call Helpline</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

