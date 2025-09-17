import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const ProjectContext = createContext()

export const useProject = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [currentProject, setCurrentProject] = useState(null)
  const [brandKits, setBrandKits] = useState([])
  const [generations, setGenerations] = useState([])

  // Load projects on user change
  useEffect(() => {
    if (user) {
      const savedProjects = localStorage.getItem(`projects_${user.userId}`)
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects))
      } else {
        // Create default project
        const defaultProject = {
          projectId: 'project_1',
          userId: user.userId,
          name: 'My First Project',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        setProjects([defaultProject])
        setCurrentProject(defaultProject)
      }
    }
  }, [user])

  // Save projects to localStorage
  useEffect(() => {
    if (user && projects.length > 0) {
      localStorage.setItem(`projects_${user.userId}`, JSON.stringify(projects))
    }
  }, [user, projects])

  const createProject = (name) => {
    const newProject = {
      projectId: `project_${Date.now()}`,
      userId: user.userId,
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setProjects(prev => [...prev, newProject])
    setCurrentProject(newProject)
    return newProject
  }

  const createBrandKit = (name, data) => {
    const newBrandKit = {
      brandKitId: `brandkit_${Date.now()}`,
      projectId: currentProject?.projectId,
      name,
      logoUrls: data.logoUrls || [],
      colorPalette: data.colorPalette || [],
      fonts: data.fonts || [],
      guidelines: data.guidelines || '',
      createdAt: new Date().toISOString()
    }
    setBrandKits(prev => [...prev, newBrandKit])
    return newBrandKit
  }

  const addGeneration = (generation) => {
    const newGeneration = {
      generationId: `gen_${Date.now()}`,
      projectId: currentProject?.projectId,
      ...generation,
      createdAt: new Date().toISOString(),
      status: 'completed'
    }
    setGenerations(prev => [...prev, newGeneration])
    return newGeneration
  }

  const value = {
    projects,
    currentProject,
    setCurrentProject,
    createProject,
    brandKits,
    createBrandKit,
    generations,
    addGeneration
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}