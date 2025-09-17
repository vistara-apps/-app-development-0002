import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Sparkles, 
  Palette, 
  Users, 
  BarChart3, 
  Settings,
  Zap
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/generate', label: 'Generate Assets', icon: Sparkles },
  { to: '/brand-kit', label: 'Brand Kit', icon: Palette },
  { to: '/collaboration', label: 'Collaboration', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="w-64 bg-surface border-r border-muted/20 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold text-text">Brand Forge AI</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-primary text-white' 
                    : 'text-muted hover:text-text hover:bg-bg'
                  }
                `}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-muted/20">
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-4 text-white">
          <h4 className="font-semibold mb-2">Upgrade to Business</h4>
          <p className="text-sm opacity-90 mb-3">
            Unlock advanced analytics and unlimited generations
          </p>
          <button className="bg-white text-primary px-4 py-2 rounded-md text-sm font-medium w-full">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar