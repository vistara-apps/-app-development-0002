import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  MousePointer, 
  Share2, 
  Download,
  Filter,
  Calendar
} from 'lucide-react'

const Analytics = () => {
  const { currentProject, generations } = useProject()
  const [dateRange, setDateRange] = useState('30') // days
  const [assetType, setAssetType] = useState('all')

  // Mock analytics data - in production, fetch from analytics APIs
  const performanceData = [
    { name: 'Week 1', views: 1200, clicks: 84, conversions: 12 },
    { name: 'Week 2', views: 1500, clicks: 105, conversions: 18 },
    { name: 'Week 3', views: 1800, clicks: 126, conversions: 25 },
    { name: 'Week 4', views: 2100, clicks: 147, conversions: 31 },
  ]

  const assetTypeData = [
    { name: 'Images', value: 65, color: '#3b82f6' },
    { name: 'Text Copy', value: 25, color: '#f59e0b' },
    { name: 'Social Posts', value: 10, color: '#10b981' },
  ]

  const topPerformingAssets = [
    {
      id: 1,
      type: 'image',
      name: 'Product Launch Hero',
      views: 5200,
      clicks: 312,
      ctr: 6.0,
      trend: 'up'
    },
    {
      id: 2,
      type: 'text',
      name: 'Email Subject Line A',
      views: 8500,
      clicks: 425,
      ctr: 5.0,
      trend: 'up'
    },
    {
      id: 3,
      type: 'image',
      name: 'Social Media Banner',
      views: 3100,
      clicks: 124,
      ctr: 4.0,
      trend: 'down'
    }
  ]

  const stats = [
    {
      label: 'Total Views',
      value: '24.8K',
      change: '+12.5%',
      trend: 'up',
      icon: <Eye className="w-5 h-5" />
    },
    {
      label: 'Click-through Rate',
      value: '4.2%',
      change: '+0.8%',
      trend: 'up',
      icon: <MousePointer className="w-5 h-5" />
    },
    {
      label: 'Conversions',
      value: '186',
      change: '+23.1%',
      trend: 'up',
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      label: 'Shares',
      value: '1.2K',
      change: '-2.4%',
      trend: 'down',
      icon: <Share2 className="w-5 h-5" />
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Performance Analytics</h1>
          <p className="text-muted">
            Track and analyze your asset performance
            {currentProject && ` for ${currentProject.name}`}
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">Date Range</label>
              <select 
                value={dateRange} 
                onChange={(e) => setDateRange(e.target.value)}
                className="input w-32"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-1">Asset Type</label>
              <select 
                value={assetType} 
                onChange={(e) => setAssetType(e.target.value)}
                className="input w-40"
              >
                <option value="all">All Types</option>
                <option value="image">Images</option>
                <option value="text">Text Copy</option>
                <option value="social">Social Posts</option>
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted">
            <Calendar className="w-4 h-4" />
            <span>Last updated: 2 hours ago</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <div className="flex items-center space-x-1 mt-1">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold text-text mb-6">Performance Over Time</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Views"
                />
                <Line 
                  type="monotone" 
                  dataKey="clicks" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  name="Clicks"
                />
                <Line 
                  type="monotone" 
                  dataKey="conversions" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Conversions"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Asset Type Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-6">Asset Type Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {assetTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Performing Assets */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Top Performing Assets</h3>
          <button className="btn-secondary">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text">Asset</th>
                <th className="text-left py-3 px-4 font-medium text-text">Type</th>
                <th className="text-left py-3 px-4 font-medium text-text">Views</th>
                <th className="text-left py-3 px-4 font-medium text-text">Clicks</th>
                <th className="text-left py-3 px-4 font-medium text-text">CTR</th>
                <th className="text-left py-3 px-4 font-medium text-text">Trend</th>
              </tr>
            </thead>
            <tbody>
              {topPerformingAssets.map((asset) => (
                <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        {asset.type === 'image' ? (
                          <Eye className="w-5 h-5 text-primary" />
                        ) : (
                          <Type className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <span className="font-medium text-text">{asset.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="capitalize text-muted">{asset.type}</span>
                  </td>
                  <td className="py-3 px-4 text-text">{asset.views.toLocaleString()}</td>
                  <td className="py-3 px-4 text-text">{asset.clicks.toLocaleString()}</td>
                  <td className="py-3 px-4 text-text">{asset.ctr}%</td>
                  <td className="py-3 px-4">
                    {asset.trend === 'up' ? (
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-500" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* A/B Testing Section */}
      <div className="card mt-8">
        <h3 className="text-lg font-semibold text-text mb-6">A/B Testing Results</h3>
        <div className="space-y-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-text">Email Subject Line Test</h4>
              <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Winner: Variant A
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted mb-1">Variant A: "Unlock 50% savings today!"</p>
                <div className="flex items-center space-x-4 text-sm">
                  <span>Open Rate: <strong>28.5%</strong></span>
                  <span>Click Rate: <strong>4.2%</strong></span>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Variant B: "Limited time: Half price deals"</p>
                <div className="flex items-center space-x-4 text-sm">
                  <span>Open Rate: <strong>22.1%</strong></span>
                  <span>Click Rate: <strong>3.1%</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics