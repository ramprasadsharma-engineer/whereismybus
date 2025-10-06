import React, { useState } from 'react';
import { Users, Share2, MessageCircle, Heart, MapPin, Clock, TrendingUp, Award, Star, UserPlus, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

interface RideShare {
  id: string;
  user: {
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
  };
  route: string;
  from: string;
  to: string;
  time: string;
  date: string;
  seats: number;
  cost: number;
  likes: number;
  comments: number;
  isLiked: boolean;
}

interface CommunityPost {
  id: string;
  user: {
    name: string;
    avatar: string;
    badge?: string;
  };
  content: string;
  type: 'alert' | 'tip' | 'question' | 'review';
  route?: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  image?: string;
}

interface SocialFeaturesProps {
  userId?: string;
  currentRoute?: string;
}

const SocialFeatures: React.FC<SocialFeaturesProps> = ({ }) => {
  const [activeTab, setActiveTab] = useState<'rideshare' | 'community' | 'leaderboard'>('rideshare');
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedRide, setSelectedRide] = useState<RideShare | null>(null);

  // Mock data for ride shares - More realistic demo data
  const [rideShares] = useState<RideShare[]>([
    {
      id: '1',
      user: {
        name: 'Priya Sharma',
        avatar: '👩',
        rating: 4.8,
        verified: true
      },
      route: 'Route 500',
      from: 'Whitefield',
      to: 'MG Road',
      time: '8:30 AM',
      date: 'Today',
      seats: 2,
      cost: 25,
      likes: 12,
      comments: 3,
      isLiked: false
    },
    {
      id: '2',
      user: {
        name: 'Rahul Kumar',
        avatar: '👨',
        rating: 4.5,
        verified: true
      },
      route: 'Route 335E',
      from: 'Electronic City',
      to: 'Koramangala',
      time: '6:00 PM',
      date: 'Today',
      seats: 3,
      cost: 20,
      likes: 8,
      comments: 2,
      isLiked: true
    },
    {
      id: '3',
      user: {
        name: 'Anita Desai',
        avatar: '👩‍💼',
        rating: 4.9,
        verified: true
      },
      route: 'Route 201R',
      from: 'Indiranagar',
      to: 'Majestic',
      time: '9:00 AM',
      date: 'Tomorrow',
      seats: 1,
      cost: 30,
      likes: 15,
      comments: 5,
      isLiked: false
    },
    {
      id: '4',
      user: {
        name: 'Vikram Singh',
        avatar: '🧔',
        rating: 4.7,
        verified: false
      },
      route: 'Route 600',
      from: 'Hebbal',
      to: 'Silk Board',
      time: '7:30 AM',
      date: 'Today',
      seats: 4,
      cost: 35,
      likes: 6,
      comments: 1,
      isLiked: false
    }
  ]);

  // Mock data for community posts - Rich demo content
  const [communityPosts] = useState<CommunityPost[]>([
    {
      id: '1',
      user: {
        name: 'Transit Expert',
        avatar: '🚌',
        badge: 'Helper'
      },
      content: '⚠️ Heavy traffic on Outer Ring Road. Routes 500 and 335E running 15 mins late. Plan accordingly!',
      type: 'alert',
      route: 'Route 500',
      timestamp: '5 mins ago',
      likes: 45,
      comments: 12,
      isLiked: false
    },
    {
      id: '2',
      user: {
        name: 'Daily Commuter',
        avatar: '🧑‍💼',
        badge: 'Regular'
      },
      content: '💡 Pro tip: Take Route 201R instead of 500 during morning rush hours. It\'s less crowded and faster!',
      type: 'tip',
      timestamp: '1 hour ago',
      likes: 23,
      comments: 5,
      isLiked: true
    },
    {
      id: '3',
      user: {
        name: 'New User',
        avatar: '👤'
      },
      content: '❓ Which bus should I take from Indiranagar to Airport? First time traveling this route.',
      type: 'question',
      timestamp: '2 hours ago',
      likes: 3,
      comments: 8,
      isLiked: false
    },
    {
      id: '4',
      user: {
        name: 'Bus Driver Ravi',
        avatar: '👨‍✈️',
        badge: 'Official'
      },
      content: '🚧 Road construction near Silk Board junction. Expect 10-15 min delays on Routes 600, 601, and 602. We apologize for the inconvenience.',
      type: 'alert',
      route: 'Route 600',
      timestamp: '30 mins ago',
      likes: 67,
      comments: 15,
      isLiked: false
    },
    {
      id: '5',
      user: {
        name: 'Student Traveler',
        avatar: '🎓',
        badge: 'Student'
      },
      content: '⭐ Great experience on Route 335E today! Driver was very helpful and bus was clean. Kudos to BMTC!',
      type: 'review',
      route: 'Route 335E',
      timestamp: '3 hours ago',
      likes: 34,
      comments: 7,
      isLiked: true
    },
    {
      id: '6',
      user: {
        name: 'Tech Worker',
        avatar: '💻'
      },
      content: '🎉 Found a direct bus from Whitefield to Electronic City! Route 600F runs every 30 mins during peak hours.',
      type: 'tip',
      timestamp: '4 hours ago',
      likes: 56,
      comments: 19,
      isLiked: false
    },
    {
      id: '7',
      user: {
        name: 'Safety First',
        avatar: '🦺',
        badge: 'Safety'
      },
      content: '🚨 Reminder: Please offer seats to elderly, pregnant women, and differently-abled passengers. Let\'s make public transport comfortable for everyone!',
      type: 'tip',
      timestamp: '5 hours ago',
      likes: 89,
      comments: 3,
      isLiked: true
    },
    {
      id: '8',
      user: {
        name: 'Weekend Explorer',
        avatar: '🏞️'
      },
      content: '📍 Planning to visit Nandi Hills this weekend. Any direct buses from Majestic? What\'s the first bus timing?',
      type: 'question',
      timestamp: '6 hours ago',
      likes: 12,
      comments: 24,
      isLiked: false
    }
  ]);

  // Mock leaderboard data
  const [leaderboard] = useState([
    { rank: 1, name: 'Eco Warrior', avatar: '🌱', points: 2450, trips: 145, badge: 'Platinum' },
    { rank: 2, name: 'Transit Pro', avatar: '🚀', points: 2100, trips: 132, badge: 'Gold' },
    { rank: 3, name: 'Green Commuter', avatar: '🌿', points: 1850, trips: 98, badge: 'Gold' },
    { rank: 4, name: 'Bus Buddy', avatar: '🚌', points: 1500, trips: 76, badge: 'Silver' },
    { rank: 5, name: 'City Explorer', avatar: '🗺️', points: 1200, trips: 54, badge: 'Silver' }
  ]);

  const handleLike = (id: string, type: 'ride' | 'post') => {
    // Handle like functionality
    console.log(`Liked ${type} ${id}`);
  };

  const handleJoinRide = (ride: RideShare) => {
    setSelectedRide(ride);
    setShowShareModal(true);
  };

  const getBadgeColor = (badge: string) => {
    switch(badge) {
      case 'Platinum': return 'bg-gradient-to-r from-gray-400 to-gray-600';
      case 'Gold': return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 'Silver': return 'bg-gradient-to-r from-gray-300 to-gray-500';
      default: return 'bg-gradient-to-r from-blue-400 to-blue-600';
    }
  };

  const getPostTypeIcon = (type: string) => {
    switch(type) {
      case 'alert': return '⚠️';
      case 'tip': return '💡';
      case 'question': return '❓';
      case 'review': return '⭐';
      default: return '📝';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <GlassCard className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Community & Social
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Connect with fellow commuters and share your journey
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('rideshare')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'rideshare'
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Users className="inline-block w-4 h-4 mr-2" />
            Ride Share
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'community'
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <MessageCircle className="inline-block w-4 h-4 mr-2" />
            Community
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'leaderboard'
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <TrendingUp className="inline-block w-4 h-4 mr-2" />
            Leaderboard
          </button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'rideshare' && (
            <motion.div
              key="rideshare"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Create Ride Share Button */}
              <button className="w-full p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                <Share2 className="w-5 h-5" />
                <span className="font-medium">Share Your Ride</span>
              </button>

              {/* Ride Shares List */}
              {rideShares.map((ride) => (
                <motion.div
                  key={ride.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{ride.user.avatar}</div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {ride.user.name}
                          </span>
                          {ride.user.verified && (
                            <span className="text-blue-500">✓</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{ride.user.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">₹{ride.cost}</div>
                      <div className="text-xs text-gray-500">per seat</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {ride.from} → {ride.to}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {ride.date} at {ride.time}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {ride.seats} seats
                        </span>
                      </div>
                    </div>
                    <div className="inline-block px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-xs rounded-full">
                      {ride.route}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleLike(ride.id, 'ride')}
                        className={`flex items-center space-x-1 text-sm ${
                          ride.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                        } transition-colors`}
                      >
                        <Heart className={`w-4 h-4 ${ride.isLiked ? 'fill-current' : ''}`} />
                        <span>{ride.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-500 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{ride.comments}</span>
                      </button>
                    </div>
                    <button
                      onClick={() => handleJoinRide(ride)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
                    >
                      Join Ride
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'community' && (
            <motion.div
              key="community"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Create Post Button */}
              <button className="w-full p-4 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">Share Update or Ask Question</span>
              </button>

              {/* Community Posts */}
              {communityPosts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="text-3xl">{post.user.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {post.user.name}
                        </span>
                        {post.user.badge && (
                          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-xs rounded-full">
                            {post.user.badge}
                          </span>
                        )}
                        <span className="text-gray-500 text-sm">• {post.timestamp}</span>
                      </div>
                      <div className="mt-2 text-gray-700 dark:text-gray-300">
                        <span className="mr-2">{getPostTypeIcon(post.type)}</span>
                        {post.content}
                      </div>
                      {post.route && (
                        <div className="mt-2">
                          <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                            {post.route}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => handleLike(post.id, 'post')}
                      className={`flex items-center space-x-1 text-sm ${
                        post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                      } transition-colors`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-500 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-green-500 transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Your Stats */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Your Stats</h3>
                    <p className="text-sm opacity-90">Keep riding to climb the ranks!</p>
                  </div>
                  <Award className="w-8 h-8" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">42</div>
                    <div className="text-xs opacity-90">Trips</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">850</div>
                    <div className="text-xs opacity-90">Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">#12</div>
                    <div className="text-xs opacity-90">Rank</div>
                  </div>
                </div>
              </div>

              {/* Top Commuters */}
              <div className="space-y-2">
                {leaderboard.map((user, index) => (
                  <motion.div
                    key={user.rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-4 flex items-center space-x-4"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                      user.rank === 1 ? 'bg-yellow-500' :
                      user.rank === 2 ? 'bg-gray-400' :
                      user.rank === 3 ? 'bg-orange-600' :
                      'bg-gray-600'
                    }`}>
                      {user.rank}
                    </div>
                    <div className="text-2xl">{user.avatar}</div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {user.trips} trips • {user.points} points
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getBadgeColor(user.badge)}`}>
                      {user.badge}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Join Ride Modal */}
      <AnimatePresence>
        {showShareModal && selectedRide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-bold mb-4">Join Ride Share</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{selectedRide.user.avatar}</div>
                  <div>
                    <div className="font-medium">{selectedRide.user.name}</div>
                    <div className="text-sm text-gray-500">
                      <Star className="inline w-3 h-3 text-yellow-400 fill-yellow-400" />
                      {selectedRide.user.rating} rating
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Route:</span>
                    <span className="font-medium">{selectedRide.route}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Journey:</span>
                    <span className="font-medium">{selectedRide.from} → {selectedRide.to}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-medium">{selectedRide.date} at {selectedRide.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cost per seat:</span>
                    <span className="font-medium text-green-600">₹{selectedRide.cost}</span>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowShareModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      // Handle join ride
                      setShowShareModal(false);
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Confirm & Join
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SocialFeatures;
