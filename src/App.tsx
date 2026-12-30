/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar.tsx';
import { AmbientParticles } from './components/AmbientParticles.tsx';
import { GalleryMenuPage } from './components/GalleryMenuPage.tsx';
import { FilmDetailPage } from './components/FilmDetailPage.tsx';
import { FilmBlogPage } from './components/FilmBlogPage.tsx';
import {
  AppRoute,
  PORTFOLIO_DATA,
  getFilmById,
  resolveRoute,
  routeToPath
} from './data/portfolio.ts';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? resolveRoute(window.location.pathname)
      : { page: 'home' }
  );
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isPointerActive, setIsPointerActive] = useState(false);

  const backgroundImageUrl = '/assets/aistudio/Gemini_Generated_Image_g3pbjhg3pbjhg3pb_332afd19.jpg';

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsPointerActive(true);
    };

    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const activeFilm =
    route.page === 'film' || route.page === 'blog'
      ? getFilmById(route.filmId)
      : undefined;
  const activeFilmIndex = activeFilm
    ? PORTFOLIO_DATA.films.findIndex((f) => f.id === activeFilm.id)
    : -1;

  useEffect(() => {
    if (route.page === 'home') {
      document.title = 'haider Irfan — Filmmaker';
    } else if (route.page === 'gallery') {
      document.title = 'Gallery — haider Irfan';
    } else if (route.page === 'blog' && activeFilm?.blog) {
      document.title = `${activeFilm.blog.title} — ${activeFilm.title} — haider Irfan`;
    } else if (activeFilm) {
      document.title = `${activeFilm.title} — haider Irfan`;
    }
  }, [route, activeFilm]);

  const handleNavigate = useCallback(
    (targetRoute: AppRoute, event?: React.MouseEvent<HTMLAnchorElement>) => {
      if (
        event &&
        (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      ) {
        return;
      }
      if (event) {
        event.preventDefault();
      }
      const nextPath = routeToPath(targetRoute);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      setRoute(targetRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  // Subtle interactive parallax calculation for the landing hero background
  const parallaxX =
    typeof window !== 'undefined' && mousePos.x >= 0
      ? (mousePos.x / window.innerWidth - 0.5) * -14
      : 0;
  const parallaxY =
    typeof window !== 'undefined' && mousePos.y >= 0
      ? (mousePos.y / window.innerHeight - 0.5) * -14
      : 0;

  return (
    <div className="min-h-screen w-full bg-[#030102] text-white selection:bg-orange-900 selection:text-white">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      {route.page === 'gallery' ? (
        <GalleryMenuPage
          onNavigate={handleNavigate}
          mousePos={mousePos}
          isPointerActive={isPointerActive}
        />
      ) : route.page === 'blog' && activeFilm?.blog ? (
        <FilmBlogPage
          film={activeFilm}
          blog={activeFilm.blog}
          onNavigate={handleNavigate}
          mousePos={mousePos}
          isPointerActive={isPointerActive}
        />
      ) : route.page === 'film' && activeFilm ? (
        <FilmDetailPage
          film={activeFilm}
          filmNumber={activeFilmIndex + 1}
          onNavigate={handleNavigate}
          mousePos={mousePos}
          isPointerActive={isPointerActive}
        />
      ) : (
        <div className="relative h-screen w-full flex flex-col justify-between overflow-hidden">
          {/* Background Layer: Full bleed user-provided cinematic image with parallax and spotlight */}
          <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
            <div
              className="w-full h-full transition-transform duration-700 ease-out will-change-transform"
              style={{
                transform: `scale(1.04) translate3d(${parallaxX}px, ${parallaxY}px, 0)`
              }}
            >
              <img
                src={backgroundImageUrl}
                alt="Cinematic underwater visual by haider Irfan"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Dynamic Interactive Cursor Spotlight with Warm Amber/Orange & Crimson Aura */}
            <div
              className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  isPointerActive && mousePos.x >= 0
                    ? `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(249, 115, 22, 0.16), rgba(225, 29, 72, 0.08), transparent 70%)`
                    : 'transparent'
              }}
            />

            {/* Vignette Gradients for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/15 to-black/60 pointer-events-none" />
            <div className="absolute inset-0 cinematic-vignette opacity-70 pointer-events-none" />
            <div className="absolute inset-0 film-grain opacity-15 pointer-events-none" />
          </div>

          {/* Subtle Interactive Ambient Particles Canvas */}
          <AmbientParticles mousePosition={mousePos} />

          {/* Open center so the background breathes */}
          <div className="flex-grow pointer-events-none" />

          {/* Bottom-pinned filmmaker portfolio bar */}
          <footer className="relative z-20 px-6 sm:px-10 pb-6 sm:pb-8 pt-6 w-full pointer-events-auto">
            <div className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-neutral-300">
              {/* Left: "a filmmaker's portfolio" hyperlink to /gallery menu */}
              <a
                href="/gallery"
                onClick={(e) => handleNavigate({ page: 'gallery' }, e)}
                className="group flex flex-col gap-1 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded"
                aria-label="Open film gallery — a filmmaker's portfolio"
              >
                <h1 className="text-[12px] sm:text-[13px] font-light uppercase tracking-[0.26em] text-neutral-200 group-hover:tracking-[0.3em] transition-all duration-200">
                  <span>a filmmaker&apos;s </span>
                  <span className="text-orange-400 group-hover:text-amber-300 font-medium drop-shadow-[0_0_12px_rgba(251,146,60,0.6)] group-hover:drop-shadow-[0_0_18px_rgba(249,115,22,0.9)] transition-all duration-200">
                    portfolio
                  </span>
                </h1>

                <p className="text-[10px] sm:text-[11px] font-light tracking-[0.2em] text-neutral-400 group-hover:text-neutral-300 transition-colors duration-200">
                  direction · cinematography · visual narrative
                </p>
              </a>

              {/* Right: Technical meta & "View Gallery" hyperlink to /gallery menu */}
              <div className="flex items-center gap-4 text-[10px] sm:text-[11px] tracking-[0.2em] text-neutral-400 font-mono">
                <span className="hidden md:inline hover:text-neutral-200 transition-colors">
                  35mm / Arri LF
                </span>
                <span className="hidden md:inline text-neutral-600" aria-hidden="true">
                  ·
                </span>
                <a
                  href="/gallery"
                  onClick={(e) => handleNavigate({ page: 'gallery' }, e)}
                  className="group inline-flex items-center gap-1.5 text-neutral-300 hover:text-orange-300 transition-colors duration-200 uppercase py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded whitespace-nowrap shrink-0"
                  aria-label="View Gallery"
                >
                  <span className="relative">
                    <span>View Gallery</span>
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-orange-400 group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </a>
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
