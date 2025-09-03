import React, { useState, useEffect } from 'react';
import { Camera, Video, Mic, ArrowLeft, X, Check } from 'lucide-react';

const CreatorProfileMockup = () => {
  const [expandedButton, setExpandedButton] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fanName: '',
    description: '',
    quantity: 1,
    unitPrice: 0,
    email: ''
  });

  // Mock creator data with warm gradient colors
  const creator = {
    username: 'sarah_artiste',
    displayName: 'Sarah Martinez',
    bio: 'Digital artist passionate about creating custom content 🎨 3 years of experience',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    services: {
      photo: {
        icon: Camera,
        label: 'Photo',
        basePrice: 8,
        unit: 'photo',
        minUnits: 1,
        maxUnits: 20,
        templates: [
          { id: 1, title: 'Custom Portrait', description: 'Artistic portrait with your name', price: 12, quantity: 1 },
          { id: 2, title: 'Family Pack', description: 'Cartoon illustrations of your family', price: 25, quantity: 4 },
          { id: 3, title: 'Custom Logo', description: 'Professional logo for your business', price: 35, quantity: 3 }
        ]
      },
      video: {
        icon: Video,
        label: 'Video',
        basePrice: 5,
        unit: '15 seconds',
        minUnits: 1,
        maxUnits: 60,
        templates: [
          { id: 1, title: 'Personal Message', description: '30-second personalized video message', price: 15, quantity: 2 },
          { id: 2, title: 'Art Tutorial', description: 'Personalized mini drawing lesson', price: 45, quantity: 12 },
        ]
      },
      audio: {
        icon: Mic,
        label: 'Audio',
        basePrice: 3,
        unit: '15 seconds',
        minUnits: 1,
        maxUnits: 60,
        templates: [
          { id: 1, title: 'Guided Meditation', description: 'Personalized relaxation session', price: 20, quantity: 8 },
          { id: 2, title: 'Custom Song', description: 'Jingle with your name', price: 35, quantity: 16 }
        ]
      }
    }
  };

  // Warm gradient colors matching Request.cx
  const warmGradient = 'linear-gradient(135deg, #FFD700 0%, #FF8C00 25%, #FF69B4 50%, #FF1493 75%, #8A2BE2 100%)';
  const accentColor = '#FF69B4';

  const handleButtonClick = (serviceType) => {
    setExpandedButton(expandedButton === serviceType ? null : serviceType);
    setSelectedTemplate(null);
    setFormData({ fanName: '', description: '', quantity: 1, unitPrice: 0, email: '' });
  };

  const handleTemplateSelect = (template, serviceType) => {
    setSelectedTemplate(template);
    setFormData({
      fanName: '',
      description: template.description,
      quantity: template.quantity,
      unitPrice: template.price / template.quantity,
      email: ''
    });
  };

  const handleCustomRequest = (serviceType) => {
    const service = creator.services[serviceType];
    setSelectedTemplate('custom');
    setFormData({
      fanName: '',
      description: '',
      quantity: 1,
      unitPrice: service.basePrice,
      email: ''
    });
  };

  const handleQuantityChange = (value) => {
    const service = creator.services[expandedButton];
    const newQuantity = Math.max(service.minUnits, Math.min(service.maxUnits, value));
    setFormData({...formData, quantity: newQuantity});
  };

  const handlePriceChange = (value) => {
    const service = creator.services[expandedButton];
    const newPrice = Math.max(service.basePrice, value);
    setFormData({...formData, unitPrice: newPrice});
  };

  const getTotalPrice = () => {
    return formData.quantity * formData.unitPrice;
  };

  const isFormComplete = () => {
    return formData.fanName.trim() && formData.description.trim() && formData.quantity > 0 && formData.unitPrice > 0;
  };

  const handleSendRequest = () => {
    if (isFormComplete()) {
      setShowModal(true);
    }
  };

  const currentService = expandedButton ? creator.services[expandedButton] : null;

  return (
    <div className="min-h-screen relative" style={{ background: '#0f0f0f' }}>
      {/* Animated Color Trails */}
      <div className="color-trails">
        <div className="trail trail-1"></div>
        <div className="trail trail-2"></div>
        <div className="trail trail-3"></div>
      </div>

      {/* Header with URL */}
      <div className="sticky top-0 z-40" style={{ 
        background: 'rgba(15, 15, 15, 0.8)', 
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div className="max-w-sm mx-auto px-4 py-3">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <span>www.request.cx/</span>
            <span 
              className="font-medium" 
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
              {creator.username}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-sm mx-auto relative z-10">
        {/* Profile Header */}
        <div className={`transition-all duration-500 px-6 py-8 ${expandedButton ? 'scale-95 opacity-60 blur-sm' : 'scale-100 opacity-100'}`}>
          <div className="text-center">
            {/* Avatar with animated ring */}
            <div className="relative inline-block mb-6">
              {/* Outer ring with warm gradient */}
              <div 
                className="absolute rounded-full"
                style={{
                  width: '144px',
                  height: '144px',
                  background: warmGradient,
                  padding: '3px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  animation: 'ring-pulse 3s ease-in-out infinite, ring-rotate 8s linear infinite'
                }}
              >
                <div 
                  className="w-full h-full rounded-full" 
                  style={{ background: '#0f0f0f' }}
                ></div>
              </div>
              
              {/* Inner ring for depth */}
              <div 
                className="absolute rounded-full"
                style={{
                  width: '136px',
                  height: '136px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  backdropFilter: 'blur(10px)'
                }}
              >
              </div>
              
              {/* Avatar image */}
              <img 
                src={creator.avatar} 
                alt={creator.displayName}
                className="w-32 h-32 rounded-full object-cover relative z-10"
                style={{ 
                  filter: 'drop-shadow(0 4px 20px rgba(255, 105, 180, 0.3))',
                  animation: 'float 8s ease-in-out infinite'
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
                <Check size={14} className="text-white" />
              </div>
            </div>
            
            {/* Name with animated gradient */}
            <h1 
              className="text-3xl font-bold mb-4"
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
              {creator.displayName}
            </h1>
            
            {/* Bio */}
            <p className="text-gray-300 text-sm leading-relaxed">{creator.bio}</p>
          </div>
        </div>

        {/* Service Buttons */}
        <div className="px-6 space-y-4">
          {Object.entries(creator.services).map(([key, service]) => {
            const Icon = service.icon;
            const isExpanded = expandedButton === key;
            
            return (
              <div key={key} className={`transition-all duration-500 ${isExpanded ? 'scale-105' : 'scale-100'}`}>
                {/* Main Button */}
                <button
                  onClick={() => handleButtonClick(key)}
                  className={`w-full p-5 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                    isExpanded ? 'shadow-2xl' : 'hover:scale-[1.02]'
                  }`}
                  style={{
                    background: isExpanded 
                      ? `linear-gradient(135deg, ${accentColor}25, ${accentColor}30, ${accentColor}25)`
                      : 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isExpanded ? accentColor + '60' : 'rgba(255, 255, 255, 0.1)'}`,
                    boxShadow: isExpanded 
                      ? `0 8px 30px ${accentColor}40, 0 1px 0 rgba(255, 255, 255, 0.05) inset`
                      : '0 4px 20px rgba(0, 0, 0, 0.15), 0 1px 0 rgba(255, 255, 255, 0.05) inset'
                  }}
                >
                  {/* Animated border overlay */}
                  {isExpanded && (
                    <div 
                      className="absolute inset-0 rounded-2xl opacity-30"
                      style={{
                        background: `linear-gradient(90deg, ${accentColor}80, transparent, ${accentColor}80)`,
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 2s ease-in-out infinite'
                      }}
                    />
                  )}
                  
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-4">
                      <Icon 
                        size={28} 
                        className={`transition-colors duration-300 ${isExpanded ? 'text-white' : 'text-gray-300'}`} 
                        style={{ filter: isExpanded ? `drop-shadow(0 0 10px ${accentColor})` : 'none' }}
                      />
                      <div className="text-left">
                        <div className={`font-semibold text-lg ${isExpanded ? 'text-white' : 'text-gray-200'}`}>
                          {service.label}
                        </div>
                        <div className="text-sm text-gray-400">
                          Starting from {service.basePrice}€/{service.unit}
                        </div>
                      </div>
                    </div>
                    <div className={`transform transition-all duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ 
                          background: isExpanded ? warmGradient : 'rgba(255, 255, 255, 0.1)',
                          boxShadow: isExpanded ? `0 4px 15px ${accentColor}40` : 'none'
                        }}
                      >
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="mt-4 animate-fade-in">
                    {/* Templates */}
                    {service.templates.length > 0 && (
                      <div 
                        className="mb-4 p-4 rounded-xl"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Popular Templates</h3>
                        <div className="space-y-3">
                          {service.templates.map((template) => (
                            <button
                              key={template.id}
                              onClick={() => handleTemplateSelect(template, key)}
                              className={`w-full p-4 rounded-xl text-left transition-all duration-300 group relative overflow-hidden ${
                                selectedTemplate?.id === template.id ? 'scale-105' : 'hover:scale-[1.02]'
                              }`}
                              style={{
                                background: selectedTemplate?.id === template.id
                                  ? `linear-gradient(135deg, ${accentColor}20, ${accentColor}25)`
                                  : 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(10px)',
                                border: `1px solid ${selectedTemplate?.id === template.id ? accentColor + '60' : 'rgba(255, 255, 255, 0.1)'}`,
                                boxShadow: selectedTemplate?.id === template.id 
                                  ? `0 4px 20px ${accentColor}30` 
                                  : '0 2px 10px rgba(0, 0, 0, 0.1)'
                              }}
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="text-white font-medium text-sm mb-1">{template.title}</div>
                                  <div className="text-gray-400 text-xs mb-2">{template.description}</div>
                                  <div className="text-xs" style={{ color: accentColor }}>
                                    {template.quantity} {service.unit}{template.quantity > 1 ? 's' : ''}
                                  </div>
                                </div>
                                <div 
                                  className="font-bold text-lg ml-4"
                                  style={{ 
                                    background: warmGradient, 
                                    WebkitBackgroundClip: 'text', 
                                    backgroundClip: 'text', 
                                    color: 'transparent',
                                    WebkitTextFillColor: 'transparent'
                                  }}
                                >
                                  {template.price}€
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Custom Request */}
                    <div 
                      className="mb-4 p-4 rounded-xl"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <button
                        onClick={() => handleCustomRequest(key)}
                        className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                          selectedTemplate === 'custom' ? 'scale-105' : 'hover:scale-[1.02]'
                        }`}
                        style={{
                          background: selectedTemplate === 'custom'
                            ? 'linear-gradient(135deg, #FF8C00, #FF69B4)'
                            : 'rgba(255, 255, 255, 0.05)',
                          backdropFilter: 'blur(10px)',
                          border: `1px solid ${selectedTemplate === 'custom' ? '#FF8C00' : 'rgba(255, 255, 255, 0.1)'}`,
                          boxShadow: selectedTemplate === 'custom' ? '0 4px 20px rgba(255, 140, 0, 0.3)' : 'none'
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-white font-medium text-sm">Custom Request</div>
                            <div className="text-gray-400 text-xs">Personalized request</div>
                          </div>
                          <div 
                            className="font-bold"
                            style={{ 
                              background: 'linear-gradient(135deg, #FF8C00, #FF69B4)', 
                              WebkitBackgroundClip: 'text', 
                              backgroundClip: 'text', 
                              color: 'transparent',
                              WebkitTextFillColor: 'transparent'
                            }}
                          >
                            Custom
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Order Form */}
                {isExpanded && selectedTemplate && (
                  <div 
                    className="mt-4 p-6 rounded-xl animate-fade-in"
                    style={{
                      background: `linear-gradient(135deg, ${accentColor}10, rgba(255, 255, 255, 0.05))`,
                      backdropFilter: 'blur(20px)',
                      border: `1px solid ${accentColor}30`,
                      boxShadow: `0 8px 30px ${accentColor}20`
                    }}
                  >
                    <h3 className="text-white font-semibold mb-6 text-lg">Your order details</h3>
                    
                    <div className="space-y-5">
                      {/* Fan Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Your name</label>
                        <input
                          type="text"
                          value={formData.fanName}
                          onChange={(e) => setFormData({...formData, fanName: e.target.value})}
                          placeholder="Ex: Alex, Marie..."
                          className="w-full p-4 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                          style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                          }}
                          onFocus={(e) => e.target.style.borderColor = accentColor + '80'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          placeholder="Describe your request..."
                          className="w-full p-4 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300 h-24 resize-none"
                          style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                          }}
                          disabled={selectedTemplate !== 'custom'}
                          onFocus={(e) => e.target.style.borderColor = accentColor + '80'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                        />
                      </div>

                      {/* Quantity */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Number of {service.unit}{formData.quantity > 1 ? 's' : ''}
                        </label>
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleQuantityChange(formData.quantity - 1)}
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold transition-all duration-300 hover:scale-110"
                            style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              boxShadow: `0 4px 15px ${accentColor}20`
                            }}
                            disabled={selectedTemplate !== 'custom'}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={formData.quantity}
                            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                            className="flex-1 p-4 rounded-xl text-white text-center focus:outline-none transition-all duration-300 font-bold text-lg"
                            style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                            }}
                            disabled={selectedTemplate !== 'custom'}
                          />
                          <button
                            onClick={() => handleQuantityChange(formData.quantity + 1)}
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold transition-all duration-300 hover:scale-110"
                            style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              boxShadow: `0 4px 15px ${accentColor}20`
                            }}
                            disabled={selectedTemplate !== 'custom'}
                          >
                            +
                          </button>
                        </div>
                        <div className="text-xs text-gray-400 mt-2">
                          Min: {service.minUnits} - Max: {service.maxUnits}
                        </div>
                      </div>

                      {/* Price */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Price per {service.unit}</label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="number"
                            value={formData.unitPrice}
                            onChange={(e) => handlePriceChange(parseFloat(e.target.value) || 0)}
                            min={service.basePrice}
                            step="0.5"
                            className="flex-1 p-4 rounded-xl text-white focus:outline-none transition-all duration-300 font-bold text-lg"
                            style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                            }}
                            disabled={selectedTemplate !== 'custom'}
                          />
                          <span className="text-gray-300 font-bold text-lg">€</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-2">
                          Minimum: {service.basePrice}€ - You can pay more to support the creator
                        </div>
                      </div>

                      {/* Total Price */}
                      <div 
                        className="rounded-xl p-5 border-l-4"
                        style={{
                          background: `linear-gradient(135deg, ${accentColor}15, rgba(255, 255, 255, 0.05))`,
                          backdropFilter: 'blur(20px)',
                          borderLeftColor: accentColor,
                          boxShadow: `0 4px 20px ${accentColor}20`
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">Total price</span>
                          <span 
                            className="text-3xl font-bold"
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
                            {getTotalPrice()}€
                          </span>
                        </div>
                        <div className="text-sm text-gray-400 mt-1">
                          {formData.quantity} × {formData.unitPrice}€
                        </div>
                      </div>

                      {/* Send Request Button */}
                      <button
                        onClick={handleSendRequest}
                        disabled={!isFormComplete()}
                        className={`w-full p-5 rounded-xl font-semibold text-lg transition-all duration-300 ${
                          isFormComplete()
                            ? 'hover:scale-[1.02] active:scale-[0.98]'
                            : 'cursor-not-allowed opacity-50'
                        }`}
                        style={{
                          background: isFormComplete() ? warmGradient : 'rgba(255, 255, 255, 0.1)',
                          color: isFormComplete() ? 'white' : 'rgba(255, 255, 255, 0.5)',
                          backdropFilter: 'blur(10px)',
                          boxShadow: isFormComplete() 
                            ? `0 8px 30px ${accentColor}40, 0 1px 0 rgba(255, 255, 255, 0.1) inset`
                            : 'none',
                          textShadow: isFormComplete() ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'
                        }}
                      >
                        Send Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Email Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(20px)' }}>
          <div 
            className="max-w-md w-full rounded-2xl overflow-hidden animate-fade-in"
            style={{
              background: 'rgba(20, 20, 20, 0.9)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: `0 20px 60px ${accentColor}30`
            }}
          >
            {/* Header */}
            <div 
              className="p-6"
              style={{ background: warmGradient }}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-white font-bold text-xl">Finalize Order</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-white/80 hover:text-white transition-colors duration-300 p-2 rounded-full hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Email Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Your email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                  className="w-full p-4 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1) inset'
                  }}
                  onFocus={(e) => e.target.style.borderColor = accentColor + '80'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                />
                <div className="text-xs text-yellow-400 mt-2 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>Double-check your email! You'll receive notifications and content here.</span>
                </div>
              </div>

              {/* Order Summary */}
              <div 
                className="p-5 rounded-xl mb-6"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <h3 className="text-white font-semibold mb-4">Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Creator</span>
                    <span className="text-white font-medium">{creator.displayName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type</span>
                    <span className="text-white font-medium">{currentService?.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Quantity</span>
                    <span className="text-white font-medium">{formData.quantity} {currentService?.unit}{formData.quantity > 1 ? 's' : ''}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-semibold">Total</span>
                      <span 
                        className="text-xl font-bold"
                        style={{ 
                          background: warmGradient, 
                          WebkitBackgroundClip: 'text', 
                          backgroundClip: 'text', 
                          color: 'transparent',
                          WebkitTextFillColor: 'transparent'
                        }}
                      >
                        {getTotalPrice()}€
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secure Payment Info */}
              <div 
                className="p-4 rounded-xl mb-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.1), rgba(0, 191, 255, 0.05))',
                  border: '1px solid rgba(0, 191, 255, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <h4 className="text-cyan-400 font-semibold text-sm mb-3 flex items-center">
                  <span className="mr-2">🔒</span>
                  Secure Payment
                </h4>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-cyan-400">•</span>
                    Card authorization only (no immediate charge)
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-cyan-400">•</span>
                    Payment charged only if creator accepts your request
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-cyan-400">•</span>
                    Automatic refund if declined or no response
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-cyan-400">•</span>
                    No fees for cancellation
                  </li>
                </ul>
              </div>

              {/* Timeline */}
              <div 
                className="p-4 rounded-xl mb-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.1), rgba(255, 215, 0, 0.05))',
                  border: '1px solid rgba(255, 140, 0, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <h4 className="text-orange-400 font-semibold text-sm mb-3 flex items-center">
                  <span className="mr-2">⏱️</span>
                  Timeline
                </h4>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li className="flex items-start">
                    <span className="mr-2 text-orange-400">•</span>
                    Creator has 5 days to respond
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-orange-400">•</span>
                    Delivery within 12 hours after acceptance
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-orange-400">•</span>
                    Extension possible if requested
                  </li>
                </ul>
              </div>

              {/* Continue Button */}
              <button
                onClick={() => alert('Redirecting to Stripe Checkout...')}
                disabled={!formData.email}
                className={`w-full p-5 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  formData.email
                    ? 'hover:scale-[1.02] active:scale-[0.98]'
                    : 'cursor-not-allowed opacity-50'
                }`}
                style={{
                  background: formData.email 
                    ? 'linear-gradient(135deg, #10B981, #059669)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  color: formData.email ? 'white' : 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: formData.email 
                    ? '0 8px 30px rgba(16, 185, 129, 0.4), 0 1px 0 rgba(255, 255, 255, 0.1) inset'
                    : 'none',
                  textShadow: formData.email ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none'
                }}
              >
                Continue to Payment
              </button>
            </div>
          </div>
        </div>
      )}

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
          top: 45%;
          right: -120px;
          width: 300px;
          animation: trail-move 18s 5s infinite;
        }

        .trail-3 {
          top: 65%;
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

        @keyframes ring-rotate {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-3px) rotate(0.5deg);
          }
          50% {
            transform: translateY(-2px) rotate(-0.3deg);
          }
          75% {
            transform: translateY(-4px) rotate(0.2deg);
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

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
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
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CreatorProfileMockup;