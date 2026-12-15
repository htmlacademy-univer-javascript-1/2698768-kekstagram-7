import { showBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content;
const picturesContainer = document.querySelector('.pictures');

function createPicture(photo) {
  const pictureElement = pictureTemplate.cloneNode(true);
  const cardLink = pictureElement.querySelector('.picture');

  const image = pictureElement.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;

  const commentsElement = pictureElement.querySelector('.picture__comments');
  commentsElement.textContent = photo.comments.length;

  const likesElement = pictureElement.querySelector('.picture__likes');
  likesElement.textContent = photo.likes;

  function handlePictureClick(event) {
    event.preventDefault();
    showBigPicture(photo);
  }

  cardLink.addEventListener('click', handlePictureClick);

  return pictureElement;
}

function renderPictures(photos) {
  const picturesFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    picturesFragment.appendChild(createPicture(photo));
  });

  picturesContainer.appendChild(picturesFragment);
}

export { renderPictures };
