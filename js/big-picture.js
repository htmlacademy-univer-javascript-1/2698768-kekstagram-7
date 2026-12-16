import { isEscapeKey, HIDDEN_CLASS, MODAL_OPEN_CLASS } from './utils.js';

const COMMENTS_PORTION_SIZE = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const shownCommentsCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPictureElement.querySelector('.social__comment-total-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let currentCommentsCount = 0;

const createCommentElement = (comment) => {
  const commentItemElement = document.createElement('li');
  commentItemElement.classList.add('social__comment');

  const avatarImageElement = document.createElement('img');
  avatarImageElement.classList.add('social__picture');
  avatarImageElement.src = comment.avatar;
  avatarImageElement.alt = comment.name;
  avatarImageElement.width = AVATAR_SIZE;
  avatarImageElement.height = AVATAR_SIZE;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = comment.message;

  commentItemElement.appendChild(avatarImageElement);
  commentItemElement.appendChild(commentTextElement);

  return commentItemElement;
};

const showNextComments = () => {
  const nextComments = currentComments.slice(
    currentCommentsCount,
    currentCommentsCount + COMMENTS_PORTION_SIZE,
  );

  const commentsFragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    commentsFragment.appendChild(createCommentElement(comment));
  });

  socialCommentsElement.appendChild(commentsFragment);

  currentCommentsCount += nextComments.length;

  shownCommentsCountElement.textContent = currentCommentsCount;
  totalCommentsCountElement.textContent = currentComments.length;

  if (currentCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add(HIDDEN_CLASS);
  } else {
    commentsLoaderElement.classList.remove(HIDDEN_CLASS);
  }
};

const onCommentsLoaderClick = () => {
  showNextComments();
};

const closeBigPicture = () => {
  bigPictureElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
  socialCommentsElement.innerHTML = '';

  currentComments = [];
  currentCommentsCount = 0;

  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onCloseButtonClick() {
  closeBigPicture();
}

function onDocumentKeydown(event) {
  if (isEscapeKey(event)) {
    closeBigPicture();
  }
}

const showBigPicture = (photo) => {
  bigPictureImageElement.src = photo.url;
  bigPictureImageElement.alt = photo.description;

  likesCountElement.textContent = photo.likes;
  totalCommentsCountElement.textContent = photo.comments.length;
  socialCaptionElement.textContent = photo.description;

  currentComments = photo.comments;
  currentCommentsCount = 0;
  socialCommentsElement.innerHTML = '';

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
  document.addEventListener('keydown', onDocumentKeydown);

  bigPictureElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  showNextComments();
};

export { showBigPicture };
