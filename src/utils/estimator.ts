export type PackageId = 'economic' | 'basic' | 'lux' | 'super_lux';

export type ApartmentCondition = 'red_brick' | 'half_finished' | 'renovation' | 'touch_up';

export type MaterialSupplyMode = 'turnkey' | 'labor_only';

export interface FinishingPackage {
  id: PackageId;
  name: string;
  tagline: string;
  ratePerSqm: number;
  highlight?: string;
  specs: {
    plumbing: string;
    electrical: string;
    flooring: string;
    gypsum: string;
    paint: string;
    carpentry: string;
    warranty: string;
  };
}

export const FINISHING_PACKAGES: FinishingPackage[] = [
  {
    id: 'economic',
    name: 'الباقة الاقتصادية',
    tagline: 'إنهاء الشقة بتكاليف معقولة مع الحفاظ على الجودة الأساسية.',
    ratePerSqm: 2900,
    specs: {
      plumbing: 'مواسير بولى بروبلين معتمدة + اختبار ضغط الخطوط قبل الردم',
      electrical: 'أسلاك السويدي أو ما يماثلها + لوحة قواطع قياسية',
      flooring: 'سيراميك فرز أول محلي (أرضيات وحوائط حمام ومطبخ)',
      gypsum: 'كرانيش جبس أو فلات في الصالة والمدخل',
      paint: 'سيلر + ٢ سكين معجون + وشين بلاستيك مطفي قابل للغسيل',
      carpentry: 'تعديل وتركيب الأبواب أو أبواب موسكي اقتصادية بالدهان',
      warranty: 'ضمان كتابي ١٢ شهر على التأسيسات والسباكة',
    },
  },
  {
    id: 'basic',
    name: 'الباقة الأساسية',
    tagline: 'توازن بين السعر والأداء بخامات معتمدة.',
    ratePerSqm: 4450,
    specs: {
      plumbing: 'تأسيس BR أو الشريف الأصلي + صرف كاسيل مع عزل مائي للحمام والمطبخ',
      electrical: 'أسلاك السويدي الأصلية + مفاتيح وبرايز فينوس أو سانشي + نقط تكييف',
      flooring: 'سيراميك قطع ليزر فرز أول مقاسات كبيرة للريسبشن والغرف',
      gypsum: 'أسقف جبس بورد كناوف للصالة وبيت نور مع تأسيس إضاءة مخفية',
      paint: 'معالجة شروخ + ٣ سكينة معجون + بطانة + وشين دهان جوتن أو سايبس',
      carpentry: 'أبواب قشرة أرو أو دهان لاكيه/دوكو بإكسسوارات إيطالي/تركي',
      warranty: 'ضمان ٢٤ شهر على السباكة والكهرباء وأعمال العزل',
    },
  },
  {
    id: 'lux',
    name: 'باقة لوكس',
    tagline: 'احتياجات التشطيب الأساسية بمستوى جودة أعلى.',
    ratePerSqm: 5750,
    highlight: 'الأكثر طلباً',
    specs: {
      plumbing: 'تأسيس BR ألماني بضمان الشركة + صرف سمارت + عزل سيكا وميول ميزان',
      electrical: 'أسلاك السويدي معتمدة + لوحة هاجر أو شنايدر + توزيع إنارة ديكوري',
      flooring: 'بورسلين محلي فاخر أو مستورد للريسبشن + HDF ألماني أو سيراميك غرف',
      gypsum: 'جبس بورد مقاوم للرطوبة للحمامات + بيت ستارة وتفاصيل أسقف كاملة',
      paint: 'تأسيس كامل + ٣ سكين معجون + جوتن فينوماستيك ريتش مات أو سيلك',
      carpentry: 'أبواب أرو قشرة طبيعي أو دهان دوكو فرن + مفصلات وكوالين عالية التحمل',
      warranty: 'ضمان ٣٦ شهر + محضر استلام هندسي لكل مرحلة',
    },
  },
  {
    id: 'super_lux',
    name: 'باقة سوبر لوكس',
    tagline: 'باقة متكاملة بخامات مكتوبة بالاسم.',
    ratePerSqm: 7300,
    specs: {
      plumbing: 'مواسير أكواثيرم / BR بضمان معتمد + خلاطات دفن جروهي/إيديال + عزل مزدوج',
      electrical: 'لوحة شنايدر كاملة + خطوط تكييف وسخانات مستقلة + نقاط سمارت هوم أساسية',
      flooring: 'بورسلين أسباني/هندي مقاس كبير بالليزر + وزرات رخام أو بورسلين',
      gypsum: 'تصميم أسقف متكامل كناوف + ألواح خضراء وحمراء + ليد بروفايل وماجنتيك',
      paint: 'جوتن أو كابسي حسب الكود اللوني + دهانات ديكورية وورق حائط أو بانوهات',
      carpentry: 'أبواب أرو/خشب صلب مدهون دوكو فرن + حلوق متكاملة وإكسسوارات أصلية',
      warranty: 'ضمان ٥ سنوات على التأسيس + جدول زمني ملزم ومهندس مشرف',
    },
  },
];

