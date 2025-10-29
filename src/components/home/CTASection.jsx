import React from 'react';
import { ArrowRight, Smartphone, Rocket, CheckCircle, TrendingUp } from 'lucide-react';


const CTASection = () => {

  const handleStartSelling = () => {
    // Redirect to signup/seller page
    alert('Redirecting to seller registration...');
    // In real app: navigate('/signup?type=seller')
  };

  const handleDownloadApp = () => {
    alert('Download app feature - Add your app store links here');
    // In real app: window.open('https://apps.apple.com/your-app', '_blank')
  };

  const handleClaimOffer = () => {
    alert('Claiming special offer - Connect to your backend API');
    // In real app: navigate('/signup?promo=launch-offer')
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* ... existing background code ... */}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ... existing content ... */}
          
          {/* Update buttons with onClick handlers */}
          <button 
            onClick={handleStartSelling}
            className="group bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center space-x-2"
          >
            <span>Start Selling Now</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={handleDownloadApp}
            className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Smartphone className="h-5 w-5" />
            <span>Download App</span>
          </button>

          {/* ... in the card section ... */}
          <button 
            onClick={handleClaimOffer}
            className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg"
          >
            Claim Your Offer
          </button>
        </div>
      </div>
    </section>
  );

  const benefits = [
    "No setup fees or hidden charges",
    "24/7 customer support",
    "Secure payment processing",
    "AI-powered market insights",
    "Global marketplace access",
    "Quality guarantee on all products"
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-blue-600 to-purple-700">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl animate-pulse animation-delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>
        </div>
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="text-white space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <Rocket className="h-4 w-4" />
              <span className="text-sm font-medium">Start Your Journey Today</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Ready to Transform Your
              <span className="block text-green-300">Farm Business?</span>
            </h2>

            <p className="text-xl text-green-100 leading-relaxed">
              Join thousands of successful farmers and buyers who are growing their 
              profits and making smarter agricultural decisions with CropConnect.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-green-50">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center space-x-2">
                <span>Start Selling Now</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Smartphone className="h-5 w-5" />
                <span>Download App</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold">25,000+</div>
                <div className="text-green-200 text-sm">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold">$2.5B+</div>
                <div className="text-green-200 text-sm">Trade Volume</div>
              </div>
              <div>
                <div className="text-3xl font-bold">4.9/5</div>
                <div className="text-green-200 text-sm">User Rating</div>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Card */}
          <div className="relative">
            {/* Floating Cards */}
            <div className="relative">
              
              {/* Main Card */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl mb-4">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Special Launch Offer
                  </h3>
                  <p className="text-gray-600">
                    Get 3 months free premium features
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Zero Commission</span>
                    <span className="text-green-600 font-bold">First 100 Sales</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Premium Analytics</span>
                    <span className="text-blue-600 font-bold">3 Months Free</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 font-medium">Priority Support</span>
                    <span className="text-purple-600 font-bold">Included</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg">
                  Claim Your Offer
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Limited time offer. Terms and conditions apply.
                </p>
              </div>

              {/* Floating Badge 1 */}
              <div className="hidden lg:block absolute -top-6 -right-6 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-bounce">
                🎉 Limited Offer!
              </div>

              {/* Floating Badge 2 */}
              <div className="hidden lg:block absolute -bottom-6 -left-6 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                ✨ No Credit Card Required
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { value: '500K+', label: 'Successful Transactions' },
            { value: '180+', label: 'Countries Worldwide' },
            { value: '99.9%', label: 'Uptime Guarantee' },
            { value: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-green-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default CTASection;