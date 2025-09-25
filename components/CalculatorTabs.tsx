import React from 'react';
import { CALCULATORS_CONFIG } from '../constants';
import type { CalculatorId } from '../types';

interface CalculatorTabsProps {
  activeCalculator: CalculatorId;
  setActiveCalculator: (id: CalculatorId) => void;
}

const CalculatorTabs: React.FC<CalculatorTabsProps> = ({ activeCalculator, setActiveCalculator }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 border-b border-gray-700 pb-2">
      {Object.entries(CALCULATORS_CONFIG).map(([id, config]) => {
        const isActive = activeCalculator === id;
        const Icon = config.icon;
        const theme = config.theme;
        return (
          <button
            key={id}
            onClick={() => setActiveCalculator(id as CalculatorId)}
            className={`flex items-center gap-2 px-3 py-2 text-sm md:text-base font-semibold rounded-t-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${theme.accentRing} border-b-4
              ${isActive
                ? `${theme.accentBorder} ${theme.accentText}`
                : 'border-transparent text-gray-400 hover:text-white hover:border-gray-600'
              }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon className="w-5 h-5" />
            {config.label}
          </button>
        );
      })}
    </div>
  );
};

export default CalculatorTabs;
