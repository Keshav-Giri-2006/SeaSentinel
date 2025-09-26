import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  RefreshCw, 
  ExternalLink, 
  MapPin, 
  Clock,
  User,
  TrendingUp,
  Filter
} from 'lucide-react';
import { socialAPI } from '../services/api';
import { toast } from 'react-hot-toast';

const SocialFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, hazard_related, verified

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await socialAPI.getFeed();
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching social posts:', error);
      toast.error('Failed to fetch social media posts');
    } finally {
      setLoading(false);
    }
  };

  const refreshFeed = async () => {
    try {
      setRefreshing(true);
      await socialAPI.refreshFeed();
      await fetchPosts();
      toast.success('Feed refreshed successfully!');
    } catch (error) {
      console.error('Error refreshing feed:', error);
      toast.error('Failed to refresh feed');
    } finally {
      setRefreshing(false);
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      case 'neutral': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter': return 'bg-blue-500';
      case 'facebook': return 'bg-blue-600';
      case 'instagram': return 'bg-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'hazard_related') return post.is_hazard_related;
    if (filter === 'verified') return post.is_verified;
    return true;
  });

  const SocialPostCard = ({ post }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-start space-x-4">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src={post.profile_image || `https://ui-avatars.com/api/?name=${post.author}&background=0ea5e9&color=fff`}
            alt={post.author}
            className="w-12 h-12 rounded-full"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-wave-800">{post.author}</h3>
              <span className="text-sm text-wave-500">@{post.author_handle}</span>
              <div className={`w-2 h-2 rounded-full ${getPlatformColor(post.platform)}`}></div>
            </div>
            <div className="flex items-center space-x-2">
              {post.is_hazard_related && (
                <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-600 rounded-full">
                  Hazard Alert
                </span>
              )}
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSentimentColor(post.sentiment)}`}>
                {post.sentiment}
              </span>
            </div>
          </div>

          {/* Post Content */}
          <p className="text-wave-700 mb-3 leading-relaxed">
            {post.content}
          </p>

          {/* Location */}
          {post.location_name && (
            <div className="flex items-center space-x-1 text-wave-500 text-sm mb-3">
              <MapPin className="w-4 h-4" />
              <span>{post.location_name}</span>
            </div>
          )}

          {/* Hazard Keywords */}
          {post.hazard_keywords && (
            <div className="flex flex-wrap gap-2 mb-3">
              {post.hazard_keywords.split(',').map((keyword, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs font-medium bg-ocean-100 text-ocean-600 rounded-full"
                >
                  #{keyword.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-sm text-wave-500">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{new Date(post.posted_at).toLocaleString()}</span>
              </div>
            </div>
            <a
              href={post.post_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-ocean-600 hover:text-ocean-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Post</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );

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
            Social Media Feed
          </h1>
          <p className="text-xl text-wave-600 max-w-2xl mx-auto">
            Monitor social media for hazard-related posts and community updates
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-wave-600" />
                <span className="font-medium text-wave-700">Filter:</span>
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="p-2 border border-ocean-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
              >
                <option value="all">All Posts</option>
                <option value="hazard_related">Hazard Related</option>
                <option value="verified">Verified Posts</option>
              </select>
            </div>

            <button
              onClick={refreshFeed}
              disabled={refreshing}
              className="btn-secondary flex items-center space-x-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh Feed'}</span>
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="card text-center">
            <div className="text-3xl font-bold text-ocean-600 mb-2">
              {posts.length}
            </div>
            <div className="text-wave-600 font-medium">Total Posts</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {posts.filter(p => p.is_hazard_related).length}
            </div>
            <div className="text-wave-600 font-medium">Hazard Related</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {posts.filter(p => p.sentiment === 'positive').length}
            </div>
            <div className="text-wave-600 font-medium">Positive Sentiment</div>
          </div>
        </motion.div>

        {/* Posts */}
        <div className="space-y-6">
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-wave-200 rounded-full"></div>
                    <div className="flex-1 space-y-3">
                      <div className="h-4 bg-wave-200 rounded w-1/3"></div>
                      <div className="h-4 bg-wave-200 rounded w-full"></div>
                      <div className="h-4 bg-wave-200 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <SocialPostCard key={post.id} post={post} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="card text-center py-12"
            >
              <MessageSquare className="w-16 h-16 text-wave-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-wave-600 mb-2">
                No posts found
              </h3>
              <p className="text-wave-500">
                {filter === 'all' 
                  ? 'No social media posts available at the moment.'
                  : `No posts match the "${filter}" filter.`
                }
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SocialFeed;

