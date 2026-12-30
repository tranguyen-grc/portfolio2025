import { preloadImage } from '../assets/images';

// The About page's photo stack, back to front
export const PHOTOS = [
  { image: 'TraPhoto2', alt: 'Tra holding a small character figure in a shop' },
  { image: 'TraPhoto3', alt: 'Tra in an orange hooded costume, making an OK sign' },
  { image: 'TraNguyenHeadshot', alt: 'Tra Nguyen' },
];
export const PHOTO_SIZES = '(min-width: 768px) 340px, 80vw';

export const preloadPhotos = () => PHOTOS.forEach(({ image }) => preloadImage(image, PHOTO_SIZES));
