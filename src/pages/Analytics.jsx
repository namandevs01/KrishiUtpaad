import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, DollarSign, BarChart3, PieChart } from 'lucide-react';

const Analytics = () => {
  // Sample data
  const priceData = [
    { month: 'Jan', tomatoes: 3.2, wheat: 1.8, rice: 2.1 },
    { month: 'Feb', tomatoes: 3.5, wheat: 1.9, rice: 2.3 },
    { month: 'Mar', tomatoes: 3.8, wheat: 2.1, rice: 2.2 },
    { month: 'Apr', tomatoes: 4.1, wheat: 2.0, rice: 2.4 },
    { month: 'May', tomatoes: 3.9, wheat: 1.9, rice: 2.5 },
    { month: 'Jun', tomatoes: 3.6, wheat: 1.8, rice: 2.3 }
  ];

  const volumeData = [
    { crop: 'Tomatoes', volume: 1200 },
    { crop: 'Rice', volume: 2800 },
    { crop: 'Wheat', volume: 2200 },
    { crop: 'Corn', volume: 1800 },
    { crop: 'Beans', volume: 900 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Market Analytics</h1>
          <p className="text-lg text-gray-600">AI-powered insights and market predictions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Market Trend', value: '+15.2%', icon: TrendingUp, color: 'text-green-600' },
            { title: 'Avg Price', value: '$3.24', icon: DollarSign, color: 'text-blue-600' },
            { title: 'Trade Volume', value: '8,450 MT', icon: BarChart3, color: 'text-purple-600' },
            { title: 'Active Markets', value: '24', icon: PieChart, color: 'text-orange-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Price Trends */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Trends ($/kg)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tomatoes" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="wheat" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="rice" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Trade Volume */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trade Volume (MT)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="crop" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="volume" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
