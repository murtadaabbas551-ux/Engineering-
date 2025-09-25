import type { CalculatorConfig, InputFieldConfig, CalculatorId, CalculatorTheme } from './types';
import { InputType } from './types';
import { BarChartIcon, BrushIcon, BuildingIcon, DropletsIcon, HomeIcon, LayersIcon, ShieldIcon } from './components/Icons';

export const INPUT_FIELDS: Record<InputType, InputFieldConfig> = {
  [InputType.Length]: { id: InputType.Length, label: 'الطول', placeholder: 'ادخل الطول', unit: 'متر' },
  [InputType.Width]: { id: InputType.Width, label: 'العرض', placeholder: 'ادخل العرض', unit: 'متر' },
  [InputType.Height]: { id: InputType.Height, label: 'الارتفاع', placeholder: 'ادخل الارتفاع', unit: 'متر' },
  [InputType.Thickness]: { id: InputType.Thickness, label: 'السماكة', placeholder: 'ادخل السماكة', unit: 'متر' },
};

const THEMES: Record<string, CalculatorTheme> = {
  rebar: {
    gradient: 'bg-gradient-to-br from-slate-800 via-gray-900 to-gray-900',
    border: 'border-cyan-500/20',
    accentText: 'text-cyan-400',
    accentBg: 'bg-cyan-600',
    accentBgHover: 'hover:bg-cyan-700',
    accentRing: 'focus:ring-cyan-500',
    accentBorder: 'border-b-cyan-500',
  },
  finishing: {
    gradient: 'bg-gradient-to-br from-purple-900 via-gray-900 to-gray-900',
    border: 'border-purple-500/20',
    accentText: 'text-purple-400',
    accentBg: 'bg-purple-600',
    accentBgHover: 'hover:bg-purple-700',
    accentRing: 'focus:ring-purple-500',
    accentBorder: 'border-b-purple-500',
  },
  concrete: {
    gradient: 'bg-gradient-to-br from-gray-700 via-gray-900 to-gray-900',
    border: 'border-gray-500/20',
    accentText: 'text-gray-400',
    accentBg: 'bg-gray-600',
    accentBgHover: 'hover:bg-gray-700',
    accentRing: 'focus:ring-gray-500',
    accentBorder: 'border-b-gray-500',
  },
  bricks: {
    gradient: 'bg-gradient-to-br from-red-900 via-gray-900 to-gray-900',
    border: 'border-red-500/20',
    accentText: 'text-red-400',
    accentBg: 'bg-red-600',
    accentBgHover: 'hover:bg-red-700',
    accentRing: 'focus:ring-red-500',
    accentBorder: 'border-b-red-500',
  },
  bathroom: {
    gradient: 'bg-gradient-to-br from-sky-900 via-gray-900 to-gray-900',
    border: 'border-sky-500/20',
    accentText: 'text-sky-400',
    accentBg: 'bg-sky-600',
    accentBgHover: 'hover:bg-sky-700',
    accentRing: 'focus:ring-sky-500',
    accentBorder: 'border-b-sky-500',
  },
  stucco: {
    gradient: 'bg-gradient-to-br from-amber-900/80 via-gray-900 to-gray-900',
    border: 'border-amber-500/20',
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-600',
    accentBgHover: 'hover:bg-amber-700',
    accentRing: 'focus:ring-amber-500',
    accentBorder: 'border-b-amber-500',
  },
  insulation: {
    gradient: 'bg-gradient-to-br from-emerald-900 via-gray-900 to-gray-900',
    border: 'border-emerald-500/20',
    accentText: 'text-emerald-400',
    accentBg: 'bg-emerald-600',
    accentBgHover: 'hover:bg-emerald-700',
    accentRing: 'focus:ring-emerald-500',
    accentBorder: 'border-b-emerald-500',
  }
};


