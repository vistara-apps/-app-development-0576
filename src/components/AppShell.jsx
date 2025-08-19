import React from 'react'
import { Heart, Menu, X } from 'lucide-react'
import Button from './ui/Button'

const AppShell = ({ children, onStartDesigning }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-border sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-primary fill-current" />
              <h1 className="text-xl font-bold text-textPrimary">PetSign Studio</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="body hover:text-textPrimary transition-colors">Gallery</a>
              <a href="#" className="body hover:text-textPrimary transition-colors">Materials</a>
              <a href="#" className="body hover:text-textPrimary transition-colors">Support</a>
            </nav>

            <div className="flex items-center gap-4">
              <Button 
                variant="primary" 
                onClick={onStartDesigning}
                className="hidden md:flex"
              >
                Start Designing
              </Button>
              
              <button
                className="md:hidden p-2 text-textSecondary hover:text-textPrimary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-surface">
            <div className="container py-4 space-y-4">
              <a href="#" className="block body hover:text-textPrimary">Gallery</a>
              <a href="#" className="block body hover:text-textPrimary">Materials</a>
              <a href="#" className="block body hover:text-textPrimary">Support</a>
              <Button variant="primary" onClick={onStartDesigning} className="w-full">
                Start Designing
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {children}
      </main>

      <footer className="bg-surface border-t border-border mt-16">
        <div className="container py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-primary fill-current" />
                <span className="font-semibold text-textPrimary">PetSign Studio</span>
              </div>
              <p className="body">Express your pet's personality with custom street signs designed just for them.</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-textPrimary mb-4">Products</h3>
              <ul className="space-y-2">
                <li><a href="#" className="body hover:text-textPrimary">Custom Signs</a></li>
                <li><a href="#" className="body hover:text-textPrimary">Materials</a></li>
                <li><a href="#" className="body hover:text-textPrimary">Mounting Options</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-textPrimary mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="body hover:text-textPrimary">Contact Us</a></li>
                <li><a href="#" className="body hover:text-textPrimary">FAQ</a></li>
                <li><a href="#" className="body hover:text-textPrimary">Shipping</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="caption">© 2024 PetSign Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell