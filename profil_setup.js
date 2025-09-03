import React, { useState, useRef } from 'react';
import { ArrowLeft, Camera, User, FileText, Sparkles, Check, AlertCircle, Upload } from 'lucide-react';

const ProfileSetupPage = () => {
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    avatar: null
  });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: required fields, 2: optional fields
  const fileInputRef = useRef(null);

  // Warm gradient colors
  const warmGradient = 'linear-gradient(135deg, #FFD700 0%, #FF8C00 25%, #FF69B4 50%, #FF1493 75%, #8A2BE2 100%)';
  const accentColor = '#FF69B4';

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'displayName':
        if (!value) {
          newErrors.displayName = 'Display name is required';
        } else if (value.length < 2) {
          newErrors.displayName = 'Display name must be at least 2 characters';
        } else if (value.length > 50) {
          newErrors.displayName = 'Display name must be less than 50 characters';
        } else {
          delete newErrors.displayName;
        }
        break;

      case 'bio':
        if (value.length > 300) {
          newErrors.bio = 'Bio must be less than 300 characters';
        } else {
          delete newErrors.bio;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors({ ...errors, avatar: 'Image must be less than 5MB' });
        return;
      }

      if (!file.type.startsWith('image/')) {
        setErrors({ ...errors, avatar: 'Please select an image file' });
        return;
      }

      setFormData({ ...formData, avatar: file });
      setErrors({ ...errors, avatar: undefined });

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    validateField('displayName', formData.displayName);
    
    if (!errors.displayName && formData.displayName) {
      setStep(2);
    }
  };

  const handleComplete = async () => {
    // Final validation
    validateField('displayName', formData.displayName);
    validateField('bio', formData.bio);

    if (!errors.displayName && formData.displayName) {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLoading(false);
      // Navigate to validation page
      alert('Profile created! Redirecting to validation...');
    }
  };

  const isStep1Valid = formData.displayName && !errors.displayName;
  const isStep2Valid = !errors.bio;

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
            onClick={() => step === 1 ? null : setStep(1)}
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

          {/* Step indicator */}
          <div className="flex items-center space-x-2">
            <div 
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{ background: warmGradient }}
            />
            <div 
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{ background: step === 2 ? warmGradient : 'rgba(255, 255, 255, 0.3)' }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 px-4 sm:px-6 pb-8">
        <div className="max-w-md mx-auto">
          
          {/* Progress Bar */}
          <div className="mb-8">
            <div 
              className="h-1 rounded-full"
              style={{ background: 'rgba(255, 255, 255, 0.1)' }}
            >
              <div 
                className="h-1 rounded-full transition-all duration-500"
                style={{ 
                  background: warmGradient,
                  width: step === 1 ? '50%' : '100%'
                }}
              />
            </div>
          </div>

          {/* Step 1: Required Fields */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  <span className="text-white">Setup Your </span>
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
                  Tell us about yourself to get started
                </p>
              </div>

              <div className="space-y-6">
                {/* Display Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Display Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleChange}
                      placeholder="Your creator name"
                      className={`w-full p-4 pl-12 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300 ${
                        errors.displayName ? 'border-red-500' : 'focus:border-opacity-80'
                      }`}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: `1px solid ${errors.displayName ? '#EF4444' : 'rgba(255, 255, 255, 0.2)'}`,
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                      }}
                      onFocus={(e) => {
                        if (!errors.displayName) {
                          e.target.style.borderColor = accentColor + '80';
                        }
                      }}
                      onBlur={(e) => {
                        if (!errors.displayName) {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        }
                      }}
                    />
                    <User size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    {formData.displayName && !errors.displayName && (
                      <Check size={20} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500" />
                    )}
                  </div>
                  {errors.displayName && (
                    <p className="flex items-center text-sm text-red-400 mt-2">
                      <AlertCircle size={16} className="mr-1" />
                      {errors.displayName}
                    </p>
                  )}
                  <p className="text-sm text-gray-400 mt-2">
                    This is how fans will see your name
                  </p>
                </div>

                {/* Preview */}
                {formData.displayName && !errors.displayName && (
                  <div 
                    className="p-4 rounded-xl animate-fade-in"
                    style={{
                      background: `linear-gradient(135deg, ${accentColor}10, rgba(255, 255, 255, 0.05))`,
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${accentColor}30`
                    }}
                  >
                    <p className="text-sm text-gray-400 mb-2">Preview:</p>
                    <p className="text-white font-semibold">
                      www.request.cx/username → {formData.displayName}
                    </p>
                  </div>
                )}

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  disabled={!isStep1Valid || loading}
                  className={`w-full p-5 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    isStep1Valid && !loading
                      ? 'hover:scale-[1.02] active:scale-[0.98]'
                      : 'cursor-not-allowed opacity-50'
                  }`}
                  style={{
                    background: isStep1Valid && !loading ? warmGradient : 'rgba(255, 255, 255, 0.1)',
                    color: isStep1Valid && !loading ? 'white' : 'rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: isStep1Valid && !loading 
                      ? `0 8px 30px ${accentColor}40, 0 1px 0 rgba(255, 255, 255, 0.1) inset`
                      : 'none',
                    textShadow: isStep1Valid && !loading ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'
                  }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Optional Fields */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  <span className="text-white">Customize Your </span>
                  <span 
                    style={{ 
                      background: warmGradient, 
                      WebkitBackgroundClip: 'text', 
                      backgroundClip: 'text', 
                      color: 'transparent',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    Look
                  </span>
                </h2>
                <p className="text-gray-300">
                  Add your photo and bio to make your profile shine (optional)
                </p>
              </div>

              <div className="space-y-6">
                {/* Avatar Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-4">
                    Profile Picture
                  </label>
                  
                  <div className="flex flex-col items-center">
                    {/* Avatar Preview */}
                    <div 
                      className="w-24 h-24 rounded-xl mb-4 relative group cursor-pointer overflow-hidden"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        background: avatarPreview 
                          ? `url(${avatarPreview}) center/cover` 
                          : 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}
                    >
                      {!avatarPreview && (
                        <div className="flex flex-col items-center justify-center h-full">
                          <Camera size={24} className="text-gray-400 mb-2" />
                          <span className="text-xs text-gray-400">Add Photo</span>
                        </div>
                      )}
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Upload size={20} className="text-white" />
                      </div>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="text-sm font-medium transition-colors duration-300 hover:text-white"
                      style={{ color: accentColor }}
                    >
                      {avatarPreview ? 'Change Photo' : 'Upload Photo'}
                    </button>

                    {errors.avatar && (
                      <p className="flex items-center text-sm text-red-400 mt-2">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.avatar}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bio Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Bio
                  </label>
                  <div className="relative">
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Tell your fans about yourself and what you create..."
                      className={`w-full p-4 pl-12 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300 h-32 resize-none ${
                        errors.bio ? 'border-red-500' : 'focus:border-opacity-80'
                      }`}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: `1px solid ${errors.bio ? '#EF4444' : 'rgba(255, 255, 255, 0.2)'}`,
                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                      }}
                      onFocus={(e) => {
                        if (!errors.bio) {
                          e.target.style.borderColor = accentColor + '80';
                        }
                      }}
                      onBlur={(e) => {
                        if (!errors.bio) {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                        }
                      }}
                    />
                    <FileText size={20} className="absolute left-4 top-4 text-gray-400" />
                  </div>
                  
                  <div className="flex justify-between items-center mt-2">
                    {errors.bio ? (
                      <p className="flex items-center text-sm text-red-400">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.bio}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-400">
                        Help fans understand what you create
                      </p>
                    )}
                    <span className="text-sm text-gray-400">
                      {formData.bio.length}/300
                    </span>
                  </div>
                </div>

                {/* Profile Preview */}
                <div 
                  className="p-6 rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}10, rgba(255, 255, 255, 0.05))`,
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${accentColor}30`
                  }}
                >
                  <h4 className="text-sm font-medium text-gray-400 mb-4">Profile Preview:</h4>
                  <div className="flex items-start space-x-4">
                    <div 
                      className="w-16 h-16 rounded-xl flex-shrink-0"
                      style={{
                        background: avatarPreview 
                          ? `url(${avatarPreview}) center/cover` 
                          : 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}
                    >
                      {!avatarPreview && (
                        <div className="flex items-center justify-center h-full">
                          <User size={20} className="text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {formData.displayName}
                      </h3>
                      {formData.bio ? (
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {formData.bio}
                        </p>
                      ) : (
                        <p className="text-gray-500 text-sm italic">
                          No bio added yet
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 p-4 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      color: 'white'
                    }}
                  >
                    Back
                  </button>

                  <button
                    onClick={handleComplete}
                    disabled={!isStep2Valid || loading}
                    className={`flex-1 p-4 rounded-xl font-semibold transition-all duration-300 ${
                      isStep2Valid && !loading
                        ? 'hover:scale-[1.02] active:scale-[0.98]'
                        : 'cursor-not-allowed opacity-50'
                    }`}
                    style={{
                      background: isStep2Valid && !loading ? warmGradient : 'rgba(255, 255, 255, 0.1)',
                      color: isStep2Valid && !loading ? 'white' : 'rgba(255, 255, 255, 0.5)',
                      backdropFilter: 'blur(10px)',
                      boxShadow: isStep2Valid && !loading 
                        ? `0 8px 30px ${accentColor}40, 0 1px 0 rgba(255, 255, 255, 0.1) inset`
                        : 'none',
                      textShadow: isStep2Valid && !loading ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'
                    }}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Creating...
                      </div>
                    ) : (
                      'Complete Setup'
                    )}
                  </button>
                </div>

                {/* Skip Option */}
                <div className="text-center">
                  <button
                    onClick={handleComplete}
                    className="text-sm font-medium transition-colors duration-300 hover:text-white"
                    style={{ color: accentColor }}
                  >
                    Skip for now
                  </button>
                </div>
              </div>
            </div>
          )}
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

export default ProfileSetupPage;