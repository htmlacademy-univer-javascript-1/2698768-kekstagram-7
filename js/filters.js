import { debounce } from './utils.js';
import { renderPictures } from './picture.js';

const filterBlock = document.querySelector('.img-filters');
const filterForm = document.querySelector('.img-filters__form');
const picturesContainer = document.querySelector('.pictures');

let allPhotos = [];

function clearGallery() {
  const pictures = picturesContainer.querySelectorAll('.picture');
  pictures.forEach((picture) => picture.remove());
}

function shuffle(photos) {
  const shuffledPhotos = [...photos];

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos;
}

function getRandomPhotos(photos) {
  return shuffle(photos).slice(0, 10);
}

function getDiscussedPhotos(photos) {
  return [...photos].sort((a, b) => b.comments.length - a.comments.length);
}

function setActiveButton(activeButton) {
  const buttons = filterForm.querySelectorAll('.img-filters__button');
  buttons.forEach((button) => button.classList.remove('img-filters__button--active'));
  activeButton.classList.add('img-filters__button--active');
}

function handleDebouncedRender(newPhotos) {
  clearGallery();
  renderPictures(newPhotos);
}

const debouncedRender = debounce(handleDebouncedRender);

function handleFilterClick(event) {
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
}

function initFilters(photos) {
  allPhotos = photos;
  filterBlock.classList.remove('img-filters--inactive');
  filterForm.addEventListener('click', handleFilterClick);
}

export { initFilters };
