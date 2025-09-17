import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useProject } from '../contexts/ProjectContext'
import { 
  Plus, 
  Image, 
  Type, 
  Palette, 
  BarChart, 
  Users,
  Zap,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { projects, currentProject, generations, createProject } = useProject()
  const [newProjectName, setNewProjectName] = useState('')
  const [showNewProject, setShowNewProject] = useState(false)

  if (!user) {
    navigate('/')
    return null
  }

  const stats = [
    {
      label: 'AI Generations',
      value: generations.length,
      change: '+12%',
      icon: <Zap className="w-5 h-5 text-primary" />
    },
    {
      label: 'Projects',
      value: projects.length,
      change: '+3',
      icon: <Palette className="w-5 h-5 text-accent" />
    },
    {
      label: 'Team Members',
      value: '5',
      change: '+2',
      icon: <Users className="w-5 h-5 text-primary" />
    },
    {
      label: 'Performance',
      value: '94%',
      change: '+8%',
      icon: <TrendingUp className="w-5 h-5 text-accent" />
    }
  ]

  const quickActions = [
    {
      title: 'Generate Asset',
      description: 'Create new visual content with AI',
      icon: <Image className="w-6 h-6" />,
      action: () => navigate('/generator'),
      color: 'bg-primary'
    },
    {
      title: 'Write Copy',
      description: 'Generate marketing copy and text',
      icon: <Type className="w-6 h-6" />,
      action: () => navigate('/generator'),
      color: 'bg-accent'
    },
    {
      title: 'Manage Brand Kit',
      description: 'Update brand assets and guidelines',
      icon: <Palette className="w-6 h-6" />,
      action: () => navigate('/brand-kit'),
      color: 'bg-primary'
    },
    {
      title: 'View Analytics',
      description: 'Track performance and insights',
      icon: <BarChart className="w-6 h-6" />,
      action: () => navigate('/analytics'),
      color: 'bg-accent'
    }
  ]

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      createProject(newProjectName.trim())
      setNewProjectName('')
      setShowNewProject(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">
          Welcome back, {user.email.split('@')[0]}
        </h1>
        <p className="text-muted">
          Here's what's happening with your brand projects today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <p className="text-sm text-primary">{stat.change} from last month</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-text mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="card hover:shadow-lg transition-all duration-300 text-left group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {action.icon}
              </div>
              <h3 className="font-semibold text-text mb-2">{action.title}</h3>
              <p className="text-sm text-muted">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text">Recent Projects</h2>
            <button
              onClick={() => setShowNewProject(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </button>
          </div>

          {showNewProject && (
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Enter project name"
                className="input mb-3"
                onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
              />
              <div className="flex space-x-2">
                <button onClick={handleCreateProject} className="btn-primary">
                  Create
                </button>
                <button 
                  onClick={() => setShowNewProject(false)} 
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {projects.map((project) => (
              <div 
                key={project.projectId} 
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Palette className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">{project.name}</h3>
                    <p className="text-sm text-muted">
                      Updated {new Date(project.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {currentProject?.projectId === project.projectId && (
                  <Star className="w-4 h-4 text-accent fill-current" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {generations.slice(0, 5).map((generation) => (
              <div key={generation.generationId} className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  {generation.type === 'image' ? (
                    <Image className="w-5 h-5 text-accent" />
                  ) : (
                    <Type className="w-5 h-5 text-accent" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text">
                    Generated {generation.type}
                  </p>
                  <p className="text-xs text-muted">
                    {new Date(generation.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            
            {generations.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-muted mx-auto mb-4" />
                <p className="text-muted">No recent activity</p>
                <button
                  onClick={() => navigate('/generator')}
                  className="btn-primary mt-4"
                >
                  Generate Your First Asset
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard