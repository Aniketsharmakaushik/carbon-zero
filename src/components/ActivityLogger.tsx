
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Bike, Utensils, Zap, Plus } from 'lucide-react';

const ActivityLogger = ({ onActivityLog }) => {
  const [selectedType, setSelectedType] = useState('transport');
  const [formData, setFormData] = useState({
    transport: { mode: 'car', distance: '' },
    diet: { choice: 'vegetarian', meals: 1 },
    energy: { source: 'renewable', amount: '' },
    shopping: { type: 'sustainable', items: 1 }
  });

  const activityTypes = [
    { id: 'transport', label: 'Transportation', icon: Car, color: 'blue' },
    { id: 'diet', label: 'Diet', icon: Utensils, color: 'green' },
    { id: 'energy', label: 'Energy', icon: Zap, color: 'yellow' },
    { id: 'shopping', label: 'Shopping', icon: Plus, color: 'purple' }
  ];

  const transportModes = [
    { value: 'car', label: '🚗 Car', impact: 'High CO₂' },
    { value: 'bike', label: '🚲 Bike', impact: 'CO₂ Saved!' },
    { value: 'walk', label: '🚶 Walking', impact: 'CO₂ Saved!' },
    { value: 'publicTransport', label: '🚌 Public Transport', impact: 'Low CO₂' }
  ];

  const dietChoices = [
    { value: 'vegan', label: '🌱 Vegan', impact: 'High CO₂ Saved!' },
    { value: 'vegetarian', label: '🥗 Vegetarian', impact: 'CO₂ Saved!' },
    { value: 'meat', label: '🥩 Meat', impact: 'High CO₂' }
  ];

  const energySources = [
    { value: 'renewable', label: '☀️ Renewable', impact: 'CO₂ Saved!' },
    { value: 'efficient', label: '💡 Energy Efficient', impact: 'CO₂ Saved!' },
    { value: 'standard', label: '🏠 Standard', impact: 'Standard CO₂' }
  ];

  const handleSubmit = () => {
    const currentData = formData[selectedType];
    
    if (selectedType === 'transport' && !currentData.distance) {
      alert('Please enter distance');
      return;
    }
    
    if (selectedType === 'energy' && !currentData.amount) {
      alert('Please enter energy amount');
      return;
    }

    const activity = {
      type: selectedType,
      ...currentData,
      timestamp: new Date().toISOString()
    };

    onActivityLog(activity);
    
    // Reset form
    setFormData({
      ...formData,
      [selectedType]: selectedType === 'transport' 
        ? { mode: 'car', distance: '' }
        : selectedType === 'diet'
        ? { choice: 'vegetarian', meals: 1 }
        : selectedType === 'energy'
        ? { source: 'renewable', amount: '' }
        : { type: 'sustainable', items: 1 }
    });

    // Show success message
    alert('Activity logged successfully! 🎉');
  };

  const updateFormData = (field, value) => {
    setFormData({
      ...formData,
      [selectedType]: {
        ...formData[selectedType],
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Log Your Activity</h2>
        
        {/* Activity Type Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {activityTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedType === type.id
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className={`h-8 w-8 mx-auto mb-2 ${
                  selectedType === type.id ? 'text-green-600' : 'text-gray-400'
                }`} />
                <p className="text-sm font-medium">{type.label}</p>
              </button>
            );
          })}
        </div>

        {/* Transport Form */}
        {selectedType === 'transport' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Transportation Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {transportModes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => updateFormData('mode', mode.value)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    formData.transport.mode === mode.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium">{mode.label}</p>
                  <p className="text-sm text-gray-600">{mode.impact}</p>
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Distance (km)</label>
              <input
                type="number"
                value={formData.transport.distance}
                onChange={(e) => updateFormData('distance', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter distance in kilometers"
              />
            </div>
          </div>
        )}

        {/* Diet Form */}
        {selectedType === 'diet' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Diet Choices</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dietChoices.map((choice) => (
                <button
                  key={choice.value}
                  onClick={() => updateFormData('choice', choice.value)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    formData.diet.choice === choice.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium">{choice.label}</p>
                  <p className="text-sm text-gray-600">{choice.impact}</p>
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of Meals</label>
              <input
                type="number"
                value={formData.diet.meals}
                onChange={(e) => updateFormData('meals', parseInt(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                min="1"
                max="10"
              />
            </div>
          </div>
        )}

        {/* Energy Form */}
        {selectedType === 'energy' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Energy Usage</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {energySources.map((source) => (
                <button
                  key={source.value}
                  onClick={() => updateFormData('source', source.value)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    formData.energy.source === source.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium">{source.label}</p>
                  <p className="text-sm text-gray-600">{source.impact}</p>
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Energy Amount (kWh)</label>
              <input
                type="number"
                value={formData.energy.amount}
                onChange={(e) => updateFormData('amount', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter energy usage in kWh"
              />
            </div>
          </div>
        )}

        <Button 
          onClick={handleSubmit}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white"
        >
          Log Activity & Earn Points
        </Button>
      </Card>
    </div>
  );
};

export default ActivityLogger;
