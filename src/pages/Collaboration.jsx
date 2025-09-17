import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { useAuth } from '../contexts/AuthContext'
import { 
  Users, 
  Plus, 
  MessageCircle, 
  Clock, 
  Send,
  UserPlus,
  Crown,
  Eye,
  Edit,
  Share2,
  MoreVertical
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'

const Collaboration = () => {
  const { currentProject, generations } = useProject()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('team') // 'team', 'comments', 'activity'
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('editor')
  const [newComment, setNewComment] = useState('')
  const [selectedAsset, setSelectedAsset] = useState(null)

  // Mock data - in production, fetch from your API
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Chen',
      email: 'sarah@company.com',
      role: 'owner',
      avatar: null,
      status: 'online',
      joinedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: 2,
      name: 'Mike Johnson',
      email: 'mike@company.com',
      role: 'editor',
      avatar: null,
      status: 'offline',
      joinedAt: '2024-01-16T14:30:00Z'
    },
    {
      id: 3,
      name: 'Emma Davis',
      email: 'emma@company.com',
      role: 'viewer',
      avatar: null,
      status: 'online',
      joinedAt: '2024-01-18T09:15:00Z'
    }
  ]

  const comments = [
    {
      id: 1,
      assetId: 'gen_1',
      author: 'Sarah Chen',
      content: 'Love the color scheme here! Could we try a slightly darker blue?',
      createdAt: '2024-01-20T10:30:00Z',
      replies: [
        {
          id: 2,
          author: 'Mike Johnson',
          content: 'I agree, that would make it pop more against the white background.',
          createdAt: '2024-01-20T11:15:00Z'
        }
      ]
    },
    {
      id: 3,
      assetId: 'gen_2',
      author: 'Emma Davis',
      content: 'This copy is really engaging! Perfect for our target audience.',
      createdAt: '2024-01-20T15:45:00Z',
      replies: []
    }
  ]

  const activities = [
    {
      id: 1,
      type: 'generation',
      user: 'Sarah Chen',
      action: 'generated a new image',
      target: 'Product Hero Banner',
      timestamp: '2024-01-20T16:30:00Z'
    },
    {
      id: 2,
      type: 'comment',
      user: 'Mike Johnson',
      action: 'commented on',
      target: 'Email Header Design',
      timestamp: '2024-01-20T15:20:00Z'
    },
    {
      id: 3,
      type: 'member',
      user: 'Emma Davis',
      action: 'joined the project',
      target: null,
      timestamp: '2024-01-18T09:15:00Z'
    }
  ]

  const handleInviteMember = () => {
    if (!inviteEmail.trim()) {
      toast.error('Please enter an email address')
      return
    }

    // Mock invite - in production, send actual invitation
    toast.success(`Invitation sent to ${inviteEmail}`)
    setInviteEmail('')
    setShowInviteModal(false)
  }

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedAsset) {
      toast.error('Please select an asset and enter a comment')
      return
    }

    // Mock comment - in production, save to database
    toast.success('Comment added')
    setNewComment('')
    setSelectedAsset(null)
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'owner':
        return <Crown className="w-4 h-4 text-accent" />
      case 'editor':
        return <Edit className="w-4 h-4 text-primary" />
      default:
        return <Eye className="w-4 h-4 text-muted" />
    }
  }

  const getRoleName = (role) => {
    switch (role) {
      case 'owner':
        return 'Owner'
      case 'editor':
        return 'Editor'
      default:
        return 'Viewer'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Team Collaboration</h1>
          <p className="text-muted">
            Collaborate with your team on brand assets
            {currentProject && ` for ${currentProject.name}`}
          </p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('team')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'team'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-muted hover:text-text'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Team Members</span>
        </button>
        <button
          onClick={() => setActiveTab('comments')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'comments'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-muted hover:text-text'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Comments</span>
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'activity'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-muted hover:text-text'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Activity</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          {/* Team Members List */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-6">Team Members ({teamMembers.length})</h3>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-semibold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        member.status === 'online' ? 'bg-green-500' : 'bg-gray-300'
                      }`}></div>
                    </div>
                    <div>
                      <h4 className="font-medium text-text">{member.name}</h4>
                      <p className="text-sm text-muted">{member.email}</p>
                      <p className="text-xs text-muted">
                        Joined {formatDistanceToNow(new Date(member.joinedAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      {getRoleIcon(member.role)}
                      <span className="text-sm text-muted">{getRoleName(member.role)}</span>
                    </div>
                    <button className="p-2 text-muted hover:text-text">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Permissions Guide */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Role Permissions</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Crown className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium text-text">Owner</p>
                  <p className="text-sm text-muted">Full access to all features, can manage team members and billing</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Edit className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-text">Editor</p>
                  <p className="text-sm text-muted">Can generate assets, comment, and collaborate on projects</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Eye className="w-5 h-5 text-muted" />
                <div>
                  <p className="font-medium text-text">Viewer</p>
                  <p className="text-sm text-muted">Can view assets and leave comments, cannot generate new assets</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'comments' && (
        <div className="space-y-6">
          {/* Add Comment */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Add Comment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Select Asset
                </label>
                <select
                  value={selectedAsset || ''}
                  onChange={(e) => setSelectedAsset(e.target.value)}
                  className="input"
                >
                  <option value="">Choose an asset...</option>
                  {generations.map((gen) => (
                    <option key={gen.generationId} value={gen.generationId}>
                      {gen.type} - {gen.prompt.substring(0, 50)}...
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Comment
                </label>
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts, feedback, or suggestions..."
                  className="input min-h-24"
                  rows={3}
                />
              </div>
              <button
                onClick={handleAddComment}
                className="btn-primary flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Add Comment</span>
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-6">Recent Comments</h3>
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-l-4 border-primary/20 pl-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs text-primary font-semibold">
                        {comment.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-text">{comment.author}</span>
                        <span className="text-sm text-muted">
                          {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-muted mb-2">{comment.content}</p>
                      
                      {/* Replies */}
                      {comment.replies.length > 0 && (
                        <div className="ml-4 pt-3 border-t border-gray-100 space-y-3">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                                <span className="text-xs text-accent font-semibold">
                                  {reply.author.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="text-sm font-medium text-text">{reply.author}</span>
                                  <span className="text-xs text-muted">
                                    {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                                  </span>
                                </div>
                                <p className="text-sm text-muted">{reply.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  {activity.type === 'generation' && <Plus className="w-5 h-5 text-primary" />}
                  {activity.type === 'comment' && <MessageCircle className="w-5 h-5 text-accent" />}
                  {activity.type === 'member' && <Users className="w-5 h-5 text-muted" />}
                </div>
                <div className="flex-1">
                  <p className="text-text">
                    <span className="font-medium">{activity.user}</span>{' '}
                    {activity.action}{' '}
                    {activity.target && <span className="font-medium">"{activity.target}"</span>}
                  </p>
                  <p className="text-sm text-muted">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-text mb-4">Invite Team Member</h3>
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
                  <option value="viewer">Viewer</option>
                  <option value="editor">Editor</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button onClick={handleInviteMember} className="btn-primary flex-1">
                Send Invitation
              </button>
              <button 
                onClick={() => setShowInviteModal(false)} 
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Collaboration