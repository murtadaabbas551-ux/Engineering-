import React from 'react';
import type { InputFieldConfig } from '../types';

interface InputFieldProps extends InputFieldConfig {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  accentRingClass: string;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, placeholder, unit, value, onChange, accentRingClass }) => {
  return (
    <div className={`bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-3 transition-all duration-300 focus-within:ring-2 ${accentRingClass}`}>
      <label htmlFor={id} className="block text-xs font-medium text-gray-400">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          type="number"
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent border-0 text-white text-xl p-0 pl-16 focus:ring-0"
          min="0"
          step="any"
          aria-label={`${label} (${unit})`}
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-400 font-medium">{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default InputField;