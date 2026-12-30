import React from 'react';
import { AppRoute } from '../data/portfolio.ts';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const isHome = currentRoute.page === 'home';
  const isGalleryPage = currentRoute.page === 'gallery';
  const isGallerySection =
    currentRoute.page === 'gallery' ||
    currentRoute.page === 'film' ||
    currentRoute.page === 'blog';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5 sm:py-6 flex items-center justify-between gap-8 pointer-events-auto">
      {/* Solid-to-transparent scrim when on gallery menu or film detail subpages */}
      {isGallerySection && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#030102] via-[#030102]/92 to-[#030102]/0 backdrop-blur-[2px] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Top Left: "haider Irfan" hyperlink to home */}
      <a
        href="/"
        onClick={(e) => onNavigate({ page: 'home' }, e)}
        className="relative z-10 group inline-flex items-center gap-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400/80 rounded py-1 px-1 whitespace-nowrap shrink-0"
        aria-label="haider Irfan home"
        aria-current={isHome ? 'page' : undefined}
      >
        <span className="text-[12px] sm:text-[13px] font-light tracking-[0.28em] text-neutral-300 group-hover:text-white group-hover:tracking-[0.34em] transition-all duration-200">
          haider Irfan
        </span>
      </a>

      {/* Top Right: "Gallery" hyperlink to /gallery menu */}
      <nav aria-label="Main Navigation" className="relative z-10 flex items-center shrink-0">
        <a
          href="/gallery"
          onClick={(e) => onNavigate({ page: 'gallery' }, e)}
          className={`group relative px-2 py-1 text-[11px] sm:text-[12px] uppercase tracking-[0.3em] font-normal transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded whitespace-nowrap shrink-0 ${
            isGallerySection ? 'text-orange-300' : 'text-neutral-300 hover:text-orange-200'
          }`}
          aria-current={isGalleryPage ? 'page' : undefined}
        >
          <span>Gallery</span>
          <span
            className={`absolute bottom-0 left-2 right-2 h-px bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 transition-all duration-200 ${
              isGallerySection
                ? 'opacity-100 scale-x-100'
                : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
            }`}
          />
        </a>
      </nav>
    </header>
  );
};
