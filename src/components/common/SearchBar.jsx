import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Filter, X, TrendingUp } from 'lucide-react';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const searchRef = useRef(null);

  // Mock data for suggestions
  const popularSearches = [
    { term: "Organic Tomatoes", trend: "up", searches: "2.5k" },
    { term: "Premium Rice", trend: "up", searches: "1.8k" },
    { term: "Fresh Wheat", trend: "stable", searches: "3.2k" },
    { term: "Organic Corn", trend: "up", searches: "1.4k" },
    { term: "Green Beans", trend: "down", searches: "890" }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', count: 25000 },
    { id: 'vegetables', name: 'Vegetables', count: 8500 },
    { id: 'fruits', name: 'Fruits', count: 6200 },
    { id: 'grains', name: 'Grains', count: 4800 },
    { id: 'pulses', name: 'Pulses', count: 3200 },
    { id: 'spices', name: 'Spices', count: 2300 }
  ];

  // Simulate search suggestions
  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = popularSearches.filter(item => 
        item.term.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions(popularSearches);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = () => {
  if (!searchQuery.trim()) {
    alert('Please enter a search term');
    return;
  }
  
  console.log('Searching for:', { 
    searchQuery, 
    location, 
    selectedCategory, 
    priceRange 
  });
  
  // Here you would call your API
  // Example: cropService.searchCrops(searchQuery)
  
  alert(`Searching for: "${searchQuery}" in ${selectedCategory} category`);
  setShowSuggestions(false);
};

  const selectSuggestion = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    handleSearch();
  };

  return (
    <div className="w-full max-w-4xl mx-auto" ref={searchRef}>
      {/* Main Search Bar */}
      <div className="relative">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <input
                type="text"
                placeholder="Search crops, farmers, or products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-14 pr-4 py-6 text-lg border-none focus:outline-none focus:ring-0 placeholder-gray-500"
              />
            </div>

            {/* Location Input */}
            <div className="md:w-64 relative border-l border-gray-100">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-12 pr-4 py-6 text-lg border-none focus:outline-none focus:ring-0 placeholder-gray-500"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              className="md:w-16 flex items-center justify-center py-6 px-4 border-l border-gray-100 text-gray-600 hover:text-green-600 hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-5 w-5" />
            </button>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="bg-green-600 text-white px-8 py-6 hover:bg-green-700 transition-colors font-semibold text-lg"
            >
              Search
            </button>
          </div>

          {/* Filters Row */}
          {isFiltersOpen && (
            <div className="border-t border-gray-100 p-6 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Category
                  </label>
                  <div className="space-y-2">
                    {categories.slice(0, 4).map(category => (
                      <label key={category.id} className="flex items-center">
                        <input
                          type="radio"
                          name="category"
                          value={category.id}
                          checked={selectedCategory === category.id}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-700">
                          {category.name} ({category.count.toLocaleString()})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Price Range ($/kg)
                  </label>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Filters */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Quick Filters
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Organic', 'Local', 'Premium', 'Bulk'].map(filter => (
                      <button
                        key={filter}
                        className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm hover:border-green-500 hover:text-green-600 transition-colors"
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search Suggestions Dropdown */}
        {showSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 max-h-80 overflow-y-auto">
            {searchQuery.length === 0 && (
              <div className="p-4 border-b border-gray-100">
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                  Popular Searches
                </h4>
              </div>
            )}
            
            <div className="py-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => selectSuggestion(suggestion.term)}
                  className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center">
                    <Search className="h-4 w-4 text-gray-400 mr-3 group-hover:text-green-600" />
                    <span className="text-gray-900">{suggestion.term}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{suggestion.searches} searches</span>
                    <TrendingUp className={`h-3 w-3 ${
                      suggestion.trend === 'up' ? 'text-green-500' : 
                      suggestion.trend === 'down' ? 'text-red-500' : 'text-gray-400'
                    }`} />
                  </div>
                </button>
              ))}
            </div>

            {searchQuery.length > 0 && suggestions.length === 0 && (
              <div className="p-6 text-center text-gray-500">
                <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p>No suggestions found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Popular Categories */}
      <div className="mt-6">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.slice(1, 6).map(category => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setSearchQuery(category.name);
                handleSearch();
              }}
              className="px-4 py-2 bg-white/90 backdrop-blur-sm border border-white/50 rounded-full text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-white hover:border-green-200 transition-all duration-200 shadow-md"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #059669;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #059669;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
};

export default SearchBar;