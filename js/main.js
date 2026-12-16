import './form.js';
import { renderPictures } from './picture.js';
import { getData } from './api.js';
import { initFilters } from './filters.js';

const onDataLoadSuccess = (photos) => {
  renderPictures(photos);
  initFilters(photos);
};

const onDataLoadError = () => {
  const errorBlockElement = document.createElement('div');
  errorBlockElement.classList.add('data-error');
  errorBlockElement.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.body.appendChild(errorBlockElement);
};

getData()
  .then(onDataLoadSuccess)
  .catch(onDataLoadError);
