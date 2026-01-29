
import React from 'react';
import { IconProps } from '../types';

interface WrapperProps extends IconProps {
  children: React.ReactNode;
}

export const IconRenderer: React.FC<WrapperProps> = ({ 
  size = 64, 
  className = "", 
  strokeWidth = 2, 
  color = "#1a1c1a",
  fillColor = "none",
  children 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 64 64" 
      fill={fillColor} 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
};
