import React from 'react'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Palette, Users, Sparkles } from 'lucide-react'

function Dashboard() {
  const { assetGenerations, brandKits, collaborations, user } = useApp()
  
  const recentGenerations = assetGenerations.slice(0, 4)
  
  const stats = [
    {
      label: 'Assets Generated',
      value: assetGenerations.length,
      icon: Sparkles,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      label: 'Brand Kits',
      value: brandKits.length,
      icon: Palette,
      color: 'text-accent',
      bg: 'bg-accent/10'
    },
    {
      label: 'Team Members',
      value: collaborations.length + 1,
      icon: Users,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Conversion Rate',
      value: '12.5%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl text-white p-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">
            Welcome back, {user.email.split('@')[0]}! 👋
          </h1>
          <p className="text-lg opacity-90 mb-6">
            Ready to create amazing brand assets? Let's forge something incredible today.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/generate" className="bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Generate New Asset
            </Link>
            <Link to="/brand-kit" className="bg-white/10 text-white border border-white/20 px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors">
              Manage Brand Kit
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon size={24} className={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/generate" className="flex items-center space-x-3 p-3 bg-bg rounded-lg hover:bg-muted/10 transition-colors">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Sparkles size={20} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-text">Generate Image</div>
                <div className="text-sm text-muted">Create visual assets with AI</div>
              </div>
            </Link>
            
            <Link to="/generate" className="flex items-center space-x-3 p-3 bg-bg rounded-lg hover:bg-muted/10 transition-colors">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Plus size={20} className="text-accent" />
              </div>
              <div>
                <div className="font-medium text-text">Generate Copy</div>
                <div className="text-sm text-muted">Create marketing copy</div>
              </div>
            </Link>
            
            <Link to="/brand-kit" className="flex items-center space-x-3 p-3 bg-bg rounded-lg hover:bg-muted/10 transition-colors">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Palette size={20} className="text-green-600" />
              </div>
              <div>
                <div className="font-medium text-text">Update Brand Kit</div>
                <div className="text-sm text-muted">Manage brand assets</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Assets */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">Recent Assets</h3>
            <Link to="/generate" className="text-primary hover:text-primary/80 text-sm font-medium">
              View All
            </Link>
          </div>
          
          {recentGenerations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentGenerations.map((generation) => (
                <div key={generation.generationId} className="border border-muted/20 rounded-lg p-4 hover:border-primary/30 transition-colors">
                  {generation.type === 'image' ? (
                    <img 
                      src={generation.generatedOutput} 
                      alt="Generated asset"
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                  ) : (
                    <div className="bg-bg rounded-md p-4 mb-3">
                      <p className="text-sm text-text line-clamp-3">
                        {generation.generatedOutput}
                      </p>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text capitalize">
                      {generation.type}
                    </span>
                    <span className="text-xs text-muted">
                      {new Date(generation.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Sparkles size={48} className="text-muted mx-auto mb-4" />
              <h4 className="text-lg font-medium text-text mb-2">No assets yet</h4>
              <p className="text-muted mb-4">Generate your first AI-powered asset to get started</p>
              <Link to="/generate" className="btn-primary">
                Create First Asset
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard