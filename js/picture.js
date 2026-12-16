import { showBigPicture } from './big-picture.js';

const pictureTemplateElement = document.querySelector('#picture').content;
const picturesContainerElement = document.querySelector('.pictures');

const createPictureElement = (photo) => {
  const pictureCloneElement = pictureTemplateElement.cloneNode(true);
  const pictureLinkElement = pictureCloneElement.querySelector('.picture');

  const pictureImageElement = pictureCloneElement.querySelector('.picture__img');
  pictureImageElement.src = photo.url;
  pictureImageElement.alt = photo.description;

  const commentsCountElement = pictureCloneElement.querySelector('.picture__comments');
  commentsCountElement.textContent = photo.comments.length;

  const likesCountElement = pictureCloneElement.querySelector('.picture__likes');
  likesCountElement.textContent = photo.likes;

  const onPictureLinkClick = (event) => {
    event.preventDefault();
    showBigPicture(photo);
  };

  pictureLinkElement.addEventListener('click', onPictureLinkClick);

  return pictureCloneElement;
};

const renderPictures = (photos) => {
  const picturesFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    picturesFragment.appendChild(createPictureElement(photo));
  });

  picturesContainerElement.appendChild(picturesFragment);
};

export { renderPictures };
