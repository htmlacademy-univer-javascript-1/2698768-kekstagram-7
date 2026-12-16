import { resetScale, initScale, destroyScale } from './scale.js';
import { resetEffects, initEffects, destroyEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccess, showError, hasOpenMessage } from './messages.js';
import { isEscapeKey, HIDDEN_CLASS, MODAL_OPEN_CLASS } from './utils.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png'];
const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const HASHTAG_REGEX = /^#[a-zа-яё0-9]+$/i;

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadPreviewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');
const uploadInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const cancelButtonElement = uploadFormElement.querySelector('.img-upload__cancel');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/);

const validateHashtagFormat = (value) => {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => hashtag.length <= MAX_HASHTAG_LENGTH
    && HASHTAG_REGEX.test(hashtag));
};

const validateHashtagsCount = (value) => {
  if (value.trim() === '') {
    return true;
  }

  return getHashtags(value).length <= MAX_HASHTAGS;
};

const validateHashtagsUnique = (value) => {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = getHashtags(value);
  const uniqueHashtags = new Set(hashtags);

  return uniqueHashtags.size === hashtags.length;
};

const validateDescription = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(
  hashtagsInputElement,
  validateHashtagsCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`,
);

pristine.addValidator(
  hashtagsInputElement,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с # и содержать только буквы и цифры',
);

pristine.addValidator(
  hashtagsInputElement,
  validateHashtagsUnique,
  'Хэш-теги не должны повторяться',
);

pristine.addValidator(
  descriptionInputElement,
  validateDescription,
  `Комментарий не должен превышать ${MAX_DESCRIPTION_LENGTH} символов`,
);

const isTextInputFocused = () => document.activeElement === hashtagsInputElement
  || document.activeElement === descriptionInputElement;

const onFormSendError = () => {
  showError();
};

const onFormSendFinish = () => {
  submitButtonElement.disabled = false;
};

const closeUploadForm = () => {
  uploadOverlayElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);

  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  uploadFormElement.removeEventListener('submit', onFormSubmit);
  document.removeEventListener('keydown', onDocumentKeydown);

  destroyScale();
  destroyEffects();

  uploadFormElement.reset();
  uploadInputElement.value = '';
  pristine.reset();
  resetEffects();
  resetScale();

  if (uploadPreviewImageElement.src.startsWith('blob:')) {
    URL.revokeObjectURL(uploadPreviewImageElement.src);
  }

  uploadPreviewImageElement.src = DEFAULT_PREVIEW_SRC;

  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

const onFormSendSuccess = () => {
  closeUploadForm();
  showSuccess();
};

function onCancelButtonClick() {
  closeUploadForm();
}

function onDocumentKeydown(event) {
  if (!isEscapeKey(event)) {
    return;
  }

  if (hasOpenMessage()) {
    return;
  }

  if (isTextInputFocused()) {
    return;
  }

  closeUploadForm();
}

function onFormSubmit(event) {
  event.preventDefault();

  const validationResult = pristine.validate();

  if (!validationResult) {
    return;
  }

  const formData = new FormData(uploadFormElement);
  submitButtonElement.disabled = true;

  sendData(formData)
    .then(onFormSendSuccess)
    .catch(onFormSendError)
    .finally(onFormSendFinish);
}

const openUploadForm = () => {
  uploadOverlayElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  initScale();
  initEffects();
  resetScale();
  resetEffects();

  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  uploadFormElement.addEventListener('submit', onFormSubmit);
  document.addEventListener('keydown', onDocumentKeydown);
};

const onUploadInputChange = () => {
  if (uploadInputElement.files.length === 0) {
    return;
  }

  const file = uploadInputElement.files[0];
  const fileName = file.name.toLowerCase();
  const fileTypeMatch = FILE_TYPES.some((fileType) => fileName.endsWith(fileType));

  if (!fileTypeMatch) {
    showError();
    uploadInputElement.value = '';
    return;
  }

  const imageUrl = URL.createObjectURL(file);
  uploadPreviewImageElement.src = imageUrl;

  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url(${imageUrl})`;
  });

  openUploadForm();
};

uploadInputElement.addEventListener('change', onUploadInputChange);
