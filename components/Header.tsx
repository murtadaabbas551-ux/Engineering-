import React from 'react';
import { EngineeringIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center gap-3">
          <EngineeringIcon className="w-8 h-8 text-cyan-400"/>
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center tracking-wider">
            حاسبة البناء الذكية
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;