export const CONDITION_OPTIONS: {
  id: ApartmentCondition;
  label: string;
  multiplier: number;
  extraWeeks: number;
  note: string;
}[] = [
  {
    id: 'red_brick',
    label: 'على الطوب الأحمر / محارة',
    multiplier: 1.08,
    extraWeeks: 2,
    note: 'يشمل تأسيس كامل للسباكة والكهرباء وأعمال المحارة والحلوق قبل التشطيب.',
  },
  {
    id: 'half_finished',
    label: 'نصف تشطيب',
    multiplier: 0.9,
    extraWeeks: 0,
    note: 'الحوائط مبيضة بمحارة والحلوق والخراطيم الرئيسية قائمة وتُستكمل حسب المعاينة.',
  },
  {
    id: 'renovation',
    label: 'تشطيب قديم وعايزة تجديد',
    multiplier: 1.16,
    extraWeeks: 3,
    note: 'يشمل تكسير وإزالة التشطيب القديم ونقل المخلفات وإعادة تأسيس السباكة والعزل.',
  },
  {
    id: 'touch_up',
    label: 'جاهزة وعايزة تشطيبات ناقصة',
    multiplier: 0.55,
    extraWeeks: -2,
    note: 'تقدير مبدئي لاستكمال بنود محددة (نقاشة، جبس بورد، تعديل أرضيات أو نجارة).',
  },
];

export interface EstimateInput {
  areaSqm: number;
  packageId: PackageId;
  condition: ApartmentCondition;
  bathroomsCount: number;
  highFloorNoElevator: boolean;
  supplyMode: MaterialSupplyMode;
}

export interface TradeBreakdownItem {
  id: string;
  label: string;
  sharePercent: number;
  amountEgp: number;
}

export interface EstimateResult {
  areaSqm: number;
  packageName: string;
  baseRatePerSqm: number;
  effectiveRatePerSqm: number;
  totalEstimatedEgp: number;
  lowRangeEgp: number;
  highRangeEgp: number;
  estimatedWeeksMin: number;
  estimatedWeeksMax: number;
  trades: TradeBreakdownItem[];
  hoistingAllowanceEgp: number;
  extraBathroomAllowanceEgp: number;
}

