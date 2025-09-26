import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Globe, 
  Heart,
  Target,
  Award,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Real-time Monitoring',
      description: 'Advanced AI systems monitor ocean conditions 24/7 to detect potential hazards before they become threats.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Citizens can report hazards directly through our platform, creating a network of community watchdogs.'
    },
    {
      icon: Globe,
      title: 'Multi-language Support',
      description: 'Our AI helpline supports Tamil, English, Telugu, and Hindi to serve diverse coastal communities.'
    },
    {
      icon: Heart,
      title: 'Lives First',
      description: 'Every feature is designed with one goal: protecting the lives and livelihoods of coastal communities.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Coastal Communities Protected' },
    { number: '1000+', label: 'Fishermen Registered' },
    { number: '24/7', label: 'Monitoring Coverage' },
    { number: '4', label: 'Languages Supported' }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ocean-600 via-ocean-700 to-ocean-800 text-white py-20">
        <div className="absolute inset-0 wave-bg opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl lg:text-6xl font-bold font-display mb-6">
              About SeaSentinel
            </h1>
            <p className="text-xl text-ocean-100 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to protect coastal communities through innovative technology, 
              real-time monitoring, and community-driven safety initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display gradient-text mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-wave-600 max-w-4xl mx-auto leading-relaxed">
              SeaSentinel was born from a simple yet powerful vision: to create a world where 
              no fisherman or coastal community member has to face ocean hazards unprepared. 
              We combine cutting-edge AI technology with community wisdom to build a comprehensive 
              safety network that saves lives and protects livelihoods.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="text-4xl font-bold text-ocean-600 mb-2">{stat.number}</div>
                <div className="text-wave-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display gradient-text mb-6">
              What Makes Us Different
            </h2>
            <p className="text-xl text-wave-600 max-w-3xl mx-auto">
              Our platform combines multiple technologies and approaches to create 
              the most comprehensive ocean safety system available.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-ocean-500 to-ocean-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-wave-800 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-wave-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-ocean-600 to-ocean-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display mb-6">
              Our Values
            </h2>
            <p className="text-xl text-ocean-100 max-w-3xl mx-auto">
              These core values guide everything we do at SeaSentinel.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <Target className="w-16 h-16 text-ocean-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Precision</h3>
              <p className="text-ocean-100">
                We strive for accuracy in every alert and recommendation we provide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <Heart className="w-16 h-16 text-ocean-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Compassion</h3>
              <p className="text-ocean-100">
                Every decision we make is guided by our care for coastal communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <Award className="w-16 h-16 text-ocean-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-ocean-100">
                We continuously improve our technology and services to serve better.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-display gradient-text mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-wave-600 max-w-3xl mx-auto">
              Have questions or want to partner with us? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card text-center"
            >
              <Phone className="w-12 h-12 text-ocean-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-wave-800 mb-2">Phone</h3>
              <p className="text-wave-600">+91 98765 43210</p>
              <p className="text-sm text-wave-500 mt-1">24/7 Helpline</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card text-center"
            >
              <Mail className="w-12 h-12 text-ocean-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-wave-800 mb-2">Email</h3>
              <p className="text-wave-600">contact@seasentinel.in</p>
              <p className="text-sm text-wave-500 mt-1">General Inquiries</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card text-center"
            >
              <MapPin className="w-12 h-12 text-ocean-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-wave-800 mb-2">Office</h3>
              <p className="text-wave-600">Chennai, Tamil Nadu</p>
              <p className="text-sm text-wave-500 mt-1">India</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

