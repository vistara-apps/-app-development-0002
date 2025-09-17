import React, { useState, useCallback } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { useDropzone } from 'react-dropzone'
import { 
  Upload, 
  Palette, 
  Type, 
  FileText, 
  Plus, 
  X, 
  Eye,
  Download,
  Edit
} from 'lucide-react'
import toast from 'react-hot-toast'

const BrandKit = () => {
  const { currentProject, brandKits, createBrandKit } = useProject()
  const [activeKit, setActiveKit] = useState(brandKits[0] || null)
  const [showNewKit, setShowNewKit] = useState(false)
  const [newKitName, setNewKitName] = useState('')
  const [uploadedLogos, setUploadedLogos] = useState([])
  const [colorPalette, setColorPalette] = useState(['#1f2937', '#3b82f6', '#f59e0b'])
  const [selectedFonts, setSelectedFonts] = useState(['Inter', 'Roboto'])
  const [guidelines, setGuidelines] = useState('')

  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = () => {
        setUploadedLogos(prev => [...prev, {
          id: Date.now(),
          name: file.name,
          url: reader.result,
          size: file.size
        }])
      }
      reader.readAsDataURL(file)
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.svg']
    },
    maxSize: 5 * 1024 * 1024 // 5MB
  })

  const handleCreateBrandKit = () => {
    if (!newKitName.trim()) {
      toast.error('Please enter a brand kit name')
      return
    }

    const newKit = createBrandKit(newKitName, {
      logoUrls: uploadedLogos.map(logo => logo.url),
      colorPalette,
      fonts: selectedFonts,
      guidelines
    })

    setActiveKit(newKit)
    setShowNewKit(false)
    setNewKitName('')
    toast.success('Brand kit created successfully!')
  }

  const addColor = () => {
    setColorPalette(prev => [...prev, '#000000'])
  }

  const updateColor = (index, color) => {
    setColorPalette(prev => prev.map((c, i) => i === index ? color : c))
  }

  const removeColor = (index) => {
    setColorPalette(prev => prev.filter((_, i) => i !== index))
  }

  const addFont = (font) => {
    if (font && !selectedFonts.includes(font)) {
      setSelectedFonts(prev => [...prev, font])
    }
  }

  const removeFont = (font) => {
    setSelectedFonts(prev => prev.filter(f => f !== font))
  }

  const removeLogo = (logoId) => {
    setUploadedLogos(prev => prev.filter(logo => logo.id !== logoId))
  }

  const popularFonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
    'Source Sans Pro', 'Raleway', 'Nunito', 'Playfair Display'
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Brand Kit Manager</h1>
          <p className="text-muted">
            Manage your brand assets and guidelines
            {currentProject && ` for ${currentProject.name}`}
          </p>
        </div>
        <button
          onClick={() => setShowNewKit(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Brand Kit</span>
        </button>
      </div>

      {/* New Brand Kit Modal */}
      {showNewKit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-text mb-4">Create Brand Kit</h3>
            <input
              type="text"
              value={newKitName}
              onChange={(e) => setNewKitName(e.target.value)}
              placeholder="Enter brand kit name"
              className="input mb-4"
              onKeyPress={(e) => e.key === 'Enter' && handleCreateBrandKit()}
            />
            <div className="flex space-x-3">
              <button onClick={handleCreateBrandKit} className="btn-primary flex-1">
                Create
              </button>
              <button 
                onClick={() => setShowNewKit(false)} 
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {brandKits.length === 0 ? (
        <div className="text-center py-12">
          <Palette className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No Brand Kits Yet</h3>
          <p className="text-muted mb-6">Create your first brand kit to maintain consistency across all generated assets.</p>
          <button
            onClick={() => setShowNewKit(true)}
            className="btn-primary"
          >
            Create Your First Brand Kit
          </button>
        </div>
      ) : (
        <>
          {/* Brand Kit Tabs */}
          {brandKits.length > 1 && (
            <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg overflow-x-auto">
              {brandKits.map((kit) => (
                <button
                  key={kit.brandKitId}
                  onClick={() => setActiveKit(kit)}
                  className={`px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${
                    activeKit?.brandKitId === kit.brandKitId
                      ? 'bg-surface text-primary shadow-sm'
                      : 'text-muted hover:text-text'
                  }`}
                >
                  {kit.name}
                </button>
              ))}
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Logo Upload */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
                  <Upload className="w-5 h-5" />
                  <span>Brand Logos</span>
                </h3>
                
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <Upload className="w-8 h-8 text-muted mx-auto mb-2" />
                  <p className="text-muted">
                    {isDragActive ? 'Drop files here' : 'Drag & drop logo files or click to browse'}
                  </p>
                  <p className="text-sm text-muted mt-1">PNG, JPG, SVG up to 5MB</p>
                </div>

                {uploadedLogos.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {uploadedLogos.map((logo) => (
                      <div key={logo.id} className="relative group">
                        <img
                          src={logo.url}
                          alt={logo.name}
                          className="w-full h-24 object-contain bg-gray-50 rounded-lg border"
                        />
                        <button
                          onClick={() => removeLogo(logo.id)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <p className="text-xs text-muted mt-1 truncate">{logo.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Color Palette */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
                  <Palette className="w-5 h-5" />
                  <span>Color Palette</span>
                </h3>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {colorPalette.map((color, index) => (
                    <div key={index} className="relative group">
                      <div
                        className="w-full h-20 rounded-lg border-2 border-gray-200 cursor-pointer relative overflow-hidden"
                        style={{ backgroundColor: color }}
                      >
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => updateColor(index, e.target.value)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <button
                          onClick={() => removeColor(index)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs text-muted mt-1 text-center font-mono">{color}</p>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={addColor}
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Color</span>
                </button>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Typography */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
                  <Type className="w-5 h-5" />
                  <span>Typography</span>
                </h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-text mb-2">
                    Select Brand Fonts
                  </label>
                  <select
                    onChange={(e) => {
                      addFont(e.target.value)
                      e.target.value = ''
                    }}
                    className="input"
                    defaultValue=""
                  >
                    <option value="">Choose a font...</option>
                    {popularFonts.map((font) => (
                      <option key={font} value={font}>{font}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  {selectedFonts.map((font) => (
                    <div key={font} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium" style={{ fontFamily: font }}>{font}</span>
                      <button
                        onClick={() => removeFont(font)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Guidelines */}
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Brand Guidelines</span>
                </h3>
                
                <textarea
                  value={guidelines}
                  onChange={(e) => setGuidelines(e.target.value)}
                  placeholder="Enter your brand guidelines, tone of voice, style preferences, and any specific requirements for generated content..."
                  className="input min-h-48"
                  rows={8}
                />
              </div>

              {/* Save Button */}
              <button
                onClick={handleCreateBrandKit}
                className="btn-primary w-full"
              >
                Save Brand Kit
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default BrandKit