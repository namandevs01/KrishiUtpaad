import React, { useState } from 'react';
import { User, MapPin, Phone, Mail, Edit, Star, TrendingUp } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'listings', name: 'My Listings' },
    { id: 'orders', name: 'Orders' },
    { id: 'settings', name: 'Settings' }
  ];

  const userStats = [
    { label: 'Total Sales', value: '$12,450', change: '+15%' },
    { label: 'Active Listings', value: '23', change: '+3' },
    { label: 'Rating', value: '4.9', change: '⭐' },
    { label: 'Reviews', value: '156', change: '+12' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center">
              <User className="h-12 w-12 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">John Farmer</h1>
              <p className="text-gray-600">Organic Vegetable Producer</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" />California, USA</span>
                <span className="flex items-center"><Phone className="h-4 w-4 mr-1" />+1 (555) 123-4567</span>
                <span className="flex items-center"><Mail className="h-4 w-4 mr-1" />john@farm.com</span>
              </div>
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <Edit className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {userStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-green-600 text-sm font-medium">{stat.change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { action: 'New order received', item: 'Organic Tomatoes - 50kg', time: '2 hours ago' },
                    { action: 'Listing updated', item: 'Fresh Wheat Grain', time: '1 day ago' },
                    { action: 'Payment received', item: 'Order #1234', time: '2 days ago' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.item}</p>
                      </div>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="text-center py-8">
                <p className="text-gray-500">Content for {tabs.find(t => t.id === activeTab)?.name} tab</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
