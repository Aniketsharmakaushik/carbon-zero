
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, Leaf } from 'lucide-react';

const CarbonCalculator = () => {
  const [region, setRegion] = useState('');
  const [carType, setCarType] = useState('');
  const [electricity, setElectricity] = useState('');
  const [gas, setGas] = useState('');
  const [distance, setDistance] = useState('');
  const [result, setResult] = useState(null);

  const calculateFootprint = () => {
    // Carbon footprint calculation factors (kg CO2 per unit)
    const electricityFactor = 0.82; // kg CO2 per kWh (average)
    const gasFactor = 2.04; // kg CO2 per therm
    const petrolFactor = 2.31; // kg CO2 per liter
    const dieselFactor = 2.68; // kg CO2 per liter

    const electricityEmissions = (parseFloat(electricity) || 0) * electricityFactor;
    const gasEmissions = (parseFloat(gas) || 0) * gasFactor;
    
    // Car emissions based on distance and fuel type
    let carEmissions = 0;
    const distanceKm = parseFloat(distance) || 0;
    if (carType === 'petrol') {
      carEmissions = distanceKm * 0.12; // kg CO2 per km for petrol car
    } else if (carType === 'diesel') {
      carEmissions = distanceKm * 0.15; // kg CO2 per km for diesel car
    } else if (carType === 'hybrid') {
      carEmissions = distanceKm * 0.08; // kg CO2 per km for hybrid
    } else if (carType === 'electric') {
      carEmissions = distanceKm * 0.04; // kg CO2 per km for electric (considering grid electricity)
    }

    const totalEmissions = electricityEmissions + gasEmissions + carEmissions;
    const totalTons = totalEmissions / 1000;

    setResult({
      total: totalTons,
      electricity: electricityEmissions,
      gas: gasEmissions,
      transport: carEmissions
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-6 w-6 text-green-600" />
            <span>Calculate Your Carbon Footprint</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="region">Region</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="eu">Europe</SelectItem>
                  <SelectItem value="in">India</SelectItem>
                  <SelectItem value="cn">China</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="carType">Car Type</Label>
              <Select value={carType} onValueChange={setCarType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select car type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="petrol">Petrol</SelectItem>
                  <SelectItem value="diesel">Diesel</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="electricity">Monthly Electricity Usage (kWh)</Label>
            <Input
              id="electricity"
              type="number"
              value={electricity}
              onChange={(e) => setElectricity(e.target.value)}
              placeholder="e.g., 300"
            />
          </div>

          <div>
            <Label htmlFor="gas">Monthly Natural Gas Usage (therms)</Label>
            <Input
              id="gas"
              type="number"
              value={gas}
              onChange={(e) => setGas(e.target.value)}
              placeholder="e.g., 50"
            />
          </div>

          <div>
            <Label htmlFor="distance">Monthly Car Distance Driven (km)</Label>
            <Input
              id="distance"
              type="number"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              placeholder="e.g., 1000"
            />
          </div>

          <Button onClick={calculateFootprint} className="w-full">
            Calculate
          </Button>

          {result && (
            <div className="mt-6 space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold">Your estimated carbon footprint:</h3>
                <div className="text-3xl font-bold text-green-600 mt-2">
                  {result.total.toFixed(2)} tons CO₂/Month 🌍
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-semibold">{(result.electricity / 1000).toFixed(3)}</div>
                  <div className="text-sm text-gray-600">Electricity</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-lg font-semibold">{(result.gas / 1000).toFixed(3)}</div>
                  <div className="text-sm text-gray-600">Gas</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-semibold">{(result.transport / 1000).toFixed(3)}</div>
                  <div className="text-sm text-gray-600">Transport</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CarbonCalculator;
