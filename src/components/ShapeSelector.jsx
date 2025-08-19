import React from 'react'
import Card from './ui/Card'

const ShapeSelector = ({ selected, onSelect }) => {
  const breeds = [
    { id: 1, name: 'Golden Retriever', category: 'Large' },
    { id: 2, name: 'German Shepherd', category: 'Large' },
    { id: 3, name: 'Labrador', category: 'Large' },
    { id: 4, name: 'French Bulldog', category: 'Small' },
    { id: 5, name: 'Bulldog', category: 'Medium' },
    { id: 6, name: 'Poodle', category: 'Medium' },
    { id: 7, name: 'Beagle', category: 'Medium' },
    { id: 8, name: 'Rottweiler', category: 'Large' },
    { id: 9, name: 'Yorkshire Terrier', category: 'Small' },
    { id: 10, name: 'Dachshund', category: 'Small' },
    { id: 11, name: 'Siberian Husky', category: 'Large' },
    { id: 12, name: 'Boston Terrier', category: 'Small' }
  ]

  const categories = ['All', 'Small', 'Medium', 'Large']
  const [selectedCategory, setSelectedCategory] = React.useState('All')

  const filteredBreeds = selectedCategory === 'All' 
    ? breeds 
    : breeds.filter(breed => breed.category === selectedCategory)

  return (
    <div className="space-y-6">
      <div>
        <p className="body mb-4">Choose your pet's breed to create a custom silhouette for your sign.</p>
        
        {/* Category Filter */}
        <div className="flex gap-2 mb-6">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-surface text-textSecondary border border-border hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
        {filteredBreeds.map(breed => (
          <Card
            key={breed.id}
            variant={selected?.id === breed.id ? "elevated" : "transparent"}
            className={`p-4 cursor-pointer transition-all hover:shadow-card ${
              selected?.id === breed.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => onSelect(breed)}
          >
            <div className="aspect-square bg-primary/5 rounded-lg mb-3 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-12 h-12 text-primary">
                <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 35 80, 50 90 C65 80, 85 65, 85 45 C85 25, 70 10, 50 10 Z" fill="currentColor" />
              </svg>
            </div>
            <h3 className="font-medium text-sm text-textPrimary text-center">{breed.name}</h3>
            <p className="caption text-center">{breed.category}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default ShapeSelector