
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Leaf, Zap, Target, TrendingUp, ChevronRight, Plus } from 'lucide-react';

interface HeroBannerProps {
  timeOfDay: 'day' | 'evening' | 'night';
  userData: {
    username: string;
    level: number;
    points: number;
    carbonSaved: number;
    streak: number;
  };
  onLogActivity: () => void;
  onViewChallenges: () => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ timeOfDay, userData, onLogActivity, onViewChallenges }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getBannerTheme = () => {
    switch (timeOfDay) {
      case 'day':
        return 'from-green-400 via-emerald-500 to-teal-600';
      case 'evening':
        return 'from-orange-400 via-red-500 to-pink-600';
      case 'night':
        return 'from-indigo-600 via-purple-700 to-blue-800';
      default:
        return 'from-green-400 via-emerald-500 to-teal-600';
    }
  };

  return (
    <div className={`relative bg-gradient-to-br ${getBannerTheme()} overflow-hidden min-h-[400px]`}>
      {/* Eco-friendly background elements */}
      <div className="absolute inset-0 bg-black/5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating sustainability elements */}
      <div className="absolute top-16 left-16 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-float">
        <Leaf className="h-8 w-8 text-white/80" />
      </div>
      <div className="absolute top-20 right-20 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center animate-float-slow">
        <Zap className="h-6 w-6 text-white/80" />
      </div>
      <div className="absolute bottom-16 left-1/4 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center animate-float-slower">
        <Target className="h-7 w-7 text-white/80" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-white space-y-8">
          {/* Welcome Message */}
          <div className="space-y-4">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mx-auto">
              <Leaf className="h-4 w-4 mr-2" />
              Carbon Compass Champion
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              {getGreeting()}, <br />
              <span className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm inline-block mt-2">
                {userData.username}!
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              You've saved <strong className="text-green-200">{userData.carbonSaved.toFixed(1)} kg</strong> of CO₂ this month and earned <strong className="text-yellow-200">{userData.points} points</strong>. 
              <br />Together, we're building a sustainable future! 🌱
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
              <Target className="h-8 w-8 mx-auto mb-3 text-green-200" />
              <p className="text-3xl font-bold text-white">{userData.level}</p>
              <p className="text-white/80 font-medium">Eco Level</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
              <TrendingUp className="h-8 w-8 mx-auto mb-3 text-blue-200" />
              <p className="text-3xl font-bold text-white">{userData.points}</p>
              <p className="text-white/80 font-medium">Green Points</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
              <Zap className="h-8 w-8 mx-auto mb-3 text-yellow-200" />
              <p className="text-3xl font-bold text-white">{userData.streak}</p>
              <p className="text-white/80 font-medium">Day Streak</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Button 
              onClick={onLogActivity}
              className="bg-white text-gray-900 hover:bg-white/90 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              size="lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Log Activity
            </Button>
            <Button 
              onClick={onViewChallenges}
              variant="outline" 
              className="border-white/40 text-black hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-4 rounded-xl text-lg"
              size="lg"
            >
              View Challenges
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
