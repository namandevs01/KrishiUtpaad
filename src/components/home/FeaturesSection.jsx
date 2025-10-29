import React, { useState } from 'react';
import { 
  TrendingUp, 
  Shield, 
  Globe, 
  Smartphone, 
  BarChart, 
  Users, 
  Truck, 
  Award,
  ArrowRight,
  CheckCircle,
  Zap,
  Brain
} from 'lucide-react';

const FeaturesSection = () => {
  const [activeTab, setActiveTab] = useState('farmers');

  const mainFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms predict market trends and optimize pricing strategies for maximum profitability.",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&q=80",
      benefits: [
        "Price prediction accuracy up to 92%",
        "Real-time market trend analysis",
        "Demand forecasting for optimal planting",
        "Risk assessment and mitigation"
      ]
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Comprehensive quality verification system ensuring only premium produce reaches the marketplace.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&h=300&fit=crop&q=80",
      benefits: [
        "Multi-stage quality inspection",
        "Certified organic verification",
        "Blockchain-based authenticity",
        "Money-back quality guarantee"
      ]
    },
    {
      icon: Globe,
      title: "Global Marketplace",
      description: "Connect with buyers and sellers worldwide through our secure international trading platform.",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop&q=80",
      benefits: [
        "180+ countries connected",
        "Multi-currency support",
        "International logistics network",
        "Local language support"
      ]
    }
  ];

  const tabContent = {
    farmers: {
      title: "Built for Modern Farmers",
      subtitle: "Tools to maximize your farm's potential",
      features: [
        {
          icon: BarChart,
          title: "Smart Analytics Dashboard",
          description: "Track your farm performance with comprehensive analytics and insights."
        },
        {
          icon: TrendingUp,
          title: "Price Intelligence",
          description: "Get real-time price alerts and market predictions for your crops."
        },
        {
          icon: Users,
          title: "Direct Buyer Connection",
          description: "Connect directly with verified buyers and eliminate middlemen."
        },
        {
          icon: Award,
          title: "Certification Support",
          description: "Get help with organic and quality certifications to increase value."
        }
      ]
    },
    buyers: {
      title: "Designed for Smart Buyers",
      subtitle: "Source quality produce efficiently",
      features: [
        {
          icon: Shield,
          title: "Quality Guaranteed",
          description: "All products undergo rigorous quality checks before delivery."
        },
        {
          icon: Truck,
          title: "Reliable Logistics",
          description: "End-to-end supply chain management with tracking and insurance."
        },
        {
          icon: BarChart,
          title: "Market Intelligence",
          description: "Access detailed market data and supplier performance metrics."
        },
        {
          icon: Zap,
          title: "Instant Ordering",
          description: "Quick order processing with flexible payment and delivery options."
        }
      ]
    },
    technology: {
      title: "Cutting-Edge Technology",
      subtitle: "Innovation driving agriculture forward",
      features: [
        {
          icon: Brain,
          title: "Machine Learning",
          description: "AI algorithms for price prediction and demand forecasting."
        },
        {
          icon: Smartphone,
          title: "Mobile-First Design",
          description: "Fully responsive platform accessible on any device, anywhere."
        },
        {
          icon: Shield,
          title: "Blockchain Security",
          description: "Immutable transaction records and supply chain transparency."
        },
        {
          icon: Globe,
          title: "API Integration",
          description: "RESTful APIs for seamless integration with existing systems."
        }
      ]
    }
  };

  const tabs = [
    { id: 'farmers', name: 'For Farmers', icon: Users },
    { id: 'buyers', name: 'For Buyers', icon: Truck },
    { id: 'technology', name: 'Technology', icon: Zap }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose CropConnect?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Advanced technology meets agricultural expertise to create the world's most 
            trusted farming marketplace platform.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* Feature Image */}
              <div className="relative mb-6 overflow-hidden rounded-xl">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className={`absolute top-4 left-4 p-3 ${feature.bgColor} rounded-xl`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
              </div>

              {/* Feature Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>

              {/* Benefits List */}
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Learn More Button */}
              <button className="mt-6 flex items-center text-sm font-medium text-gray-700 hover:text-green-600 transition-colors group">
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Tabbed Features Section */}
        <div className="bg-gradient-to-r from-gray-50 to-green-50 rounded-3xl p-8 lg:p-12">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600 hover:scale-105 shadow-md'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {tabContent[activeTab].title}
            </h3>
            <p className="text-lg text-gray-600">
              {tabContent[activeTab].subtitle}
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tabContent[activeTab].features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <feature.icon className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Built with Modern Technology
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {[
              { name: "React", logo: "⚛️" },
              { name: "Django", logo: "🐍" },
              { name: "PostgreSQL", logo: "🐘" },
              { name: "Redux", logo: "🔄" },
              { name: "Python", logo: "🐍" },
              { name: "REST API", logo: "🔗" },
              { name: "ML/AI", logo: "🤖" },
              { name: "Cloud", logo: "☁️" }
            ].map((tech, index) => (
              <div 
                key={index}
                className="flex flex-col items-center space-y-2 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <div className="text-3xl">{tech.logo}</div>
                <div className="text-sm font-medium text-gray-700">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Platform Performance</h3>
            <p className="text-green-100">Real-time metrics that matter</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-sm text-green-100">Uptime</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">&lt;2s</div>
              <div className="text-sm text-green-100">Page Load</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-green-100">Support</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">SSL</div>
              <div className="text-sm text-green-100">Secured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;