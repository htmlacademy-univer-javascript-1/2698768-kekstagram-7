import './form.js';
import { renderPictures } from './picture.js';
import { getData } from './api.js';
import { initFilters } from './filters.js'; // раскомментируешь, когда создадишь filters.js

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
  });
