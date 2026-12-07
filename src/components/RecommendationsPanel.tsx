
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Leaf, TrendingUp, ArrowRight } from 'lucide-react';

const RecommendationsPanel = ({ activities }) => {
  // Generate personalized recommendations based on user activities
  const generateRecommendations = () => {
    const transportActivities = activities.filter(a => a.type === 'transport');
    const dietActivities = activities.filter(a => a.type === 'diet');
    const energyActivities = activities.filter(a => a.type === 'energy');
    
    const recommendations = [];

    // Transport recommendations
    const carUsage = transportActivities.filter(a => a.mode === 'car').length;
    if (carUsage > 2) {
      recommendations.push({
        id: 'reduce-car',
        title: 'Consider Alternative Transport',
        description: 'You\'ve used car transport frequently. Try biking or public transport for short trips.',
        impact: '5-10 kg CO₂ saved per week',
        category: 'Transport',
        icon: '🚲',
        priority: 'high'
      });
    }

    // Diet recommendations
    const meatMeals = dietActivities.filter(a => a.choice === 'meat').length;
    if (meatMeals > 3) {
      recommendations.push({
        id: 'plant-based',
        title: 'Try More Plant-Based Meals',
        description: 'Reducing meat consumption even 2 days a week can make a significant impact.',
        impact: '15-20 kg CO₂ saved per month',
        category: 'Diet',
        icon: '🌱',
        priority: 'high'
      });
    }

    // Energy recommendations
    if (energyActivities.length === 0) {
      recommendations.push({
        id: 'track-energy',
        title: 'Start Tracking Energy Usage',
        description: 'Monitor your home energy consumption to identify saving opportunities.',
        impact: '2-5 kg CO₂ saved per month',
        category: 'Energy',
        icon: '⚡',
        priority: 'medium'
      });
    }

    // Default recommendations if no activities
    if (activities.length === 0) {
      return [
        {
          id: 'start-logging',
          title: 'Start Your Journey',
          description: 'Begin by logging your daily transportation to see immediate impact.',
          impact: 'Track your carbon footprint',
          category: 'Getting Started',
          icon: '📝',
          priority: 'high'
        },
        {
          id: 'set-goals',
          title: 'Set Your First Goal',
          description: 'Setting a goal to reduce your footprint by 10% is a great start.',
          impact: 'Achieve measurable results',
          category: 'Goals',
          icon: '🎯',
          priority: 'medium'
        }
      ];
    }

    // Add general recommendations
    recommendations.push({
      id: 'led-bulbs',
      title: 'Switch to LED Bulbs',
      description: 'LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs.',
      impact: '10-15 kg CO₂ saved per year',
      category: 'Energy',
      icon: '💡',
      priority: 'low'
    });

    recommendations.push({
      id: 'water-saving',
      title: 'Install Water-Saving Fixtures',
      description: 'Low-flow showerheads and faucets can reduce water usage by 30-50%.',
      impact: '5-8 kg CO₂ saved per month',
      category: 'Water',
      icon: '💧',
      priority: 'medium'
    });

    return recommendations.slice(0, 4); // Return top 4 recommendations
  };

  const recommendations = generateRecommendations();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const dailyTips = [
    "💡 Unplug electronics when not in use to save energy",
    "🚿 Take shorter showers to conserve water",
    "🥗 Try 'Meatless Monday' to reduce your carbon footprint",
    "🚲 Walk or bike for trips under 2 miles",
    "♻️ Recycle one item you usually throw away",
    "🌡️ Lower your thermostat by 2°F to save energy",
    "💧 Fix leaky faucets to prevent water waste",
    "🛍️ Bring reusable bags when shopping"
  ];

  const todaysTip = dailyTips[new Date().getDay()];

  return (
    <div className="space-y-6">
      {/* Daily Tip */}
      <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <Lightbulb className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Daily Tip</h3>
            <p className="text-sm text-gray-700">{todaysTip}</p>
          </div>
        </div>
      </Card>

      {/* Personalized Recommendations */}
      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold">Personalized Recommendations</h3>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{rec.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-medium">{rec.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                  </div>
                </div>
                <Badge className={getPriorityColor(rec.priority)}>
                  {rec.priority}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-2">
                  <Leaf className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">{rec.impact}</span>
                </div>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3">
          <Button variant="outline" className="justify-start" size="sm">
            <span className="mr-2">🎯</span>
            Set a Carbon Reduction Goal
          </Button>
          <Button variant="outline" className="justify-start" size="sm">
            <span className="mr-2">📊</span>
            View Detailed Analytics
          </Button>
          <Button variant="outline" className="justify-start" size="sm">
            <span className="mr-2">🏆</span>
            Join a New Challenge
          </Button>
          <Button variant="outline" className="justify-start" size="sm">
            <span className="mr-2">📚</span>
            Read Sustainability Tips
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default RecommendationsPanel;
