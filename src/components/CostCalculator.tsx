import { useMemo, useState } from 'react';
import { Calculator, Check, ArrowLeft } from 'lucide-react';
import {
  CONDITION_OPTIONS,
  FINISHING_PACKAGES,
  calculateEstimate,
  formatEgp,
  type ApartmentCondition,
  type MaterialSupplyMode,
  type PackageId,
} from '../utils/estimator';

export interface CalculatorTransferPayload {
  areaSqm: number;
  conditionLabel: string;
  packageName: string;
  note: string;
}

interface CostCalculatorProps {
  onRequestQuoteWithEstimate: (payload: CalculatorTransferPayload) => void;
  compact?: boolean;
}

export function CostCalculator({
  onRequestQuoteWithEstimate,
  compact = false,
}: CostCalculatorProps) {
  const [areaSqm, setAreaSqm] = useState<number>(130);
  const [packageId, setPackageId] = useState<PackageId>('lux');
  const [condition, setCondition] = useState<ApartmentCondition>('red_brick');
  const [bathroomsCount, setBathroomsCount] = useState<number>(2);
  const [highFloorNoElevator, setHighFloorNoElevator] = useState<boolean>(false);
  const [supplyMode, setSupplyMode] = useState<MaterialSupplyMode>('turnkey');

  const estimate = useMemo(
    () =>
      calculateEstimate({
        areaSqm,
        packageId,
        condition,
        bathroomsCount,
        highFloorNoElevator,
        supplyMode,
      }),
    [areaSqm, packageId, condition, bathroomsCount, highFloorNoElevator, supplyMode]
  );

  const selectedCondition = CONDITION_OPTIONS.find((c) => c.id === condition) ?? CONDITION_OPTIONS[0];
  const selectedPackage = FINISHING_PACKAGES.find((p) => p.id === packageId) ?? FINISHING_PACKAGES[2];

  const handleTransferToQuote = () => {
    const modeText = supplyMode === 'turnkey' ? 'شاملة الخامات والتركيب' : 'مصنعية وإشراف فقط';
    const elevatorText = highFloorNoElevator ? 'دور عالي بدون مصعد' : 'مصعد متاح / دور منخفض';
    const note = `تقدير الحاسبة المبدئي: ${estimate.packageName} (${modeText})، عدد الحمامات: ${bathroomsCount}، ${elevatorText} — إجمالي تقديري ${formatEgp(
      estimate.totalEstimatedEgp
    )} ج.م.`;
    onRequestQuoteWithEstimate({
      areaSqm: estimate.areaSqm,
      conditionLabel: selectedCondition.label,
      packageName: estimate.packageName,
      note,
    });
  };

  return (
    <div className="bg-white border border-[#26241F]/12 rounded-xl overflow-hidden">
      <div className="px-5 sm:px-6 py-4 bg-[#F4F1EA] border-b border-[#26241F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#26241F] text-[#FBFAF7] flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#26241F]">
              حاسبة تكلفة ومدة التشطيب الفورية
            </h3>
            <p className="text-xs text-[#666157]">
              احسب التكلفة التقريبية وتقسيم البنود والمدة بالأسابيع قبل المعاينة المجانية
            </p>
          </div>
        </div>

        {/* Supply mode toggle */}
        <div
          role="group"
          aria-label="نظام التوريد"
          className="inline-flex items-center p-1 bg-white border border-[#26241F]/15 rounded-lg self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => setSupplyMode('turnkey')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              supplyMode === 'turnkey'
                ? 'bg-[#26241F] text-[#FBFAF7]'
                : 'text-[#666157] hover:text-[#26241F]'
            }`}
          >
            شامل الخامات والتركيب
          </button>
          <button
            type="button"
            onClick={() => setSupplyMode('labor_only')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              supplyMode === 'labor_only'
                ? 'bg-[#26241F] text-[#FBFAF7]'
                : 'text-[#666157] hover:text-[#26241F]'
            }`}
          >
            مصنعية وإشراف فقط
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="lg:col-span-7 p-5 sm:p-6 space-y-5 lg:border-l border-[#26241F]/10">
          {/* Area slider + numeric input */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <label htmlFor="calc-area" className="text-sm font-semibold text-[#26241F]">
                مساحة الشقة أو الفيلا (م²)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="calc-area-num"
                  type="number"
                  min={40}
                  max={800}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Math.max(30, Math.min(1000, Number(e.target.value) || 40)))}
                  aria-label="قيمة المساحة بالمتر المربع"
                  className="w-24 px-2.5 py-1 text-sm font-semibold text-center bg-[#FBFAF7] border border-[#26241F]/20 rounded-md tabular-nums focus:outline-none focus:border-[#9E7B42]"
                />
                <span className="text-xs text-[#666157]">م²</span>
              </div>
            </div>
            <input
              id="calc-area"
              type="range"
              min={50}
              max={400}
              step={5}
              value={Math.min(400, Math.max(50, areaSqm))}
              onChange={(e) => setAreaSqm(Number(e.target.value))}
              className="w-full accent-[#9E7B42] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#666157] tabular-nums mt-0.5">
              <span>50 م²</span>
              <span>150 م²</span>
              <span>250 م²</span>
              <span>400 م²</span>
            </div>
          </div>

          {/* Package selector */}
          <div>
            <span className="block text-sm font-semibold text-[#26241F] mb-2">
              مستوى الباقة
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FINISHING_PACKAGES.map((pkg) => {
                const active = pkg.id === packageId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackageId(pkg.id)}
                    aria-pressed={active}
                    className={`p-2.5 rounded-lg border text-right transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                        : 'bg-[#FBFAF7] text-[#26241F] border-[#26241F]/15 hover:border-[#9E7B42]'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-snug">{pkg.name}</div>
                    <div
                      className={`mt-1 text-xs tabular-nums ${
                        active ? 'text-[#D8BA82]' : 'text-[#666157]'
                      }`}
                    >
                      {formatEgp(pkg.ratePerSqm)} ج/م²
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs text-[#666157]">{selectedPackage.tagline}</p>
          </div>

          {/* Condition & Bathrooms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calc-condition" className="block text-sm font-semibold text-[#26241F] mb-1.5">
                حالة الشقة الحالية
              </label>
              <select
                id="calc-condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value as ApartmentCondition)}
                className="w-full px-3 py-2 text-sm bg-[#FBFAF7] border border-[#26241F]/20 rounded-lg focus:outline-none focus:border-[#9E7B42]"
              >
                {CONDITION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-[#666157] leading-5">{selectedCondition.note}</p>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#26241F] mb-1.5">
                عدد الحمامات
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setBathroomsCount(count)}
                    aria-pressed={bathroomsCount === count}
                    className={`flex-1 py-1.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                      bathroomsCount === count
                        ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                        : 'bg-[#FBFAF7] text-[#26241F] border-[#26241F]/20 hover:border-[#9E7B42]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>

              <label className="mt-3 flex items-center gap-2 text-xs text-[#26241F] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={highFloorNoElevator}
                  onChange={(e) => setHighFloorNoElevator(e.target.checked)}
                  className="w-4 h-4 accent-[#9E7B42] rounded cursor-pointer"
                />
                <span>الدور أعلى من الثالث بدون مصعد (تشوين ونقل خامات)</span>
              </label>
            </div>
          </div>

          {/* Selected package spec highlights when not compact */}
          {!compact && (
            <div className="pt-3.5 border-t border-[#26241F]/10">
              <div className="text-xs font-semibold text-[#9E7B42] mb-2">
                أبرز مواصفات {selectedPackage.name}:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#26241F]">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#9E7B42] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{selectedPackage.specs.plumbing}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#9E7B42] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{selectedPackage.specs.electrical}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#9E7B42] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{selectedPackage.specs.flooring}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#9E7B42] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{selectedPackage.specs.warranty}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Output Column */}
        <div className="lg:col-span-5 p-5 sm:p-6 bg-[#FBFAF7] flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold text-[#9E7B42] mb-0.5">
              التكلفة التقديرية المبدئية
            </div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span
                data-testid="estimate-total"
                className="font-display text-3xl font-bold text-[#26241F] tabular-nums"
              >
                {formatEgp(estimate.totalEstimatedEgp)}
              </span>
              <span className="text-sm font-medium text-[#666157]">جنيه مصري</span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#666157] tabular-nums">
              <span>
                النطاق: {formatEgp(estimate.lowRangeEgp)} – {formatEgp(estimate.highRangeEgp)} ج.م
              </span>
              <span aria-hidden="true">·</span>
              <span>المتر الفعلي: {formatEgp(estimate.effectiveRatePerSqm)} ج/م²</span>
            </div>

            <div className="mt-3 py-2.5 px-3.5 rounded-lg bg-[#F4F1EA] border border-[#26241F]/10 flex items-center justify-between text-xs">
              <span className="text-[#666157]">المدة المتوقعة للتسليم</span>
              <span className="font-semibold text-[#26241F] tabular-nums">
                {estimate.estimatedWeeksMin} – {estimate.estimatedWeeksMax} أسبوع
              </span>
            </div>

            {/* 7-trade itemized distribution */}
            <div className="mt-4">
              <div className="text-xs font-semibold text-[#26241F] mb-2">
                توزيع البنود التقديري على الشقة
              </div>
              <div className="space-y-1.5">
                {estimate.trades.map((trade) => (
                  <div key={trade.id} className="space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#26241F]">{trade.label}</span>
                      <span className="font-semibold text-[#26241F] tabular-nums">
                        {formatEgp(trade.amountEgp)} ج.م
                      </span>
                    </div>
                    <div className="h-1 w-full bg-[#EAE5D9] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9E7B42] rounded-full"
                        style={{ width: `${trade.sharePercent * 3.5}%`, maxWidth: '100%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#26241F]/10">
            <button
              type="button"
              onClick={handleTransferToQuote}
              className="w-full py-2.5 px-5 rounded-lg bg-[#26241F] text-[#FBFAF7] hover:bg-[#3A3730] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>اطلب مقايسة بهذه المواصفات</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="mt-1.5 text-[11px] text-center text-[#666157]">
              الرقم النهائي يتأكد بعد المعاينة المجانية وعرض السعر المكتوب بالبنود.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
