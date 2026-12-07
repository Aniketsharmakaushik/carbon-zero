
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Globe, TrendingUp, Award } from 'lucide-react';

const CommunityStats = () => {
  // Mock community data - in real app this would come from backend
  const communityStats = {
    totalUsers: 15847,
    totalCarbonSaved: 2847.5, // in tons
    activeChallenges: 12,
    completedActions: 89234,
    waterSaved: 1250000, // in liters
    treesEquivalent: 129
  };

  const recentAchievements = [
    { user: 'EcoMaster', action: 'Completed Zero Waste Week', time: '2 hours ago', points: 500 },
    { user: 'GreenThumb', action: 'Reached Level 5', time: '4 hours ago', points: 250 },
    { user: 'CycleHero', action: 'Bike Commute Streak: 30 days', time: '6 hours ago', points: 750 },
    { user: 'PlantLover', action: 'Plant-Based Month completed', time: '1 day ago', points: 1000 },
    { user: 'SolarSaver', action: 'Energy Efficiency Badge earned', time: '1 day ago', points: 300 }
  ];

  const globalImpact = [
    {
      icon: '🌍',
      title: 'CO₂ Reduced',
      value: `${communityStats.totalCarbonSaved.toLocaleString()} tons`,
      description: 'Community total this year'
    },
    {
      icon: '💧',
      title: 'Water Saved',
      value: `${(communityStats.waterSaved / 1000).toLocaleString()}K liters`,
      description: 'Through our collective actions'
    },
    {
      icon: '🌳',
      title: 'Trees Planted',
      value: `${communityStats.treesEquivalent.toLocaleString()}`,
      description: 'Equivalent CO₂ absorption'
    },
    {
      icon: '👥',
      title: 'Active Users',
      value: `${communityStats.totalUsers.toLocaleString()}`,
      description: 'Making a difference daily'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Global Impact Stats */}
      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Globe className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-semibold">Global Community Impact</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {globalImpact.map((stat, index) => (
            <div key={index} className="text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Real-time Activity Feed */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold">Recent Community Achievements</h3>
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Live Feed
          </Badge>
        </div>
        
        <div className="space-y-3">
          {recentAchievements.map((achievement, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-green-600">
                    {achievement.user.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm">{achievement.user}</p>
                  <p className="text-sm text-gray-600">{achievement.action}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium">{achievement.points}</span>
                </div>
                <p className="text-xs text-gray-500">{achievement.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Community Leaderboard Preview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold">Top Contributors This Week</h3>
          </div>
          <Badge variant="outline">View Full Leaderboard</Badge>
        </div>
        
        <div className="space-y-2">
          {[
            { rank: 1, name: 'EcoChampion', points: 2450, badge: '🏆' },
            { rank: 2, name: 'GreenGuru', points: 2280, badge: '🥈' },
            { rank: 3, name: 'SustainableSam', points: 2150, badge: '🥉' },
            { rank: 4, name: 'ClimateHero', points: 1980, badge: '⭐' },
            { rank: 5, name: 'EcoWarrior', points: 1875, badge: '⭐' }
          ].map((user) => (
            <div key={user.rank} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{user.badge}</span>
                <div>
                  <span className="font-medium text-sm">#{user.rank}</span>
                  <span className="ml-2 text-sm">{user.name}</span>
                </div>
              </div>
              <span className="text-sm font-medium">{user.points.toLocaleString()} pts</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default CommunityStats;
