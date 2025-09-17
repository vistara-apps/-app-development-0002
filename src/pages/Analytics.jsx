import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { BarChart3, TrendingUp, Eye, MousePointer, Share2, Calendar } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

function Analytics() {
  const { assetGenerations } = useApp()
  const [timeRange, setTimeRange] = useState('7d')

  // Mock analytics data
  const performanceData = [
    { date: '2024-01-01', views: 1200, clicks: 85, conversions: 12 },
    { date: '2024-01-02', views: 1350, clicks: 92, conversions: 15 },
    { date: '2024-01-03', views: 1100, clicks: 78, conversions: 10 },
    { date: '2024-01-04', views: 1450, clicks: 105, conversions: 18 },
    { date: '2024-01-05', views: 1600, clicks: 120, conversions: 22 },
    { date: '2024-01-06', views: 1380, clicks: 95, conversions: 14 },
    { date: '2024-01-07', views: 1520, clicks: 110, conversions: 19 }
  ]

  const assetTypeData = [
    { name: 'Social Media Posts', value: 45, color: '#3b82f6' },
    { name: 'Marketing Copy', value: 30, color: '#ef4444' },
    { name: 'Logos', value: 15, color: '#10b981' },
    { name: 'Banners', value: 10, color: '#f59e0b' }
  ]

  const topPerformingAssets = [
    {
      id: 1,
      name: 'LinkedIn Campaign Post',
      type: 'image',
      views: 2450,
      clicks: 180,
      conversions: 25,
      ctr: '7.3%',
      thumbnail: 'https://picsum.photos/80/60?random=1'
    },
    {
      id: 2,
      name: 'Product Launch Headline',
      type: 'text',
      views: 1890,
      clicks: 145,
      conversions: 32,
      ctr: '7.7%',
      content: 'Revolutionary AI-Powered Design Tools That Transform Your Workflow'
    },
    {
      id: 3,
      name: 'Instagram Story Template',
      type: 'image',
      views: 1650,
      clicks: 98,
      conversions: 18,
      ctr: '5.9%',
      thumbnail: 'https://picsum.photos/80/60?random=2'
    }
  ]

  const stats = [
    {
      label: 'Total Views',
      value: '24.5K',
      change: '+12.5%',
      icon: Eye,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Click-through Rate',
      value: '6.8%',
      change: '+2.1%',
      icon: MousePointer,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Conversion Rate',
      value: '1.2%',
      change: '+0.3%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      label: 'Social Shares',
      value: '3.2K',
      change: '+18.7%',
      icon: Share2,
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text mb-2">Analytics</h1>
          <p className="text-muted">Track performance and optimize your brand assets</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Calendar size={20} />
            <span>Custom Range</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp size={14} className="text-green-600" />
                  <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon size={24} className={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance Over Time */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Performance Over Time</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#64748b"
                    fontSize={12}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    name="Views"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="clicks" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    name="Clicks"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="conversions" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                    name="Conversions"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Asset Type Distribution */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Asset Type Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {assetTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {assetTypeData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text">{item.name}</span>
                  <span className="text-sm text-muted">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Assets */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Top Performing Assets</h3>
            <div className="space-y-4">
              {topPerformingAssets.map((asset) => (
                <div key={asset.id} className="border border-muted/20 rounded-lg p-4">
                  {asset.type === 'image' ? (
                    <img 
                      src={asset.thumbnail}
                      alt={asset.name}
                      className="w-full h-20 object-cover rounded-md mb-3"
                    />
                  ) : (
                    <div className="bg-bg rounded-md p-3 mb-3">
                      <p className="text-xs text-text line-clamp-2">
                        {asset.content}
                      </p>
                    </div>
                  )}
                  
                  <h4 className="font-medium text-text text-sm mb-2">{asset.name}</h4>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-muted">Views:</span>
                      <span className="text-text font-medium ml-1">{asset.views.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted">CTR:</span>
                      <span className="text-green-600 font-medium ml-1">{asset.ctr}</span>
                    </div>
                    <div>
                      <span className="text-muted">Clicks:</span>
                      <span className="text-text font-medium ml-1">{asset.clicks}</span>
                    </div>
                    <div>
                      <span className="text-muted">Conv:</span>
                      <span className="text-text font-medium ml-1">{asset.conversions}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* A/B Test Results */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">A/B Test Results</h3>
            
            <div className="space-y-4">
              <div className="border border-muted/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-text">Headline Test</h4>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                    Winner
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text">Variant A</span>
                    <span className="text-sm font-medium text-text">CVR: 2.1%</span>
                  </div>
                  <div className="w-full bg-bg rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text">Variant B</span>
                    <span className="text-sm font-medium text-text">CVR: 1.4%</span>
                  </div>
                  <div className="w-full bg-bg rounded-full h-2">
                    <div className="bg-muted h-2 rounded-full" style={{ width: '35%' }} />
                  </div>
                </div>
                
                <p className="text-xs text-muted mt-3">
                  95% confidence level • 1,240 visitors
                </p>
              </div>

              <div className="border border-muted/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-text">CTA Button Test</h4>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    Running
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text">Blue Button</span>
                    <span className="text-sm font-medium text-text">CVR: 1.8%</span>
                  </div>
                  <div className="w-full bg-bg rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '52%' }} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text">Orange Button</span>
                    <span className="text-sm font-medium text-text">CVR: 1.7%</span>
                  </div>
                  <div className="w-full bg-bg rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{ width: '48%' }} />
                  </div>
                </div>
                
                <p className="text-xs text-muted mt-3">
                  72% confidence level • 891 visitors
                </p>
              </div>
            </div>
          </div>

          {/* Insights */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Key Insights</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-text">
                  <strong>Social media posts</strong> have the highest engagement rate at 7.3%
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-text">
                  <strong>Headlines with numbers</strong> perform 23% better than generic ones
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-text">
                  <strong>Visual assets</strong> get 2.5x more shares than text-only content
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-text">
                  <strong>Brand-consistent colors</strong> increase recognition by 45%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics