export type AppRoute =
  | { page: 'home' }
  | { page: 'gallery' }
  | { page: 'film'; filmId: string }
  | { page: 'blog'; filmId: string };

export interface FilmBlogInlineImage {
  imageKey: string;
  alt: string;
  caption: string;
  afterParagraphIndex: number;
}

export interface FilmBlogPost {
  title: string;
  titleAccent?: string;
  kicker: string;
  readTime: string;
  excerpt: string;
  coverImageKey: string;
  inlineImage?: FilmBlogInlineImage;
  paragraphs: string[];
}

export interface FilmShot {
  id: string;
  number: string;
  title: string;
  caption: string;
  detail: string;
  imageKey: string;
  cropClass?: string;
}

export interface Film {
  id: string;
  title: string;
  titleAccent?: string;
  year: string;
  category: string;
  aspectRatio: string;
  format: string;
  logline: string;
  videoUrl?: string;
  youtubeId?: string;
  thumbnailKey: string;
  directorNotes: string;
  quickShots: FilmShot[];
  blog?: FilmBlogPost;
}

export interface LightboxFrame {
  id: string;
  label: string;
  title: string;
  filmTitle: string;
  caption: string;
  detail: string;
  imageKey: string;
  videoUrl?: string;
  cropClass?: string;
}

export interface PortfolioData {
  directorName: string;
  tagline: string;
  subtext: string;
  films: Film[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  directorName: 'haider Irfan',
  tagline: "a filmmaker's portfolio",
  subtext: 'direction · cinematography · visual narrative',
  films: [
    {
      id: 'the-other-me',
      title: 'The Other Me',
      titleAccent: 'Me',
      year: '2026',
      category: 'Short Film',
      aspectRatio: '16:9',
      format: 'YouTube HD',
      logline: 'Two minds. One truth.',
      videoUrl: 'https://youtu.be/D719ZKgsxSc?si=m5_Aaraju7vQa2up',
      youtubeId: 'D719ZKgsxSc',
      thumbnailKey: 'the-other-me-thumbnail',
      directorNotes: 'Directed by Haider Irfan — watch the full short film on YouTube.',
      quickShots: [
        {
          id: 'the-other-me-shot-01',
          number: '01',
          title: 'Overlooking the Road',
          caption: 'A quiet pause facing the misty road ahead, hand raised behind his head.',
          detail: 'Frame from The Other Me · Short Film',
          imageKey: 'the-other-me-shot-01'
        },
        {
          id: 'the-other-me-shot-02',
          number: '02',
          title: 'By the Tree',
          caption: 'Close-up resting against rough bark in soft diffused daylight.',
          detail: 'Frame from The Other Me · Short Film',
          imageKey: 'the-other-me-shot-02'
        },
        {
          id: 'the-other-me-shot-03',
          number: '03',
          title: 'Across the Desk',
          caption: 'An interior exchange framed in warm practical lamp light.',
          detail: 'Frame from The Other Me · Short Film',
          imageKey: 'the-other-me-shot-03'
        }
      ],
      blog: {
        title: 'Legal and Ethical Considerations',
        titleAccent: 'Considerations',
        kicker: 'Production Notes',
        readTime: '2 min read',
        excerpt:
          'During the production of my short film The Other Me, I had to consider several legal and ethical responsibilities to ensure that the filmmaking process was conducted appropriately and professionally.',
        coverImageKey: 'the-other-me-thumbnail',
        inlineImage: {
          imageKey: 'the-other-me-blog-photo',
          alt: 'Behind the scenes of filming The Other Me outdoors by a tree with the camera operator and cast',
          caption: 'Behind the scenes · Filming The Other Me on location',
          afterParagraphIndex: 2
        },
        paragraphs: [
          'During the production of my short film The Other Me, I had to consider several legal and ethical responsibilities to ensure that the filmmaking process was conducted appropriately and professionally.',
          "One of the main legal considerations was obtaining permission to film at different locations. Fortunately, most of the locations used in my film were public spaces, which meant that I did not encounter significant difficulties regarding location permissions. However, I understood the importance of respecting public property, avoiding unnecessary disruption to the general public, and ensuring that filming did not interfere with other people's activities.",
          'Another important aspect was the use of filmmaking equipment. The camera and other essential equipment used during production were rented. I made sure to use the rented equipment responsibly and handle it with care to avoid any damage or disputes regarding its condition.',
          'One of the biggest lessons I learned during this project involved actor agreements. Unfortunately, due to the absence of a formal written agreement with my main actor, he withdrew from the project at the very last moment. This created an unexpected challenge and affected the production schedule. It taught me that verbal commitments are not always reliable when working on a film project. Having a written actor agreement outlining responsibilities, availability, filming dates, and commitment to the production would have helped prevent this situation or provided a clearer understanding between both parties.',
          'From an ethical perspective, The Other Me also dealt with a sensitive subject: mental health and the social stigma surrounding it. Since the film explores psychological struggles, fear of judgment, and the difficulties people face when seeking help, I wanted to approach the subject respectfully without presenting mental health issues in a misleading or insensitive way. The intention was to encourage understanding and awareness rather than reinforce negative stereotypes.',
          'Overall, although my production did not involve complicated legal procedures or major permission-related issues, it helped me understand the importance of proper documentation, clear communication, location considerations, and professional agreements. My biggest takeaway is that legal and ethical planning should never be overlooked, even in a small-scale independent film production. In future projects, I will make sure to prepare written agreements with actors and crew members before production begins to avoid similar complications.'
        ]
      }
    },
    {
      id: 'sector-nine',
      title: 'Sector 9',
      titleAccent: '9',
      year: '2026',
      category: 'Short Film',
      aspectRatio: '2:1',
      format: 'YouTube HD',
      logline: 'Pilot episode.',
      videoUrl: 'https://youtu.be/EYks_t8EcIk',
      youtubeId: 'EYks_t8EcIk',
      thumbnailKey: 'sector-nine-thumbnail',
      directorNotes: 'Directed by Haider Irfan — watch the Sector 9 pilot on YouTube.',
      quickShots: [
        {
          id: 'sector-nine-shot-01',
          number: '01',
          title: 'On the Bench',
          caption: 'Notes jotted down beside a quiet smile on a shaded park bench.',
          detail: 'Frame from Sector 9 — Pilot',
          imageKey: 'sector-nine-shot-01'
        },
        {
          id: 'sector-nine-shot-02',
          number: '02',
          title: 'Under the Banyan',
          caption: 'A sudden look back beneath hanging roots and dark canopy.',
          detail: 'Frame from Sector 9 — Pilot',
          imageKey: 'sector-nine-shot-02'
        }
      ]
    }
  ]
};

export function getFilmById(filmId: string): Film | undefined {
  return PORTFOLIO_DATA.films.find((film) => film.id === filmId);
}

export function getFilmBlogPath(filmId: string): string {
  return `/gallery/${filmId}/blog`;
}

export function getAdjacentFilm(filmId: string, delta: number): Film | undefined {
  const films = PORTFOLIO_DATA.films;
  if (films.length <= 1) return undefined;
  const idx = films.findIndex((f) => f.id === filmId);
  if (idx === -1) return undefined;
  return films[(idx + delta + films.length) % films.length];
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'gallery':
      return '/gallery';
    case 'film':
      return `/gallery/${route.filmId}`;
    case 'blog':
      return getFilmBlogPath(route.filmId);
  }
}

