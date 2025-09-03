import React, { useState, useEffect } from 'react';
import { User, Settings, Share2, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % 3);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Warm gradient colors from Request.cx
  const warmGradient = 'linear-gradient(135deg, #FFD700 0%, #FF8C00 25%, #FF69B4 50%, #FF1493 75%, #8A2BE2 100%)';
  const accentColor = '#FF69B4';

  const steps = [
    {
      icon: User,
      title: 'Create Profile',
      description: 'Set up your creator page in minutes'
    },
    {
      icon: Settings,
      title: 'Set Your Prices',
      description: 'Choose what you create and your rates'
    },
    {
      icon: Share2,
      title: 'Start Earning',
      description: 'Share your link and receive requests'
    }
  ];

  return (
    <div className="h-screen w-full overflow-hidden relative flex flex-col" style={{ background: '#0f0f0f' }}>
      {/* Animated Color Trails */}
      <div className="color-trails">
        <div className="trail trail-1"></div>
        <div className="trail trail-2"></div>
        <div className="trail trail-3"></div>
      </div>

      {/* Header */}
      <header className="relative z-20 p-4 sm:p-6 flex justify-center">
        <h1 
          className="text-4xl sm:text-5xl font-bold"
          style={{ 
            background: warmGradient, 
            WebkitBackgroundClip: 'text', 
            backgroundClip: 'text', 
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 3s ease infinite'
          }}
        >
          Request
        </h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
            <span className="text-white">Turn Your </span>
            <span 
              style={{ 
                background: warmGradient, 
                WebkitBackgroundClip: 'text', 
                backgroundClip: 'text', 
                color: 'transparent',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Creativity
            </span>
            <br />
            <span className="text-white">Into </span>
            <span 
              style={{ 
                background: warmGradient, 
                WebkitBackgroundClip: 'text', 
                backgroundClip: 'text', 
                color: 'transparent',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Income
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Create custom content for your fans and get paid instantly
          </p>
        </div>

        {/* Steps with Vertical Dynamic Line */}
        <div className="relative w-full max-w-md mx-auto mb-12 sm:mb-16">
          {/* Vertical Dynamic Progress Line with Right Angles */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 z-0">
            {/* Background path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 400" preserveAspectRatio="none">
              <path
                d="M 50 20 L 50 80 L 25 80 L 25 120 L 50 120 L 50 180 L 75 180 L 75 220 L 50 220 L 50 280"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="4"
                fill="none"
              />
            </svg>
            
            {/* Animated gradient path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFD700" />
                  <stop offset="25%" stopColor="#FF8C00" />
                  <stop offset="50%" stopColor="#FF69B4" />
                  <stop offset="75%" stopColor="#FF1493" />
                  <stop offset="100%" stopColor="#8A2BE2" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 50 20 L 50 80 L 25 80 L 25 120 L 50 120 L 50 180 L 75 180 L 75 220 L 50 220 L 50 280"
                stroke="url(#pathGradient)"
                strokeWidth="4"
                fill="none"
                filter="url(#glow)"
                className="transition-all duration-1000 ease-in-out"
                style={{
                  strokeDasharray: '1000',
                  strokeDashoffset: `${1000 - (((currentStep + 1) / 3) * 1000)}`,
                  opacity: 0.9
                }}
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="relative z-10 space-y-16 sm:space-y-20">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isPassed = index < currentStep;
              
              return (
                <div 
                  key={index}
                  className={`flex items-center transition-all duration-500 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } ${isActive ? 'scale-105' : 'scale-100'}`}
                >
                  {/* Step Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'} transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    <h3 
                      className={`font-bold mb-2 ${isActive ? 'text-xl' : 'text-lg'}`}
                      style={{ 
                        color: isActive ? 'white' : '#d1d5db'
                      }}
                    >
                      {step.title}
                    </h3>
                    <p 
                      className={`text-sm leading-relaxed max-w-xs ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'} ${
                        isActive ? 'text-gray-300' : 'text-gray-400'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Step Icon */}
                  <div 
                    className={`w-16 h-16 rounded-full flex items-center justify-center relative transition-all duration-500 flex-shrink-0 ${
                      isActive ? 'animate-pulse' : ''
                    }`}
                    style={{
                      background: isActive || isPassed 
                        ? warmGradient 
                        : 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: `2px solid ${isActive ? accentColor : 'rgba(255, 255, 255, 0.2)'}`,
                      boxShadow: isActive 
                        ? `0 0 30px ${accentColor}60, 0 8px 30px ${accentColor}40` 
                        : '0 4px 15px rgba(0, 0, 0, 0.3)'
                    }}
                  >
                    <Icon 
                      size={24} 
                      className={`${isActive || isPassed ? 'text-white' : 'text-gray-400'}`} 
                    />
                    
                    {/* Step number */}
                    <div 
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background: isActive || isPassed ? warmGradient : 'rgba(255, 255, 255, 0.2)',
                        color: 'white'
                      }}
                    >
                      {index + 1}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 w-full max-w-md">
          <button 
            className="w-full sm:flex-1 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: warmGradient,
              color: 'white',
              boxShadow: `0 8px 30px ${accentColor}50`,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div className="flex items-center justify-center space-x-2">
              <span>S'inscrire</span>
              <ArrowRight size={20} />
            </div>
          </button>
          
          <button 
            className="w-full sm:flex-1 px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}
          >
            Se connecter
          </button>
        </div>
      </div>

      {/* Footer Stats */}
      <footer className="relative z-10 p-4 sm:p-6 text-center">
        <div className="flex justify-center space-x-8 sm:space-x-12 text-sm">
          <div>
            <div 
              className="font-bold text-lg sm:text-xl"
              style={{ 
                background: warmGradient, 
                WebkitBackgroundClip: 'text', 
                backgroundClip: 'text', 
                color: 'transparent',
                WebkitTextFillColor: 'transparent'
              }}
            >
              10K+
            </div>
            <div className="text-gray-400 text-xs">Créateurs</div>
          </div>
          <div>
            <div 
              className="font-bold text-lg sm:text-xl"
              style={{ 
                background: warmGradient, 
                WebkitBackgroundClip: 'text', 
                backgroundClip: 'text', 
                color: 'transparent',
                WebkitTextFillColor: 'transparent'
              }}
            >
              500K+
            </div>
            <div className="text-gray-400 text-xs">Commandes</div>
          </div>
          <div>
            <div 
              className="font-bold text-lg sm:text-xl"
              style={{ 
                background: warmGradient, 
                WebkitBackgroundClip: 'text', 
                backgroundClip: 'text', 
                color: 'transparent',
                WebkitTextFillColor: 'transparent'
              }}
            >
              €2M+
            </div>
            <div className="text-gray-400 text-xs">Versés</div>
          </div>
        </div>
      </footer>

      {/* CSS Animations */}
      <style jsx>{`
        .color-trails {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .trail {
          position: absolute;
          height: 6px;
          background: ${warmGradient};
          filter: blur(8px);
          opacity: 0;
          border-radius: 3px;
          animation-timing-function: cubic-bezier(0.45, 0.05, 0.55, 0.95);
          animation-iteration-count: infinite;
        }

        .trail-1 {
          top: 20%;
          right: -150px;
          width: 400px;
          animation: trail-move 18s 0s infinite;
        }

        .trail-2 {
          top: 50%;
          right: -150px;
          width: 300px;
          animation: trail-move 22s 6s infinite;
        }

        .trail-3 {
          top: 80%;
          right: -150px;
          width: 350px;
          animation: trail-move 26s 12s infinite;
        }

        @keyframes trail-move {
          0% {
            right: -150px;
            width: 0;
            opacity: 0;
          }
          5% {
            opacity: 0.7;
            width: 100px;
          }
          15% {
            width: 350px;
          }
          85% {
            opacity: 0.7;
          }
          99% {
            opacity: 0.3;
          }
          100% {
            right: calc(100% + 150px);
            opacity: 0;
          }
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          .trail {
            height: 4px;
            filter: blur(6px);
          }
          
          .trail-1, .trail-2, .trail-3 {
            width: 250px;
          }
        }

        /* Ensure no scroll */
        html, body {
          overflow: hidden;
          height: 100vh;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;