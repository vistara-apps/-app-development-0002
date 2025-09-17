import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'demo@brandforge.ai',
    subscriptionPlan: 'Pro',
    createdAt: new Date().toISOString()
  },
  currentProject: {
    projectId: 'project-1',
    name: 'Sample Brand Project',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  projects: [
    {
      projectId: 'project-1',
      name: 'Sample Brand Project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  brandKits: [
    {
      brandKitId: 'brand-1',
      projectId: 'project-1',
      name: 'Main Brand Kit',
      logoUrls: ['/api/placeholder/150/50'],
      colorPalette: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'],
      fonts: ['Inter', 'Roboto'],
      guidelines: 'Modern, clean, professional aesthetic'
    }
  ],
  assetGenerations: [],
  collaborations: [],
  analyticsData: [],
  isGenerating: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload }
    case 'ADD_ASSET_GENERATION':
      return {
        ...state,
        assetGenerations: [action.payload, ...state.assetGenerations]
      }
    case 'UPDATE_BRAND_KIT':
      return {
        ...state,
        brandKits: state.brandKits.map(kit =>
          kit.brandKitId === action.payload.brandKitId ? action.payload : kit
        )
      }
    case 'ADD_COLLABORATION':
      return {
        ...state,
        collaborations: [action.payload, ...state.collaborations]
      }
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const generateAsset = async (type, prompt, brandKitId) => {
    dispatch({ type: 'SET_GENERATING', payload: true })
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const generation = {
        generationId: `gen-${Date.now()}`,
        projectId: state.currentProject.projectId,
        type,
        prompt,
        generatedOutput: type === 'image' 
          ? `https://picsum.photos/800/600?random=${Date.now()}`
          : generateSampleText(prompt),
        createdAt: new Date().toISOString(),
        status: 'completed'
      }
      
      dispatch({ type: 'ADD_ASSET_GENERATION', payload: generation })
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      dispatch({ type: 'SET_GENERATING', payload: false })
    }
  }

  const generateSampleText = (prompt) => {
    const samples = {
      'headline': 'Transform Your Brand with AI-Powered Creative Solutions',
      'ad copy': 'Discover the power of automated brand consistency. Generate stunning visuals and compelling copy that perfectly matches your brand identity.',
      'product description': 'Revolutionary AI technology meets intuitive design. Create professional marketing assets in minutes, not hours.',
      'social media': '🚀 Elevate your brand with AI! Create stunning visuals and copy that convert. #BrandForge #AI #Marketing'
    }
    
    const type = Object.keys(samples).find(key => prompt.toLowerCase().includes(key)) || 'headline'
    return samples[type]
  }

  const updateBrandKit = (brandKit) => {
    dispatch({ type: 'UPDATE_BRAND_KIT', payload: brandKit })
  }

  const addCollaboration = (collaboration) => {
    dispatch({ type: 'ADD_COLLABORATION', payload: collaboration })
  }

  const value = {
    ...state,
    generateAsset,
    updateBrandKit,
    addCollaboration
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}