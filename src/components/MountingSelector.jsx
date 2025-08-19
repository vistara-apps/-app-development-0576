import React from 'react'
import { Home, TreePine, Link } from 'lucide-react'
import Card from './ui/Card'

const MountingSelector = ({ selected, onSelect }) => {
  const mountingOptions = [
    {
      id: 'wall',
      name: 'Wall Mount',
      description: 'Pre-drilled holes for easy wall mounting',
      price: 0,
      icon: Home,
      features: ['2 mounting holes', 'Screws included', 'Indoor/Outdoor'],
      bestFor: 'Walls, fences, garage doors'
    },
    {
      id: 'stake',
      name: 'Garden Stake',
      description: 'Steel stake for ground installation',
      price: 5,
      icon: TreePine,
      features: ['24" steel stake', 'Weather resistant', 'Easy installation'],
      bestFor: 'Gardens, lawns, flower beds'
    },
    {
      id: 'hanging',
      name: 'Hanging Chain',
      description: 'Decorative chain for hanging display',
      price: 8,
      icon: Link,
      features: ['Stainless steel chain', 'S-hooks included', 'Adjustable length'],
      bestFor: 'Porches, tree branches, hooks'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="body mb-6">
          Select how you'd like to mount or display your pet sign.
        </p>
      </div>

      <div className="space-y-4">
        {mountingOptions.map(option => {
          const IconComponent = option.icon
          return (
            <Card
              key={option.id}
              variant={selected === option.id ? "elevated" : "transparent"}
              className={`p-6 cursor-pointer transition-all hover:shadow-card ${
                selected === option.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onSelect(option.id)}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-textPrimary">{option.name}</h3>
                  </div>
                  
                  <p className="body mb-3">{option.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="caption font-medium mb-1">Features:</p>
                      <ul className="space-y-1">
                        {option.features.map(feature => (
                          <li key={feature} className="caption text-textSecondary">• {feature}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <p className="caption font-medium mb-1">Best for:</p>
                      <p className="caption text-textSecondary">{option.bestFor}</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-semibold text-textPrimary">
                    {option.price === 0 ? 'Included' : `+$${option.price}`}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default MountingSelector