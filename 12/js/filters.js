import { debounce } from './utils.js';
import { renderPictures } from './picture.js';

const filterBlock = document.querySelector('.img-filters');
const filterForm = document.querySelector('.img-filters__form');
const picturesContainer = document.querySelector('.pictures');

const clearGallery = () => {
  const pictures = picturesContainer.querySelectorAll('.picture');
  pictures.forEach((picture) => picture.remove());
};

const shuffle = (array) => {
  const result = [...array];
  // Исправлено: точка с запятой внутри for, и length
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

// Исправлено: добавлен return
const getRandomPhotos = (photos) => shuffle(photos).slice(0, 10);

// Исправлено: добавлен return и убраны скобки (чтобы не придирался линтер)
const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const setActiveButton = (activeButton) => {
  const buttons = filterForm.querySelectorAll('.img-filters__button');
  buttons.forEach((button) => button.classList.remove('img-filters__button--active'));
  activeButton.classList.add('img-filters__button--active');
};

const initFilters = (photos) => {
  filterBlock.classList.remove('img-filters--inactive');

  // Исправлено: newPhotos (без пробела)
  const debouncedRender = debounce((newPhotos) => {
    clearGallery();
    renderPictures(newPhotos);
  });

  filterForm.addEventListener('click', (event) => {
    if (!event.target.classList.contains('img-filters__button')) {
      return;
    }
    const buttonId = event.target.id;
    let filteredPhotos = photos;

    if (buttonId === 'filter-random') {
      filteredPhotos = getRandomPhotos(photos);
    } else if (buttonId === 'filter-discussed') {
      filteredPhotos = getDiscussedPhotos(photos);
    }

    setActiveButton(event.target);
    debouncedRender(filteredPhotos);
  });
};

export { initFilters };
