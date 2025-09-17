import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { 
  Image, 
  Type, 
  Wand2, 
  Download, 
  RefreshCw, 
  Copy,
  Sparkles,
  Settings
} from 'lucide-react'
import toast from 'react-hot-toast'
import OpenAI from 'openai'

const Generator = () => {
  const { currentProject, addGeneration, brandKits } = useProject()
  const [activeTab, setActiveTab] = useState('image') // 'image' or 'text'
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedBrandKit, setSelectedBrandKit] = useState(null)

  // Mock OpenAI client - replace with real API key in production
  const openai = new OpenAI({
    apiKey: 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateImage = async () => {
    setLoading(true)
    try {
      // Mock image generation - in production, use real API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockImageUrl = `https://picsum.photos/512/512?random=${Date.now()}`
      const result = {
        type: 'image',
        prompt,
        generatedOutput: mockImageUrl,
        brandKitId: selectedBrandKit?.brandKitId
      }
      
      setGeneratedContent(result)
      addGeneration(result)
      toast.success('Image generated successfully!')
    } catch (error) {
      toast.error('Failed to generate image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const generateText = async () => {
    setLoading(true)
    try {
      // Mock text generation - in production, use real API
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const mockResponses = [
        "Transform your business with cutting-edge AI solutions that drive growth and innovation.",
        "Unlock the power of data-driven insights to make smarter business decisions every day.",
        "Experience seamless automation that saves time and increases productivity across your organization.",
        "Discover how our platform can revolutionize your workflow and boost team collaboration."
      ]
      
      const generatedText = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      
      const result = {
        type: 'text',
        prompt,
        generatedOutput: generatedText,
        brandKitId: selectedBrandKit?.brandKitId
      }
      
      setGeneratedContent(result)
      addGeneration(result)
      toast.success('Text generated successfully!')
    } catch (error) {
      toast.error('Failed to generate text. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }
    
    if (activeTab === 'image') {
      generateImage()
    } else {
      generateText()
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const downloadImage = (url) => {
    const link = document.createElement('a')
    link.href = url
    link.download = `generated-image-${Date.now()}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success('Image downloaded!')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">AI Asset Generator</h1>
        <p className="text-muted">
          Create stunning visuals and compelling copy with AI
          {currentProject && ` for ${currentProject.name}`}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Generation Panel */}
        <div className="lg:col-span-2">
          <div className="card">
            {/* Tabs */}
            <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('image')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'image'
                    ? 'bg-surface text-primary shadow-sm'
                    : 'text-muted hover:text-text'
                }`}
              >
                <Image className="w-4 h-4" />
                <span>Image Generation</span>
              </button>
              <button
                onClick={() => setActiveTab('text')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'text'
                    ? 'bg-surface text-primary shadow-sm'
                    : 'text-muted hover:text-text'
                }`}
              >
                <Type className="w-4 h-4" />
                <span>Text Generation</span>
              </button>
            </div>

            {/* Brand Kit Selection */}
            {brandKits.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-text mb-2">
                  Brand Kit (Optional)
                </label>
                <select
                  value={selectedBrandKit?.brandKitId || ''}
                  onChange={(e) => {
                    const kit = brandKits.find(k => k.brandKitId === e.target.value)
                    setSelectedBrandKit(kit || null)
                  }}
                  className="input"
                >
                  <option value="">No brand kit</option>
                  {brandKits.map((kit) => (
                    <option key={kit.brandKitId} value={kit.brandKitId}>
                      {kit.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-text mb-2">
                {activeTab === 'image' ? 'Describe the image you want to create' : 'Describe the copy you need'}
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={
                  activeTab === 'image'
                    ? 'e.g., A modern logo for a tech startup with blue and white colors, minimalist design'
                    : 'e.g., Write a compelling headline for a SaaS product that helps teams collaborate better'
                }
                className="input min-h-32"
                rows={4}
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  <span>Generate {activeTab === 'image' ? 'Image' : 'Text'}</span>
                </>
              )}
            </button>
          </div>

          {/* Generated Content */}
          {generatedContent && (
            <div className="card mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text">Generated Content</h3>
                <div className="flex space-x-2">
                  {generatedContent.type === 'image' ? (
                    <button
                      onClick={() => downloadImage(generatedContent.generatedOutput)}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => copyToClipboard(generatedContent.generatedOutput)}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </button>
                  )}
                  <button
                    onClick={handleGenerate}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Regenerate</span>
                  </button>
                </div>
              </div>

              {generatedContent.type === 'image' ? (
                <div className="space-y-4">
                  <img
                    src={generatedContent.generatedOutput}
                    alt="Generated content"
                    className="w-full max-w-lg mx-auto rounded-lg shadow-card"
                  />
                  <div className="text-sm text-muted p-4 bg-gray-50 rounded-lg">
                    <strong>Prompt:</strong> {generatedContent.prompt}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-text leading-relaxed">
                      {generatedContent.generatedOutput}
                    </p>
                  </div>
                  <div className="text-sm text-muted p-4 bg-gray-50 rounded-lg">
                    <strong>Prompt:</strong> {generatedContent.prompt}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Tips */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h3 className="font-semibold text-text">Pro Tips</h3>
            </div>
            <div className="space-y-3 text-sm text-muted">
              <p>• Be specific about style, colors, and mood</p>
              <p>• Include context about your target audience</p>
              <p>• Mention any brand elements you want included</p>
              <p>• Try different variations of your prompt</p>
            </div>
          </div>

          {/* Settings */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Settings className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-text">Settings</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Style
                </label>
                <select className="input">
                  <option>Professional</option>
                  <option>Creative</option>
                  <option>Minimalist</option>
                  <option>Bold</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Quality
                </label>
                <select className="input">
                  <option>Standard</option>
                  <option>High</option>
                  <option>Premium</option>
                </select>
              </div>
            </div>
          </div>

          {/* Usage */}
          <div className="card">
            <h3 className="font-semibold text-text mb-4">Usage This Month</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Generations</span>
                <span className="text-sm font-medium text-text">47 / 200</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full" 
                  style={{ width: '23.5%' }}
                ></div>
              </div>
              <p className="text-xs text-muted">
                Resets on the 1st of each month
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generator