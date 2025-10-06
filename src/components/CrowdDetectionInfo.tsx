import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, Info, TrendingUp, TrendingDown, Clock, MapPin } from 'lucide-react';

interface CrowdDetectionInfoProps {
  selectedRoute: string | null;
  user: any;
}

interface CrowdData {
  routeId: string;
  routeName: string;
  currentCrowdLevel: 'Low' | 'Medium' | 'High';
  crowdPercentage: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  peakHours: string[];
  averageWaitTime: number;
  lastUpdated: string;
  predictions: {
    time: string;
    crowdLevel: 'Low' | 'Medium' | 'High';
    confidence: number;
  }[];
}

const CrowdDetectionInfo: React.FC<CrowdDetectionInfoProps> = ({ selectedRoute, user }) => {
  const [crowdData, setCrowdData] = useState<CrowdData[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'overview' | 'details'>('overview');

  useEffect(() => {
    fetchCrowdData();
    
    // Set up real-time updates
    const interval = setInterval(fetchCrowdData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [selectedRoute]);

  const fetchCrowdData = async () => {
    setLoading(true);
    try {
      // Mock data - in real app this would be an API call
      const mockData: CrowdData[] = [
        {
          routeId: 'bmtc-500',
          routeName: 'BMTC 500 - KBS to Whitefield',
          currentCrowdLevel: 'High',
          crowdPercentage: 85,
          trend: 'increasing',
          peakHours: ['08:00-10:00', '17:00-19:00'],
          averageWaitTime: 12,
          lastUpdated: new Date().toISOString(),
          predictions: [
            { time: '15:00', crowdLevel: 'High', confidence: 92 },
            { time: '16:00', crowdLevel: 'High', confidence: 89 },
            { time: '17:00', crowdLevel: 'Medium', confidence: 78 },
            { time: '18:00', crowdLevel: 'Low', confidence: 85 },
          ]
        },
        {
          routeId: 'bmtc-201',
          routeName: 'BMTC 201 - Shivajinagar to Electronic City',
          currentCrowdLevel: 'Medium',
          crowdPercentage: 65,
          trend: 'stable',
          peakHours: ['07:30-09:30', '18:00-20:00'],
          averageWaitTime: 8,
          lastUpdated: new Date().toISOString(),
          predictions: [
            { time: '15:00', crowdLevel: 'Medium', confidence: 88 },
            { time: '16:00', crowdLevel: 'Medium', confidence: 85 },
            { time: '17:00', crowdLevel: 'High', confidence: 92 },
            { time: '18:00', crowdLevel: 'High', confidence: 90 },
          ]
        }
      ];

      if (selectedRoute) {
        setCrowdData(mockData.filter(data => data.routeId === selectedRoute));
      } else {
        setCrowdData(mockData);
      }
    } catch (error) {
      console.error('Error fetching crowd data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCrowdLevelColor = (level: 'Low' | 'Medium' | 'High') => {
    switch (level) {
      case 'Low':
        return 'text-green-600 bg-green-100';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'High':
        return 'text-red-600 bg-red-100';
    }
  };

  const getTrendIcon = (trend: 'increasing' | 'decreasing' | 'stable') => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'decreasing':
        return <TrendingDown className="h-4 w-4 text-green-500" />;
      case 'stable':
        return <div className="h-4 w-4 bg-yellow-500 rounded-full"></div>;
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading crowd information...</span>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Users className="h-6 w-6 text-blue-500" />
          <h3 className="text-lg font-semibold">AI-Powered Crowd Detection</h3>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('overview')}
            className={`px-3 py-1 rounded-md text-sm font-medium ${
              viewMode === 'overview'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setViewMode('details')}
            className={`px-3 py-1 rounded-md text-sm font-medium ${
              viewMode === 'details'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Live Data
          </button>
        </div>
      </div>

      {viewMode === 'overview' ? (
        // Original educational content
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="h-6 w-6 text-blue-500 mr-2" />
            About Our Crowd Detection Technology
          </h2>
          
          <div className="prose prose-blue max-w-none">
            <p className="text-gray-700">
              Our real-time crowd detection system uses advanced technology to provide accurate information about how crowded buses are, helping you make informed decisions about your journey.
            </p>
            
            <h3 className="text-lg font-medium text-gray-900 mt-4 mb-2">How It Works</h3>
            
            <div className="bg-blue-50 p-4 rounded-md mb-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Our system combines multiple data sources to provide the most accurate crowd information possible.
                  </p>
                </div>
              </div>
            </div>
            
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-800 mr-2">1</span>
                <span><strong>Automated Passenger Counting:</strong> Infrared sensors at bus doors count passengers boarding and alighting in real-time.</span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-800 mr-2">2</span>
                <span><strong>Computer Vision:</strong> Onboard cameras with privacy-preserving AI detect occupancy levels without identifying individuals.</span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-800 mr-2">3</span>
                <span><strong>Weight Sensors:</strong> Vehicle weight measurements help estimate passenger count.</span>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-800 mr-2">4</span>
                <span><strong>Crowdsourced Data:</strong> Anonymous feedback from app users helps validate and improve our estimates.</span>
              </li>
            </ul>
            
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-2">Crowd Level Indicators</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-md">
                <div className="flex items-center mb-2">
                  <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                  <h4 className="font-medium text-green-800">Low</h4>
                </div>
                <p className="text-sm text-green-700">Plenty of seats available. Easy to board and find a seat.</p>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-md">
                <div className="flex items-center mb-2">
                  <div className="w-4 h-4 rounded-full bg-yellow-500 mr-2"></div>
                  <h4 className="font-medium text-yellow-800">Medium</h4>
                </div>
                <p className="text-sm text-yellow-700">Some seats may be available. Moderate standing room.</p>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              
              <div className="bg-red-50 p-4 rounded-md">
                <div className="flex items-center mb-2">
                  <div className="w-4 h-4 rounded-full bg-red-500 mr-2"></div>
                  <h4 className="font-medium text-red-800">High</h4>
                </div>
                <p className="text-sm text-red-700">Standing room only. Limited space available.</p>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-md mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Privacy Notice</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      Our crowd detection system is designed with privacy in mind. We do not collect or store any personally identifiable information. All data is anonymized and used solely for the purpose of estimating crowd levels.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-lg font-medium text-gray-900 mt-6 mb-2">Benefits</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Plan your journey better by knowing how crowded buses are</li>
              <li>Choose less crowded buses for a more comfortable ride</li>
              <li>Avoid waiting for overcrowded buses when alternatives are available</li>
              <li>Help transit authorities optimize bus frequency based on demand</li>
              <li>Contribute to reducing overcrowding during peak hours</li>
            </ul>
          </div>
        </div>
      ) : (
        // Live data view
        <div className="space-y-4">
          {crowdData.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No live crowd data available for selected route</p>
            </div>
          ) : (
            crowdData.map((data) => (
              <div key={data.routeId} className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
                {/* Route Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{data.routeName}</h4>
                    <p className="text-sm text-gray-500">
                      Last updated: {new Date(data.lastUpdated).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCrowdLevelColor(data.currentCrowdLevel)}`}>
                      <Users className="h-4 w-4 mr-1" />
                      {data.currentCrowdLevel} ({data.crowdPercentage}%)
                    </div>
                    <div className="flex items-center mt-2 text-sm text-gray-600">
                      {getTrendIcon(data.trend)}
                      <span className="ml-1 capitalize">{data.trend}</span>
                    </div>
                  </div>
                </div>

                {/* Current Status Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-5 w-5 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">Average Wait Time</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{data.averageWaitTime} min</div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">Peak Hours</span>
                    </div>
                    <div className="space-y-1">
                      {data.peakHours.map((hours, index) => (
                        <div key={index} className="text-sm text-gray-900 font-medium">
                          {hours}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Crowd Level Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Current Capacity</span>
                    <span className="text-sm text-gray-500">{data.crowdPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        data.crowdPercentage <= 40 ? 'bg-green-500' :
                        data.crowdPercentage <= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${data.crowdPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Empty</span>
                    <span>Comfortable</span>
                    <span>Crowded</span>
                    <span>Full</span>
                  </div>
                </div>

                {/* Predictions */}
                <div>
                  <h5 className="text-md font-semibold text-gray-900 mb-4">Crowd Level Predictions</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {data.predictions.map((prediction, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-3 text-center">
                        <div className="text-sm font-medium text-gray-700 mb-2">
                          {prediction.time}
                        </div>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCrowdLevelColor(prediction.crowdLevel)}`}>
                          {prediction.crowdLevel}
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {prediction.confidence}% confident
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* High Crowd Alert */}
                {data.currentCrowdLevel === 'High' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                      <div>
                        <h6 className="font-medium text-red-900">High Crowd Alert</h6>
                        <p className="text-sm text-red-700 mt-1">
                          Consider waiting for the next bus or using alternative routes. 
                          Crowd levels typically decrease after {data.peakHours[0]?.split('-')[1] || '19:00'}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}

          {/* User Preferences for Crowd Alerts */}
          {user && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h6 className="font-medium text-blue-900 mb-2">Personalized Alerts</h6>
              <p className="text-sm text-blue-700">
                You'll receive notifications when crowd levels on your favorite routes exceed your preferred threshold: 
                <span className="font-medium"> {user.preferences?.crowdLevelAlert || 'Medium'}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CrowdDetectionInfo;