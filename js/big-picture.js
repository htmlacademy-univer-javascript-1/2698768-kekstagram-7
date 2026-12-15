import { isEscapeKey, HIDDEN_CLASS, MODAL_OPEN_CLASS } from './utils.js';

const COMMENTS_PORTION_SIZE = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');

const likesCount = bigPicture.querySelector('.likes-count');
const shownCommentsCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsCount = bigPicture.querySelector('.social__comment-total-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');

const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let currentCommentsCount = 0;

function createCommentElement(comment) {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatarImage = document.createElement('img');
  avatarImage.classList.add('social__picture');
  avatarImage.src = comment.avatar;
  avatarImage.alt = comment.name;
  avatarImage.width = 35;
  avatarImage.height = 35;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = comment.message;

  commentItem.appendChild(avatarImage);
  commentItem.appendChild(commentTextElement);

  return commentItem;
}

function showNextComments() {
  const nextComments = currentComments.slice(
    currentCommentsCount,
    currentCommentsCount + COMMENTS_PORTION_SIZE,
  );

  const commentsFragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    commentsFragment.appendChild(createCommentElement(comment));
  });

  socialComments.appendChild(commentsFragment);

  currentCommentsCount += nextComments.length;

  shownCommentsCount.textContent = currentCommentsCount;
  totalCommentsCount.textContent = currentComments.length;

  if (currentCommentsCount >= currentComments.length) {
    commentsLoader.classList.add(HIDDEN_CLASS);
  } else {
    commentsLoader.classList.remove(HIDDEN_CLASS);
  }
}

function closeBigPicture() {
  bigPicture.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
  socialComments.innerHTML = '';

  currentComments = [];
  currentCommentsCount = 0;

  closeButton.removeEventListener('click', handleCloseClick);
  commentsLoader.removeEventListener('click', handleLoadMoreClick);
  document.removeEventListener('keydown', handleKeydown);
}

function handleCloseClick() {
  closeBigPicture();
}

function handleLoadMoreClick() {
  showNextComments();
}

function handleKeydown(event) {
  if (isEscapeKey(event)) {
    closeBigPicture();
  }
}

function showBigPicture(photo) {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;

  likesCount.textContent = photo.likes;
  totalCommentsCount.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  currentCommentsCount = 0;
  socialComments.innerHTML = '';

  closeButton.addEventListener('click', handleCloseClick);
  commentsLoader.addEventListener('click', handleLoadMoreClick);
  document.addEventListener('keydown', handleKeydown);

  bigPicture.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  showNextComments();
}

export { showBigPicture };
