import React from 'react'
import Card from './ui/Card'
import Button from './ui/Button'

const FeaturedDesigns = ({ onStartDesigning }) => {
  const featuredBreeds = [
    { name: 'Golden Retriever', popularity: 'Most Popular' },
    { name: 'German Shepherd', popularity: 'Trending' },
    { name: 'Labrador', popularity: 'Classic' },
    { name: 'French Bulldog', popularity: 'Cute & Compact' },
  ]

  return (
    <section className="container py-16">
      <div className="text-center mb-12">
        <h2 className="headline mb-4">Featured Breeds</h2>
        <p className="body max-w-2xl mx-auto">
          Explore our most popular pet breeds and get inspired for your custom sign design.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {featuredBreeds.map((breed, index) => (
          <Card key={index} variant="elevated" className="p-6 hover:shadow-modal transition-shadow cursor-pointer group">
            <div className="aspect-square bg-primary/5 rounded-lg mb-4 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-primary">
                <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 35 80, 50 90 C65 80, 85 65, 85 45 C85 25, 70 10, 50 10 Z" fill="currentColor" />
              </svg>
            </div>
            <h3 className="font-semibold text-textPrimary mb-2">{breed.name}</h3>
            <p className="caption mb-4">{breed.popularity}</p>
            <Button variant="outline" size="sm" className="w-full" onClick={onStartDesigning}>
              Use This Breed
            </Button>
          </Card>
        ))}
      </div>
      
      <div className="text-center">
        <Button variant="primary" onClick={onStartDesigning}>
          Browse All Breeds
        </Button>
      </div>
    </section>
  )
}

export default FeaturedDesigns