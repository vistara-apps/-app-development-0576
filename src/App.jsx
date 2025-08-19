import React, { useState } from 'react'
import AppShell from './components/AppShell'
import PetSignDesigner from './components/PetSignDesigner'
import Hero from './components/Hero'
import FeaturedDesigns from './components/FeaturedDesigns'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const renderContent = () => {
    switch (currentView) {
      case 'designer':
        return <PetSignDesigner onBack={() => setCurrentView('home')} />
      case 'home':
      default:
        return (
          <>
            <Hero onStartDesigning={() => setCurrentView('designer')} />
            <FeaturedDesigns onStartDesigning={() => setCurrentView('designer')} />
          </>
        )
    }
  }

  return (
    <AppShell onStartDesigning={() => setCurrentView('designer')}>
      {renderContent()}
    </AppShell>
  )
}

export default App