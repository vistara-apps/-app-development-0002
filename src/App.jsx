import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ProjectProvider } from './contexts/ProjectContext'
import Header from './components/Header'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Generator from './pages/Generator'
import BrandKit from './pages/BrandKit'
import Analytics from './pages/Analytics'
import Collaboration from './pages/Collaboration'

function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <div className="min-h-screen bg-bg">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/generator" element={<Generator />} />
              <Route path="/brand-kit" element={<BrandKit />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/collaboration" element={<Collaboration />} />
            </Routes>
          </main>
        </div>
      </ProjectProvider>
    </AuthProvider>
  )
}

export default App