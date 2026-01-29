
// Fix: Import React to resolve the 'React' namespace error
import React from 'react';

export type IconCategory = 'System Core' | 'Execution' | 'Memory' | 'Boot / Firmware' | 'Devices & Buses' | 'UI Tree' | 'Time' | 'Graph / Binding' | 'Observation / Events' | 'Assets & Media';

export interface IconDefinition {
  id: string;
  name: string;
  category: IconCategory;
  visual: string;
  notes: string[];
  Component: React.FC<IconProps>;
}

export interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
  color?: string;
  fillColor?: string;
}