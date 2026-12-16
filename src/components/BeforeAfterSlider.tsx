import { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  onExploreStages: () => void;
}

export function BeforeAfterSlider({ onExploreStages }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, ratio));
    setPosition(clamped);
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      updateFromClientX(e.clientX);
    };

    const stopDragging = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
    };
  }, [updateFromClientX]);

  const startDragging = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    isDraggingRef.current = true;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback relies on window pointer listeners
    }
    updateFromClientX(e.clientX);
  };

  return (
    <section aria-labelledby="before-after-heading" className="py-16 sm:py-20 border-b border-[#26241F]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-medium text-[#9E7B42] mb-1">تحويل كامل على الواقع</p>
            <h2
              id="before-after-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#26241F]"
            >
              من الطوب الأحمر إلى تسليم المفتاح
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPosition(88)}
              className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                position >= 75
                  ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                  : 'bg-white text-[#26241F] border-[#26241F]/15 hover:bg-[#F4F1EA]'
              }`}
            >
              عرض قبل
            </button>
            <button
              type="button"
              onClick={() => setPosition(50)}
              className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                position > 25 && position < 75
                  ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                  : 'bg-white text-[#26241F] border-[#26241F]/15 hover:bg-[#F4F1EA]'
              }`}
            >
              مقارنة ٥٠٪
            </button>
            <button
              type="button"
              onClick={() => setPosition(12)}
              className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                position <= 25
                  ? 'bg-[#26241F] text-[#FBFAF7] border-[#26241F]'
                  : 'bg-white text-[#26241F] border-[#26241F]/15 hover:bg-[#F4F1EA]'
              }`}
            >
              عرض بعد
            </button>
          </div>
        </div>

        <figure className="relative">
          <div
            ref={containerRef}
            dir="ltr"
            data-testid="before-after-slider"
            data-position={Math.round(position)}
            onPointerDown={startDragging}
            onDragStart={(e) => e.preventDefault()}
            className={`relative w-full aspect-[16/9] max-h-[560px] rounded-xl overflow-hidden border border-[#26241F]/15 select-none touch-none bg-[#EFECE4] ${
              isDragging ? 'cursor-grabbing' : 'cursor-ew-resize'
            }`}
          >
            {/* Base layer: After (Finished) */}
            <ResilientImage
              src={IMAGES.afterFinished}
              alt="نفس الشقة بعد التشطيب الكامل"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
            />

            {/* Clipped top layer: Before (Red brick) */}
            <div
              className={`absolute inset-0 overflow-hidden pointer-events-none ${
                isDragging ? '' : 'transition-[clip-path] duration-300 ease-out'
              }`}
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <ResilientImage
                src={IMAGES.beforeRedBrick}
                alt="شقة على الطوب الأحمر قبل التشطيب"
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>

            {/* Scrim badges with guaranteed contrast */}
            <span
              dir="rtl"
              className="absolute top-4 left-4 px-3 py-1 rounded bg-[#1F1D19]/80 text-[#FBFAF7] text-xs font-semibold pointer-events-none"
            >
              قبل · على الطوب
            </span>
            <span
              dir="rtl"
              className="absolute top-4 right-4 px-3 py-1 rounded bg-[#1F1D19]/80 text-[#FBFAF7] text-xs font-semibold pointer-events-none"
            >
              بعد · تسليم كامل
            </span>

            {/* Divider line & handle */}
            <div
              className={`absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none ${
                isDragging ? '' : 'transition-[left] duration-300 ease-out'
              }`}
              style={{ left: `${position}%` }}
            >
              <div
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FBFAF7] border-2 border-[#9E7B42] shadow-lg flex items-center justify-center text-[#26241F] transition-transform duration-150 ${
                  isDragging ? 'scale-110 ring-4 ring-[#9E7B42]/30' : ''
                }`}
              >
                <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            {/* Accessible range slider for keyboard navigation */}
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="مقارنة قبل وبعد التشطيب"
              className="sr-only"
            />
          </div>

          <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#666157]">
            <span>اسحب في أي مكان على الصورة يمين أو شمال لمقارنة الحالة على الطوب الأحمر مع التشطيب النهائي.</span>
            <button
              type="button"
              onClick={onExploreStages}
              className="text-sm font-semibold text-[#9E7B42] hover:text-[#7F6130] transition-colors text-right cursor-pointer whitespace-nowrap"
            >
              شوف مراحل التنفيذ السبعة ←
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