export function resolveRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/gallery') {
    return { page: 'gallery' };
  }
  if (normalized.startsWith('/gallery/')) {
    const parts = normalized.slice('/gallery/'.length).split('/');
    const slug = parts[0];
    const sub = parts[1];
    const film = getFilmById(slug);
    if (!film) {
      return { page: 'gallery' };
    }
    if (sub === 'blog') {
      if (film.blog) {
        return { page: 'blog', filmId: slug };
      }
      return { page: 'film', filmId: slug };
    }
    return { page: 'film', filmId: slug };
  }
  return { page: 'home' };
}

export function formatFilmMeta(film: Film): string {
  return `${film.year} · ${film.category} · ${film.aspectRatio}`;
}

export function getFilmFrames(film: Film): LightboxFrame[] {
  const mainFrame: LightboxFrame = {
    id: `${film.id}-main`,
    label: 'Thumbnail',
    title: film.title,
    filmTitle: film.title,
    caption: film.logline,
    detail: film.directorNotes,
    imageKey: film.thumbnailKey,
    videoUrl: film.videoUrl
  };

  const shotFrames: LightboxFrame[] = film.quickShots.map((shot) => ({
    id: shot.id,
    label: `Shot ${shot.number}`,
    title: shot.title,
    filmTitle: film.title,
    caption: shot.caption,
    detail: shot.detail,
    imageKey: shot.imageKey,
    videoUrl: film.videoUrl,
    cropClass: shot.cropClass
  }));

  return [mainFrame, ...shotFrames];
}

export function getAdjacentFrameIndex(currentIndex: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

export function filterFilms(films: Film[], query: string): Film[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return films;
  return films.filter(
    (film) =>
      film.title.toLowerCase().includes(trimmed) ||
      film.category.toLowerCase().includes(trimmed) ||
      film.format.toLowerCase().includes(trimmed)
  );
}
