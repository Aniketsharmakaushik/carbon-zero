
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Target, Calendar, Award, Users } from 'lucide-react';

const ChallengesSection = ({ userData }) => {
  const [joinedChallenges, setJoinedChallenges] = useState(['zero-waste', 'bike-week']);

  const challenges = [
    {
      id: 'zero-waste',
      title: 'Zero Waste Week',
      description: 'Reduce your waste to zero for 7 consecutive days',
      duration: '7 days',
      participants: 1234,
      reward: 500,
      progress: 60,
      category: 'Waste',
      difficulty: 'Medium',
      icon: '🗑️',
      status: 'active'
    },
    {
      id: 'bike-week',
      title: 'Bike to Work Challenge',
      description: 'Use your bike for commuting every day this week',
      duration: '7 days',
      participants: 856,
      reward: 350,
      progress: 85,
      category: 'Transport',
      difficulty: 'Easy',
      icon: '🚲',
      status: 'active'
    },
    {
      id: 'plant-based',
      title: 'Plant-Based Month',
      description: 'Choose vegan or vegetarian meals for 30 days',
      duration: '30 days',
      participants: 2341,
      reward: 1000,
      progress: 0,
      category: 'Diet',
      difficulty: 'Hard',
      icon: '🌱',
      status: 'available'
    },
    {
      id: 'energy-saver',
      title: 'Energy Saver Sprint',
      description: 'Reduce your energy consumption by 20% this month',
      duration: '30 days',
      participants: 678,
      reward: 750,
      progress: 0,
      category: 'Energy',
      difficulty: 'Medium',
      icon: '⚡',
      status: 'available'
    },
    {
      id: 'water-wise',
      title: 'Water Wise Week',
      description: 'Implement water-saving practices for one week',
      duration: '7 days',
      participants: 445,
      reward: 300,
      progress: 0,
      category: 'Water',
      difficulty: 'Easy',
      icon: '💧',
      status: 'available'
    },
    {
      id: 'green-commute',
      title: 'Green Commute Challenge',
      description: 'Use only sustainable transport for 14 days',
      duration: '14 days',
      participants: 923,
      reward: 600,
      progress: 0,
      category: 'Transport',
      difficulty: 'Medium',
      icon: '🚌',
      status: 'coming-soon'
    }
  ];

  const joinChallenge = (challengeId) => {
    if (!joinedChallenges.includes(challengeId)) {
      setJoinedChallenges([...joinedChallenges, challengeId]);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'available': return 'bg-green-100 text-green-800';
      case 'coming-soon': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const activesChallenges = challenges.filter(c => joinedChallenges.includes(c.id));
  const availableChallenges = challenges.filter(c => !joinedChallenges.includes(c.id));

  return (
    <div className="space-y-8">
      {/* Challenge Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{joinedChallenges.length}</p>
              <p className="text-sm text-gray-600">Active Challenges</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Calendar className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">847</p>
              <p className="text-sm text-gray-600">Global Rank</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Challenges */}
      {activesChallenges.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Active Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activesChallenges.map((challenge) => (
              <Card key={challenge.id} className="p-6 border-l-4 border-l-blue-500">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{challenge.icon}</span>
                    <div>
                      <h3 className="font-semibold text-lg">{challenge.title}</h3>
                      <p className="text-sm text-gray-600">{challenge.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-gray-600">{challenge.progress}%</span>
                  </div>
                  <Progress value={challenge.progress} className="h-3" />
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{challenge.duration}</span>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium">{challenge.reward} pts</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Available Challenges */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Available Challenges</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableChallenges.map((challenge) => (
            <Card key={challenge.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{challenge.icon}</span>
                  <div>
                    <h3 className="font-semibold">{challenge.title}</h3>
                    <p className="text-sm text-gray-600">{challenge.category}</p>
                  </div>
                </div>
                <Badge className={getDifficultyColor(challenge.difficulty)}>
                  {challenge.difficulty}
                </Badge>
              </div>
              
              <p className="text-sm text-gray-700 mb-4">{challenge.description}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span>{challenge.participants.toLocaleString()} participants</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="font-medium">{challenge.reward} pts</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <Badge className={getStatusColor(challenge.status)}>
                    {challenge.status.replace('-', ' ')}
                  </Badge>
                  <span className="text-sm text-gray-600">{challenge.duration}</span>
                </div>
                
                <Button
                  onClick={() => joinChallenge(challenge.id)}
                  disabled={challenge.status === 'coming-soon'}
                  className="w-full mt-4"
                  variant={challenge.status === 'coming-soon' ? 'outline' : 'default'}
                >
                  {challenge.status === 'coming-soon' ? 'Coming Soon' : 'Join Challenge'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChallengesSection;
