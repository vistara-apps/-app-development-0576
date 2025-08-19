import React from 'react'
import Card from './ui/Card'

const TextInputField = ({ 
  text, 
  fontStyle, 
  textPosition, 
  textSize,
  onTextChange, 
  onFontChange, 
  onPositionChange,
  onSizeChange 
}) => {
  const fontOptions = [
    { value: 'bold', label: 'Bold Sans', preview: 'font-bold' },
    { value: 'classic', label: 'Classic Serif', preview: 'font-serif' },
    { value: 'modern', label: 'Modern Light', preview: 'font-light' },
    { value: 'script', label: 'Script Style', preview: 'italic' }
  ]

  const positionOptions = [
    { value: 'top', label: 'Top' },
    { value: 'center', label: 'Center' },
    { value: 'bottom', label: 'Bottom' }
  ]

  const sizeOptions = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Custom Text
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter your pet's name..."
          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
          maxLength={50}
        />
        <p className="caption mt-1">{text.length}/50 characters</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-3">
          Font Style
        </label>
        <div className="grid grid-cols-2 gap-3">
          {fontOptions.map(option => (
            <Card
              key={option.value}
              variant={fontStyle === option.value ? "elevated" : "transparent"}
              className={`p-4 cursor-pointer transition-all hover:shadow-card ${
                fontStyle === option.value ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onFontChange(option.value)}
            >
              <div className={`text-center ${option.preview}`}>
                <div className="text-lg mb-1">Aa</div>
                <div className="caption">{option.label}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-textPrimary mb-3">
            Text Position
          </label>
          <div className="space-y-2">
            {positionOptions.map(option => (
              <button
                key={option.value}
                onClick={() => onPositionChange(option.value)}
                className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  textPosition === option.value
                    ? 'bg-primary text-white'
                    : 'bg-surface text-textSecondary border border-border hover:bg-primary/10'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-textPrimary mb-3">
            Text Size
          </label>
          <div className="space-y-2">
            {sizeOptions.map(option => (
              <button
                key={option.value}
                onClick={() => onSizeChange(option.value)}
                className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  textSize === option.value
                    ? 'bg-primary text-white'
                    : 'bg-surface text-textSecondary border border-border hover:bg-primary/10'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TextInputField