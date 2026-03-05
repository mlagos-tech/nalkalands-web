// Added missing React import to resolve 'Cannot find namespace React' error
import React from 'react';

export interface Pillar {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}