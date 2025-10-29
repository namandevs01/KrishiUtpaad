import React, { useState } from 'react';
import { Star, Heart, ShoppingCart, MapPin, Truck, Shield, TrendingUp, Eye } from 'lucide-react';
import { useApp } from '../../store/AppContext.jsx';

const FeaturedCrops = () => {
  const { addToCart: addToCartContext } = useApp();
  const [favorites, setFavorites] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('all');

  // ... existing code ...

  const addToCart = (crop) => {
    // Add to context/global state
    addToCartContext(crop, 1);
    
    // Show feedback
    alert(`✅ ${crop.name} added to cart!`);
    
    // Optional: Show a toast notification instead of alert
    console.log('Added to cart:', crop);
  };

  const toggleFavorite = (cropId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(cropId)) {
      newFavorites.delete(cropId);
      alert('❤️ Removed from favorites');
    } else {
      newFavorites.add(cropId);
      alert('💚 Added to favorites');
    }
    setFavorites(newFavorites);
  };

  // ... rest of component ...

const FeaturedCrops = () => {
  const [favorites, setFavorites] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products', count: 1250 },
    { id: 'vegetables', name: 'Vegetables', count: 450 },
    { id: 'fruits', name: 'Fruits', count: 320 },
    { id: 'grains', name: 'Grains', count: 280 },
    { id: 'organic', name: 'Organic', count: 200 }
  ];

  const featuredCrops = [
    {
      id: 1,
      name: "Premium Organic Tomatoes",
      price: 3.50,
      originalPrice: 4.20,
      unit: "kg",
      seller: "Green Valley Farms",
      location: "California, USA",
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1546470427-e12cf92407b8?w=400&h=300&fit=crop&q=80",
      category: "vegetables",
      badges: ["Organic", "Premium", "Fresh"],
      inStock: 2500,
      minOrder: 10,
      shipping: "Free shipping on orders $50+",
      description: "Hand-picked premium organic tomatoes, vine-ripened for maximum flavor",
      discount: 15,
      trend: "up"
    },
    {
      id: 2,
      name: "Golden Basmati Rice",
      price: 2.20,
      originalPrice: 2.60,
      unit: "kg",
      seller: "Punjab Rice Mills",
      location: "Punjab, India",
      rating: 4.8,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&h=300&fit=crop&q=80",
      category: "grains",
      badges: ["Premium", "Export Quality"],
      inStock: 10000,
      minOrder: 25,
      shipping: "Bulk shipping available",
      description: "Aged basmati rice with long grains and aromatic fragrance",
      discount: 12,
      trend: "stable"
    },
    {
      id: 3,
      name: "Fresh Wheat Grain",
      price: 1.80,
      originalPrice: 2.10,
      unit: "kg",
      seller: "Harvest Hub Co.",
      location: "Kansas, USA",
      rating: 4.7,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&q=80",
      category: "grains",
      badges: ["Fresh", "Quality Assured"],
      inStock: 8500,
      minOrder: 50,
      shipping: "Express delivery available",
      description: "High-protein wheat grain, perfect for flour production",
      discount: 14,
      trend: "up"
    },
    {
      id: 4,
      name: "Organic Sweet Corn",
      price: 2.10,
      originalPrice: 2.45,
      unit: "kg",
      seller: "Sunny Acres Farm",
      location: "Iowa, USA",
      rating: 4.6,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop&q=80",
      category: "vegetables",
      badges: ["Organic", "Non-GMO", "Sweet"],
      inStock: 1200,
      minOrder: 20,
      shipping: "Cold chain delivery",
      description: "Sweet, tender organic corn kernels with natural sweetness",
      discount: 14,
      trend: "up"
    },
    {
      id: 5,
      name: "Red Apple Premium",
      price: 4.50,
      originalPrice: 5.20,
      unit: "kg",
      seller: "Mountain Orchards",
      location: "Washington, USA",
      rating: 4.8,
      reviews: 94,
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop&q=80",
      category: "fruits",
      badges: ["Premium", "Crisp", "Fresh"],
      inStock: 800,
      minOrder: 15,
      shipping: "Temperature controlled",
      description: "Crisp and juicy red apples with perfect sweetness",
      discount: 13,
      trend: "stable"
    },
    {
      id: 6,
      name: "Organic Green Beans",
      price: 3.20,
      originalPrice: 3.80,
      unit: "kg",
      seller: "Eco Gardens",
      location: "Oregon, USA",
      rating: 4.7,
      reviews: 76,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80",
      category: "vegetables",
      badges: ["Organic", "Tender", "Eco-Friendly"],
      inStock: 600,
      minOrder: 12,
      shipping: "Same day delivery",
      description: "Tender organic green beans, perfect for healthy meals",
      discount: 16,
      trend: "up"
    }
  ];

  const filteredCrops = selectedCategory === 'all' 
    ? featuredCrops 
    : featuredCrops.filter(crop => crop.category === selectedCategory);

  const toggleFavorite = (cropId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(cropId)) {
      newFavorites.delete(cropId);
    } else {
      newFavorites.add(cropId);
    }
    setFavorites(newFavorites);
  };

  const addToCart = (crop) => {
    console.log('Added to cart:', crop);
    // Cart logic would go here
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Premium Crops
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover fresh, quality produce from verified farmers worldwide. 
            Hand-selected for premium quality and freshness.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-green-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:text-green-600 hover:bg-green-50 hover:scale-105 shadow-md'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="relative">
                <img 
                  src={crop.image} 
                  alt={crop.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay Actions */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <button
                    onClick={() => toggleFavorite(crop.id)}
                    className={`p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
                      favorites.has(crop.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/80 text-gray-700 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className="h-4 w-4" fill={favorites.has(crop.id) ? "currentColor" : "none"} />
                  </button>
                  <button className="p-2 rounded-full bg-white/80 text-gray-700 hover:bg-blue-500 hover:text-white backdrop-blur-sm transition-all duration-200">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>

                {/* Discount Badge */}
                {crop.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    -{crop.discount}% OFF
                  </div>
                )}

                {/* Stock Status */}
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs">
                  {crop.inStock > 100 ? 'In Stock' : `Only ${crop.inStock} left`}
                </div>

                {/* Trend Indicator */}
                <div className={`absolute bottom-4 right-4 p-1 rounded-full ${
                  crop.trend === 'up' ? 'bg-green-500' : 'bg-gray-500'
                }`}>
                  <TrendingUp className="h-3 w-3 text-white" />
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Badges */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {crop.badges.map((badge, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                  {crop.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {crop.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-green-600">
                      ${crop.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500">/{crop.unit}</span>
                    {crop.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ${crop.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{crop.rating}</span>
                    <span className="text-xs text-gray-500">({crop.reviews})</span>
                  </div>
                </div>

                {/* Seller Info */}
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="font-medium">{crop.seller}</span>
                  <span className="mx-2">•</span>
                  <span>{crop.location}</span>
                </div>

                {/* Shipping Info */}
                <div className="flex items-center text-xs text-gray-500 mb-4">
                  <Truck className="h-3 w-3 mr-1" />
                  <span>{crop.shipping}</span>
                </div>

                {/* Min Order */}
                <div className="text-xs text-gray-500 mb-4">
                  Min order: {crop.minOrder} {crop.unit}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => addToCart(crop)}
                    className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm flex items-center justify-center space-x-2 group"
                  >
                    <ShoppingCart className="h-4 w-4 group-hover:scale-110 transition-transform" />
                    <span>Add to Cart</span>
                  </button>
                  <button className="p-3 border border-gray-300 text-gray-700 rounded-lg hover:border-green-500 hover:text-green-600 transition-colors">
                    <Shield className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  );
};
}
export default FeaturedCrops;