import { debounce } from './utils.js';
import { renderPictures } from './picture.js';

const RANDOM_PHOTOS_COUNT = 10;

const filterBlockElement = document.querySelector('.img-filters');
const filterFormElement = document.querySelector('.img-filters__form');
const filterButtonElements = filterFormElement.querySelectorAll('.img-filters__button');
const picturesContainerElement = document.querySelector('.pictures');

let allPhotos = [];

const clearGallery = () => {
  const pictureElements = picturesContainerElement.querySelectorAll('.picture');
  pictureElements.forEach((pictureElement) => pictureElement.remove());
};

const shufflePhotos = (photos) => {
  const shuffledPhotos = [...photos];

  for (let currentIndex = shuffledPhotos.length - 1; currentIndex > 0; currentIndex--) {
    const randomIndex = Math.floor(Math.random() * (currentIndex + 1));
    [shuffledPhotos[currentIndex], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[currentIndex]];
  }

  return shuffledPhotos;
};

const getRandomPhotos = (photos) => shufflePhotos(photos).slice(0, RANDOM_PHOTOS_COUNT);

const getDiscussedPhotos = (photos) => [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

const setActiveButton = (activeButtonElement) => {
  filterButtonElements.forEach((buttonElement) => buttonElement.classList.remove('img-filters__button--active'));
  activeButtonElement.classList.add('img-filters__button--active');
};

const renderFilteredPhotos = (newPhotos) => {
  clearGallery();
  renderPictures(newPhotos);
};

const debouncedRender = debounce(renderFilteredPhotos);

const onFilterFormClick = (event) => {
  if (!event.target.classList.contains('img-filters__button')) {
    return;
  }

  const buttonId = event.target.id;
  let filteredPhotos = allPhotos;

  if (buttonId === 'filter-random') {
    filteredPhotos = getRandomPhotos(allPhotos);
  } else if (buttonId === 'filter-discussed') {
    filteredPhotos = getDiscussedPhotos(allPhotos);
  }

  setActiveButton(event.target);
  debouncedRender(filteredPhotos);
};

const initFilters = (photos) => {
  allPhotos = photos;
  filterBlockElement.classList.remove('img-filters--inactive');
  filterFormElement.addEventListener('click', onFilterFormClick);
};

export { initFilters };
