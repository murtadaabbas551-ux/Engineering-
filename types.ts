// FIX: Add React import for React.ComponentType
import React from 'react';

export type CalculatorId = 'rebar' | 'finishing' | 'concrete' | 'bricks' | 'bathroom' | 'stucco' | 'insulation';

export enum InputType {
  Length = 'length',
  Width = 'width',
  Height = 'height',
  Thickness = 'thickness',
}

export interface InputFieldConfig {
  id: InputType;
  label: string;
  placeholder: string;
  unit: string;
}

export interface CalculatorTheme {
  gradient: string;
  border: string;
  accentText: string;
  accentBg: string;
  accentBgHover: string;
  accentRing: string;
  accentBorder: string;
}

export interface CalculatorConfig {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  inputs: InputType[];
  calculation: (inputs: Record<InputType, number>) => number;
  unit: string;
  defaultPrice: number;
  priceUnit: string;
  theme: CalculatorTheme;
  explanation: (inputs: Record<InputType, number>, quantity: number) => string;
}

export interface ResultComponent {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  unit: string;
}

export interface Result {
  quantity: number;
  cost: number;
  explanation: string;
  components?: ResultComponent[];
}