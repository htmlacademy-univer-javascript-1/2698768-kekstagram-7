import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccess, showError, hasOpenMessage } from './messages.js';
import { isEscapeKey, HIDDEN_CLASS, MODAL_OPEN_CLASS } from './utils.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png'];
const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const uploadForm = document.querySelector('.img-upload__form');
const uploadPreviewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

function getHashtags(value) {
  return value.trim().toLowerCase().split(/\s+/);
}

function validateHashtagFormat(value) {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => hashtag.startsWith('#')
    && hashtag.length <= MAX_HASHTAG_LENGTH
    && /^#[a-zа-яё0-9]+$/i.test(hashtag));
}

function validateHashtagsCount(value) {
  if (value.trim() === '') {
    return true;
  }

  return getHashtags(value).length <= MAX_HASHTAGS;
}

function validateHashtagsUnique(value) {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = getHashtags(value);
  const uniqueHashtags = new Set(hashtags);

  return uniqueHashtags.size === hashtags.length;
}

function validateDescription(value) {
  return value.length <= MAX_DESCRIPTION_LENGTH;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`,
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с # и содержать только буквы и цифры',
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsUnique,
  'Хэш-теги не должны повторяться',
);

pristine.addValidator(
  descriptionInput,
  validateDescription,
  `Комментарий не должен превышать ${MAX_DESCRIPTION_LENGTH} символов`,
);

function isTextInputFocused() {
  return document.activeElement === hashtagsInput
    || document.activeElement === descriptionInput;
}

function handleFormKeydown(event) {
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

function handleCancelClick() {
  closeUploadForm();
}

function handleFormSendSuccess() {
  closeUploadForm();
  showSuccess();
}

function handleFormSendError() {
  showError();
}

function handleFormSendFinish() {
  submitButton.disabled = false;
}

function closeUploadForm() {
  uploadOverlay.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);

  cancelButton.removeEventListener('click', handleCancelClick);
  uploadForm.removeEventListener('submit', handleFormSubmit);
  document.removeEventListener('keydown', handleFormKeydown);

  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  resetEffects();
  resetScale();

  if (uploadPreviewImage.src.startsWith('blob:')) {
    URL.revokeObjectURL(uploadPreviewImage.src);
  }

  uploadPreviewImage.src = DEFAULT_PREVIEW_SRC;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
}

function handleFormSubmit(event) {
  event.preventDefault();

  const validationResult = pristine.validate();

  if (!validationResult) {
    return;
  }

  const formData = new FormData(uploadForm);
  submitButton.disabled = true;

  sendData(formData)
    .then(handleFormSendSuccess)
    .catch(handleFormSendError)
    .finally(handleFormSendFinish);
}

function openUploadForm() {
  uploadOverlay.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);

  resetScale();
  resetEffects();

  cancelButton.addEventListener('click', handleCancelClick);
  uploadForm.addEventListener('submit', handleFormSubmit);
  document.addEventListener('keydown', handleFormKeydown);
}

function handleFileChange() {
  if (uploadInput.files.length === 0) {
    return;
  }

  const file = uploadInput.files[0];
  const fileName = file.name.toLowerCase();
  const fileTypeMatch = FILE_TYPES.some((fileType) => fileName.endsWith(fileType));

  if (!fileTypeMatch) {
    showError();
    uploadInput.value = '';
    return;
  }

  const imageUrl = URL.createObjectURL(file);
  uploadPreviewImage.src = imageUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${imageUrl})`;
  });

  openUploadForm();
}

uploadInput.addEventListener('change', handleFileChange);
