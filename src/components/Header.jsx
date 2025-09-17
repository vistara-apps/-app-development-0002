import React from 'react'
import { useApp } from '../context/AppContext'
import { Bell, User, ChevronDown } from 'lucide-react'

function Header() {
  const { user, currentProject } = useApp()

  return (
    <header className="bg-surface border-b border-muted/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text">
            {currentProject?.name || 'Brand Forge AI'}
          </h1>
          <p className="text-sm text-muted">
            AI-powered brand asset generation
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-muted hover:text-text transition-colors">
            <Bell size={20} />
          </button>
          
          <div className="flex items-center space-x-2 bg-bg rounded-lg px-3 py-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="text-sm">
              <div className="font-medium text-text">{user.email}</div>
              <div className="text-muted">{user.subscriptionPlan}</div>
            </div>
            <ChevronDown size={16} className="text-muted" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header