import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { socialAPI } from '../services/api';

const SocialScreen = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');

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
    } finally {
      setLoading(false);
    }
  };

  const refreshFeed = async () => {
    try {
      setRefreshing(true);
      await socialAPI.refreshFeed();
      await fetchPosts();
    } catch (error) {
      console.error('Error refreshing feed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return '#22c55e';
      case 'negative': return '#ef4444';
      case 'neutral': return '#64748b';
      default: return '#64748b';
    }
  };

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter': return '#1da1f2';
      case 'facebook': return '#1877f2';
      case 'instagram': return '#e4405f';
      default: return '#64748b';
    }
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'hazard_related') return post.is_hazard_related;
    if (filter === 'verified') return post.is_verified;
    return true;
  });

  const SocialPostCard = ({ post }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.authorInfo}>
          <View style={[styles.platformIndicator, { backgroundColor: getPlatformColor(post.platform) }]} />
          <View style={styles.authorDetails}>
            <Text style={styles.authorName}>{post.author}</Text>
            <Text style={styles.authorHandle}>@{post.author_handle}</Text>
          </View>
        </View>
        <View style={styles.postMeta}>
          {post.is_hazard_related && (
            <View style={styles.hazardBadge}>
              <Text style={styles.hazardBadgeText}>Hazard</Text>
            </View>
          )}
          <View style={[styles.sentimentBadge, { backgroundColor: getSentimentColor(post.sentiment) + '20' }]}>
            <Text style={[styles.sentimentText, { color: getSentimentColor(post.sentiment) }]}>
              {post.sentiment}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.postContent}>{post.content}</Text>

      {post.location_name && (
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={14} color="#64748b" />
          <Text style={styles.locationText}>{post.location_name}</Text>
        </View>
      )}

      {post.hazard_keywords && (
        <View style={styles.keywordsContainer}>
          {post.hazard_keywords.split(',').map((keyword, index) => (
            <View key={index} style={styles.keywordTag}>
              <Text style={styles.keywordText}>#{keyword.trim()}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.postFooter}>
        <Text style={styles.postTime}>
          {new Date(post.posted_at).toLocaleString()}
        </Text>
        <TouchableOpacity
          style={styles.viewPostButton}
          onPress={() => Linking.openURL(post.post_url)}
        >
          <Ionicons name="open-outline" size={16} color="#0ea5e9" />
          <Text style={styles.viewPostText}>View Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Social Media Feed</Text>
        <Text style={styles.subtitle}>Monitor hazard-related posts</Text>
      </View>

      {/* Filter Controls */}
      <View style={styles.controls}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterButtons}>
            {[
              { value: 'all', label: 'All Posts' },
              { value: 'hazard_related', label: 'Hazard Related' },
              { value: 'verified', label: 'Verified' },
            ].map((filterOption) => (
              <TouchableOpacity
                key={filterOption.value}
                style={[
                  styles.filterButton,
                  filter === filterOption.value && styles.filterButtonActive,
                ]}
                onPress={() => setFilter(filterOption.value)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    filter === filterOption.value && styles.filterButtonTextActive,
                  ]}
                >
                  {filterOption.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.refreshButton} onPress={refreshFeed}>
          <Ionicons name="refresh" size={20} color="#0ea5e9" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{posts.length}</Text>
          <Text style={styles.statLabel}>Total Posts</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#ef4444' }]}>
            {posts.filter(p => p.is_hazard_related).length}
          </Text>
          <Text style={styles.statLabel}>Hazard Related</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#22c55e' }]}>
            {posts.filter(p => p.sentiment === 'positive').length}
          </Text>
          <Text style={styles.statLabel}>Positive</Text>
        </View>
      </View>

      {/* Posts */}
      <ScrollView
        style={styles.postsContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refreshFeed} />
        }
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading posts...</Text>
          </View>
        ) : filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <SocialPostCard key={post.id} post={post} />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="chatbubbles-outline" size={64} color="#94a3b8" />
            <Text style={styles.emptyText}>No posts found</Text>
            <Text style={styles.emptySubtext}>
              {filter === 'all' 
                ? 'No social media posts available'
                : `No posts match the "${filter}" filter`
              }
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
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
    backgroundColor: '#0ea5e9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#bae6fd',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  filterButtonActive: {
    backgroundColor: '#0ea5e9',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  refreshButton: {
    marginLeft: 'auto',
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0ea5e9',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
    textAlign: 'center',
  },
  postsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  postCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  platformIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  authorDetails: {
    flex: 1,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  authorHandle: {
    fontSize: 14,
    color: '#64748b',
  },
  postMeta: {
    alignItems: 'flex-end',
  },
  hazardBadge: {
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  hazardBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ef4444',
  },
  sentimentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sentimentText: {
    fontSize: 10,
    fontWeight: '600',
  },
  postContent: {
    fontSize: 16,
    color: '#1e293b',
    lineHeight: 24,
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 4,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  keywordTag: {
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  keywordText: {
    fontSize: 12,
    color: '#0ea5e9',
    fontWeight: '500',
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postTime: {
    fontSize: 12,
    color: '#64748b',
  },
  viewPostButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewPostText: {
    fontSize: 12,
    color: '#0ea5e9',
    fontWeight: '500',
    marginLeft: 4,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default SocialScreen;

