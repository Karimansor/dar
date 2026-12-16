import { useState } from 'react';
import { ChevronDown, CheckCircle2, ArrowLeft } from 'lucide-react';
import { SERVICES_LIST, type ServicePhase } from '../data/siteData';
import type { PageId } from './Header';

interface ServicesViewProps {
  onNavigate: (page: PageId) => void;
  onQuoteForService: (serviceTitle: string) => void;
}

const PHASE_FILTERS: { id: ServicePhase; label: string }[] = [
  { id: 'all', label: 'كل البنود (٩)' },
  { id: 'foundation', label: 'أعمال التأسيس' },
  { id: 'finishing', label: 'أعمال التشطيبات' },
  { id: 'exterior', label: 'تشطيبات خارجية' },
];

export function ServicesView({ onNavigate, onQuoteForService }: ServicesViewProps) {
  const [phaseFilter, setPhaseFilter] = useState<ServicePhase>('all');
  const [expandedCheckId, setExpandedCheckId] = useState<string | null>('full-finishing');

  const visibleServices =
    phaseFilter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.phase === phaseFilter);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="pb-8 border-b border-[#26241F]/10 mb-8">
          <div className="text-xs text-[#666157] mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#26241F] cursor-pointer"
            >
              الرئيسية
            </button>
            <span className="mx-2" aria-hidden="true">‹</span>
            <span>الخدمات وبنود التشطيب</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26241F]">
            بنود التشطيب ومعايير الاستلام الهندسي
          </h1>
          <p className="mt-3 text-base text-[#666157] max-w-2xl leading-relaxed">
            بننفذ الشقة كاملة على المفتاح أو بنود محددة حسب احتياجك. كل بند ليه فني متخصص
            ومعايير استلام واضحة قبل ما نسلمك المرحلة.
          </p>

          {/* Phase filter segmented control */}
          <div
            role="group"
            aria-label="تصفية البنود حسب المرحلة"
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F1EA] rounded-lg border border-[#26241F]/10"
          >
            {PHASE_FILTERS.map((f) => {
              const active = f.id === phaseFilter;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPhaseFilter(f.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#26241F] font-semibold shadow-sm'
                      : 'text-[#666157] hover:text-[#26241F]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service) => {
            const checksOpen = expandedCheckId === service.id;
            return (
              <article
                key={service.id}
                className="bg-white border border-[#26241F]/12 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9E7B42] font-semibold mb-2">
                    <span>{service.phaseLabel}</span>
                    <span className="text-[#666157] font-normal">{service.estimatedUnitNote}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#26241F]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#666157] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#26241F]">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#9E7B42] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Engineering Acceptance Standards */}
                  <div className="mt-5 pt-4 border-t border-[#26241F]/10">
                    <button
                      type="button"
                      aria-expanded={checksOpen}
                      onClick={() =>
                        setExpandedCheckId(checksOpen ? null : service.id)
                      }
                      className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#26241F] hover:text-[#9E7B42] transition-colors cursor-pointer"
                    >
                      <span>بنستلم إيه في البند ده؟ (معايير الجودة)</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          checksOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {checksOpen && (
                      <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#666157] bg-[#FBFAF7] p-3.5 rounded-lg border border-[#26241F]/10">
                        {service.inspectionChecks.map((check) => (
                          <li key={check} className="leading-relaxed">
                            • {check}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#26241F]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onQuoteForService(service.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#26241F] hover:text-[#9E7B42] transition-colors cursor-pointer"
                  >
                    <span>اطلب مقايسة لهذا البند</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
