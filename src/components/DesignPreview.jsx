import React from 'react'

const DesignPreview = ({ design }) => {
  const getFontClass = () => {
    switch (design.fontStyle) {
      case 'bold': return 'font-bold'
      case 'classic': return 'font-serif font-medium'
      case 'modern': return 'font-light'
      case 'script': return 'italic font-medium'
      default: return 'font-bold'
    }
  }

  const getTextSize = () => {
    switch (design.textSize) {
      case 'small': return 'text-sm'
      case 'medium': return 'text-base'
      case 'large': return 'text-lg'
      default: return 'text-base'
    }
  }

  const getTextPosition = () => {
    switch (design.textPosition) {
      case 'top': return 'flex-col'
      case 'center': return 'flex-col justify-center'
      case 'bottom': return 'flex-col justify-end'
      default: return 'flex-col justify-end'
    }
  }

  const getMaterialColor = () => {
    switch (design.material) {
      case 'aluminum': return 'bg-gradient-to-br from-gray-200 to-gray-300'
      case 'weatherproof_plastic': return 'bg-gradient-to-br from-blue-100 to-blue-200'
      case 'premium_metal': return 'bg-gradient-to-br from-gray-800 to-gray-900'
      default: return 'bg-gradient-to-br from-gray-200 to-gray-300'
    }
  }

  const getTextColor = () => {
    return design.material === 'premium_metal' ? 'text-white' : 'text-gray-800'
  }

  return (
    <div className="space-y-4">
      <div className={`aspect-[4/3] ${getMaterialColor()} rounded-lg shadow-card p-6 flex ${getTextPosition()}`}>
        {/* Breed Silhouette */}
        {design.breed && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <svg viewBox="0 0 100 100" className={`w-24 h-24 mx-auto mb-2 ${getTextColor()}`}>
                <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 35 80, 50 90 C65 80, 85 65, 85 45 C85 25, 70 10, 50 10 Z" fill="currentColor" />
              </svg>
              <p className={`text-xs ${getTextColor()} opacity-75`}>{design.breed.name}</p>
            </div>
          </div>
        )}
        
        {/* Custom Text */}
        {design.customText && (
          <div className={`text-center ${design.textPosition === 'center' && design.breed ? 'mt-4' : ''}`}>
            <p className={`${getFontClass()} ${getTextSize()} ${getTextColor()} tracking-wide`}>
              {design.customText.toUpperCase()}
            </p>
          </div>
        )}
        
        {/* Placeholder when no content */}
        {!design.breed && !design.customText && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">🐕</span>
              </div>
              <p className={`caption ${getTextColor()} opacity-75`}>Your design will appear here</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Preview Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="caption font-medium">Material:</p>
          <p className="text-textSecondary">
            {design.material.replace('_', ' ').charAt(0).toUpperCase() + design.material.replace('_', ' ').slice(1)}
          </p>
        </div>
        <div>
          <p className="caption font-medium">Mounting:</p>
          <p className="text-textSecondary">
            {design.mountingOption.charAt(0).toUpperCase() + design.mountingOption.slice(1)} Mount
          </p>
        </div>
      </div>
      
      <div className="bg-primary/5 rounded-lg p-3">
        <p className="caption text-center">
          🎨 This is a preview. Your actual sign will be professionally crafted with high-quality materials.
        </p>
      </div>
    </div>
  )
}

export default DesignPreview