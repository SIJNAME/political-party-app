// src/components/Logo.jsx
import React from 'react';

export const Logo = ({ className = "h-10 w-auto" }) => (
  <svg 
    className={className}
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M8 44L24 4L40 44H8Z" 
      fill="#F97316" // Orange
    />
    <path 
      d="M24 44V20L8 44H24Z" 
      fill="#3B82F6" // Blue
    />
    <path 
      d="M24 44V20L40 44H24Z" 
      fill="#1D4ED8" // Darker Blue
    />
  </svg>
);