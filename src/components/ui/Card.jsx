import React from 'react'
import { clsx } from 'clsx'

const Card = ({ 
  children, 
  variant = 'transparent', 
  className = '', 
  ...props 
}) => {
  const variants = {
    transparent: 'bg-transparent',
    elevated: 'bg-surface shadow-card',
  }
  
  return (
    <div
      className={clsx(
        'rounded-lg border border-border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card