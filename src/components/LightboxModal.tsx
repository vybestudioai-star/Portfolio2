import React, { useEffect } from 'react';
import { LightboxFrame, getAdjacentFrameIndex } from '../data/portfolio.ts';
import { getFilmImageUrl } from '../lib/filmAssets.ts';
import { SafeImage } from './SafeImage.tsx';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

interface LightboxModalProps {
  frames: LightboxFrame[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  frames,
  currentIndex,
  onClose,
  onChangeIndex
}) => {
  const isOpen = currentIndex !== null && frames.length > 0;
  const activeFrame = isOpen ? frames[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex(getAdjacentFrameIndex(currentIndex, frames.length, 1));
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex(getAdjacentFrameIndex(currentIndex, frames.length, -1));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, frames.length, onClose, onChangeIndex]);

  if (!activeFrame || currentIndex === null) return null;

  const handlePrev = () => {
    onChangeIndex(getAdjacentFrameIndex(currentIndex, frames.length, -1));
  };

  const handleNext = () => {
    onChangeIndex(getAdjacentFrameIndex(currentIndex, frames.length, 1));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-5 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      {/* Top Bar */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.24em] text-neutral-400 flex items-center gap-2 tabular-nums">
            <span className="text-orange-400">{activeFrame.filmTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{activeFrame.label}</span>
            <span aria-hidden="true">·</span>
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
            </span>
          </div>
          <h2 id="lightbox-title" className="mt-1 text-xs sm:text-sm text-neutral-100 tracking-[0.14em] font-light truncate">
            {activeFrame.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full border border-white/15 hover:border-orange-400/60 bg-neutral-950/80 text-neutral-300 hover:text-orange-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 shrink-0"
          aria-label="Close viewer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Frame + Side Arrows */}
      <div className="relative w-full max-w-6xl mx-auto flex-grow flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={handlePrev}
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:border-orange-400/60 bg-black/50 hover:bg-black/80 text-neutral-300 hover:text-orange-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 mr-4 shrink-0"
          aria-label="Previous frame"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="relative w-full max-w-4xl aspect-video overflow-hidden bg-neutral-950">
          <SafeImage
            src={getFilmImageUrl(activeFrame.imageKey)}
            alt={`${activeFrame.filmTitle} — ${activeFrame.title}`}
            fallbackTitle={activeFrame.title}
            className={`w-full h-full object-cover object-center ${activeFrame.cropClass || ''}`}
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:border-orange-400/60 bg-black/50 hover:bg-black/80 text-neutral-300 hover:text-orange-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 ml-4 shrink-0"
          aria-label="Next frame"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Caption & Controls */}
      <div className="w-full max-w-6xl mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] sm:text-[12px] text-neutral-200 font-light leading-relaxed">
            {activeFrame.caption}
          </p>
          <p className="mt-1 text-[10px] text-neutral-400 tracking-[0.14em] uppercase">
            {activeFrame.detail}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
          {activeFrame.videoUrl && (
            <a
              href={activeFrame.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-orange-300 hover:text-amber-200 transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
            >
              <span>Watch Film</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          )}

          <div className="flex sm:hidden items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1 px-3 py-2 text-[10px] uppercase tracking-[0.2em] border border-white/15 rounded text-neutral-200 hover:border-orange-400/60 cursor-pointer"
              aria-label="Previous frame"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-3 py-2 text-[10px] uppercase tracking-[0.2em] border border-white/15 rounded text-neutral-200 hover:border-orange-400/60 cursor-pointer"
              aria-label="Next frame"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
