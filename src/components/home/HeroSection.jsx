import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, TrendingUp, Shield, Globe } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Connect Farmers with Global Markets",
      subtitle: "Direct trade platform revolutionizing agriculture commerce worldwide",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=700&fit=crop&q=80",
      cta: "Start Trading",
      features: ["Direct Farm-to-Market", "Global Reach", "Secure Payments"]
    },
    {
      title: "AI-Powered Price Intelligence",
      subtitle: "Make data-driven decisions with machine learning market predictions",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1200&h=700&fit=crop&q=80",
      cta: "View Analytics",
      features: ["Smart Pricing", "Market Trends", "Profit Optimization"]
    },
    {
      title: "Quality Assured Marketplace",
      subtitle: "Verified sellers and guaranteed quality for premium agricultural products",
      image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&h=700&fit=crop&q=80",
      cta: "Browse Products",
      features: ["Quality Verified", "Trusted Sellers", "Secure Trading"]
    }
  ];

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section className="relative overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(34, 197, 94, 0.8) 0%, rgba(59, 130, 246, 0.6) 100%), url(${currentSlideData.image})`
          }}
        />
        {/* Animated overlay patterns */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-40 right-32 w-24 h-24 bg-green-300 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 right-20 w-16 h-16 bg-blue-300 rounded-full animate-ping"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[600px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Text Content */}
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  <span className="block opacity-0 animate-fade-in-up">{currentSlideData.title.split(' ').slice(0, 2).join(' ')}</span>
                  <span className="block text-green-300 opacity-0 animate-fade-in-up animation-delay-200">
                    {currentSlideData.title.split(' ').slice(2).join(' ')}
                  </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-green-100 max-w-2xl opacity-0 animate-fade-in-up animation-delay-400">
                  {currentSlideData.subtitle}
                </p>
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 opacity-0 animate-fade-in-up animation-delay-600">
                {currentSlideData.features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {feature}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up animation-delay-800">
                <button className="group bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center">
                  {currentSlideData.cta}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6 pt-8 opacity-0 animate-fade-in-up animation-delay-1000">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold">25K+</div>
                  <div className="text-green-200 text-sm">Active Farmers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold">$2.5B</div>
                  <div className="text-green-200 text-sm">Trade Volume</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold">180+</div>
                  <div className="text-green-200 text-sm">Countries</div>
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Elements */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Floating Cards */}
                <div className="absolute -top-10 -right-10 bg-white rounded-2xl p-6 shadow-2xl opacity-0 animate-float animation-delay-1200 max-w-sm">
                  <div className="flex items-center space-x-3 mb-3">
                    <TrendingUp className="h-8 w-8 text-green-600" />
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Price Alert</div>
                      <div className="text-sm text-gray-500">Tomato prices up 15%</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">$3.50/kg</div>
                </div>

                <div className="absolute top-32 -left-20 bg-white rounded-2xl p-6 shadow-2xl opacity-0 animate-float animation-delay-1400 max-w-xs">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Quality Verified</div>
                      <div className="text-sm text-gray-500">Premium Grade A</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex space-x-1">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      ))}
                    </div>
                    <span className="ml-2 text-sm font-medium">5.0 Rating</span>
                  </div>
                </div>

                <div className="absolute bottom-10 right-0 bg-white rounded-2xl p-6 shadow-2xl opacity-0 animate-float animation-delay-1600 max-w-sm">
                  <div className="flex items-center space-x-3 mb-3">
                    <Globe className="h-8 w-8 text-purple-600" />
                    <div>
                      <div className="text-lg font-semibold text-gray-900">Global Reach</div>
                      <div className="text-sm text-gray-500">Worldwide shipping</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-700">Connected to 180+ countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125 shadow-lg' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 1s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-1200 {
          animation-delay: 1.2s;
        }

        .animation-delay-1400 {
          animation-delay: 1.4s;
        }

        .animation-delay-1600 {
          animation-delay: 1.6s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;