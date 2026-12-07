
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  User, 
  Award, 
  Target, 
  TrendingUp, 
  Calendar, 
  Leaf, 
  Settings, 
  Edit,
  Mail,
  MapPin,
  Star
} from 'lucide-react';

interface ProfileDashboardProps {
  userData: {
    username: string;
    level: number;
    points: number;
    carbonSaved: number;
    streak: number;
    badges: string[];
  };
  onClose: () => void;
}

const ProfileDashboard: React.FC<ProfileDashboardProps> = ({ userData, onClose }) => {
  const achievements = [
    { name: 'First Steps', description: 'Logged your first eco-activity', icon: Leaf, earned: true },
    { name: 'Week Warrior', description: 'Maintained 7-day streak', icon: Calendar, earned: userData.streak >= 7 },
    { name: 'Carbon Crusher', description: 'Saved 10kg of CO₂', icon: Target, earned: userData.carbonSaved >= 10 },
    { name: 'Point Master', description: 'Earned 500 points', icon: Star, earned: userData.points >= 500 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20 border-4 border-white/20">
                <AvatarFallback className="bg-white/20 text-white text-2xl font-bold">
                  {userData.username.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-3xl font-bold">{userData.username}</h2>
                <p className="text-emerald-100 text-lg">Level {userData.level} {userData.username}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge className="bg-white/20 text-white border-white/30">
                    <Award className="h-4 w-4 mr-1" />
                    {userData.points} Points
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30">
                    <Target className="h-4 w-4 mr-1" />
                    {userData.carbonSaved.toFixed(1)}kg CO₂ Saved
                  </Badge>
                </div>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              ×
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <p className="text-2xl font-bold">{userData.level}</p>
                <p className="text-sm text-gray-600">Current Level</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                <p className="text-2xl font-bold">{userData.points}</p>
                <p className="text-sm text-gray-600">Total Points</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Leaf className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold">{userData.carbonSaved.toFixed(1)}</p>
                <p className="text-sm text-gray-600">CO₂ Saved (kg)</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Calendar className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="text-2xl font-bold">{userData.streak}</p>
                <p className="text-sm text-gray-600">Day Streak</p>
              </CardContent>
            </Card>
          </div>

          {/* Profile Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">eco.warrior@example.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Earth, Solar System</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Joined January 2024</span>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index}
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${
                        achievement.earned 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-gray-50 border-gray-200 opacity-60'
                      }`}
                    >
                      <achievement.icon 
                        className={`h-6 w-6 ${
                          achievement.earned ? 'text-green-600' : 'text-gray-400'
                        }`} 
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{achievement.name}</p>
                        <p className="text-xs text-gray-600">{achievement.description}</p>
                      </div>
                      {achievement.earned && (
                        <Badge variant="default" className="bg-green-500">
                          Earned
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
            <Button className="flex-1">
              <Settings className="h-4 w-4 mr-2" />
              Account Settings
            </Button>
            <Button variant="outline" className="flex-1">
              <TrendingUp className="h-4 w-4 mr-2" />
              View Progress
            </Button>
            <Button variant="outline" className="flex-1">
              <Award className="h-4 w-4 mr-2" />
              Share Achievements
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDashboard;