export const CALCULATORS_CONFIG: Record<CalculatorId, CalculatorConfig> = {
  rebar: {
    label: 'حديد التسليح',
    icon: BarChartIcon,
    inputs: [InputType.Length, InputType.Width, InputType.Thickness],
    calculation: ({ length, width, thickness }) => (length * width * thickness * 75) + ((length + width) * 2 * 15),
    unit: 'كغم',
    defaultPrice: 1200000,
    priceUnit: 'للطن',
    theme: THEMES.rebar,
    explanation: ({ length, width, thickness }, quantity) => {
      const slabVolume = length * width * thickness;
      const beamLength = (length + width) * 2;
      return `تم حساب كمية حديد التسليح بناءً على عاملين رئيسيين:
1.  **حديد السقف (الشبكة):** تم حساب حجم السقف (${length}م × ${width}م × ${thickness}م = ${slabVolume.toFixed(2)} م³) وافتراض كثافة حديد تبلغ 75 كغم/م³ للشبكة الرئيسية.
2.  **حديد الجسور (البيمات):** تم حساب محيط السقف (${beamLength.toFixed(2)}م) وافتراض حاجة تصل إلى 15 كغم لكل متر طولي من الجسور المحيطة.
المجموع الكلي هو تقدير أولي للحديد المطلوب.`;
    }
  },
  finishing: {
    label: 'صبغ وبياض',
    icon: BrushIcon,
    inputs: [InputType.Length, InputType.Width],
    calculation: ({ length, width }) => length * width,
    unit: 'م²',
    defaultPrice: 15000,
    priceUnit: 'للمتر المربع',
    theme: THEMES.finishing,
    explanation: ({ length, width }, quantity) => {
      return `تم حساب مساحة الصبغ أو البياض المطلوبة بضرب الطول (${length}م) في العرض (${width}م).
المعادلة: ${length} × ${width} = ${quantity.toFixed(2)} م².
هذا الحساب يمثل مساحة سطح واحد (جدار أو سقف). لحساب غرفة كاملة، يجب حساب مساحة كل جدار على حدة وجمعها.`;
    }
  },
  concrete: {
    label: 'الخرسانة (الكونكريت)',
    icon: BuildingIcon,
    inputs: [InputType.Length, InputType.Width, InputType.Thickness],
    calculation: ({ length, width, thickness }) => length * width * thickness,
    unit: 'م³',
    defaultPrice: 90000,
    priceUnit: 'للمتر المكعب',
    theme: THEMES.concrete,
    explanation: ({ length, width, thickness }, quantity) => {
      return `تم حساب حجم الخرسانة بضرب الطول (${length}م) في العرض (${width}م) في السماكة (${thickness}م).
المعادلة: ${length} × ${width} × ${thickness} = ${quantity.toFixed(2)} م³.
بناءً على هذا الحجم، تم تفصيل المكونات الأساسية وفقًا لنسب خلط شائعة للخرسانة الإنشائية (مثل خلطة C25).`;
    }
  },
  bricks: {
    label: 'الطابوق والبلوك',
    icon: HomeIcon,
    inputs: [InputType.Length, InputType.Height],
    calculation: ({ length, height }) => length * height * 55,
    unit: 'طابوقة',
    defaultPrice: 250,
    priceUnit: 'للطابوقة',
    theme: THEMES.bricks,
    explanation: ({ length, height }, quantity) => {
      const area = length * height;
      return `تم حساب عدد الطابوق بناءً على مساحة الجدار.
1.  **حساب المساحة:** الطول (${length}م) × الارتفاع (${height}م) = ${area.toFixed(2)} م².
2.  **حساب الكمية:** تم افتراض أن المتر المربع الواحد يحتاج إلى 55 طابوقة (لقياس الطابوق العراقي القياسي مع المونة).
المعادلة: ${area.toFixed(2)} م² × 55 = ${quantity.toFixed(0)} طابوقة.`;
    }
  },
  bathroom: {
    label: 'مواد الحمامات',
    icon: DropletsIcon,
    inputs: [InputType.Length, InputType.Width],
    calculation: ({ length, width }) => length * width,
    unit: 'وحدة',
    defaultPrice: 50000,
    priceUnit: 'للمتر المربع',
    theme: THEMES.bathroom,
    explanation: ({ length, width }, quantity) => {
      return `هذا الحساب يقدر مساحة الأرضية أو أحد الجدران الرئيسية.
المعادلة: الطول (${length}م) × العرض (${width}م) = ${quantity.toFixed(2)} م².
لحساب التكلفة الإجمالية لمواد الحمام (سيراميك، مواد صحية، إلخ)، عادة ما يتم تقدير التكلفة للمتر المربع الواحد من مساحة الأرضية.`;
    }
  },
  stucco: {
    label: 'الشتايكر (اللبخ)',
    icon: LayersIcon,
    inputs: [InputType.Length, InputType.Width],
    calculation: ({ length, width }) => length * width,
    unit: 'م²',
    defaultPrice: 8000,
    priceUnit: 'للمتر المربع',
    theme: THEMES.stucco,
    explanation: ({ length, width }, quantity) => {
      return `تم حساب مساحة اللبخ المطلوبة بضرب الطول (${length}م) في العرض (${width}م).
المعادلة: ${length} × ${width} = ${quantity.toFixed(2)} م².
هذا التقدير يمثل مساحة سطح واحد. يجب مراعاة خصم مساحات الفتحات مثل الأبواب والشبابيك.`;
    }
  },
  insulation: {
    label: 'المواد العازلة',
    icon: ShieldIcon,
    inputs: [InputType.Length, InputType.Width],
    calculation: ({ length, width }) => length * width,
    unit: 'م²',
    defaultPrice: 12000,
    priceUnit: 'للمتر المربع',
    theme: THEMES.insulation,
    explanation: ({ length, width }, quantity) => {
      return `تم حساب مساحة المواد العازلة (للأسطح مثلاً) بضرب الطول (${length}م) في العرض (${width}م).
المعادلة: ${length} × ${width} = ${quantity.toFixed(2)} م².
يجب إضافة نسبة هدر تتراوح بين 5% إلى 10% عند شراء المواد لضمان تغطية كاملة.`;
    }
  }
};