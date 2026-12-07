
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Award, Star, Trophy, Target, Leaf } from 'lucide-react';

const GamificationPanel = ({ userData }) => {
  const badges = [
    { id: 'first-steps', name: 'First Steps', icon: '👣', description: 'Log your first activity', unlocked: userData.points > 0 },
    { id: 'eco-warrior', name: 'Eco Warrior', icon: '🌱', description: 'Save 10kg of CO₂', unlocked: userData.carbonSaved >= 10 },
    { id: 'bike-lover', name: 'Bike Lover', icon: '🚲', description: 'Use bike transport 5 times', unlocked: false },
    { id: 'plant-based', name: 'Plant Based', icon: '🌿', description: 'Choose vegan meals 10 times', unlocked: false },
    { id: 'level-up', name: 'Level Up', icon: '⭐', description: 'Reach level 2', unlocked: userData.level >= 2 },
    { id: 'consistent', name: 'Consistent', icon: '🔥', description: '7-day streak', unlocked: userData.streak >= 7 }
  ];

  const getCurrentLevelProgress = () => {
    const pointsInCurrentLevel = userData.points % 1000;
    const progressPercentage = (pointsInCurrentLevel / 1000) * 100;
    return { current: pointsInCurrentLevel, total: 1000, percentage: progressPercentage };
  };

  const levelProgress = getCurrentLevelProgress();

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Level Progress</h3>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Level {userData.level}
          </Badge>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>{levelProgress.current} / {levelProgress.total} XP</span>
            <span>{Math.round(levelProgress.percentage)}%</span>
          </div>
          <Progress value={levelProgress.percentage} className="h-3" />
          <p className="text-sm text-gray-600">
            {levelProgress.total - levelProgress.current} XP to level {userData.level + 1}
          </p>
        </div>

        <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            <span className="font-medium">{userData.points} Total Points</span>
          </div>
        </div>
      </Card>

      {/* Badges */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Badges</h3>
        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3 rounded-lg border text-center transition-all ${
                badge.unlocked
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}
            >
              <div className="text-2xl mb-1">{badge.icon}</div>
              <p className="font-medium text-sm">{badge.name}</p>
              <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
              {badge.unlocked && (
                <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800 text-xs">
                  Unlocked!
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Stats */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Stats</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Leaf className="h-4 w-4 text-green-600" />
              <span className="text-sm">CO₂ Saved</span>
            </div>
            <span className="font-medium">{userData.carbonSaved.toFixed(1)} kg</span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-blue-600" />
              <span className="text-sm">Current Streak</span>
            </div>
            <span className="font-medium">{userData.streak} days</span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-yellow-600" />
              <span className="text-sm">Rank</span>
            </div>
            <span className="font-medium">Eco Enthusiast</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GamificationPanel;
