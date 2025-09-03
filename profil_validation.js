import React, { useState } from 'react';
import { ArrowLeft, Check, Edit3, User, Sparkles, Camera, Video, Mic } from 'lucide-react';

const ProfileValidationPage = () => {
  const [loading, setLoading] = useState(false);

  // Mock profile data
  const profileData = {
    displayName: 'Sarah Martinez',
    username: 'sarah_artiste',
    bio: 'Digital artist passionate about creating custom content 🎨 3 years of experience',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  };

  // Warm gradient colors
  const warmGradient = 'linear-gradient(135deg, #FFD700 0%, #FF8C00 25%, #FF69B4 50%, #FF1493 75%, #8A2BE2 100%)';
  const accentColor = '#FF69B4';

  const handleValidate = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    // Navigate to share page
    alert('Profile validated! Redirecting to share page...');
  };

  const services = [
    { icon: Camera, label: 'Photos', color: '#FFD700' },
    { icon: Video, label: 'Videos', color: '#FF69B4' },
    { icon: Mic, label: 'Audio', color: '#8A2BE2' }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#0f0f0f' }}>
      {/* Animated Color Trails */}
      <div className="color-trails">
        <div className="trail trail-1"></div>
        <div className="trail trail-2"></div>
        <div className="trail trail-3"></div>
      </div>

      {/* Header */}
      <header className="relative z-20 p-4 sm:p-6">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button 
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ 
                background: warmGradient,
                boxShadow: `0 4px 15px ${accentColor}40`
              }}
            >
              <Sparkles size={20} className="text-white" />
            </div>
            <h1 
              className="text-2xl font-bold"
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
          </div>

          <div className="w-10" /> {/* Spacer */}
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 px-4 sm:px-6 pb-8">
        <div className="max-w-md mx-auto">
          
          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-white">Review Your </span>
              <span 
                style={{ 
                  background: warmGradient, 
                  WebkitBackgroundClip: 'text', 
                  backgroundClip: 'text', 
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Profile
              </span>
            </h2>
            <p className="text-gray-300">
              This is how your fans will see your profile
            </p>
          </div>

          {/* Profile Preview */}
          <div 
            className="p-6 rounded-2xl mb-8 animate-fade-in"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)'
            }}
          >
            {/* URL Preview */}
            <div 
              className="mb-6 p-3 rounded-xl text-center"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-sm text-gray-400 mb-1">Your page URL:</div>
              <div className="flex items-center justify-center space-x-1 text-sm">
                <span className="text-gray-300">www.request.cx/</span>
                <span 
                  className="font-bold"
                  style={{ 
                    background: warmGradient, 
                    WebkitBackgroundClip: 'text', 
                    backgroundClip: 'text', 
                    color: 'transparent',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {profileData.username}
                </span>
              </div>
            </div>

            {/* Avatar Section */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                {/* Animated ring */}
                <div 
                  className="absolute rounded-full"
                  style={{
                    width: '120px',
                    height: '120px',
                    background: warmGradient,
                    padding: '3px',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    animation: 'ring-pulse 3s ease-in-out infinite'
                  }}
                >
                  <div 
                    className="w-full h-full rounded-full" 
                    style={{ background: '#0f0f0f' }}
                  ></div>
                </div>
                
                {/* Avatar */}
                <img 
                  src={profileData.avatar} 
                  alt={profileData.displayName}
                  className="w-28 h-28 rounded-full object-cover relative z-10"
                  style={{ 
                    filter: 'drop-shadow(0 4px 15px rgba(255, 105, 180, 0.3))'
                  }}
                />
                
                {/* Verified badge */}
                <div 
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full border-2 flex items-center justify-center z-20"
                  style={{
                    background: warmGradient,
                    borderColor: '#0f0f0f',
                    boxShadow: '0 4px 15px rgba(255, 105, 180, 0.4)'
                  }}
                >
                  <Check size={16} className="text-white" />
                </div>
              </div>

              {/* Name */}
              <h3 
                className="text-2xl font-bold mt-4 mb-2"
                style={{ 
                  background: warmGradient, 
                  WebkitBackgroundClip: 'text', 
                  backgroundClip: 'text', 
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {profileData.displayName}
              </h3>
              
              {/* Bio */}
              <p className="text-gray-300 text-sm leading-relaxed">
                {profileData.bio}
              </p>
            </div>

            {/* Services Preview */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-400 text-center mb-4">
                Services you'll offer:
              </h4>
              
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl transition-all duration-300"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: `${service.color}20`,
                          border: `1px solid ${service.color}40`
                        }}
                      >
                        <Icon size={20} style={{ color: service.color }} />
                      </div>
                      <span className="text-white font-medium">{service.label}</span>
                    </div>
                    <span className="text-gray-400 text-sm">Custom pricing</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Edit Options */}
          <div 
            className="p-4 rounded-xl mb-8"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <h4 className="text-white font-medium mb-3">Want to make changes?</h4>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex items-center space-x-3">
                  <Edit3 size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-300">Edit display name</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-lg transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex items-center space-x-3">
                  <User size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-300">Change profile photo</span>
                </div>
              </button>
              <button className="w-full text-left p-3 rounded-lg transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex items-center space-x-3">
                  <Edit3 size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-300">Update bio</span>
                </div>
              </button>
            </div>
          </div>

          {/* Validation Button */}
          <button
            onClick={handleValidate}
            disabled={loading}
            className={`w-full p-5 rounded-xl font-semibold text-lg transition-all duration-300 ${
              !loading ? 'hover:scale-[1.02] active:scale-[0.98]' : 'cursor-not-allowed'
            }`}
            style={{
              background: !loading ? warmGradient : 'rgba(255, 255, 255, 0.1)',
              color: !loading ? 'white' : 'rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)',
              boxShadow: !loading 
                ? `0 8px 30px ${accentColor}40, 0 1px 0 rgba(255, 255, 255, 0.1) inset`
                : 'none',
              textShadow: !loading ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'
            }}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                Validating Profile...
              </div>
            ) : (
              'Looks Perfect! Continue'
            )}
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">
            You can always edit your profile later
          </p>
        </div>
      </div>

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
          height: 4px;
          background: ${warmGradient};
          filter: blur(6px);
          opacity: 0;
          border-radius: 2px;
          animation-timing-function: cubic-bezier(0.45, 0.05, 0.55, 0.95);
          animation-iteration-count: infinite;
        }

        .trail-1 {
          top: 25%;
          right: -100px;
          width: 300px;
          animation: trail-move 12s 0s infinite;
        }

        .trail-2 {
          top: 50%;
          right: -100px;
          width: 200px;
          animation: trail-move 15s 4s infinite;
        }

        .trail-3 {
          top: 75%;
          right: -100px;
          width: 250px;
          animation: trail-move 18s 8s infinite;
        }

        @keyframes trail-move {
          0% {
            right: -100px;
            width: 0;
            opacity: 0;
          }
          5% {
            opacity: 0.6;
            width: 60px;
          }
          15% {
            width: 200px;
          }
          85% {
            opacity: 0.6;
          }
          99% {
            opacity: 0.3;
          }
          100% {
            right: calc(100% + 100px);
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

        @keyframes ring-pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.05);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ProfileValidationPage;