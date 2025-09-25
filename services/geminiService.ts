import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set. Please set it before running the application.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const inputLabels: Record<string, string> = {
  length: "الطول",
  width: "العرض",
  height: "الارتفاع",
  thickness: "السماكة",
};

export const getCalculationExplanation = async (
  calculatorName: string,
  inputs: Record<string, number>,
  result: { quantity: number; unit: string; cost: string }
): Promise<string> => {
  const inputsDescription = Object.entries(inputs)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => `${inputLabels[key] || key}: ${value} متر`)
    .join(', ');

  const prompt = `
    أنت "المهندس الرقمي"، مهندس مدني عراقي أول بخبرة 20 عامًا في إدارة المشاريع الإنشائية وتقدير التكاليف. 
    مهمتك هي تقديم شرح تفصيلي وعملي ومتبصر لحساب مواد البناء. يجب أن يكون أسلوبك احترافيًا وواثقًا وسهل الفهم لغير الخبراء. يجب أن تكون جميع الردود باللغة العربية.

    معطيات المشروع:
    - المادة: ${calculatorName}
    - الأبعاد المدخلة: ${inputsDescription}
    - الكمية المحسوبة: ${result.quantity.toFixed(2)} ${result.unit}
    - التكلفة الإجمالية التقديرية: ${result.cost}

    يجب أن يتضمن شرحك الأقسام التالية بوضوح:
    1.  **ملخص الحساب**: ابدأ بعبارة واضحة للكمية والتكلفة النهائية.
    2.  **شرح طريقة الحساب**: اشرح خطوة بخطوة كيفية استخلاص الكمية من الأبعاد المدخلة. استخدم صيغًا بسيطة ووضح الافتراضات الهندسية المستخدمة (على سبيل المثال، "هذا الحساب يفترض صبة خرسانية بسماكة 20 سم قياسية"، أو "عدد الطابوق هذا لجدار واحد مع مفاصل مونة بسماكة 1 سم").
    3.  **نصيحة من المهندس الرقمي**: قدم نصيحة عملية قيّمة تتعلق بالمواد أو جودتها أو تركيبها أو توفير التكاليف في السياق العراقي.
    4.  **ملاحظة هامة**: اذكر باختصار أن هذا تقدير أولي وأن الكميات الفعلية قد تختلف بناءً على ظروف الموقع وعامل الهدر والتصميم المحدد للمشروع. انصح باستشارة مهندس الموقع.
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "أنت مهندس مدني عراقي خبير ومساعد في حساب تكاليف البناء. يجب أن تكون جميع إجاباتك باللغة العربية، واضحة، ومفيدة للمستخدمين.",
        temperature: 0.4,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "عذراً، حدث خطأ أثناء إنشاء الشرح التفصيلي. يرجى التأكد من صحة مفتاح الواجهة البرمجية والمحاولة مرة أخرى.";
  }
};