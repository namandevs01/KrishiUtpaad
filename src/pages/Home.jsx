import React from 'react';

// Home Components
import HeroSection from '../components/home/HeroSection.jsx';
import StatsSection from '../components/home/StatsSection.jsx';
import FeaturedCrops from '../components/home/FeaturedCrops.jsx';
import FeaturesSection from '../components/home/FeaturesSection.jsx';
import CTASection from '../components/home/CTASection.jsx';

// Common Components
import SearchBar from '../components/common/SearchBar.jsx';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Search Section */}
      <section className="py-12 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Find the Perfect Crops for Your Needs
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Search through thousands of verified crops from trusted farmers worldwide
          </p>
          <SearchBar />
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Crops */}
      <FeaturedCrops />

      {/* Features Section */}
      <FeaturesSection />

      {/* Call to Action */}
      <CTASection />
    </div>
  );
};

export default Home;