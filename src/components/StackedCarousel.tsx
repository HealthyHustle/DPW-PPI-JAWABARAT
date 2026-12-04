import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface StackedCarouselProps<T> {
  items: T[];
  activeIndex: number;
  onIndexChange: (nextIndex: number) => void;
  renderItem: (item: T, index: number, isActive: boolean) => React.ReactNode;
  getKey: (item: T) => string;
  heightClass?: string;
  cardWidthClass?: string;
  desktopSpread?: number;
  mobileSpread?: number;
  onActiveClick?: (item: T, index: number) => void;
  ariaLabel: string;
}

export function StackedCarousel<T>({
  items,
  activeIndex,
  onIndexChange,
  renderItem,
  getKey,
  heightClass = 'h-[430px] sm:h-[460px]',
  cardWidthClass = 'w-[285px] sm:w-[340px] md:w-[370px]',
  desktopSpread = 255,
  mobileSpread = 155,
  onActiveClick,
  ariaLabel,
}: StackedCarouselProps<T>) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragDeltaX, setDragDeltaX] = useState(0);
  const [isNarrow, setIsNarrow] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const dragStartRef = useRef(0);
  const movedRef = useRef(false);

  useEffect(() => {
    const handleResize = () => setIsNarrow(window.innerWidth < 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = items.length;

  const goTo = useCallback(
    (idx: number) => {
      if (total === 0) return;
      const normalized = ((idx % total) + total) % total;
      onIndexChange(normalized);
    },
    [total, onIndexChange]
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const shortestOffset = (index: number) => {
    let offset = index - activeIndex;
    if (total > 2) {
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
    }
    return offset;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Ignore drags starting directly inside interactive buttons
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    setDragDeltaX(0);
    movedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current;
    if (Math.abs(dx) > 10) {
      movedRef.current = true;
    }
    setDragDeltaX(dx);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const dx = dragDeltaX;
    setIsDragging(false);
    setDragDeltaX(0);
    if (dx < -45) {
      next();
    } else if (dx > 45) {
      prev();
    }
    window.setTimeout(() => {
      movedRef.current = false;
    }, 50);
  };

  const spread = isNarrow ? mobileSpread : desktopSpread;

  return (
    <div
      className="relative w-full select-none overflow-x-clip py-4"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-2 sm:px-6">
        {/* Left Arrow Button (matching Reference Image 2 dark circular arrow) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Kartu sebelumnya"
          className="z-30 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white shadow-editorial ring-2 ring-white transition hover:scale-105 hover:bg-orangePri sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* 3D Perspective Stage */}
        <div
          className={`perspective-1200 relative mx-auto ${heightClass} w-full flex-1 touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={finishDrag}
        >
          {items.map((item, idx) => {
            const offset = shortestOffset(idx);
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const hidden = abs > 1 && total > 3;

            const tx = offset * spread + (isDragging ? dragDeltaX * 0.45 : 0);
            const scale = isActive ? 1 : 0.86;
            const rotY = isActive ? 0 : offset < 0 ? 8 : -8;
            const zIndex = isActive ? 20 : 10 - abs;
            const opacity = hidden ? 0 : isActive ? 1 : 0.72;

            return (
              <div
                key={getKey(item)}
                onClick={() => {
                  if (movedRef.current) return;
                  if (!isActive) {
                    goTo(idx);
                  } else if (onActiveClick) {
                    onActiveClick(item, idx);
                  }
                }}
                style={{
                  transform: `translate3d(calc(-50% + ${tx}px), -50%, ${
                    isActive ? 0 : -80
                  }px) rotateY(${rotY}deg) scale(${scale})`,
                  zIndex,
                  opacity,
                  pointerEvents: hidden ? 'none' : 'auto',
                }}
                aria-hidden={hidden}
                className={`absolute left-1/2 top-1/2 h-[92%] ${cardWidthClass} transition-all duration-500 ease-out ${
                  !isActive ? 'cursor-pointer' : ''
                }`}
              >
                {renderItem(item, idx, isActive)}
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={next}
          aria-label="Kartu berikutnya"
          className="z-30 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white shadow-editorial ring-2 ring-white transition hover:scale-105 hover:bg-orangePri sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Arrows + Dot Indicators */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Kartu sebelumnya"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white shadow-sm transition hover:bg-orangePri sm:hidden"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label={`Indikator ${ariaLabel}`}>
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`dot-${getKey(item)}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Pilih kartu ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active ? 'w-7 bg-orangePri' : 'w-2.5 bg-goldBorder hover:bg-orangeSec'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Kartu berikutnya"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white shadow-sm transition hover:bg-orangePri sm:hidden"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
