import React, { useState, useEffect, useCallback } from 'react';
import { CalculatorId, InputType, Result } from '../types';
import { CALCULATORS_CONFIG, INPUT_FIELDS } from '../constants';
import InputField from './InputField';
import ResultDisplay from './ResultDisplay';
import { CementBagIcon, SandIcon, GravelIcon } from './Icons';


interface CalculatorViewProps {
  calculatorId: CalculatorId;
}

const CalculatorView: React.FC<CalculatorViewProps> = ({ calculatorId }) => {
  const config = CALCULATORS_CONFIG[calculatorId];
  const theme = config.theme;

  const getInitialInputs = useCallback(() => {
    return config.inputs.reduce((acc, inputType) => {
      acc[inputType] = '';
      return acc;
    }, {} as Record<InputType, string>);
  }, [config.inputs]);
  
  const [inputs, setInputs] = useState(getInitialInputs);
  const [unitPrice, setUnitPrice] = useState(config.defaultPrice.toString());
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [numericInputsForDisplay, setNumericInputsForDisplay] = useState<Record<InputType, number> | null>(null);

  useEffect(() => {
    setInputs(getInitialInputs());
    setUnitPrice(config.defaultPrice.toString());
    setResult(null);
    setError(null);
    setNumericInputsForDisplay(null);
  }, [calculatorId, config.defaultPrice, getInitialInputs]);

  const handleInputChange = (id: InputType, value: string) => {
    if (error) setError(null);
    setInputs(prev => ({ ...prev, [id]: value }));
  };

  const handlePriceChange = (value: string) => {
    if (error) setError(null);
    setUnitPrice(value);
  }

  const isFormValid = useCallback(() => {
    for (const inputType of config.inputs) {
      const value = inputs[inputType];
      const numericValue = parseFloat(value);
      if (value.trim() === '') {
        setError(`حقل "${INPUT_FIELDS[inputType].label}" لا يمكن أن يكون فارغًا.`);
        return false;
      }
      if (isNaN(numericValue)) {
        setError(`القيمة في حقل "${INPUT_FIELDS[inputType].label}" يجب أن تكون رقمًا.`);
        return false;
      }
      if (numericValue <= 0) {
        setError(`القيمة في حقل "${INPUT_FIELDS[inputType].label}" يجب أن تكون أكبر من صفر.`);
        return false;
      }
    }

    const price = parseFloat(unitPrice);
    if (unitPrice.trim() === '') {
        setError('حقل "سعر الوحدة" لا يمكن أن يكون فارغًا.');
        return false;
    }
    if (isNaN(price)) {
        setError('القيمة في حقل "سعر الوحدة" يجب أن تكون رقمًا.');
        return false;
    }
    if (price < 0) {
        setError('القيمة في حقل "سعر الوحدة" لا يمكن أن تكون سالبة.');
        return false;
    }

    setError(null);
    return true;
  }, [config.inputs, inputs, unitPrice]);

  const handleCalculate = useCallback(() => {
    if (!isFormValid()) {
      return;
    }
    
    setResult(null);
    setNumericInputsForDisplay(null);

    // FIX: Refactor to iterate over strongly-typed config.inputs array for type safety,
    // avoiding Object.entries which loses key types and requires unsafe casting.
    const numericInputs = config.inputs.reduce((acc, inputType) => {
      acc[inputType] = parseFloat(inputs[inputType]) || 0;
      return acc;
    }, {} as Record<InputType, number>);

    setNumericInputsForDisplay(numericInputs);

    const quantity = config.calculation(numericInputs);
    const price = parseFloat(unitPrice) || config.defaultPrice;
    
    const cost = calculatorId === 'rebar' ? (quantity / 1000) * price : quantity * price;

    const explanation = config.explanation(numericInputs, quantity);

    const resultData: Result = {
      quantity,
      cost,
      explanation,
    };

    if (calculatorId === 'concrete') {
      const volume = quantity;
      const cementBags = volume * 7;   // Approx. 7 bags (50kg) per m³ for C25 mix
      const sand = volume * 0.45;       // Approx. 0.45 m³ of sand per m³ of concrete
      const gravel = volume * 0.9;      // Approx. 0.9 m³ of gravel per m³ of concrete

      resultData.components = [
        {
          icon: CementBagIcon,
          label: 'أسمنت',
          value: cementBags.toLocaleString('ar-IQ', { maximumFractionDigits: 0 }),
          unit: 'كيس (50 كغم)'
        },
        {
          icon: SandIcon,
          label: 'رمل',
          value: sand.toLocaleString('ar-IQ', { maximumFractionDigits: 2 }),
          unit: 'م³'
        },
        {
          icon: GravelIcon,
          label: 'حصى (ركام)',
          value: gravel.toLocaleString('ar-IQ', { maximumFractionDigits: 2 }),
          unit: 'م³'
        }
      ];
    }

    setResult(resultData);

  }, [inputs, unitPrice, calculatorId, config, isFormValid]);

  return (
    <div className={`transition-all duration-500 rounded-xl p-6 md:p-8 shadow-2xl border ${theme.gradient} ${theme.border}`}>
      <h3 className={`text-2xl font-bold text-center mb-8 tracking-wider ${theme.accentText}`}>{config.label}</h3>
      
      <div className="space-y-4">
        {config.inputs.map(inputType => {
          const fieldConfig = INPUT_FIELDS[inputType];
          return (
            <InputField
              key={fieldConfig.id}
              {...fieldConfig}
              value={inputs[fieldConfig.id]}
              onChange={(e) => handleInputChange(fieldConfig.id, e.target.value)}
              accentRingClass={theme.accentRing}
            />
          );
        })}
        
        <div className={`bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-3 transition-all duration-300 focus-within:ring-2 ${theme.accentRing}`}>
            <label htmlFor="unitPrice" className="block text-xs font-medium text-gray-400">
                سعر الوحدة ({config.priceUnit})
            </label>
            <div className="relative mt-1">
                <input
                    id="unitPrice"
                    type="number"
                    value={unitPrice}
                    onChange={(e) => handlePriceChange(e.target.value)}
                    placeholder={`ادخل السعر`}
                    className="w-full bg-transparent border-0 text-white text-xl p-0 pr-28 focus:ring-0"
                    min="0"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 font-medium">دينار عراقي</span>
                </div>
            </div>
        </div>

      </div>

      <div className="mt-8 text-center">
        <button
          onClick={handleCalculate}
          className={`w-full md:w-auto text-white font-bold py-3 px-12 rounded-lg disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${theme.accentBg} ${theme.accentBgHover} ${theme.accentRing}`}
        >
          احسب التكاليف
        </button>
      </div>

      {error && <p className="text-red-400 text-center mt-4 animate-fade-in">{error}</p>}

      <ResultDisplay 
        result={result} 
        config={config}
        numericInputs={numericInputsForDisplay}
      />
    </div>
  );
};

export default CalculatorView;