const TRADE_SHARES: { id: string; label: string; share: number }[] = [
  { id: 'plastering', label: 'محارة وترميم وتجهيز الأسطح', share: 0.12 },
  { id: 'plumbing', label: 'تأسيس وتركيب السباكة والعزل', share: 0.16 },
  { id: 'electrical', label: 'تأسيس وتشطيب الكهرباء والإنارة', share: 0.15 },
  { id: 'ceramic', label: 'السيراميك والبورسلين والأرضيات', share: 0.22 },
  { id: 'gypsum', label: 'الجبس بورد والأسقف وبيت النور', share: 0.11 },
  { id: 'carpentry', label: 'النجارة والأبواب والحلوق', share: 0.1 },
  { id: 'paint', label: 'النقاشة والدهانات والتسليم النظيف', share: 0.14 },
];

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const safeArea = Math.max(30, Math.min(1200, Math.round(Number(input.areaSqm) || 100)));
  const pkg = FINISHING_PACKAGES.find((p) => p.id === input.packageId) ?? FINISHING_PACKAGES[1];
  const cond = CONDITION_OPTIONS.find((c) => c.id === input.condition) ?? CONDITION_OPTIONS[0];

  const supplyFactor = input.supplyMode === 'labor_only' ? 0.38 : 1;
  const baseWorkTotal = safeArea * pkg.ratePerSqm * cond.multiplier * supplyFactor;

  const includedBathrooms = safeArea >= 130 ? 2 : 1;
  const extraBathrooms = Math.max(0, Math.round(input.bathroomsCount) - includedBathrooms);
  const perExtraBathroomCost =
    pkg.id === 'economic' ? 18000 : pkg.id === 'basic' ? 24000 : pkg.id === 'lux' ? 31000 : 39000;
  const extraBathroomAllowanceEgp = Math.round(extraBathrooms * perExtraBathroomCost * supplyFactor);

  const subtotalBeforeHoisting = baseWorkTotal + extraBathroomAllowanceEgp;
  const hoistingAllowanceEgp = input.highFloorNoElevator ? Math.round(subtotalBeforeHoisting * 0.04) : 0;

  const totalEstimatedEgp = Math.round((subtotalBeforeHoisting + hoistingAllowanceEgp) / 100) * 100;
  const effectiveRatePerSqm = Math.round(totalEstimatedEgp / safeArea);
  const lowRangeEgp = Math.round((totalEstimatedEgp * 0.95) / 100) * 100;
  const highRangeEgp = Math.round((totalEstimatedEgp * 1.06) / 100) * 100;

  const baseWeeks = Math.max(4, Math.ceil(safeArea / 22) + 3);
  const tierExtraWeeks = pkg.id === 'super_lux' ? 2 : pkg.id === 'lux' ? 1 : 0;
  const estimatedWeeksMin = Math.max(3, baseWeeks + cond.extraWeeks + tierExtraWeeks);
  const estimatedWeeksMax = estimatedWeeksMin + 2;

  let allocated = 0;
  const trades: TradeBreakdownItem[] = TRADE_SHARES.map((t, index) => {
    const isLast = index === TRADE_SHARES.length - 1;
    const amountEgp = isLast
      ? totalEstimatedEgp - allocated
      : Math.round((totalEstimatedEgp * t.share) / 100) * 100;
    allocated += amountEgp;
    return {
      id: t.id,
      label: t.label,
      sharePercent: Math.round(t.share * 100),
      amountEgp,
    };
  });

  return {
    areaSqm: safeArea,
    packageName: pkg.name,
    baseRatePerSqm: pkg.ratePerSqm,
    effectiveRatePerSqm,
    totalEstimatedEgp,
    lowRangeEgp,
    highRangeEgp,
    estimatedWeeksMin,
    estimatedWeeksMax,
    trades,
    hoistingAllowanceEgp,
    extraBathroomAllowanceEgp,
  };
}

export interface QuoteFormValues {
  area: string;
  condition: string;
  zone: string;
  phone: string;
  packagePreference?: string;
  note: string;
}

export interface QuoteFormErrors {
  area?: string;
  condition?: string;
  zone?: string;
  phone?: string;
}

export function normalizeDigits(input: string): string {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  return input.replace(/[٠-٩]/g, (d) => String(arabicIndic.indexOf(d)));
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  const areaNum = Number(normalizeDigits(values.area).trim());

  if (!values.area.trim() || Number.isNaN(areaNum) || areaNum < 25 || areaNum > 3000) {
    errors.area = 'اكتب مساحة الشقة بالأرقام (من ٢٥ إلى ٣٠٠٠ م²).';
  }

  if (!values.condition.trim()) {
    errors.condition = 'اختار حالة الشقة الحالية عشان التقدير يكون دقيق.';
  }

  if (values.zone.trim().length < 2) {
    errors.zone = 'اكتب المنطقة أو الحي (مثال: مدينة نصر، التجمع، المهندسين).';
  }

  const normalizedPhone = normalizeDigits(values.phone).replace(/[\s\-()]/g, '');
  if (!/^(?:\+?20|0)?1[0125]\d{8}$/.test(normalizedPhone)) {
    errors.phone = 'اكتب رقم موبايل مصري صحيح مكون من ١١ رقم يبدأ بـ 01.';
  }

  return errors;
}

export function formatQuoteMessage(values: QuoteFormValues): string {
  const lines = [
    'السلام عليكم، عايز طلب مقايسة لتشطيب شقتي من موقع دار للتشطيب:',
    `• المساحة: ${values.area.trim()} م²`,
    `• حالة الشقة: ${values.condition.trim()}`,
    `• المنطقة: ${values.zone.trim()}`,
    `• الموبايل: ${values.phone.trim()}`,
  ];
  if (values.packagePreference?.trim()) {
    lines.push(`• الباقة المفضلة: ${values.packagePreference.trim()}`);
  }
  if (values.note.trim()) {
    lines.push(`• ملاحظات: ${values.note.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppQuoteUrl(values: QuoteFormValues): string {
  const text = encodeURIComponent(formatQuoteMessage(values));
  return `https://wa.me/0000000000?text=${text}`;
}

export function formatEgp(value: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(value));
}
