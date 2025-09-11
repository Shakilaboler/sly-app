// src/components/Button.jsx
import React from 'react';

const Button = ({ 
  children, 
  primary, 
  secondary, 
  fullWidth = false, 
  size = 'medium',
  onClick,
  ariaLabel
}) => {
  const baseClasses = "rounded-full font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 transform hover:-translate-y-0.5";
  const primaryClasses = "bg-gradient-to-r from-[#FFCC66] to-[#FFD580] text-[#4A1C78] hover:shadow-md hover:from-[#FFD580] hover:to-[#FFCC66] focus:ring-[#FFCC66]";
  const secondaryClasses = "bg-white border border-[#4A1C78] text-[#4A1C78] hover:bg-gray-50 hover:shadow-md focus:ring-[#4A1C78]";
  const sizeClasses = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3",
    large: "px-8 py-4 text-lg"
  };
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`
        ${baseClasses}
        ${primary ? primaryClasses : secondary ? secondaryClasses : primaryClasses}
        ${sizeClasses[size]}
        ${widthClass}
      `}
      onClick={onClick}
      aria-label={ariaLabel || children}
    >
      {children}
    </button>
  );
};

export default Button;