import React, { useState, useRef } from 'react';
import { ArrowLeft, Copy, Download, Share2, Instagram, MessageCircle, Users, ExternalLink, Check, Sparkles, Camera, Video, Mic, QrCode } from 'lucide-react';

const ShareUrlPage = () => {
  const [copied, setCopied] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(false);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  // Mock profile data
  const profileData = {
    displayName: 'Sarah Martinez',
    username: 'sarah_artiste',
    bio: 'Digital artist passionate about creating custom content 🎨 3 years of experience',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    url: 'https://www.request.cx/sarah_artiste'
  };

  // Warm gradient colors
  const warmGradient = 'linear-gradient(135deg, #FFD700 0%, #FF8C00 25%, #FF69B4 50%, #FF1493 75%, #8A2BE2 100%)';
  const accentColor = '#FF69B4';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const generateProfileCard = async () => {
    setDownloadingCard(true);
    
    // Simulate card generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real app, this would generate an actual image
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, 400, 600);
    gradient.addColorStop(0, '#FFD700');
    gradient.addColorStop(0.25, '#FF8C00');
    gradient.addColorStop(0.5, '#FF69B4');
    gradient.addColorStop(0.75, '#FF1493');
    gradient.addColorStop(1, '#8A2BE2');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 600);
    
    // Add dark overlay
    ctx.fillStyle = 'rgba(15, 15, 15, 0.8)';
    ctx.fillRect(0, 0, 400, 600);
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(profileData.displayName, 200, 300);
    
    ctx.font = '20px Arial';
    ctx.fillStyle = '#FF69B4';
    ctx.fillText('@' + profileData.username, 200, 340);
    
    ctx.font = '16px Arial';
    ctx.fillStyle = 'white';
    ctx.fillText('request.cx/' + profileData.username, 200, 380);
    
    // Download the image
    const link = document.createElement('a');
    link.download = `${profileData.username}-profile-card.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    setDownloadingCard(false);
  };

  const handleFinalize = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    alert('Setup complete! Redirecting to your creator dashboard...');
  };

  const shareOptions = [
    {
      icon: Instagram,
      title: 'Instagram Bio',
      description: 'Add your link to your Instagram bio',
      action: 'Add to Bio'
    },
    {
      icon: MessageCircle,
      title: 'TikTok Bio',
      description: 'Share with your TikTok followers',
      action: 'Add to Bio'
    },
    {
      icon: Users,
      title: 'Discord Server',
      description: 'Share in your Discord community',
      action: 'Share Link'
    },
    {
      icon: Share2,
      title: 'Other Platforms',
      description: 'Twitter, YouTube, Twitch, etc.',
      action: 'Share'
    }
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
          
          {/* Success Message */}
          <div className="text-center mb-8">
            <div 
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
              style={{
                background: warmGradient,
                boxShadow: `0 8px 30px ${accentColor}40`
              }}
            >
              <Check size={32} className="text-white" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-white">You're All </span>
              <span 
                style={{ 
                  background: warmGradient, 
                  WebkitBackgroundClip: 'text', 
                  backgroundClip: 'text', 
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Set!
              </span>
            </h2>
            <p className="text-gray-300 mb-2">
              Your creator page is ready to receive requests
            </p>
            <p className="text-sm text-gray-400">
              Share your link and start earning money from your creativity
            </p>
          </div>

          {/* URL Display & Copy */}
          <div 
            className="p-6 rounded-2xl mb-8 animate-fade-in"
            style={{
              background: `linear-gradient(135deg, ${accentColor}10, rgba(255, 255, 255, 0.05))`,
              backdropFilter: 'blur(20px)',
              border: `1px solid ${accentColor}30`,
              boxShadow: `0 8px 30px ${accentColor}20`
            }}
          >
            <h3 className="text-white font-semibold mb-4 text-center">Your Creator Page</h3>
            
            {/* URL */}
            <div 
              className="p-4 rounded-xl mb-4"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <div className="text-center">
                <div className="text-lg font-mono text-white mb-2 break-all">
                  {profileData.url}
                </div>
                <div className="text-sm text-gray-400">
                  This is your personal creator page URL
                </div>
              </div>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopyUrl}
              className={`w-full p-4 rounded-xl font-semibold transition-all duration-300 ${
                copied ? 'scale-105' : 'hover:scale-[1.02]'
              }`}
              style={{
                background: copied ? 'linear-gradient(135deg, #10B981, #059669)' : warmGradient,
                color: 'white',
                boxShadow: `0 4px 15px ${copied ? 'rgba(16, 185, 129, 0.4)' : accentColor + '40'}`
              }}
            >
              <div className="flex items-center justify-center space-x-2">
                {copied ? <Check size={20} /> : <Copy size={20} />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </div>
            </button>
          </div>

          {/* Profile Card Download */}
          <div 
            className="p-6 rounded-2xl mb-8"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <h3 className="text-white font-semibold mb-4 text-center">Share Your Profile</h3>
            
            {/* Profile Card Preview */}
            <div 
              className="relative mx-auto mb-4 rounded-2xl overflow-hidden"
              style={{
                width: '200px',
                height: '300px',
                background: warmGradient
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-70"></div>
              <div className="relative z-10 p-6 h-full flex flex-col justify-center items-center text-center">
                <img 
                  src={profileData.avatar} 
                  alt={profileData.displayName}
                  className="w-16 h-16 rounded-full object-cover mb-4"
                />
                <h4 className="text-white font-bold text-lg mb-2">{profileData.displayName}</h4>
                <p className="text-gray-300 text-sm mb-2">@{profileData.username}</p>
                <p className="text-xs text-gray-400 mb-4">request.cx/{profileData.username}</p>
                
                <div className="flex space-x-2 mb-4">
                  <Camera size={16} className="text-yellow-400" />
                  <Video size={16} className="text-pink-400" />
                  <Mic size={16} className="text-purple-400" />
                </div>
                
                <div className="text-xs text-gray-300">Custom Content Creator</div>
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={generateProfileCard}
              disabled={downloadingCard}
              className={`w-full p-4 rounded-xl font-semibold transition-all duration-300 ${
                !downloadingCard ? 'hover:scale-[1.02]' : 'cursor-not-allowed'
              }`}
              style={{
                background: !downloadingCard 
                  ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)' 
                  : 'rgba(255, 255, 255, 0.1)',
                color: !downloadingCard ? 'white' : 'rgba(255, 255, 255, 0.5)',
                backdropFilter: 'blur(10px)',
                boxShadow: !downloadingCard ? '0 4px 15px rgba(139, 92, 246, 0.4)' : 'none'
              }}
            >
              {downloadingCard ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating Card...
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Download size={20} />
                  <span>Download Profile Card</span>
                </div>
              )}
            </button>
            
            <p className="text-xs text-gray-400 text-center mt-3">
              Perfect for sharing on social media stories and posts
            </p>
          </div>

          {/* Share Suggestions */}
          <div 
            className="p-6 rounded-2xl mb-8"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <h3 className="text-white font-semibold mb-4 text-center">Start Getting Requests</h3>
            <p className="text-gray-300 text-sm text-center mb-6">
              Add your link to these platforms where your fans follow you
            </p>
            
            <div className="space-y-3">
              {shareOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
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
                          background: `${accentColor}20`,
                          border: `1px solid ${accentColor}40`
                        }}
                      >
                        <Icon size={20} style={{ color: accentColor }} />
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{option.title}</div>
                        <div className="text-gray-400 text-xs">{option.description}</div>
                      </div>
                    </div>
                    <button 
                      className="text-xs font-medium px-3 py-1 rounded-lg transition-all duration-300 hover:scale-105"
                      style={{
                        background: `${accentColor}20`,
                        color: accentColor,
                        border: `1px solid ${accentColor}40`
                      }}
                    >
                      {option.action}
                      <ExternalLink size={12} className="inline ml-1" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tips */}
          <div 
            className="p-4 rounded-xl mb-8"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 140, 0, 0.05))',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <h4 className="text-yellow-400 font-semibold text-sm mb-3 flex items-center">
              <Sparkles size={16} className="mr-2" />
              Pro Tips for Getting Started
            </h4>
            <ul className="text-xs text-gray-300 space-y-2">
              <li className="flex items-start">
                <span className="mr-2 text-yellow-400">•</span>
                Add your Request link to all your social media bios
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-yellow-400">•</span>
                Share your profile card in your stories to announce you're taking requests
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-yellow-400">•</span>
                Start with competitive pricing to build your first reviews
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-yellow-400">•</span>
                Respond quickly to requests to build a great reputation
              </li>
            </ul>
          </div>

          {/* Finalize Button */}
          <button
            onClick={handleFinalize}
            disabled={loading}
            className={`w-full p-5 rounded-xl font-semibold text-lg transition-all duration-300 mb-4 ${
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
                Setting Up Your Dashboard...
              </div>
            ) : (
              'Go to My Creator Dashboard'
            )}
          </button>

          <p className="text-center text-sm text-gray-400">
            You can always access these tools later in your dashboard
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
          height: 6px;
          background: ${warmGradient};
          filter: blur(8px);
          opacity: 0;
          border-radius: 3px;
          animation-timing-function: cubic-bezier(0.45, 0.05, 0.55, 0.95);
          animation-iteration-count: infinite;
        }

        .trail-1 {
          top: 25%;
          right: -120px;
          width: 400px;
          animation: trail-move 15s 0s infinite;
        }

        .trail-2 {
          top: 50%;
          right: -120px;
          width: 300px;
          animation: trail-move 18s 5s infinite;
        }

        .trail-3 {
          top: 75%;
          right: -120px;
          width: 350px;
          animation: trail-move 22s 10s infinite;
        }

        @keyframes trail-move {
          0% {
            right: -120px;
            width: 0;
            opacity: 0;
          }
          5% {
            opacity: 0.8;
            width: 80px;
          }
          15% {
            width: 300px;
          }
          85% {
            opacity: 0.8;
          }
          99% {
            opacity: 0.4;
          }
          100% {
            right: calc(100% + 120px);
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

export default ShareUrlPage;