
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trees } from 'lucide-react';

const TreeOffsetCalculator = () => {
  const [carbonFootprint, setCarbonFootprint] = useState('');
  const [treesRequired, setTreesRequired] = useState(null);

  const calculateTrees = () => {
    // On average, a tree absorbs about 22 kg of CO2 per year
    const co2PerTree = 22; // kg CO2 per year
    const footprintKg = (parseFloat(carbonFootprint) || 0) * 1000; // Convert tons to kg
    const trees = Math.ceil(footprintKg / co2PerTree);
    setTreesRequired(trees);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-lg sm:text-xl">
            <Trees className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
            <span className="text-sm sm:text-base lg:text-lg">Calculate Trees Required to Offset CO2</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm sm:text-base text-gray-600">
            Find out how many trees you need to plant to balance your carbon footprint.
          </p>
          
          <div className="space-y-2">
            <Label htmlFor="footprint" className="text-sm sm:text-base">
              Enter your carbon footprint (tons CO2/Month)
            </Label>
            <Input
              id="footprint"
              type="number"
              step="0.01"
              value={carbonFootprint}
              onChange={(e) => setCarbonFootprint(e.target.value)}
              placeholder="e.g., 0.13"
              className="text-sm sm:text-base"
            />
          </div>

          <Button onClick={calculateTrees} className="w-full text-sm sm:text-base py-2 sm:py-3">
            Calculate Trees
          </Button>

          {treesRequired !== null && (
            <div className="mt-4 sm:mt-6 text-center">
              <p className="text-base sm:text-lg font-semibold mb-2">You need to plant approximately:</p>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600 mb-4">
                {treesRequired} trees 🌳
              </div>
              <div className="bg-green-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-green-700">
                  This calculation assumes each tree absorbs approximately 22kg of CO₂ per year.
                  Planting native species and proper care can maximize carbon absorption.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TreeOffsetCalculator;
