import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AppRoute,
  PORTFOLIO_DATA,
  formatFilmMeta,
  getFilmBlogPath
} from '../data/portfolio.ts';
import { getFilmImageUrl } from '../lib/filmAssets.ts';
import { SafeImage } from './SafeImage.tsx';

interface GalleryMenuPageProps {
  onNavigate: (route: AppRoute, event: React.MouseEvent<HTMLAnchorElement>) => void;
  mousePos: { x: number; y: number };
  isPointerActive: boolean;
}

export const GalleryMenuPage: React.FC<GalleryMenuPageProps> = ({
  onNavigate,
  mousePos,
  isPointerActive
}) => {
  const films = PORTFOLIO_DATA.films;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFilm = films[activeIndex] ?? films[0];

  return (
    <div className="relative min-h-screen w-full bg-[#030102] text-neutral-100 flex flex-col justify-between">
      {/* Subtle fixed ambient lighting reacting softly to pointer movement */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,45,18,0.16),_rgba(3,1,2,0)_58%)]" />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              isPointerActive && mousePos.x >= 0
                ? `radial-gradient(580px circle at ${mousePos.x}px ${mousePos.y}px, rgba(249, 115, 22, 0.09), transparent 65%)`
                : 'transparent'
          }}
        />
        <div className="absolute inset-0 film-grain opacity-15" />
      </div>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-16 flex-grow flex flex-col justify-center">
        {/* Quiet back link */}
        <div className="mb-10 sm:mb-12">
          <a
            href="/"
            onClick={(e) => onNavigate({ page: 'home' }, e)}
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-neutral-400 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-orange-400/80 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span>Back to home</span>
          </a>
        </div>

        {/* Section Header */}
        <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/10 mb-8 sm:mb-12">
          <h1 className="text-[12px] sm:text-[13px] uppercase tracking-[0.3em] text-neutral-200 font-light">
            Selected <span className="text-orange-400 font-normal">films</span>
          </h1>
          <span className="text-[10px] uppercase tracking-[0.24em] text-neutral-400 tabular-nums">
            {films.length} {films.length === 1 ? 'film' : 'films'}
          </span>
        </div>

        {/* Editorial Menu Split: Film Index (left) + Live Hover Preview (right on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
          {/* Left: Dedicated Menu List */}
          <nav aria-label="Films menu" className="flex flex-col">
            {films.map((film, idx) => {
              const isActive = idx === activeIndex;
              const accentIndex = film.titleAccent
                ? film.title.indexOf(film.titleAccent)
                : -1;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={film.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group relative py-7 sm:py-8 border-b border-white/10 flex flex-col gap-3"
                >
                  {/* Subtle active bottom hairline highlight */}
                  <span
                    className={`absolute bottom-[-1px] left-0 right-0 h-px bg-gradient-to-r from-orange-500/80 via-amber-400/50 to-transparent transition-opacity duration-300 pointer-events-none ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />

                  <a
                    href={`/gallery/${film.id}`}
                    onClick={(e) => onNavigate({ page: 'film', filmId: film.id }, e)}
                    className="flex flex-col gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
                  >
                    {/* Mobile / tablet inline preview thumbnail */}
                    <div className="lg:hidden relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10 group-hover:border-orange-400/60 transition-colors duration-300">
                      <SafeImage
                        src={getFilmImageUrl(film.thumbnailKey)}
                        alt={`${film.title} thumbnail`}
                        fallbackTitle={film.title}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>

                    {/* Row Title & Arrow */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid grid-cols-[2rem_1fr] gap-x-2 items-baseline">
                        <span
                          className={`text-[10px] sm:text-[11px] font-mono tabular-nums transition-colors duration-200 ${
                            isActive ? 'text-orange-400' : 'text-neutral-500 group-hover:text-orange-400'
                          }`}
                        >
                          {num}
                        </span>

                        <div className="flex flex-col">
                          <span
                            className={`text-lg sm:text-xl md:text-2xl font-light uppercase tracking-[0.2em] transition-all duration-200 ${
                              isActive
                                ? 'text-white tracking-[0.23em]'
                                : 'text-neutral-300 group-hover:text-white group-hover:tracking-[0.23em]'
                            }`}
                          >
                            {accentIndex >= 0 && film.titleAccent ? (
                              <>
                                <span>{film.title.slice(0, accentIndex)}</span>
                                <span
                                  className={`transition-colors duration-200 ${
                                    isActive ? 'text-orange-400 font-normal' : 'text-neutral-200 group-hover:text-orange-400'
                                  }`}
                                >
                                  {film.titleAccent}
                                </span>
                                <span>
                                  {film.title.slice(accentIndex + film.titleAccent.length)}
                                </span>
                              </>
                            ) : (
                              film.title
                            )}
                          </span>

                          <p className="mt-2 text-[11px] sm:text-[12px] font-light text-neutral-400 leading-relaxed max-w-md">
                            {film.logline}
                          </p>

                          <p className="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-neutral-400 tabular-nums">
                            {formatFilmMeta(film)}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`w-4 h-4 mt-1 shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'text-orange-400 translate-x-0.5 -translate-y-0.5'
                            : 'text-neutral-600 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </a>

                  {film.blog && (
                    <div className="pl-10">
                      <a
                        href={getFilmBlogPath(film.id)}
                        onClick={(e) => onNavigate({ page: 'blog', filmId: film.id }, e)}
                        className="group/blog inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-orange-300/90 hover:text-amber-200 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-0.5 whitespace-nowrap shrink-0"
                        aria-label={`Read blog for ${film.title}: ${film.blog.title}`}
                      >
                        <span className="relative">
                          <span>Read blog</span>
                          <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover/blog:scale-x-100 transition-transform duration-200 origin-left" />
                        </span>
                        <ArrowRight className="w-3 h-3 group-hover/blog:translate-x-0.5 transition-transform duration-200" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Desktop Live Crossfading Preview Frame */}
          {activeFilm && (
            <div className="hidden lg:flex flex-col">
              <a
                href={`/gallery/${activeFilm.id}`}
                onClick={(e) => onNavigate({ page: 'film', filmId: activeFilm.id }, e)}
                className="group relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10 hover:border-orange-400/60 transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400"
                aria-label={`Open ${activeFilm.title}`}
              >
                {films.map((film, idx) => (
                  <div
                    key={film.id}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                    aria-hidden={idx !== activeIndex}
                  >
                    <SafeImage
                      src={getFilmImageUrl(film.thumbnailKey)}
                      alt={`${film.title} preview frame`}
                      fallbackTitle={film.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                ))}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-30 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>{activeFilm.title}</span>
                  <span className="inline-flex items-center gap-1 text-orange-300">
                    Open film
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              <div className="mt-4 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-neutral-400 tabular-nums">
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(films.length).padStart(2, '0')}
                  <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                  <span className="text-neutral-200">{activeFilm.title}</span>
                </span>
                <span className="text-neutral-400">
                  {activeFilm.quickShots.length} quick shots
                </span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pb-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-neutral-400">
        <span>haider Irfan · Selected Films</span>
        <a
          href="/"
          onClick={(e) => onNavigate({ page: 'home' }, e)}
          className="text-neutral-300 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
        >
          Return Home
        </a>
      </footer>
    </div>
  );
};
