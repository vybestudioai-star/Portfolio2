import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AppRoute, Film, FilmBlogPost } from '../data/portfolio.ts';
import { getFilmImageUrl } from '../lib/filmAssets.ts';
import { SafeImage } from './SafeImage.tsx';

interface FilmBlogPageProps {
  film: Film;
  blog: FilmBlogPost;
  onNavigate: (route: AppRoute, event: React.MouseEvent<HTMLAnchorElement>) => void;
  mousePos: { x: number; y: number };
  isPointerActive: boolean;
}

export const FilmBlogPage: React.FC<FilmBlogPageProps> = ({
  film,
  blog,
  onNavigate,
  mousePos,
  isPointerActive
}) => {
  const accentIndex = blog.titleAccent ? blog.title.indexOf(blog.titleAccent) : -1;

  return (
    <div className="relative min-h-screen w-full bg-[#030102] text-neutral-100">
      {/* Subtle fixed ambient lighting reacting softly to pointer movement */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,45,18,0.14),_rgba(3,1,2,0)_55%)]" />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              isPointerActive && mousePos.x >= 0
                ? `radial-gradient(560px circle at ${mousePos.x}px ${mousePos.y}px, rgba(249, 115, 22, 0.07), transparent 65%)`
                : 'transparent'
          }}
        />
        <div className="absolute inset-0 film-grain opacity-15" />
      </div>

      <main className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 pt-24 sm:pt-28 pb-20">
        {/* Quiet back link to parent film page */}
        <div className="mb-10 sm:mb-12">
          <a
            href={`/gallery/${film.id}`}
            onClick={(e) => onNavigate({ page: 'film', filmId: film.id }, e)}
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-neutral-400 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-orange-400/80 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span>Back to {film.title}</span>
          </a>
        </div>

        <article className="flex flex-col">
          {/* Kicker & Essay Heading */}
          <header className="mb-6 sm:mb-8">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.26em] text-neutral-400 tabular-nums mb-3">
              <span className="whitespace-nowrap">{blog.kicker}</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{film.title}</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{blog.readTime}</span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-light tracking-[0.06em] text-neutral-100 leading-snug text-balance">
              {accentIndex >= 0 && blog.titleAccent ? (
                <>
                  <span>{blog.title.slice(0, accentIndex)}</span>
                  <span className="text-orange-400 font-normal">
                    {blog.titleAccent}
                  </span>
                  <span>
                    {blog.title.slice(accentIndex + blog.titleAccent.length)}
                  </span>
                </>
              ) : (
                blog.title
              )}
            </h1>
          </header>

          {/* Film Cover Frame Header */}
          <figure className="mb-8 sm:mb-10 pb-8 border-b border-white/10">
            <div className="relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10">
              <SafeImage
                src={getFilmImageUrl(blog.coverImageKey)}
                alt={`${film.title} cover frame for ${blog.title}`}
                fallbackTitle={film.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-neutral-400 tabular-nums">
              <span>
                {film.title}
                <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                {film.year}
                <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                {film.category}
              </span>
              <span>By haider Irfan</span>
            </figcaption>
          </figure>

          {/* Verbatim Blog Paragraphs with optional inline frame */}
          <div className="space-y-6 text-[14px] sm:text-[15px] font-light text-neutral-300 leading-7 sm:leading-8 max-w-[65ch]">
            {blog.paragraphs.map((paragraph, idx) => (
              <React.Fragment key={idx}>
                <p>{paragraph}</p>
                {blog.inlineImage && blog.inlineImage.afterParagraphIndex === idx && (
                  <figure className="my-8 sm:my-10">
                    <div className="relative w-full aspect-video overflow-hidden bg-neutral-950 border border-white/10">
                      <SafeImage
                        src={getFilmImageUrl(blog.inlineImage.imageKey)}
                        alt={blog.inlineImage.alt}
                        fallbackTitle={film.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                      {blog.inlineImage.caption}
                    </figcaption>
                  </figure>
                )}
              </React.Fragment>
            ))}
          </div>
        </article>

        {/* Bottom Navigation Footer */}
        <footer className="mt-16 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-neutral-400">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`/gallery/${film.id}`}
              onClick={(e) => onNavigate({ page: 'film', filmId: film.id }, e)}
              className="group inline-flex items-center gap-2 text-neutral-300 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3 h-3 text-orange-400/80 group-hover:-translate-x-0.5 transition-transform duration-200" />
              <span>{film.title}</span>
            </a>

            <a
              href="/gallery"
              onClick={(e) => onNavigate({ page: 'gallery' }, e)}
              className="text-neutral-400 hover:text-orange-300 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded whitespace-nowrap shrink-0"
            >
              All Films
            </a>
          </div>

          {film.videoUrl && (
            <a
              href={film.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-orange-300 hover:text-amber-200 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-400 rounded whitespace-nowrap shrink-0"
            >
              <span className="relative">
                <span>Watch Film</span>
                <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-orange-500 to-amber-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          )}
        </footer>
      </main>
    </div>
  );
};
