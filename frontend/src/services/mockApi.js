// Mock API for demo purposes when backend is not available
import { toast } from 'react-hot-toast';

// Mock data
const mockHazards = [
  {
    id: 1,
    hazard_type: 'rough_seas',
    severity: 'high',
    location_name: 'Chennai Coast',
    description: 'Rough seas with 2-3 meter waves detected',
    latitude: 13.0827,
    longitude: 80.2707,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    hazard_type: 'oil_spill',
    severity: 'critical',
    location_name: 'Mumbai Port',
    description: 'Oil spill reported near port area',
    latitude: 19.0760,
    longitude: 72.8777,
    is_active: true,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString()
  }
];

const mockSocialPosts = [
  {
    id: 1,
    platform: 'twitter',
    content: 'IMD Cyclone Alert: Rough seas and strong winds expected along TN coast. Fishermen advised not to venture into the sea.',
    author: 'India Meteorological Department',
    author_handle: '@Indiametdept',
    profile_image: 'https://via.placeholder.com/50',
    post_url: 'https://x.com/Indiametdept',
    latitude: 13.0827,
    longitude: 80.2707,
    location_name: 'Chennai, Tamil Nadu',
    hazard_keywords: 'cyclone,rough_seas,wind',
    sentiment: 'negative',
    is_hazard_related: true,
    created_at: new Date(Date.now() - 7200000).toISOString(),
    posted_at: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 2,
    platform: 'twitter',
    content: 'INCOIS High Wave Advisory: High swell waves likely along Maharashtra-Goa-Karnataka coasts. Avoid beach and harbor activities.',
    author: 'INCOIS',
    author_handle: '@INCOIS_moES',
    profile_image: 'https://via.placeholder.com/50',
    post_url: 'https://x.com/INCOIS_moES',
    latitude: 19.0760,
    longitude: 72.8777,
    location_name: 'Mumbai, Maharashtra',
    hazard_keywords: 'high_waves,rough_seas,advisory',
    sentiment: 'negative',
    is_hazard_related: true,
    created_at: new Date(Date.now() - 14400000).toISOString(),
    posted_at: new Date(Date.now() - 14400000).toISOString()
  }
];

// Mock API functions
export const mockHazardAPI = {
  getAll: () => Promise.resolve({ data: mockHazards }),
  getById: (id) => Promise.resolve({ data: mockHazards.find(h => h.id === parseInt(id)) }),
  create: (data) => {
    const newHazard = {
      id: mockHazards.length + 1,
      ...data,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    mockHazards.unshift(newHazard);
    toast.success('Hazard reported successfully! SMS and voice alerts sent to registered numbers.');
    return Promise.resolve({ data: newHazard });
  },
  update: (id, data) => {
    const index = mockHazards.findIndex(h => h.id === parseInt(id));
    if (index !== -1) {
      mockHazards[index] = { ...mockHazards[index], ...data, updated_at: new Date().toISOString() };
      return Promise.resolve({ data: mockHazards[index] });
    }
    return Promise.reject(new Error('Hazard not found'));
  },
  delete: (id) => {
    const index = mockHazards.findIndex(h => h.id === parseInt(id));
    if (index !== -1) {
      mockHazards.splice(index, 1);
      return Promise.resolve({ data: { message: 'Hazard deleted successfully' } });
    }
    return Promise.reject(new Error('Hazard not found'));
  },
  uploadImage: () => Promise.resolve({ data: { url: 'https://via.placeholder.com/400x300' } })
};

export const mockAlertAPI = {
  sendSMS: (data) => {
    toast.success('SMS alerts sent to all registered numbers!');
    return Promise.resolve({ data: { message: 'SMS sent successfully', sent: 6, failed: 0 } });
  },
  triggerVoice: (data) => {
    toast.success('Voice calls initiated to all registered numbers!');
    return Promise.resolve({ data: { message: 'Voice calls initiated', initiated: 6, failed: 0 } });
  },
  broadcast: (data) => {
    toast.success('Broadcast alert sent successfully!');
    return Promise.resolve({ data: { message: 'Broadcast sent successfully' } });
  },
  getHistory: () => Promise.resolve({ 
    data: [
      { id: 1, type: 'sms', title: 'Test Alert', status: 'sent', created_at: new Date().toISOString() },
      { id: 2, type: 'voice', title: 'Voice Alert', status: 'sent', created_at: new Date(Date.now() - 3600000).toISOString() }
    ]
  })
};

export const mockSocialAPI = {
  getFeed: () => Promise.resolve({ data: mockSocialPosts }),
  refreshFeed: () => {
    toast.success('Social feed refreshed successfully!');
    return Promise.resolve({ data: { status: 'success', message: 'Feed refreshed', posts_updated: mockSocialPosts.length } });
  }
};

export const mockHelplineAPI = {
  getStatus: (location) => Promise.resolve({ 
    data: {
      location: location,
      hazards: [],
      recommendation: 'No specific hazards reported for this location. Stay safe!'
    }
  }),
  handleCall: (data) => Promise.resolve({ data: { message: 'Call handled successfully' } })
};

export const mockAdminAPI = {
  getDashboard: () => Promise.resolve({
    data: {
      total_hazards: mockHazards.length,
      active_hazards: mockHazards.filter(h => h.is_active).length,
      total_alerts: 12,
      active_alerts: 3
    }
  })
};

export const mockWeatherAPI = {
  getHazards: (latitude, longitude) => Promise.resolve({
    data: [
      {
        type: 'rough_seas',
        severity: 'medium',
        description: 'Moderate wind speeds detected. Sea conditions may be rough.',
        source: 'Weather Service'
      }
    ]
  }),
  updateMap: () => Promise.resolve({ data: { message: 'Map updated successfully' } })
};

