import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AssetGeneration from './pages/AssetGeneration'
import BrandKit from './pages/BrandKit'
import Collaboration from './pages/Collaboration'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="generate" element={<AssetGeneration />} />
            <Route path="brand-kit" element={<BrandKit />} />
            <Route path="collaboration" element={<Collaboration />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App