import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Users, Clock, Shield } from 'lucide-react';

interface HeroSectionProps {
  onStartTracking: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartTracking }) => {
  const { t } = useTranslation();
  const [currentStats, setCurrentStats] = useState({
    activeBuses: 1247,
    liveUsers: 892,
    routesCovered: 523
  });

  useEffect(() => {
    // Simulate live stats updates
    const interval = setInterval(() => {
      setCurrentStats(prev => ({
        activeBuses: prev.activeBuses + Math.floor(Math.random() * 10) - 5,
        liveUsers: prev.liveUsers + Math.floor(Math.random() * 20) - 10,
        routesCovered: prev.routesCovered + Math.floor(Math.random() * 2)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.30), rgba(0, 0, 0, 0.20)),
          url('data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
              <defs>
                <pattern id="bus-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                  <rect width="100" height="100" fill="none"/>
                  <path d="M20,20 L80,20 L80,70 L20,70 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                  <circle cx="30" cy="80" r="5" fill="rgba(255,255,255,0.1)"/>
                  <circle cx="70" cy="80" r="5" fill="rgba(255,255,255,0.1)"/>
                </pattern>
              </defs>
              <rect width="1000" height="1000" fill="url(#bus-pattern)"/>
            </svg>
          `)}'),
          linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f97316 100%)
        `
      }}
    >
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {t('common.appName')}
              <span className="block text-3xl md:text-4xl text-yellow-300 mt-2">
                {t('hero.title')}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <span className="bg-cyan-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">BMTC</span>
              <span className="bg-emerald-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">KSRTC</span>
              <span className="bg-amber-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">APSRTC</span>
              <span className="bg-violet-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">TNSTC</span>
              <span className="bg-rose-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">More...</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={onStartTracking}
                className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-black font-bold px-8 py-4 rounded-lg text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                {t('hero.startTracking')}
              </button>
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white hover:bg-gradient-to-r hover:from-white hover:to-gray-100 hover:text-purple-900 font-bold px-8 py-4 rounded-lg text-lg transition-all shadow-lg"
              >
                {t('hero.learnMore')}
              </button>
            </div>
            
            {/* Live Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-sm rounded-xl p-6 border border-cyan-300/30 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-center mb-3">
                  <MapPin className="h-8 w-8 text-cyan-300" />
                </div>
                <div className="text-3xl font-bold mb-2">{currentStats.activeBuses}</div>
                <div className="text-sm text-cyan-100">{t('stats.busesTracked')}</div>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-400/20 to-green-500/20 backdrop-blur-sm rounded-xl p-6 border border-emerald-300/30 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-center mb-3">
                  <Users className="h-8 w-8 text-emerald-300" />
                </div>
                <div className="text-3xl font-bold mb-2">{currentStats.liveUsers}</div>
                <div className="text-sm text-emerald-100">{t('stats.activeUsers')}</div>
              </div>
              
              <div className="bg-gradient-to-br from-violet-400/20 to-purple-500/20 backdrop-blur-sm rounded-xl p-6 border border-violet-300/30 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-center mb-3">
                  <Clock className="h-8 w-8 text-violet-300" />
                </div>
                <div className="text-3xl font-bold mb-2">{currentStats.routesCovered}</div>
                <div className="text-sm text-violet-100">{t('stats.routesCovered')}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Features Preview */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
          <div className="text-center">
            <div className="bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-cyan-300/40 shadow-lg">
              <MapPin className="h-8 w-8 text-cyan-200" />
            </div>
            <h3 className="font-semibold mb-2">{t('features.realTimeGPS')}</h3>
            <p className="text-sm text-cyan-100">{t('features.liveLocationUpdates')}</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-br from-emerald-400/30 to-green-500/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-emerald-300/40 shadow-lg">
              <Users className="h-8 w-8 text-emerald-200" />
            </div>
            <h3 className="font-semibold mb-2">{t('features.crowdDetection')}</h3>
            <p className="text-sm text-emerald-100">{t('features.aiPoweredAnalysis')}</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-br from-amber-400/30 to-yellow-500/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-amber-300/40 shadow-lg">
              <Clock className="h-8 w-8 text-amber-200" />
            </div>
            <h3 className="font-semibold mb-2">{t('features.smartSchedules')}</h3>
            <p className="text-sm text-amber-100">{t('features.accuratePredictions')}</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-br from-violet-400/30 to-purple-500/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-violet-300/40 shadow-lg">
              <Shield className="h-8 w-8 text-violet-200" />
            </div>
            <h3 className="font-semibold mb-2">{t('features.reliableData')}</h3>
            <p className="text-sm text-violet-100">{t('features.accuracy')}</p>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
