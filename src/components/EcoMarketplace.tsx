
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Award, Leaf } from 'lucide-react';

const EcoMarketplace = ({ userPoints , onExhange}) => {
  const products = [
    {
      id: 1,
      name: 'Bamboo Toothbrush Set',
      description: 'Set of 4 biodegradable bamboo toothbrushes',
      points: 150,
      image: '🪥',
      category: 'Personal Care',
      impact: 'Saves 20g plastic waste'
    },
    {
      id: 2,
      name: 'Reusable Water Bottle',
      description: 'Stainless steel insulated water bottle',
      points: 250,
      image: '🍶',
      category: 'Lifestyle',
      impact: 'Saves 500 plastic bottles/year'
    },
    {
      id: 3,
      name: 'LED Light Bulb Pack',
      description: 'Energy-efficient LED bulbs (4-pack)',
      points: 200,
      image: '💡',
      category: 'Energy',
      impact: 'Saves 80% energy vs incandescent'
    },
    {
      id: 4,
      name: 'Organic Cotton Tote Bag',
      description: 'Durable organic cotton shopping bag',
      points: 100,
      image: '👜',
      category: 'Lifestyle',
      impact: 'Replaces 1000+ plastic bags'
    },
    {
      id: 5,
      name: 'Solar Phone Charger',
      description: 'Portable solar-powered device charger',
      points: 500,
      image: '🔋',
      category: 'Technology',
      impact: 'Clean energy charging'
    },
    {
      id: 6,
      name: 'Seed Bomb Kit',
      description: 'Wildflower seed bombs for urban gardening',
      points: 75,
      image: '🌱',
      category: 'Gardening',
      impact: 'Creates pollinator habitat'
    },
    {
      id: 7,
      name: 'Compost Bin',
      description: 'Indoor composting system for kitchen scraps',
      points: 400,
      image: '🗑️',
      category: 'Waste Reduction',
      impact: 'Reduces food waste by 30%'
    },
    {
      id: 8,
      name: 'Eco-Friendly Detergent',
      description: 'Biodegradable laundry detergent pods',
      points: 120,
      image: '🧽',
      category: 'Cleaning',
      impact: 'No harmful chemicals'
    }
  ];

  const handlePurchase = (product) => {
    if (userPoints >= product.points) {
      alert(`Successfully exchanged ${product.points} points for ${product.name}!`);
      userPoints -= product.points;
      onExhange(prev =>({ ...prev , points : userPoints}))
      // In a real app, this would update user points and handle the transaction
    } else {
      alert(`You need ${product.points - userPoints} more points to purchase this item.`);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Personal Care': 'bg-pink-100 text-pink-800',
      'Lifestyle': 'bg-blue-100 text-blue-800',
      'Energy': 'bg-yellow-100 text-yellow-800',
      'Technology': 'bg-purple-100 text-purple-800',
      'Gardening': 'bg-green-100 text-green-800',
      'Waste Reduction': 'bg-orange-100 text-orange-800',
      'Cleaning': 'bg-cyan-100 text-cyan-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <ShoppingCart className="h-8 w-8 text-green-600" />
          <h2 className="text-2xl font-bold">Eco-Friendly Marketplace</h2>
        </div>
        <p className="text-gray-600 mb-4">Exchange your points for sustainable products</p>
        <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-lg">
          <Award className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">Your Points: {userPoints}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{product.image}</div>
                <Badge variant="secondary" className={getCategoryColor(product.category)}>
                  {product.category}
                </Badge>
              </div>
              
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{product.description}</p>
              
              <div className="flex items-center space-x-1 mb-3">
                <Leaf className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-700">{product.impact}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span className="font-semibold">{product.points} pts</span>
                </div>
                <Button
                  size="sm"
                  onClick={() => handlePurchase(product)}
                  disabled={userPoints < product.points}
                  className={userPoints >= product.points ? 'bg-green-600 hover:bg-green-700' : ''}
                >
                  {userPoints >= product.points ? 'Exchange' : 'Need More Points'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center mt-8">
        <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50">
          <h3 className="text-lg font-semibold mb-2">How to Earn More Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span>🚲</span>
              <span>Bike commuting: +50 pts/day</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🌱</span>
              <span>Vegan meals: +25 pts/meal</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>♻️</span>
              <span>Recycling: +10 pts/item</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EcoMarketplace;
