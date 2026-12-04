import './form.js';
import { renderPictures } from './picture.js';
import { getData } from './api.js';


getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
  });

