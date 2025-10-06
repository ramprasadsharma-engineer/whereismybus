import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calculator, MapPin, Clock, IndianRupee, Route } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';

interface FareResult {
  fare: number;
  distance: number;
  duration: number;
  route: string;
}

interface BusStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

const FareCalculator: React.FC = () => {
  const { t } = useTranslation();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [busType, setBusType] = useState<'ordinary' | 'express' | 'volvo'>('ordinary');
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<FareResult | null>(null);
  const [stops, setStops] = useState<BusStop[]>([]);
  const [filteredFromStops, setFilteredFromStops] = useState<BusStop[]>([]);
  const [filteredToStops, setFilteredToStops] = useState<BusStop[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  // Mock bus stops data
  useEffect(() => {
    const mockStops: BusStop[] = [
      { id: '1', name: 'Majestic', lat: 12.9766, lng: 77.5993 },
      { id: '2', name: 'Whitefield', lat: 12.9698, lng: 77.7500 },
      { id: '3', name: 'Electronic City', lat: 12.8399, lng: 77.6770 },
      { id: '4', name: 'Hebbal', lat: 13.0358, lng: 77.5970 },
      { id: '5', name: 'Koramangala', lat: 12.9279, lng: 77.6271 },
      { id: '6', name: 'Indiranagar', lat: 12.9784, lng: 77.6408 },
      { id: '7', name: 'Jayanagar', lat: 12.9308, lng: 77.5838 },
      { id: '8', name: 'Marathahalli', lat: 12.9591, lng: 77.6971 },
      { id: '9', name: 'BTM Layout', lat: 12.9166, lng: 77.6101 },
      { id: '10', name: 'Yelahanka', lat: 13.1007, lng: 77.5963 },
    ];
    setStops(mockStops);
  }, []);

  // Filter stops based on input
  useEffect(() => {
    if (from.length > 0) {
      const filtered = stops.filter(stop =>
        stop.name.toLowerCase().includes(from.toLowerCase())
      );
      setFilteredFromStops(filtered);
    } else {
      setFilteredFromStops([]);
    }
  }, [from, stops]);

  useEffect(() => {
    if (to.length > 0) {
      const filtered = stops.filter(stop =>
        stop.name.toLowerCase().includes(to.toLowerCase())
      );
      setFilteredToStops(filtered);
    } else {
      setFilteredToStops([]);
    }
  }, [to, stops]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const calculateFare = async () => {
    if (!from || !to) {
      alert(t('fareCalculator.selectStops'));
      return;
    }

    setIsCalculating(true);

    // Find selected stops
    const fromStop = stops.find(s => s.name === from);
    const toStop = stops.find(s => s.name === to);

    if (!fromStop || !toStop) {
      setIsCalculating(false);
      return;
    }

    // Calculate distance
    const distance = calculateDistance(fromStop.lat, fromStop.lng, toStop.lat, toStop.lng);
    
    // Calculate fare based on distance and bus type
    let baseFare = 0;
    let perKmRate = 0;
    
    switch (busType) {
      case 'ordinary':
        baseFare = 5;
        perKmRate = 1.5;
        break;
      case 'express':
        baseFare = 10;
        perKmRate = 2;
        break;
      case 'volvo':
        baseFare = 20;
        perKmRate = 3.5;
        break;
    }

    const fare = Math.ceil(baseFare + (distance * perKmRate));
    const duration = Math.ceil(distance * 3); // Approximate 3 minutes per km

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    setResult({
      fare,
      distance: Math.round(distance * 10) / 10,
      duration,
      route: `${from} → ${to}`
    });

    setIsCalculating(false);
  };

  const selectFromStop = (stopName: string) => {
    setFrom(stopName);
    setShowFromSuggestions(false);
  };

  const selectToStop = (stopName: string) => {
    setTo(stopName);
    setShowToSuggestions(false);
  };

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <Calculator className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">{t('fareCalculator.title')}</h2>
      </div>
      
      <p className="text-gray-600 mb-6">{t('fareCalculator.subtitle')}</p>

      <div className="space-y-4">
        {/* From Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1" />
            {t('fareCalculator.from')}
          </label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            onFocus={() => setShowFromSuggestions(true)}
            onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={t('fareCalculator.enterSource')}
          />
          {showFromSuggestions && filteredFromStops.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {filteredFromStops.map(stop => (
                <button
                  key={stop.id}
                  onClick={() => selectFromStop(stop.name)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  {stop.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* To Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1" />
            {t('fareCalculator.to')}
          </label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            onFocus={() => setShowToSuggestions(true)}
            onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={t('fareCalculator.enterDestination')}
          />
          {showToSuggestions && filteredToStops.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {filteredToStops.map(stop => (
                <button
                  key={stop.id}
                  onClick={() => selectToStop(stop.name)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  {stop.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bus Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fareCalculator.busType')}
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setBusType('ordinary')}
              className={`px-4 py-2 rounded-lg border transition-all ${
                busType === 'ordinary'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {t('fareCalculator.ordinary')}
            </button>
            <button
              onClick={() => setBusType('express')}
              className={`px-4 py-2 rounded-lg border transition-all ${
                busType === 'express'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {t('fareCalculator.express')}
            </button>
            <button
              onClick={() => setBusType('volvo')}
              className={`px-4 py-2 rounded-lg border transition-all ${
                busType === 'volvo'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {t('fareCalculator.volvo')}
            </button>
          </div>
        </div>

        {/* Calculate Button */}
        <Button
          onClick={calculateFare}
          disabled={isCalculating || !from || !to}
          className="w-full"
        >
          {isCalculating ? t('fareCalculator.calculating') : t('fareCalculator.calculate')}
        </Button>

        {/* Results */}
        {result && (
          <Card className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('fareCalculator.result')}
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center text-gray-600">
                  <Route className="h-4 w-4 mr-2" />
                  {t('fareCalculator.route')}
                </span>
                <span className="font-medium text-gray-900">{result.route}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  {t('fareCalculator.distance')}
                </span>
                <span className="font-medium text-gray-900">{result.distance} km</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  {t('fareCalculator.duration')}
                </span>
                <span className="font-medium text-gray-900">{result.duration} mins</span>
              </div>

              <div className="pt-3 mt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    {t('fareCalculator.estimatedFare')}
                  </span>
                  <span className="text-2xl font-bold text-blue-600 flex items-center">
                    <IndianRupee className="h-5 w-5" />
                    {result.fare}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Card>
  );
};

export default FareCalculator;
