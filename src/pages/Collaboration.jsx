import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Users, Plus, MessageCircle, Clock, Check, X } from 'lucide-react'

function Collaboration() {
  const { collaborations, addCollaboration, assetGenerations } = useApp()
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('viewer')

  const handleInvite = () => {
    if (!inviteEmail.trim()) return
    
    const newCollaboration = {
      collaborationId: `collab-${Date.now()}`,
      projectId: 'project-1',
      userId: `user-${Date.now()}`,
      email: inviteEmail,
      role: inviteRole,
      status: 'pending',
      invitedAt: new Date().toISOString()
    }
    
    addCollaboration(newCollaboration)
    setInviteEmail('')
    setShowInviteModal(false)
  }

  const mockComments = [
    {
      id: 1,
      assetId: assetGenerations[0]?.generationId,
      user: 'sarah@company.com',
      comment: 'Love the color scheme! Could we try a slightly bolder font?',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'open'
    },
    {
      id: 2,
      assetId: assetGenerations[1]?.generationId,
      user: 'mike@company.com',
      comment: 'This works perfectly for our campaign. Ready to approve!',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      status: 'resolved'
    }
  ]

  const roleOptions = [
    { value: 'viewer', label: 'Viewer', description: 'Can view assets and leave comments' },
    { value: 'editor', label: 'Editor', description: 'Can generate assets and edit brand kit' },
    { value: 'admin', label: 'Admin', description: 'Full access including user management' }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text mb-2">Collaboration</h1>
          <p className="text-muted">Work together with your team on brand assets</p>
        </div>
        
        <button
          onClick={() => setShowInviteModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Invite Team Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Team Members */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Team Members</h3>
            
            {/* Current User */}
            <div className="flex items-center justify-between p-4 bg-bg rounded-lg mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">ME</span>
                </div>
                <div>
                  <div className="font-medium text-text">demo@brandforge.ai</div>
                  <div className="text-sm text-muted">Owner</div>
                </div>
              </div>
              <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                Owner
              </span>
            </div>

            {/* Collaborators */}
            {collaborations.map((collab) => (
              <div key={collab.collaborationId} className="flex items-center justify-between p-4 border border-muted/20 rounded-lg mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {collab.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-text">{collab.email}</div>
                    <div className="text-sm text-muted capitalize">{collab.role}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    collab.status === 'pending' 
                      ? 'bg-yellow-100 text-yellow-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {collab.status}
                  </span>
                  <button className="text-muted hover:text-red-500 p-1">
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}

            {collaborations.length === 0 && (
              <div className="text-center py-8">
                <Users size={48} className="text-muted mx-auto mb-4" />
                <h4 className="text-lg font-medium text-text mb-2">No team members yet</h4>
                <p className="text-muted mb-4">Invite your team to start collaborating</p>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="btn-primary"
                >
                  Invite First Member
                </button>
              </div>
            )}
          </div>

          {/* Recent Comments */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Recent Comments</h3>
            
            <div className="space-y-4">
              {mockComments.map((comment) => (
                <div key={comment.id} className="border border-muted/20 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {comment.user.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-text">{comment.user}</span>
                        <span className="text-xs text-muted">
                          {new Date(comment.timestamp).toLocaleDateString()}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          comment.status === 'open'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {comment.status}
                        </span>
                      </div>
                      <p className="text-text">{comment.comment}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <button className="text-xs text-primary hover:text-primary/80">
                          Reply
                        </button>
                        {comment.status === 'open' && (
                          <button className="text-xs text-green-600 hover:text-green-700">
                            Resolve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {mockComments.length === 0 && (
                <div className="text-center py-8">
                  <MessageCircle size={48} className="text-muted mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-text mb-2">No comments yet</h4>
                  <p className="text-muted">Comments on assets will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Check size={16} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text">
                    <strong>mike@company.com</strong> approved the logo design
                  </p>
                  <p className="text-xs text-muted">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageCircle size={16} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text">
                    <strong>sarah@company.com</strong> left a comment on the banner
                  </p>
                  <p className="text-xs text-muted">4 hours ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Plus size={16} className="text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text">
                    New asset generated: Instagram post
                  </p>
                  <p className="text-xs text-muted">6 hours ago</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Collaboration Tips</h3>
            <div className="space-y-3 text-sm text-muted">
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Use @mentions to notify specific team members</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Leave detailed feedback to improve asset quality</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Resolve comments when feedback is addressed</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>Use version history to track changes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Invite Team Member</h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-muted hover:text-text"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="input"
                >
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-muted mt-1">
                  {roleOptions.find(r => r.value === inviteRole)?.description}
                </p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  disabled={!inviteEmail.trim()}
                  className="btn-primary flex-1"
                >
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Collaboration