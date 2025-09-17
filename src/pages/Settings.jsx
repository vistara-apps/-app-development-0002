import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Settings as SettingsIcon, User, CreditCard, Bell, Shield, Trash2, Save } from 'lucide-react'

function Settings() {
  const { user } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    comments: true,
    updates: false
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  const subscriptionPlans = [
    {
      name: 'Creator',
      price: '$29',
      period: 'month',
      features: [
        '100 AI generations/month',
        '5 GB storage',
        '2 brand kits',
        'Basic analytics',
        'Email support'
      ],
      current: false
    },
    {
      name: 'Pro',
      price: '$79',
      period: 'month',
      features: [
        '500 AI generations/month',
        '50 GB storage',
        'Unlimited brand kits',
        'Advanced analytics',
        'Priority support',
        'Collaboration tools'
      ],
      current: true
    },
    {
      name: 'Business',
      price: '$199',
      period: 'month',
      features: [
        'Unlimited AI generations',
        '500 GB storage',
        'White-label options',
        'Custom integrations',
        'Dedicated support',
        'Advanced A/B testing'
      ],
      current: false
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text mb-2">Settings</h1>
        <p className="text-muted">Manage your account preferences and subscription</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-muted hover:text-text hover:bg-bg'
                }`}
              >
                <tab.icon size={20} />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Profile Information</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        First Name
                      </label>
                      <input type="text" className="input" defaultValue="John" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Last Name
                      </label>
                      <input type="text" className="input" defaultValue="Doe" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Email Address
                    </label>
                    <input type="email" className="input" defaultValue={user.email} />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Company
                    </label>
                    <input type="text" className="input" defaultValue="Brand Forge Inc." />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Bio
                    </label>
                    <textarea 
                      className="input resize-none" 
                      rows={4}
                      defaultValue="Creative professional passionate about AI-powered design and brand consistency."
                    />
                  </div>
                </div>
                
                <div className="flex justify-end pt-4">
                  <button className="btn-primary flex items-center space-x-2">
                    <Save size={20} />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Profile Picture</h3>
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                    <User size={32} className="text-white" />
                  </div>
                  <div>
                    <button className="btn-primary text-sm">Upload New Picture</button>
                    <p className="text-xs text-muted mt-2">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Current Subscription</h3>
                <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-text">{user.subscriptionPlan} Plan</h4>
                    <p className="text-sm text-muted">
                      Next billing date: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-text">$79</div>
                    <div className="text-sm text-muted">per month</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Available Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {subscriptionPlans.map((plan, index) => (
                    <div 
                      key={index}
                      className={`border rounded-lg p-4 ${
                        plan.current 
                          ? 'border-primary bg-primary/5' 
                          : 'border-muted/20 hover:border-primary/30'
                      } transition-colors`}
                    >
                      <div className="text-center mb-4">
                        <h4 className="font-semibold text-text">{plan.name}</h4>
                        <div className="mt-2">
                          <span className="text-2xl font-bold text-text">{plan.price}</span>
                          <span className="text-muted">/{plan.period}</span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mb-4">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-sm text-text flex items-center space-x-2">
                            <div className="w-1 h-1 bg-primary rounded-full" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <button 
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                          plan.current
                            ? 'bg-primary/10 text-primary cursor-default'
                            : 'bg-primary text-white hover:bg-primary/90'
                        }`}
                        disabled={plan.current}
                      >
                        {plan.current ? 'Current Plan' : 'Upgrade'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Payment Method</h3>
                <div className="flex items-center justify-between p-4 bg-bg rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-6 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                      ••••
                    </div>
                    <div>
                      <div className="font-medium text-text">•••• •••• •••• 4242</div>
                      <div className="text-sm text-muted">Expires 12/25</div>
                    </div>
                  </div>
                  <button className="text-primary hover:text-primary/80 text-sm font-medium">
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Notification Preferences</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text">Email Notifications</h4>
                      <p className="text-sm text-muted">Receive notifications via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.email}
                        onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted/30 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text">Push Notifications</h4>
                      <p className="text-sm text-muted">Receive push notifications in browser</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.push}
                        onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted/30 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text">Comments & Mentions</h4>
                      <p className="text-sm text-muted">Get notified when someone comments or mentions you</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.comments}
                        onChange={(e) => setNotifications({...notifications, comments: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted/30 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text">Product Updates</h4>
                      <p className="text-sm text-muted">Be the first to know about new features</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.updates}
                        onChange={(e) => setNotifications({...notifications, updates: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted/30 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button className="btn-primary flex items-center space-x-2">
                    <Save size={20} />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Change Password</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Current Password
                    </label>
                    <input type="password" className="input" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      New Password
                    </label>
                    <input type="password" className="input" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Confirm New Password
                    </label>
                    <input type="password" className="input" />
                  </div>
                </div>
                
                <div className="flex justify-end pt-4">
                  <button className="btn-primary">Update Password</button>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">Add an extra layer of security to your account</p>
                    <p className="text-sm text-muted mt-1">Currently disabled</p>
                  </div>
                  <button className="btn-secondary">Enable 2FA</button>
                </div>
              </div>

              <div className="card border border-red-200">
                <h3 className="text-lg font-semibold text-red-600 mb-4 flex items-center space-x-2">
                  <Trash2 size={20} />
                  <span>Delete Account</span>
                </h3>
                <p className="text-text mb-4">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings