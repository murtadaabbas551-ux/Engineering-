import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Result, CalculatorConfig, CalculatorTheme, ResultComponent, InputType } from '../types';
import { CashIcon, QuantityIcon, SparklesIcon, CopyIcon, PdfIcon, ShareIcon } from './Icons';
import { getCalculationExplanation } from '../services/geminiService';

// Add a declaration for jspdf and html2canvas which are loaded from CDN
declare const jspdf: any;
declare const html2canvas: any;

interface ResultDisplayProps {
  result: Result | null;
  config: CalculatorConfig;
  numericInputs: Record<InputType, number> | null;
}

interface ResultCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    unit?: string;
    theme: CalculatorTheme;
}

const ResultCard: React.FC<ResultCardProps> = ({ icon, label, value, unit, theme }) => (
  <div className={`bg-gray-800/50 border p-4 rounded-lg flex items-center gap-4 ${theme.border}`}>
    <div className={theme.accentText}>{icon}</div>
    <div>
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-xl md:text-2xl font-bold text-white">
        {value}
        {unit && <span className="text-base font-normal text-gray-300 ml-1">{unit}</span>}
      </p>
    </div>
  </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, config, numericInputs }) => {
  const theme = config.theme;
  const [detailedExplanation, setDetailedExplanation] = useState<string | null>(null);
  const [isExplanationLoading, setIsExplanationLoading] = useState(false);
  const [explanationError, setExplanationError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const resultContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset AI explanation when result changes
    setDetailedExplanation(null);
    setIsExplanationLoading(false);
    setExplanationError(null);
  }, [result]);

  const handleGetDetailedExplanation = useCallback(async () => {
    if (!numericInputs || !result) return;

    setIsExplanationLoading(true);
    setDetailedExplanation(null);
    setExplanationError(null);

    try {
      const explanationResult = await getCalculationExplanation(
        config.label,
        numericInputs,
        {
          quantity: result.quantity,
          unit: config.unit,
          cost: result.cost.toLocaleString('ar-IQ', { style: 'currency', currency: 'IQD', maximumFractionDigits: 0 }),
        }
      );
      setDetailedExplanation(explanationResult);
    } catch (error) {
      console.error("Failed to get detailed explanation:", error);
      setExplanationError("عذراً، لم نتمكن من إنشاء الشرح التفصيلي. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsExplanationLoading(false);
    }
  }, [numericInputs, result, config]);

  const handleCopy = useCallback(() => {
    if (!detailedExplanation) return;
    navigator.clipboard.writeText(detailedExplanation)
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
        alert('فشل نسخ النص.');
      });
  }, [detailedExplanation]);

  const handleDownloadPdf = useCallback(async () => {
    if (!resultContainerRef.current) return;
    const { jsPDF } = jspdf;
    
    const buttonsContainer = resultContainerRef.current.querySelector<HTMLElement>('#pdf-action-buttons');

    try {
      if (buttonsContainer) buttonsContainer.style.display = 'none';

      const canvas = await html2canvas(resultContainerRef.current, { 
        scale: 2,
        backgroundColor: '#111827', // Match the main page background
        useCORS: true 
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth - 20, pdfHeight > 277 ? 277 : pdfHeight - 20);
      pdf.save(`نتائج-${config.label}.pdf`);
    } catch (error) {
        console.error('Failed to generate PDF:', error);
        alert('فشل إنشاء ملف PDF.');
    } finally {
      if (buttonsContainer) buttonsContainer.style.display = 'flex';
    }
  }, [config.label]);
  
  const handleShare = useCallback(async () => {
    const shareText = `النتائج التقديرية لحساب ${config.label}:\n\nالكمية: ${result?.quantity.toFixed(2)} ${config.unit}\nالتكلفة: ${result?.cost.toLocaleString('ar-IQ', { style: 'currency', currency: 'IQD', maximumFractionDigits: 0 })}\n\n--- تحليل المهندس الرقمي ---\n${detailedExplanation}`;
    if (navigator.share && detailedExplanation) {
      try {
        await navigator.share({
          title: `شرح حساب ${config.label}`,
          text: shareText,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else if (detailedExplanation) {
      navigator.clipboard.writeText(shareText);
      alert('تم نسخ التقرير الكامل إلى الحافظة للمشاركة.');
    }
  }, [detailedExplanation, config.label, config.unit, result]);

  if (!result) {
    return null;
  }

  return (
    <div ref={resultContainerRef} className="mt-8 pt-6 border-t border-gray-700/50 animate-fade-in">
      <h4 className={`text-xl font-bold text-center mb-6 ${theme.accentText}`}>النتائج التقديرية</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ResultCard
          icon={<QuantityIcon className="w-8 h-8" />}
          label="الكمية المطلوبة"
          value={result.quantity.toLocaleString('ar-IQ', { maximumFractionDigits: 2 })}
          unit={config.unit}
          theme={theme}
        />
        <ResultCard
          icon={<CashIcon className="w-8 h-8" />}
          label="التكلفة التقديرية"
          value={result.cost.toLocaleString('ar-IQ', { style: 'currency', currency: 'IQD', maximumFractionDigits: 0 })}
          theme={theme}
        />
      </div>

      {result.components && (
        <div className="mt-4">
          <h5 className="text-lg font-semibold text-center mb-4 text-gray-300">تفصيل مكونات الخرسانة</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.components.map((component: ResultComponent) => {
              const Icon = component.icon;
              return (
                <ResultCard
                  key={component.label}
                  icon={<Icon className="w-8 h-8" />}
                  label={component.label}
                  value={component.value}
                  unit={component.unit}
                  theme={theme}
                />
              );
            })}
          </div>
        </div>
      )}

      {result.explanation && (
        <div className="mt-8 pt-6 border-t border-gray-700/50">
          <h5 className={`text-lg font-bold text-center mb-4 ${theme.accentText}`}>شرح طريقة الحساب</h5>
          <div className="bg-gray-800/30 p-4 rounded-lg border border-gray-700/50">
            <p className="text-gray-300 whitespace-pre-wrap leading-relaxed text-center">{result.explanation}</p>
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={handleGetDetailedExplanation}
          disabled={isExplanationLoading}
          className={`inline-flex items-center gap-3 text-white font-bold py-3 px-8 rounded-lg disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${theme.accentBg} ${theme.accentBgHover} ${theme.accentRing}`}
        >
          <SparklesIcon className="w-5 h-5" />
          {isExplanationLoading ? 'جاري إنشاء الشرح...' : 'شرح تفصيلي بالذكاء الاصطناعي'}
        </button>
      </div>

      {explanationError && <p className="text-red-400 text-center mt-4 animate-fade-in">{explanationError}</p>}
      
      {detailedExplanation && (
        <div className="mt-8 pt-6 border-t border-gray-700/50 animate-fade-in">
            <div className="bg-gray-800/30 rounded-lg border border-gray-700/50">
                <div className="p-4 sm:p-6">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
                        <h5 className={`text-lg font-bold ${theme.accentText}`}>تحليل المهندس الرقمي</h5>
                        <div id="pdf-action-buttons" className="flex items-center gap-1 sm:gap-2">
                            <button onClick={handleCopy} title="نسخ النص" className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
                                {copySuccess ? <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> : <CopyIcon className="w-5 h-5" />}
                            </button>
                            <button onClick={handleDownloadPdf} title="تنزيل PDF" className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"><PdfIcon className="w-5 h-5" /></button>
                            <button onClick={handleShare} title="مشاركة" className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"><ShareIcon className="w-5 h-5" /></button>
                        </div>
                    </div>
                    <div className="text-gray-300 whitespace-pre-wrap leading-relaxed text-right">
                        {detailedExplanation}
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default ResultDisplay;