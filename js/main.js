import './form.js';
import { renderPictures } from './picture.js';
import { getData } from './api.js';
import { initFilters } from './filters.js';

function handleDataLoaded(photos) {
  renderPictures(photos);
  initFilters(photos);
}

function handleDataError() {
  const errorBlock = document.createElement('div');
  errorBlock.classList.add('data-error');
  errorBlock.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.body.appendChild(errorBlock);
}

getData()
  .then(handleDataLoaded)
  .catch(handleDataError);
