import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Palette, Upload, Plus, X, Save } from 'lucide-react'

function BrandKit() {
  const { brandKits, updateBrandKit } = useApp()
  const [activeBrandKit, setActiveBrandKit] = useState(brandKits[0] || null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedKit, setEditedKit] = useState(activeBrandKit)

  const handleSave = () => {
    updateBrandKit(editedKit)
    setActiveBrandKit(editedKit)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedKit(activeBrandKit)
    setIsEditing(false)
  }

  const addColor = () => {
    setEditedKit({
      ...editedKit,
      colorPalette: [...editedKit.colorPalette, '#000000']
    })
  }

  const removeColor = (index) => {
    setEditedKit({
      ...editedKit,
      colorPalette: editedKit.colorPalette.filter((_, i) => i !== index)
    })
  }

  const updateColor = (index, color) => {
    const newPalette = [...editedKit.colorPalette]
    newPalette[index] = color
    setEditedKit({
      ...editedKit,
      colorPalette: newPalette
    })
  }

  const addFont = () => {
    const newFont = prompt('Enter font name:')
    if (newFont) {
      setEditedKit({
        ...editedKit,
        fonts: [...editedKit.fonts, newFont]
      })
    }
  }

  const removeFont = (index) => {
    setEditedKit({
      ...editedKit,
      fonts: editedKit.fonts.filter((_, i) => i !== index)
    })
  }

  if (!activeBrandKit) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="text-4xl font-bold text-text mb-2">Brand Kit</h1>
          <p className="text-muted">Manage your brand assets and guidelines</p>
        </div>
        
        <div className="card text-center py-12">
          <Palette size={64} className="text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No Brand Kit Found</h3>
          <p className="text-muted mb-6">Create your first brand kit to ensure consistent branding across all assets</p>
          <button className="btn-primary">Create Brand Kit</button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text mb-2">Brand Kit</h1>
          <p className="text-muted">Manage your brand assets and guidelines</p>
        </div>
        
        <div className="flex space-x-3">
          {isEditing ? (
            <>
              <button onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
                <Save size={20} />
                <span>Save Changes</span>
              </button>
            </>
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="btn-primary"
            >
              Edit Brand Kit
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Brand Kit Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Kit Name</label>
                <input
                  type="text"
                  value={isEditing ? editedKit.name : activeBrandKit.name}
                  onChange={(e) => setEditedKit({ ...editedKit, name: e.target.value })}
                  disabled={!isEditing}
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">Brand Guidelines</label>
                <textarea
                  value={isEditing ? editedKit.guidelines : activeBrandKit.guidelines}
                  onChange={(e) => setEditedKit({ ...editedKit, guidelines: e.target.value })}
                  disabled={!isEditing}
                  rows={4}
                  className="input resize-none"
                />
              </div>
            </div>
          </div>

          {/* Logo Assets */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Logo Assets</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
              {(isEditing ? editedKit.logoUrls : activeBrandKit.logoUrls).map((url, index) => (
                <div key={index} className="relative group">
                  <img
                    src={url}
                    alt={`Logo ${index + 1}`}
                    className="w-full h-24 object-contain bg-bg rounded-lg border border-muted/20"
                  />
                  {isEditing && (
                    <button className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
              
              {isEditing && (
                <button className="h-24 border-2 border-dashed border-muted/30 rounded-lg flex flex-col items-center justify-center text-muted hover:border-primary/50 hover:text-primary transition-colors">
                  <Upload size={20} className="mb-1" />
                  <span className="text-xs">Upload Logo</span>
                </button>
              )}
            </div>
          </div>

          {/* Color Palette */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Color Palette</h3>
              {isEditing && (
                <button
                  onClick={addColor}
                  className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1"
                >
                  <Plus size={16} />
                  <span>Add Color</span>
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {(isEditing ? editedKit.colorPalette : activeBrandKit.colorPalette).map((color, index) => (
                <div key={index} className="relative group">
                  <div
                    className="w-full h-16 rounded-lg border border-muted/20 cursor-pointer"
                    style={{ backgroundColor: color }}
                    onClick={() => {
                      if (isEditing) {
                        const newColor = prompt('Enter hex color:', color)
                        if (newColor) updateColor(index, newColor)
                      }
                    }}
                  />
                  <div className="text-xs text-center text-muted mt-1 font-mono">
                    {color.toUpperCase()}
                  </div>
                  {isEditing && (
                    <button
                      onClick={() => removeColor(index)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">Typography</h3>
              {isEditing && (
                <button
                  onClick={addFont}
                  className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1"
                >
                  <Plus size={16} />
                  <span>Add Font</span>
                </button>
              )}
            </div>
            
            <div className="space-y-3">
              {(isEditing ? editedKit.fonts : activeBrandKit.fonts).map((font, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                  <div>
                    <div className="font-medium text-text" style={{ fontFamily: font }}>
                      {font}
                    </div>
                    <div className="text-sm text-muted" style={{ fontFamily: font }}>
                      The quick brown fox jumps over the lazy dog
                    </div>
                  </div>
                  {isEditing && (
                    <button
                      onClick={() => removeFont(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Kit Preview */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Brand Preview</h3>
            
            {/* Sample Business Card */}
            <div className="bg-surface border border-muted/20 rounded-lg p-4 mb-4">
              <div className="text-sm text-muted mb-2">Business Card Preview</div>
              <div 
                className="w-full h-32 rounded-md p-4 flex flex-col justify-between"
                style={{ 
                  backgroundColor: activeBrandKit.colorPalette[0],
                  color: 'white'
                }}
              >
                <div className="text-xs opacity-75">LOGO</div>
                <div>
                  <div className="font-semibold text-sm">Your Company</div>
                  <div className="text-xs opacity-90">your@email.com</div>
                </div>
              </div>
            </div>

            {/* Sample Social Post */}
            <div className="bg-surface border border-muted/20 rounded-lg p-4">
              <div className="text-sm text-muted mb-2">Social Media Preview</div>
              <div className="bg-bg rounded-md p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <div 
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: activeBrandKit.colorPalette[1] }}
                  />
                  <div>
                    <div className="font-semibold text-sm">Your Brand</div>
                    <div className="text-xs text-muted">@yourbrand</div>
                  </div>
                </div>
                <div className="text-sm text-text">
                  Sample social media post with your brand colors and typography.
                </div>
                <div 
                  className="w-full h-20 rounded-md mt-3"
                  style={{ backgroundColor: activeBrandKit.colorPalette[2] }}
                />
              </div>
            </div>
          </div>

          {/* Usage Guidelines */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Usage Guidelines</h3>
            <div className="space-y-3 text-sm text-muted">
              <div>
                <strong className="text-text">Colors:</strong> Use primary color for CTAs and accents
              </div>
              <div>
                <strong className="text-text">Typography:</strong> Maintain hierarchy with font weights
              </div>
              <div>
                <strong className="text-text">Logo:</strong> Ensure proper spacing and contrast
              </div>
              <div>
                <strong className="text-text">Consistency:</strong> Apply across all touchpoints
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BrandKit