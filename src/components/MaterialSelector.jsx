import React from 'react'
import { Shield, Droplets, Star } from 'lucide-react'
import Card from './ui/Card'

const MaterialSelector = ({ selected, onSelect }) => {
  const materials = [
    {
      id: 'aluminum',
      name: 'Aluminum',
      description: 'Lightweight, rust-resistant, perfect for outdoor use',
      price: 0,
      features: ['Weather Resistant', 'Lightweight', 'Durable'],
      icon: Shield,
      popular: false
    },
    {
      id: 'weatherproof_plastic',
      name: 'Weatherproof Plastic',
      description: 'Budget-friendly option with excellent weather resistance',
      price: -10,
      features: ['Waterproof', 'UV Resistant', 'Affordable'],
      icon: Droplets,
      popular: false
    },
    {
      id: 'premium_metal',
      name: 'Premium Metal',
      description: 'Heavy-duty steel with powder coating for maximum durability',
      price: 25,
      features: ['Ultra Durable', 'Premium Finish', 'Long Lasting'],
      icon: Star,
      popular: true
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="body mb-6">
          Choose the material for your pet sign. All materials are designed to withstand outdoor conditions.
        </p>
      </div>

      <div className="space-y-4">
        {materials.map(material => {
          const IconComponent = material.icon
          return (
            <Card
              key={material.id}
              variant={selected === material.id ? "elevated" : "transparent"}
              className={`p-6 cursor-pointer transition-all hover:shadow-card ${
                selected === material.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onSelect(material.id)}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-textPrimary">{material.name}</h3>
                    {material.popular && (
                      <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded-full">
                        Most Popular
                      </span>
                    )}
                  </div>
                  
                  <p className="body mb-3">{material.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {material.features.map(feature => (
                      <span key={feature} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-semibold text-textPrimary">
                    {material.price === 0 ? 'Included' : 
                     material.price > 0 ? `+$${material.price}` : 
                     `$${Math.abs(material.price)} off`}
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

export default MaterialSelector