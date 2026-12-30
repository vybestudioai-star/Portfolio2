import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_DATA,
  resolveRoute,
  routeToPath,
  getFilmById,
  getAdjacentFilm,
  formatFilmMeta,
  getFilmFrames,
  getAdjacentFrameIndex,
  filterFilms
} from './portfolio.ts';

test('portfolio contains The Other Me and Sector Nine with unique visual keys', () => {
  assert.equal(PORTFOLIO_DATA.directorName, 'haider Irfan');
  assert.equal(PORTFOLIO_DATA.films.length, 2);

  const [otherMe, sectorNine] = PORTFOLIO_DATA.films;
  assert.equal(otherMe.id, 'the-other-me');
  assert.equal(otherMe.title, 'The Other Me');
  assert.equal(otherMe.youtubeId, 'D719ZKgsxSc');
  assert.ok(otherMe.videoUrl?.includes('D719ZKgsxSc'));
  assert.equal(otherMe.quickShots.length, 3);

  assert.equal(sectorNine.id, 'sector-nine');
  assert.equal(sectorNine.title, 'Sector 9');
  assert.equal(sectorNine.youtubeId, 'EYks_t8EcIk');
  assert.ok(sectorNine.videoUrl?.includes('EYks_t8EcIk'));
  assert.equal(sectorNine.quickShots.length, 2);

  const allKeys = PORTFOLIO_DATA.films.flatMap((film) => [
    film.thumbnailKey,
    ...film.quickShots.map((s) => s.imageKey)
  ]);
  assert.equal(new Set(allKeys).size, 7);
});

test('resolveRoute and routeToPath map home, gallery menu, and film subpages accurately', () => {
  assert.deepEqual(resolveRoute('/'), { page: 'home' });
  assert.deepEqual(resolveRoute('/gallery'), { page: 'gallery' });
  assert.deepEqual(resolveRoute('/gallery/'), { page: 'gallery' });
  assert.deepEqual(resolveRoute('/gallery/the-other-me'), { page: 'film', filmId: 'the-other-me' });
  assert.deepEqual(resolveRoute('/gallery/sector-nine/'), { page: 'film', filmId: 'sector-nine' });
  assert.deepEqual(resolveRoute('/gallery/unknown-film'), { page: 'gallery' });
  assert.deepEqual(resolveRoute('/unknown-path'), { page: 'home' });

  assert.equal(routeToPath({ page: 'home' }), '/');
  assert.equal(routeToPath({ page: 'gallery' }), '/gallery');
  assert.equal(routeToPath({ page: 'film', filmId: 'sector-nine' }), '/gallery/sector-nine');
});

test('getFilmById and getAdjacentFilm resolve both films cleanly', () => {
  assert.equal(getFilmById('the-other-me')?.title, 'The Other Me');
  assert.equal(getFilmById('sector-nine')?.title, 'Sector 9');
  assert.equal(getFilmById('missing'), undefined);

  assert.equal(getAdjacentFilm('the-other-me', 1)?.id, 'sector-nine');
  assert.equal(getAdjacentFilm('sector-nine', 1)?.id, 'the-other-me');
  assert.equal(getAdjacentFilm('the-other-me', -1)?.id, 'sector-nine');
});

test('formatFilmMeta renders concise unboxed metadata separators', () => {
  const film = PORTFOLIO_DATA.films[0];
  assert.equal(formatFilmMeta(film), '2026 · Short Film · 16:9');
});

test('getFilmFrames returns main thumbnail followed by quick shots in order', () => {
  const film = PORTFOLIO_DATA.films[0];
  const frames = getFilmFrames(film);
  assert.equal(frames.length, 4);
  assert.equal(frames[0].label, 'Thumbnail');
  assert.equal(frames[0].videoUrl, film.videoUrl);
  assert.equal(frames[3].label, 'Shot 03');
});

test('getAdjacentFrameIndex wraps forward and backward cleanly', () => {
  assert.equal(getAdjacentFrameIndex(0, 4, -1), 3);
  assert.equal(getAdjacentFrameIndex(3, 4, 1), 0);
  assert.equal(getAdjacentFrameIndex(1, 4, 1), 2);
  assert.equal(getAdjacentFrameIndex(0, 0, 1), 0);
});

test('filterFilms matches film title, category, or format', () => {
  assert.equal(filterFilms(PORTFOLIO_DATA.films, 'sector').length, 1);
  assert.equal(filterFilms(PORTFOLIO_DATA.films, 'other me').length, 1);
  assert.equal(filterFilms(PORTFOLIO_DATA.films, 'short').length, 2);
  assert.equal(filterFilms(PORTFOLIO_DATA.films, 'nonexistent').length, 0);
  assert.equal(filterFilms(PORTFOLIO_DATA.films, '').length, 2);
});

test('blog route resolves for The Other Me and falls back cleanly when missing', () => {
  assert.deepEqual(resolveRoute('/gallery/the-other-me/blog'), {
    page: 'blog',
    filmId: 'the-other-me'
  });
  assert.deepEqual(resolveRoute('/gallery/the-other-me/blog/'), {
    page: 'blog',
    filmId: 'the-other-me'
  });
  assert.deepEqual(resolveRoute('/gallery/sector-nine/blog'), {
    page: 'film',
    filmId: 'sector-nine'
  });
  assert.deepEqual(resolveRoute('/gallery/unknown-film/blog'), {
    page: 'gallery'
  });
  assert.equal(
    routeToPath({ page: 'blog', filmId: 'the-other-me' }),
    '/gallery/the-other-me/blog'
  );

  const otherMe = getFilmById('the-other-me');
  assert.ok(otherMe?.blog);
  assert.equal(otherMe.blog.title, 'Legal and Ethical Considerations');
  assert.equal(otherMe.blog.paragraphs.length, 6);
  assert.ok(otherMe.blog.paragraphs[0].includes('The Other Me'));
  assert.ok(otherMe.blog.paragraphs[3].includes('formal written agreement'));
  assert.ok(otherMe.blog.paragraphs[4].includes('mental health'));
  assert.ok(otherMe.blog.inlineImage);
  assert.equal(otherMe.blog.inlineImage.imageKey, 'the-other-me-blog-photo');
  assert.equal(otherMe.blog.inlineImage.afterParagraphIndex, 2);
  assert.equal(getFilmById('sector-nine')?.blog, undefined);
});
