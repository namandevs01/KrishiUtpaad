import React, { useState, useEffect } from 'react';
import { Users, Globe, TrendingUp, Shield, Truck, Award, DollarSign, Leaf } from 'lucide-react';

const StatsSection = () => {
  const [counters, setCounters] = useState({});
  
  const stats = [
    { 
      icon: Users, 
      value: 25000, 
      label: "Active Farmers", 
      suffix: "+", 
      color: "text-blue-600", 
      bgColor: "bg-blue-100",
      description: "Verified farmers worldwide"
    },
    { 
      icon: Globe, 
      value: 180, 
      label: "Countries Served", 
      suffix: "+", 
      color: "text-green-600", 
      bgColor: "bg-green-100",
      description: "Global marketplace reach"
    },
    { 
      icon: TrendingUp, 
      value: 2.5, 
      label: "Trade Volume", 
      suffix: "B+", 
      prefix: "$", 
      color: "text-purple-600", 
      bgColor: "bg-purple-100",
      description: "Total trade processed"
    },
    { 
      icon: Shield, 
      value: 99.9, 
      label: "Success Rate", 
      suffix: "%", 
      color: "text-emerald-600", 
      bgColor: "bg-emerald-100",
      description: "Transaction reliability"
    },
    { 
      icon: Truck, 
      value: 500000, 
      label: "Orders Delivered", 
      suffix: "+", 
      color: "text-orange-600", 
      bgColor: "bg-orange-100",
      description: "Successfully completed"
    },
    { 
      icon: Award, 
      value: 4.8, 
      label: "Average Rating", 
      suffix: "/5", 
      color: "text-yellow-600", 
      bgColor: "bg-yellow-100",
      description: "Customer satisfaction"
    },
    { 
      icon: DollarSign, 
      value: 150, 
      label: "Avg. Farmer Income", 
      suffix: "M+", 
      prefix: "$", 
      color: "text-indigo-600", 
      bgColor: "bg-indigo-100",
      description: "Annual increase"
    },
    { 
      icon: Leaf, 
      value: 85, 
      label: "Organic Products", 
      suffix: "%", 
      color: "text-teal-600", 
      bgColor: "bg-teal-100",
      description: "Certified organic"
    }
  ];

  // Counter animation effect
  useEffect(() => {
    const animateCounters = () => {
      stats.forEach((stat, index) => {
        let current = 0;
        const target = stat.value;
        const increment = target / 100;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters(prev => ({
            ...prev,
            [index]: current
          }));
        }, 20 + index * 5);
      });
    };

    // Trigger animation after component mounts
    const timeout = setTimeout(animateCounters, 500);
    return () => clearTimeout(timeout);
  }, []);

  const formatValue = (value, stat) => {
    const current = counters[stats.indexOf(stat)] || 0;
    if (stat.label.includes("Trade Volume") || stat.label.includes("Avg. Farmer Income")) {
      return current.toFixed(1);
    }
    if (stat.label.includes("Average Rating")) {
      return current.toFixed(1);
    }
    return Math.floor(current).toLocaleString();
  };

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-green-500 rounded-full"></div>
        <div className="absolute bottom-20 right-32 w-24 h-24 bg-blue-500 rounded-full"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-purple-500 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Farmers Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join thousands of successful farmers and buyers who trust our platform 
            for secure, profitable agricultural trade
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="group text-center p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.bgColor} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`h-8 w-8 ${stat.color}`} />
                </div>

                {/* Value */}
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.prefix && <span className={stat.color}>{stat.prefix}</span>}
                  <span className="counter-value">
                    {formatValue(stat.value, stat)}
                  </span>
                  {stat.suffix && <span className={stat.color}>{stat.suffix}</span>}
                </div>

                {/* Label */}
                <div className="text-lg font-semibold text-gray-800 mb-1">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-sm text-gray-500">
                  {stat.description}
                </div>

                {/* Animated bar */}
                <div className="mt-4 w-full bg-gray-200 rounded-full h-1">
                  <div 
                    className={`h-1 rounded-full ${stat.color.replace('text-', 'bg-')} transition-all duration-1000 ease-out`}
                    style={{ 
                      width: `${Math.min(100, (counters[index] || 0) / stat.value * 100)}%` 
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Section with Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Quality</h3>
            <p className="text-gray-600 text-sm">All products undergo rigorous quality checks</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-100">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Growing Network</h3>
            <p className="text-gray-600 text-sm">Expanding reach with new farmers joining daily</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Award Winning</h3>
            <p className="text-gray-600 text-sm">Recognized as the leading agritech platform</p>
          </div>
        </div>

        {/* Real-time Activity Feed */}
        <div className="mt-12 bg-gradient-to-r from-gray-900 to-green-800 rounded-2xl p-8 text-white">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Live Activity</h3>
            <p className="text-green-100">Real-time transactions happening now</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-300">
                {Math.floor((counters[0] || 0) / 1000)}K
              </div>
              <div className="text-sm text-gray-300">Active This Month</div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-300">
                ${Math.floor((counters[2] || 0) * 1000).toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">Traded Today</div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-yellow-300">
                {Math.floor((counters[4] || 0) * 100)}
              </div>
              <div className="text-sm text-gray-300">Orders Processing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;