import React, { useState, useEffect } from 'react';
import { Leaf, Award, Target, Users, TrendingUp, Calendar, Plus, Calculator, Bell, Settings, Globe, Zap, Droplets, Wind, TreePine, Recycle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import ActivityLogger from '@/components/ActivityLogger';
import Dashboard from '@/components/Dashboard';
import GamificationPanel from '@/components/GamificationPanel';
import ChallengesSection from '@/components/ChallengesSection';
import RecommendationsPanel from '@/components/RecommendationsPanel';
import CommunityStats from '@/components/CommunityStats';
import CarbonCalculator from '@/components/CarbonCalculator';
import TreeOffsetCalculator from '@/components/TreeOffsetCalculator';
import EcoMarketplace from '@/components/EcoMarketplace';
import DynamicBackground from '@/components/DynamicBackground';
import LazyImage from '@/components/LazyImage';
import HeroBanner from '@/components/HeroBanner';
import ProfileDashboard from '@/components/ProfileDashboard';

type TimeOfDay = 'day' | 'evening' | 'night';
const name1 = prompt('Enter Your name');
const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [scrollY, setScrollY] = useState(0);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day');
  const [notifications, setNotifications] = useState(3);
  const [showProfile, setShowProfile] = useState(false);

  // Mock user data - in real app this would come from backend
  const [userData, setUserData] = useState({
    username: name1,
    level: 1,
    points: 0,
    badges: [],
    carbonSaved: 0,
    streak: 0
  });

  const [activities, setActivities] = useState([]);

  // Handle scroll for header effects only
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine time of day for dynamic theming
  useEffect(() => {
    const hour = new Date().getHours();
    let newTimeOfDay: TimeOfDay;
    
    if (hour >= 6 && hour < 18) {
      newTimeOfDay = 'day';
    } else if (hour >= 18 && hour < 22) {
      newTimeOfDay = 'evening';
    } else {
      newTimeOfDay = 'night';
    }
    
    setTimeOfDay(newTimeOfDay);
  }, []);

  const handleActivityLog = (activity) => {
    const carbonImpact = calculateCarbonImpact(activity);
    const points = Math.round(carbonImpact * 2);
    
    const newActivity = {
      ...activity,
      carbonImpact,
      points,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };

    setActivities(prev => [newActivity, ...prev]);
    setUserData(prev => ({
      ...prev,
      points: prev.points + points,
      carbonSaved: prev.carbonSaved + carbonImpact
    }));
    
    checkLevelUp(userData.points + points);
  };

  const calculateCarbonImpact = (activity) => {
    const factors = {
      car: 0.4,
      bike: -0.02,
      walk: -0.01,
      publicTransport: 0.1,
      vegetarian: -2.5,
      vegan: -3.5,
      meat: 5.0,
      renewable: -1.0,
      efficient: -0.5
    };

    let impact = 0;
    if (activity.type === 'transport') {
      impact = (factors[activity.mode] || 0) * activity.distance;
    } else if (activity.type === 'diet') {
      impact = factors[activity.choice] || 0;
    } else if (activity.type === 'energy') {
      impact = (factors[activity.source] || 0) * activity.amount;
    }

    return Math.abs(impact);
  };

  const checkLevelUp = (points) => {
    const newLevel = Math.floor(points / 1000) + 1;
    if (newLevel > userData.level) {
      setUserData(prev => ({ ...prev, level: newLevel }));
    }
  };

  const getThemeGradient = () => {
    switch (timeOfDay) {
      case 'day':
        return 'bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50';
      case 'evening':
        return 'bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50';
      case 'night':
        return 'bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900';
      default:
        return 'bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50';
    }
  };

  const handleLogActivityClick = () => {
    setActiveTab('log');
  };

  const handleViewChallengesClick = () => {
    setActiveTab('challenges');
  };

  const handleNotificationClick = () => {
    setNotifications(0);
    // Add notification handling logic here
    console.log('Notifications clicked');
  };

  const handleSettingsClick = () => {
    // Add settings handling logic here
    console.log('Settings clicked');
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp, color: 'text-blue-500', badge: null },
    { id: 'log', label: 'Log Activity', icon: Plus, color: 'text-green-500', badge: null },
    { id: 'calculator', label: 'Calculator', icon: Calculator, color: 'text-purple-500', badge: null },
    { id: 'marketplace', label: 'Marketplace', icon: Globe, color: 'text-orange-500', badge: null },
    { id: 'challenges', label: 'Challenges', icon: Target, color: 'text-red-500', badge: null },
    { id: 'community', label: 'Community', icon: Users, color: 'text-indigo-500', badge: null },
  ];

  return (
    <div className={`min-h-screen relative transition-all duration-1000 ${getThemeGradient()}`}>
      {/* Dynamic Background */}
      <DynamicBackground timeOfDay={timeOfDay} />

      {/* Enhanced Header */}
      <header className={`backdrop-blur-lg bg-white/95 shadow-xl border-b border-emerald-200/50 sticky top-0 z-50 transition-all duration-500 ${
        scrollY > 50 ? 'shadow-2xl bg-white/98 backdrop-blur-xl' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3 animate-fade-in">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-2 rounded-xl shadow-lg transform hover:scale-110 transition-all duration-300">
                <Leaf className="h-6 w-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Carbon Zero
                </h1>
                <p className="text-xs text-gray-600 font-medium">Sustainable Living Platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 animate-fade-in">
              {/* Notifications */}
              {/* <div className="relative">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="hover:bg-emerald-100"
                  onClick={handleNotificationClick}
                >
                  <Bell className="h-5 w-5 text-gray-600" />
                  {notifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                      {notifications}
                    </Badge>
                  )}
                </Button>
              </div> */}

              {/* Settings */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="hover:bg-emerald-100"
                onClick={handleSettingsClick}
              >
                <Settings className="h-5 w-5 text-gray-600" />
              </Button>

              {/* User Info */}
              <div className="text-right">
                <p className="text-sm text-gray-600">Level {userData.level}</p>
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-yellow-500 animate-bounce" />
                  <span className="text-sm font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {userData.points} pts
                  </span>
                </div>
              </div>

              {/* User Avatar */}
              <div 
                className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
                onClick={() => setShowProfile(true)}
              >
                <span className="text-sm font-bold text-white">
                  {userData.username.charAt(0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <nav className="backdrop-blur-lg bg-white/95 border-b border-gray-200/50 overflow-x-auto sticky top-16 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 min-w-max sm:min-w-0" style={{margin: "6px 0px"}}>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center space-x-2 py-4 px-4 border-b-3 text-sm font-medium transition-all duration-300 whitespace-nowrap transform hover:scale-105 hover:bg-white/80 rounded-t-lg ${
                    activeTab === item.id
                      ? 'border-emerald-500 text-emerald-700 bg-white/90 shadow-lg'
                      : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`h-5 w-5 transition-all duration-300 ${activeTab === item.id ? item.color : 'text-gray-500'}`} />
                  <span className="hidden sm:inline font-semibold">{item.label}</span>
                  <span className="sm:hidden font-semibold">{item.label.split(' ')[0]}</span>
                  {item.badge && (
                    <Badge 
                      variant={item.badge === 'New' ? 'default' : 'destructive'} 
                      className="absolute -top-1 -right-1 h-5 min-w-5 text-xs flex items-center justify-center"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero Banner - only show on dashboard */}
      {activeTab === 'dashboard' && (
        <HeroBanner 
          timeOfDay={timeOfDay} 
          userData={userData} 
          onLogActivity={handleLogActivityClick}
          onViewChallenges={handleViewChallengesClick}
        />
      )}

      {/* Main Content - without parallax effects */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {activeTab === 'dashboard' && (
          <div className="space-y-12">
            {/* Stats Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-100 border-emerald-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-green-500 rounded-full">
                    <TreePine className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Carbon Saved</p>
                    <p className="text-2xl font-bold text-green-700">{userData.carbonSaved.toFixed(1)} kg</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500 rounded-full">
                    <Droplets className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Water Saved</p>
                    <p className="text-2xl font-bold text-blue-700">1,250 L</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-100 border-yellow-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-yellow-500 rounded-full">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Energy Saved</p>
                    <p className="text-2xl font-bold text-yellow-700">85 kWh</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-purple-50 to-indigo-100 border-purple-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-purple-500 rounded-full">
                    <Recycle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Waste Reduced</p>
                    <p className="text-2xl font-bold text-purple-700">45 kg</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2 animate-fade-in">
                <Dashboard activities={activities} userData={userData} />
              </div>
              <div className="space-y-6 animate-fade-in delay-200">
                <GamificationPanel userData={userData} />
                <RecommendationsPanel activities={activities} />
              </div>
            </div>
            
            <CommunityStats />
          </div>
        )}

        {activeTab === 'log' && (
          <div className="max-w-2xl mx-auto animate-fade-in">
            <ActivityLogger onActivityLog={handleActivityLog} />
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="space-y-8">
            <div className="animate-fade-in">
              <CarbonCalculator />
            </div>
            <div className="animate-fade-in delay-300">
              <TreeOffsetCalculator />
            </div>
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="animate-fade-in">
            <EcoMarketplace  userPoints={userData.points} onExhange={setUserData}/>
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="animate-fade-in">
            <ChallengesSection userData={userData} />
          </div>
        )}

        {activeTab === 'community' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="animate-fade-in">
              <CommunityStats />
            </div>
            <Card className="p-6 animate-fade-in delay-200 backdrop-blur-sm bg-white/90 border-gray-200/50 shadow-lg">
              <h2 className="text-xl font-semibold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Coming Soon</h2>
              <p className="text-gray-600">Community forums and social features will be available in the next update!</p>
            </Card>
          </div>
        )}
      </main>

      {/* Profile Dashboard Modal */}
      {showProfile && (
        <ProfileDashboard 
          userData={userData} 
          onClose={() => setShowProfile(false)} 
        />
      )}
    </div>
  );
};

export default Index;
