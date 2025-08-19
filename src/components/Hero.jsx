import React from 'react'
import Button from './ui/Button'
import Card from './ui/Card'

const Hero = ({ onStartDesigning }) => {
  return (
    <section className="container py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="display mb-6">
            Design & Order Custom Pet Signs
          </h1>
          <p className="body text-lg mb-8">
            Express your pet's personality with personalized street signs featuring their breed and name. 
            Perfect for gardens, walls, or any space that needs a touch of pet love.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button variant="primary" size="lg" onClick={onStartDesigning}>
              Start Designing Now
            </Button>
            <Button variant="outline" size="lg">
              View Gallery
            </Button>
          </div>
          
          <div className="flex items-center gap-8 text-sm text-textSecondary">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Weather Resistant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>50+ Breeds Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Multiple Materials</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <Card variant="elevated" className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="aspect-square bg-surface rounded-lg shadow-card flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-20 h-20 text-primary">
                    <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 35 80, 50 90 C65 80, 85 65, 85 45 C85 25, 70 10, 50 10 Z" fill="currentColor" />
                  </svg>
                </div>
                <h3 className="headline mb-2">GOLDEN RETRIEVER WAY</h3>
                <p className="caption">Custom design preview</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Hero