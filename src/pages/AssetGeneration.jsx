import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Sparkles, Image, Type, Download, RefreshCw, Copy } from 'lucide-react'

function AssetGeneration() {
  const { generateAsset, isGenerating, assetGenerations, brandKits } = useApp()
  const [activeType, setActiveType] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [selectedBrandKit, setSelectedBrandKit] = useState(brandKits[0]?.brandKitId || '')

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    await generateAsset(activeType, prompt, selectedBrandKit)
    setPrompt('')
  }

  const assetTypes = [
    { id: 'image', label: 'Visual Asset', icon: Image, description: 'Generate logos, banners, social media posts' },
    { id: 'text', label: 'Marketing Copy', icon: Type, description: 'Create headlines, ad copy, product descriptions' }
  ]

  const promptSuggestions = {
    image: [
      'Modern minimalist logo for tech startup',
      'Instagram post for product launch',
      'Professional LinkedIn banner',
      'Website hero section illustration'
    ],
    text: [
      'Compelling headline for SaaS product',
      'Facebook ad copy for e-commerce',
      'Product description for mobile app',
      'Email subject line for newsletter'
    ]
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text mb-2">Generate Assets</h1>
        <p className="text-muted">Create stunning visuals and compelling copy with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generation Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Asset Type Selection */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Choose Asset Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assetTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setActiveType(type.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    activeType === type.id
                      ? 'border-primary bg-primary/5'
                      : 'border-muted/20 hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <type.icon size={24} className={activeType === type.id ? 'text-primary' : 'text-muted'} />
                    <h4 className="font-semibold text-text">{type.label}</h4>
                  </div>
                  <p className="text-sm text-muted">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Brand Kit Selection */}
          {brandKits.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text mb-4">Brand Kit</h3>
              <select 
                value={selectedBrandKit}
                onChange={(e) => setSelectedBrandKit(e.target.value)}
                className="input"
              >
                {brandKits.map((kit) => (
                  <option key={kit.brandKitId} value={kit.brandKitId}>
                    {kit.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Prompt Input */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text mb-4">Describe Your Asset</h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe the ${activeType} you want to generate...`}
              className="input min-h-[120px] resize-none"
            />
            
            {/* Prompt Suggestions */}
            <div className="mt-4">
              <p className="text-sm font-medium text-muted mb-2">Suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {promptSuggestions[activeType].map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(suggestion)}
                    className="text-xs px-3 py-1 bg-bg rounded-full text-muted hover:text-text hover:bg-muted/10 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="btn-primary w-full mt-4 flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={20} className="animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Generate Asset</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Recent Generations */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Recent Generations</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {assetGenerations.length > 0 ? (
              assetGenerations.map((generation) => (
                <div key={generation.generationId} className="border border-muted/20 rounded-lg p-4">
                  {generation.type === 'image' ? (
                    <img 
                      src={generation.generatedOutput}
                      alt="Generated asset"
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                  ) : (
                    <div className="bg-bg rounded-md p-3 mb-3">
                      <p className="text-sm text-text">{generation.generatedOutput}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text capitalize">
                      {generation.type}
                    </span>
                    <span className="text-xs text-muted">
                      {new Date(generation.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    {generation.type === 'image' ? (
                      <button className="flex-1 text-xs py-2 px-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center space-x-1">
                        <Download size={14} />
                        <span>Download</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => navigator.clipboard.writeText(generation.generatedOutput)}
                        className="flex-1 text-xs py-2 px-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center space-x-1"
                      >
                        <Copy size={14} />
                        <span>Copy</span>
                      </button>
                    )}
                    <button className="text-xs py-2 px-3 border border-muted/30 rounded-md hover:bg-muted/10 transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Sparkles size={32} className="text-muted mx-auto mb-2" />
                <p className="text-sm text-muted">No generations yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AssetGeneration