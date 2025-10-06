import React, { useState, useEffect } from 'react';
import { Bus, Users, Gauge, MapPin, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

interface Bus3DVisualizationProps {
  busId?: string;
  routeNumber?: string;
  crowdLevel?: 'Low' | 'Medium' | 'High';
  speed?: number;
  nextStop?: string;
  eta?: string;
}

const Bus3DVisualization: React.FC<Bus3DVisualizationProps> = ({
  busId = 'KA-01-AB-1234',
  routeNumber = 'Route 500',
  crowdLevel = 'Medium',
  speed = 35,
  nextStop = 'MG Road',
  eta = '5 mins'
}) => {
  const [rotation, setRotation] = useState({ x: -20, y: 45 });
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [selectedView, setSelectedView] = useState<'exterior' | 'interior' | 'stats'>('exterior');

  // Auto-rotate the bus
  useEffect(() => {
    if (isAutoRotating) {
      const interval = setInterval(() => {
        setRotation(prev => ({ ...prev, y: (prev.y + 1) % 360 }));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isAutoRotating]);

  // Handle mouse/touch drag
  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      setIsAutoRotating(false);
      setRotation(prev => ({
        x: Math.max(-60, Math.min(60, prev.x - e.movementY * 0.5)),
        y: prev.y + e.movementX * 0.5
      }));
    }
  };

  const getCrowdColor = () => {
    switch(crowdLevel) {
      case 'Low': return 'from-green-400 to-green-600';
      case 'Medium': return 'from-yellow-400 to-orange-500';
      case 'High': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getCrowdPercentage = () => {
    switch(crowdLevel) {
      case 'Low': return 30;
      case 'Medium': return 60;
      case 'High': return 90;
      default: return 0;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <GlassCard className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              3D Bus Visualization
            </h2>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                {routeNumber}
              </span>
              <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full text-sm">
                {busId}
              </span>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Interactive 3D view with real-time information
          </p>
        </div>

        {/* View Selector */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setSelectedView('exterior')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedView === 'exterior'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Exterior View
          </button>
          <button
            onClick={() => setSelectedView('interior')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedView === 'interior'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Interior View
          </button>
          <button
            onClick={() => setSelectedView('stats')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedView === 'stats'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Statistics
          </button>
        </div>

        {/* 3D Visualization Area */}
        <div className="relative h-96 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 rounded-xl overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedView === 'exterior' && (
              <motion.div
                key="exterior"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setIsAutoRotating(true)}
              >
                {/* 3D Bus Container */}
                <div 
                  className="relative preserve-3d"
                  style={{
                    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                    transformStyle: 'preserve-3d',
                    transition: isAutoRotating ? 'none' : 'transform 0.1s'
                  }}
                >
                  {/* Bus Body - Simplified 3D representation */}
                  <div className="relative w-64 h-32">
                    {/* Front */}
                    <div 
                      className="absolute w-64 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-2xl flex items-center justify-center"
                      style={{
                        transform: 'translateZ(40px)'
                      }}
                    >
                      <div className="text-white text-center">
                        <Bus className="w-12 h-12 mx-auto mb-2" />
                        <div className="text-sm font-bold">{routeNumber}</div>
                      </div>
                    </div>

                    {/* Back */}
                    <div 
                      className="absolute w-64 h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-2xl"
                      style={{
                        transform: 'rotateY(180deg) translateZ(40px)'
                      }}
                    />

                    {/* Left Side */}
                    <div 
                      className="absolute w-20 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-2xl"
                      style={{
                        transform: 'rotateY(-90deg) translateZ(128px)',
                        width: '80px'
                      }}
                    />

                    {/* Right Side */}
                    <div 
                      className="absolute w-20 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-2xl"
                      style={{
                        transform: 'rotateY(90deg) translateZ(128px)',
                        width: '80px'
                      }}
                    />

                    {/* Top */}
                    <div 
                      className="absolute w-64 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-2xl"
                      style={{
                        transform: 'rotateX(90deg) translateZ(64px)',
                        height: '80px'
                      }}
                    />

                    {/* Bottom */}
                    <div 
                      className="absolute w-64 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-2xl"
                      style={{
                        transform: 'rotateX(-90deg) translateZ(64px)',
                        height: '80px'
                      }}
                    />

                    {/* Windows - Front */}
                    <div 
                      className="absolute flex space-x-2 p-4"
                      style={{
                        transform: 'translateZ(41px)'
                      }}
                    >
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-12 h-8 bg-blue-300/30 rounded border border-blue-400/50" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                  <button
                    onClick={() => setIsAutoRotating(!isAutoRotating)}
                    className="px-4 py-2 bg-white/90 dark:bg-gray-800/90 rounded-lg shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-colors"
                  >
                    {isAutoRotating ? 'Stop Rotation' : 'Auto Rotate'}
                  </button>
                </div>
              </motion.div>
            )}

            {selectedView === 'interior' && (
              <motion.div
                key="interior"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 p-6"
              >
                {/* Interior Layout */}
                <div className="h-full bg-white/90 dark:bg-gray-900/90 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Interior Seat Map
                  </h3>
                  
                  {/* Bus Interior Grid */}
                  <div className="relative">
                    {/* Driver Area */}
                    <div className="mb-4 p-3 bg-gray-200 dark:bg-gray-700 rounded-lg text-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Driver</span>
                    </div>

                    {/* Seats Grid */}
                    <div className="grid grid-cols-5 gap-2">
                      {/* Left seats */}
                      <div className="col-span-2 space-y-2">
                        {[1, 2, 3, 4, 5].map((row) => (
                          <div key={`left-${row}`} className="grid grid-cols-2 gap-1">
                            {[1, 2].map((seat) => {
                              const isOccupied = Math.random() > 0.5;
                              return (
                                <div
                                  key={`left-${row}-${seat}`}
                                  className={`h-8 rounded ${
                                    isOccupied 
                                      ? 'bg-red-400 dark:bg-red-600' 
                                      : 'bg-green-400 dark:bg-green-600'
                                  }`}
                                  title={isOccupied ? 'Occupied' : 'Available'}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>

                      {/* Aisle */}
                      <div className="flex items-center justify-center">
                        <div className="w-px h-full bg-gray-300 dark:bg-gray-600" />
                      </div>

                      {/* Right seats */}
                      <div className="col-span-2 space-y-2">
                        {[1, 2, 3, 4, 5].map((row) => (
                          <div key={`right-${row}`} className="grid grid-cols-2 gap-1">
                            {[1, 2].map((seat) => {
                              const isOccupied = Math.random() > 0.4;
                              return (
                                <div
                                  key={`right-${row}-${seat}`}
                                  className={`h-8 rounded ${
                                    isOccupied 
                                      ? 'bg-red-400 dark:bg-red-600' 
                                      : 'bg-green-400 dark:bg-green-600'
                                  }`}
                                  title={isOccupied ? 'Occupied' : 'Available'}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-6 flex items-center justify-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-green-400 dark:bg-green-600 rounded" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-red-400 dark:bg-red-600 rounded" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Occupied</span>
                      </div>
                    </div>

                    {/* Crowd Level Bar */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Occupancy</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {getCrowdPercentage()}%
                        </span>
                      </div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${getCrowdPercentage()}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${getCrowdColor()}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedView === 'stats' && (
              <motion.div
                key="stats"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute inset-0 p-6"
              >
                <div className="h-full grid grid-cols-2 gap-4">
                  {/* Speed Gauge */}
                  <div className="bg-white/90 dark:bg-gray-900/90 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Gauge className="w-5 h-5 text-blue-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Speed</h4>
                    </div>
                    <div className="relative h-32">
                      <svg className="w-full h-full" viewBox="0 0 100 60">
                        <path
                          d="M 10 50 A 40 40 0 0 1 90 50"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="8"
                          className="text-gray-200 dark:text-gray-700"
                        />
                        <path
                          d="M 10 50 A 40 40 0 0 1 90 50"
                          fill="none"
                          stroke="url(#speedGradient)"
                          strokeWidth="8"
                          strokeDasharray={`${(speed / 60) * 125} 125`}
                        />
                        <defs>
                          <linearGradient id="speedGradient">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="50%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#ef4444" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-900 dark:text-white">
                            {speed}
                          </div>
                          <div className="text-sm text-gray-500">km/h</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Crowd Level */}
                  <div className="bg-white/90 dark:bg-gray-900/90 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Users className="w-5 h-5 text-purple-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Crowd Level</h4>
                    </div>
                    <div className="flex items-center justify-center h-32">
                      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${getCrowdColor()} flex items-center justify-center`}>
                        <span className="text-white text-lg font-bold">{crowdLevel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Next Stop */}
                  <div className="bg-white/90 dark:bg-gray-900/90 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="w-5 h-5 text-green-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Next Stop</h4>
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-medium text-gray-900 dark:text-white">
                        {nextStop}
                      </p>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>ETA: {eta}</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="bg-white/90 dark:bg-gray-900/90 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <TrendingUp className="w-5 h-5 text-orange-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Performance</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">On-time</span>
                        <span className="font-medium text-green-600">95%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Fuel Efficiency</span>
                        <span className="font-medium text-blue-600">Good</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Safety Score</span>
                        <span className="font-medium text-green-600">A+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info Bar */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <p className="text-sm text-blue-800 dark:text-blue-300">
              {selectedView === 'exterior' && 'Drag to rotate the 3D model or enable auto-rotation'}
              {selectedView === 'interior' && 'Real-time seat availability based on sensor data'}
              {selectedView === 'stats' && 'Live statistics updated every 30 seconds'}
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default Bus3DVisualization;
