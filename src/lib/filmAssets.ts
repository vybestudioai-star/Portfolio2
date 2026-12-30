import theOtherMeThumbnail from '../assets/images/the_other_me_thumbnail.jpg';
import theOtherMeShot01 from '../assets/images/the_other_me_shot_01.jpg';
import theOtherMeShot02 from '../assets/images/the_other_me_shot_02.jpg';
import theOtherMeShot03 from '../assets/images/the_other_me_shot_03.jpg';
import theOtherMeBlogPhoto from '../assets/images/the_other_me_blog_photo.jpg';
import sectorNineThumbnail from '../assets/images/sector_nine_thumbnail.jpg';
import sectorNineShot01 from '../assets/images/sector_nine_shot_01.jpg';
import sectorNineShot02 from '../assets/images/sector_nine_shot_02.jpg';

const FILM_IMAGE_MAP: Record<string, string> = {
  'the-other-me-thumbnail': theOtherMeThumbnail,
  'the-other-me-shot-01': theOtherMeShot01,
  'the-other-me-shot-02': theOtherMeShot02,
  'the-other-me-shot-03': theOtherMeShot03,
  'the-other-me-blog-photo': theOtherMeBlogPhoto,
  'sector-nine-thumbnail': sectorNineThumbnail,
  'sector-nine-shot-01': sectorNineShot01,
  'sector-nine-shot-02': sectorNineShot02
};

export function getFilmImageUrl(imageKey: string): string | undefined {
  return FILM_IMAGE_MAP[imageKey];
}
