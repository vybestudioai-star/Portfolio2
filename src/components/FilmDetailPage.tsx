import React, { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  AppRoute,
  Film,
  formatFilmMeta,
  getAdjacentFilm,
  getFilmBlogPath,
  getFilmFrames
} from '../data/portfolio.ts';
import { getFilmImageUrl } from '../lib/filmAssets.ts';
import { SafeImage } from './SafeImage.tsx';
import { LightboxModal } from './LightboxModal.tsx';

interface FilmDetailPageProps {
  film: Film;
  filmNumber: number;
  onNavigate: (route: AppRoute, event: React.MouseEvent<HTMLAnchorElement>) => void;
  mousePos: { x: number; y: number };
  isPointerActive: boolean;
}

export const FilmDetailPage: React.FC<FilmDetailPageProps> = ({
  film,
  filmNumber,
  onNavigate,
  mousePos,
  isPointerActive
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const frames = useMemo(() => getFilmFrames(film), [film]);
  const nextFilm = useMemo(() => getAdjacentFilm(film.id, 1), [film.id]);
  const accentIndex = film.titleAccent ? film.title.indexOf(film.titleAccent) : -1;

  return (
    <div className="relative min-h-screen w-full bg-[#030102] text-neutral-100">
      {/* Subtle fixed ambient lighting reacting softly to pointer movement */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,45,18,0.16),_rgba(3,1,2,0)_55%)]" />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              isPointerActive && mousePos.x >= 0
                ? `radial-gradient(560px circle at ${mousePos.x}px ${mousePos.y}px, rgba(249, 115, 22, 0.08), transparent 65%)`
                : 'transparent'
          }}
        />
        <div className="absolute inset-0 film-grain opacity-15" />
      </div>

      {/* Main Film Detail Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-20">
        {/* Quiet back link to films menu */}
        <div className="mb-10 sm:mb-14">
          <a
            href="/gallery"
            onClick={(e) => onNavigate({ page: 'gallery' }, e)}
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-neutral-400 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-orange-400/80 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span>Back to gallery</span>
          </a>
        </div>

        <article className="flex flex-col">
          {/* 1. TITLE OF THE FILM (First) */}
          <header className="mb-5 sm:mb-6">
            <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-400 tabular-nums mb-2">
              <span>Film {String(filmNumber).padStart(2, '0')}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{film.category}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{film.year}</span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-light uppercase tracking-[0.24em] text-neutral-100 leading-tight text-balance">
              {accentIndex >= 0 && film.titleAccent ? (
                <>
                  <span>{film.title.slice(0, accentIndex)}</span>
                  <span className="text-orange-400 font-normal">
                    {film.titleAccent}
                  </span>
                  <span>
                    {film.title.slice(accentIndex + film.titleAccent.length)}
                  </span>
                </>
              ) : (
                film.title
              )}
            </h1>
          </header>

          {/* 2. THUMBNAIL OF THE FILM (Under the title) */}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10 hover:border-orange-400/60 transition-colors duration-300 cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400"
            aria-label={`Open full thumbnail still for ${film.title}`}
          >
            <SafeImage
              src={getFilmImageUrl(film.thumbnailKey)}
              alt={`${film.title} — main film thumbnail`}
              fallbackTitle={film.title}
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-30 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none" />

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Main Thumbnail</span>
              <span className="inline-flex items-center gap-1.5 text-orange-300">
                <span>View still</span>
                <Maximize2 className="w-3 h-3" />
              </span>
            </div>
          </button>

          {/* Concise unboxed film details & optional Watch Film link */}
          <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <p className="text-[12px] sm:text-[13px] font-light text-neutral-200 leading-relaxed">
                {film.logline}
              </p>
              <span className="hidden sm:inline text-neutral-600" aria-hidden="true">·</span>
              <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 whitespace-nowrap shrink-0 tabular-nums">
                {formatFilmMeta(film)}
              </p>
            </div>

            {(film.videoUrl || film.blog) && (
              <div className="flex flex-wrap items-center gap-6 shrink-0">
                {film.blog && (
                  <a
                    href={getFilmBlogPath(film.id)}
                    onClick={(e) => onNavigate({ page: 'blog', filmId: film.id }, e)}
                    className="group inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-neutral-300 hover:text-orange-300 transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
                  >
                    <span className="relative">
                      <span>Blog</span>
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-orange-400/80 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </a>
                )}

                {film.videoUrl && (
                  <a
                    href={film.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-orange-300 hover:text-amber-200 transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
                  >
                    <span className="relative">
                      <span>Watch Film</span>
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* 3. QUICK SHOTS ABOUT THE FILM */}
          <section className="mt-10 sm:mt-12" aria-labelledby={`shots-heading-${film.id}`}>
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2
                id={`shots-heading-${film.id}`}
                className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-neutral-200 font-normal"
              >
                Quick <span className="text-orange-400">shots</span>
              </h2>
              <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 tabular-nums">
                {film.quickShots.length} frames
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-x-6 gap-y-10 ${
                film.quickShots.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              }`}
            >
              {film.quickShots.map((shot, shotIdx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setLightboxIndex(shotIdx + 1)}
                  className="group flex flex-col text-left cursor-pointer focus:outline-none"
                  aria-label={`View Shot ${shot.number}: ${shot.title}`}
                >
                  <div className="relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10 group-hover:border-orange-400/60 group-focus-visible:border-orange-400 group-focus-visible:ring-1 group-focus-visible:ring-orange-400 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#030102] transition-colors duration-300">
                    <SafeImage
                      src={getFilmImageUrl(shot.imageKey)}
                      alt={`${film.title} — Shot ${shot.number}: ${shot.title}`}
                      fallbackTitle={shot.title}
                      loading="lazy"
                      className={`w-full h-full object-cover object-center ${
                        shot.cropClass || ''
                      } group-hover:scale-[1.08] transition-transform duration-500 ease-out`}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 pointer-events-none" />
                    <div className="absolute top-3 right-3 p-1.5 bg-black/70 text-orange-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-[1.5rem_1fr] gap-x-2 items-baseline">
                    <span className="text-[10px] font-mono text-orange-400/90 tabular-nums">
                      {shot.number}
                    </span>
                    <h3 className="text-[12px] uppercase tracking-[0.2em] text-neutral-200 group-hover:text-orange-200 transition-colors duration-200 font-normal">
                      {shot.title}
                    </h3>
                    <p className="col-start-2 mt-1.5 text-[11px] font-light text-neutral-400 leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 4. BLOG SECTION (Below Quick shots when available) */}
          {film.blog && (
            <section
              className="mt-14 sm:mt-16 pt-10 border-t border-white/10"
              aria-labelledby={`blog-heading-${film.id}`}
            >
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h2
                  id={`blog-heading-${film.id}`}
                  className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-neutral-200 font-normal"
                >
                  <span className="text-orange-400">Blog</span>
                </h2>
                <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 tabular-nums">
                  {film.blog.kicker} · {film.blog.readTime}
                </span>
              </div>

              <a
                href={getFilmBlogPath(film.id)}
                onClick={(e) => onNavigate({ page: 'blog', filmId: film.id }, e)}
                className="group flex flex-col sm:flex-row sm:items-end justify-between gap-5 py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
              >
                <div className="max-w-2xl">
                  <h3 className="text-base sm:text-lg font-light tracking-[0.06em] text-neutral-100 group-hover:text-orange-200 transition-colors duration-200">
                    {film.blog.title}
                  </h3>
                  <p className="mt-2.5 text-[12px] sm:text-[13px] font-light text-neutral-400 leading-relaxed">
                    {film.blog.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-orange-300 group-hover:text-amber-200 transition-colors duration-200 whitespace-nowrap shrink-0">
                  <span className="relative">
                    <span>Read blog</span>
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                </span>
              </a>
            </section>
          )}
        </article>

        {/* Subpage Navigation Footer */}
        <footer className="mt-20 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-neutral-400">
          <a
            href="/gallery"
            onClick={(e) => onNavigate({ page: 'gallery' }, e)}
            className="group inline-flex items-center gap-2 text-neutral-300 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
          >
            <ArrowLeft className="w-3 h-3 text-orange-400/80 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span>All Films</span>
          </a>

          {nextFilm && (
            <a
              href={`/gallery/${nextFilm.id}`}
              onClick={(e) => onNavigate({ page: 'film', filmId: nextFilm.id }, e)}
              className="group inline-flex items-center gap-2 text-neutral-300 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
            >
              <span className="text-neutral-500">Next film</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>{nextFilm.title}</span>
              <ArrowRight className="w-3 h-3 text-orange-400/80 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          )}
        </footer>
      </main>

      {/* Lightbox Viewer */}
      <LightboxModal
        frames={frames}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
};
