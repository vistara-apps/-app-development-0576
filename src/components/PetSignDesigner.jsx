import React, { useState } from 'react'
import { ArrowLeft, Download, ShoppingCart } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import ShapeSelector from './ShapeSelector'
import TextInputField from './TextInputField'
import MaterialSelector from './MaterialSelector'
import MountingSelector from './MountingSelector'
import DesignPreview from './DesignPreview'

const PetSignDesigner = ({ onBack }) => {
  const [design, setDesign] = useState({
    breed: null,
    customText: '',
    fontStyle: 'bold',
    textPosition: 'bottom',
    material: 'aluminum',
    mountingOption: 'wall',
    textSize: 'medium'
  })

  const [currentStep, setCurrentStep] = useState(1)
  
  const steps = [
    { id: 1, title: 'Choose Breed', component: 'breed' },
    { id: 2, title: 'Add Text', component: 'text' },
    { id: 3, title: 'Select Material', component: 'material' },
    { id: 4, title: 'Mounting', component: 'mounting' },
    { id: 5, title: 'Review', component: 'review' }
  ]

  const updateDesign = (updates) => {
    setDesign(prev => ({ ...prev, ...updates }))
  }

  const calculatePrice = () => {
    let basePrice = 49.99
    
    // Material pricing
    const materialPrices = {
      aluminum: 0,
      weatherproof_plastic: -10,
      premium_metal: 25
    }
    
    // Mounting pricing
    const mountingPrices = {
      wall: 0,
      stake: 5,
      hanging: 8
    }
    
    return basePrice + (materialPrices[design.material] || 0) + (mountingPrices[design.mountingOption] || 0)
  }

  const renderStepContent = () => {
    const step = steps.find(s => s.id === currentStep)
    
    switch (step?.component) {
      case 'breed':
        return (
          <ShapeSelector 
            selected={design.breed}
            onSelect={(breed) => updateDesign({ breed })}
          />
        )
      case 'text':
        return (
          <TextInputField
            text={design.customText}
            fontStyle={design.fontStyle}
            textPosition={design.textPosition}
            textSize={design.textSize}
            onTextChange={(customText) => updateDesign({ customText })}
            onFontChange={(fontStyle) => updateDesign({ fontStyle })}
            onPositionChange={(textPosition) => updateDesign({ textPosition })}
            onSizeChange={(textSize) => updateDesign({ textSize })}
          />
        )
      case 'material':
        return (
          <MaterialSelector
            selected={design.material}
            onSelect={(material) => updateDesign({ material })}
          />
        )
      case 'mounting':
        return (
          <MountingSelector
            selected={design.mountingOption}
            onSelect={(mountingOption) => updateDesign({ mountingOption })}
          />
        )
      case 'review':
        return (
          <div className="space-y-6">
            <Card variant="elevated" className="p-6">
              <h3 className="headline mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="body">Breed:</span>
                  <span className="font-medium">{design.breed?.name || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body">Custom Text:</span>
                  <span className="font-medium">"{design.customText || 'None'}"</span>
                </div>
                <div className="flex justify-between">
                  <span className="body">Material:</span>
                  <span className="font-medium">{design.material.replace('_', ' ').toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="body">Mounting:</span>
                  <span className="font-medium">{design.mountingOption.toUpperCase()}</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span>${calculatePrice().toFixed(2)}</span>
                </div>
              </div>
            </Card>
            
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Save Design
              </Button>
              <Button variant="primary" className="flex-1">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <Button variant="outline" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        <h1 className="headline mb-4">Design Your Pet Sign</h1>
        
        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-8 overflow-x-auto">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-4">
              <div 
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                  currentStep === step.id 
                    ? 'bg-primary text-white' 
                    : currentStep > step.id
                      ? 'bg-primary/20 text-primary'
                      : 'bg-surface text-textSecondary border border-border'
                }`}
                onClick={() => setCurrentStep(step.id)}
              >
                <span className="font-medium text-sm">{step.id}</span>
                <span className="text-sm">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-8 h-px bg-border"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Design Steps */}
        <div>
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">
              {steps.find(s => s.id === currentStep)?.title}
            </h2>
            {renderStepContent()}
            
            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="flex-1"
                >
                  Previous
                </Button>
              )}
              {currentStep < steps.length && (
                <Button 
                  variant="primary" 
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="flex-1"
                  disabled={currentStep === 1 && !design.breed}
                >
                  {currentStep === steps.length - 1 ? 'Review Order' : 'Next'}
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:sticky lg:top-24">
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">Live Preview</h2>
            <DesignPreview design={design} />
            
            <div className="mt-6 p-4 bg-accent/10 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-medium">Estimated Price:</span>
                <span className="text-xl font-bold text-primary">${calculatePrice().toFixed(2)}</span>
              </div>
              <p className="caption mt-2">Free shipping on orders over $75</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PetSignDesigner