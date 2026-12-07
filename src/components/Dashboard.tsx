
import React from 'react';
import { Card } from '@/components/ui/card';
import { TrendingUp, Leaf, Award, Calendar } from 'lucide-react';

const Dashboard = ({ activities, userData }) => {
  // Calculate statistics
  const today = new Date().toISOString().split('T')[0];
  const thisWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  
  const todayActivities = activities.filter(a => 
    a.timestamp.split('T')[0] === today
  );
  
  const weekActivities = activities.filter(a => 
    new Date(a.timestamp) >= thisWeek
  );

  const todayCarbonSaved = todayActivities.reduce((sum, a) => sum + a.carbonImpact, 0);
  const weekCarbonSaved = weekActivities.reduce((sum, a) => sum + a.carbonImpact, 0);
  const totalCarbonSaved = activities.reduce((sum, a) => sum + a.carbonImpact, 0);

  const stats = [
    {
      title: "Today's Impact",
      value: `${todayCarbonSaved.toFixed(1)} kg`,
      subtitle: "CO₂ Saved",
      icon: Leaf,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "This Week",
      value: `${weekCarbonSaved.toFixed(1)} kg`,
      subtitle: "CO₂ Saved",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Total Impact",
      value: `${totalCarbonSaved.toFixed(1)} kg`,
      subtitle: "CO₂ Saved",
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Activities Logged",
      value: activities.length.toString(),
      subtitle: "This month",
      icon: Calendar,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const getActivityTypeEmoji = (type) => {
    switch (type) {
      case 'transport': return '🚗';
      case 'diet': return '🍽️';
      case 'energy': return '⚡';
      case 'shopping': return '🛍️';
      default: return '📝';
    }
  };

  const getImpactColor = (impact) => {
    if (impact > 2) return 'text-green-600';
    if (impact > 1) return 'text-blue-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.subtitle}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activities */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Recent Activities</h3>
        {activities.length === 0 ? (
          <div className="text-center py-8">
            <Leaf className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No activities logged yet</p>
            <p className="text-sm text-gray-400">Start logging your daily activities to see your impact!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activities.slice(0, 5).map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getActivityTypeEmoji(activity.type)}</span>
                  <div>
                    <p className="font-medium capitalize">{activity.type}</p>
                    <p className="text-sm text-gray-600">
                      {activity.type === 'transport' && `${activity.mode} - ${activity.distance}km`}
                      {activity.type === 'diet' && `${activity.choice} meal${activity.meals > 1 ? 's' : ''}`}
                      {activity.type === 'energy' && `${activity.source} - ${activity.amount}kWh`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${getImpactColor(activity.carbonImpact)}`}>
                    {activity.carbonImpact.toFixed(1)} kg CO₂
                  </p>
                  <p className="text-sm text-gray-600">+{activity.points} pts</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Impact Visualization */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Your Environmental Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl mb-2">🌳</div>
            <p className="text-2xl font-bold text-green-600">
              {Math.round(totalCarbonSaved / 22)}
            </p>
            <p className="text-sm text-gray-600">Trees Worth of CO₂</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl mb-2">💧</div>
            <p className="text-2xl font-bold text-blue-600">
              {Math.round(totalCarbonSaved * 1000)}L
            </p>
            <p className="text-sm text-gray-600">Water Equivalent Saved</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl mb-2">⚡</div>
            <p className="text-2xl font-bold text-purple-600">
              {Math.round(totalCarbonSaved * 2.3)}kWh
            </p>
            <p className="text-sm text-gray-600">Energy Equivalent</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
