import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CalculatorTabs from './components/CalculatorTabs';
import CalculatorView from './components/CalculatorView';
import { CalculatorId } from './types';
import { CALCULATORS_CONFIG } from './constants';

const App: React.FC = () => {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorId>(Object.keys(CALCULATORS_CONFIG)[0] as CalculatorId);

  return (
    <div className="min-h-screen bg-transparent text-gray-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 text-cyan-400 tracking-wide">الحاسبات الهندسية</h2>
          <p className="text-center text-gray-400 mb-10">اختر نوع المادة للحصول على حسابات دقيقة وشروحات ذكية.</p>
          <CalculatorTabs 
            activeCalculator={activeCalculator} 
            setActiveCalculator={setActiveCalculator} 
          />
          <div className="mt-8">
            <CalculatorView calculatorId={activeCalculator} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;