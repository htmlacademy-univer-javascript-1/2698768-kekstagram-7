import { isEscapeKey } from './utils.js';

const MESSAGE_SELECTOR = '.success, .error';
const MESSAGE_BUTTON_SELECTOR = '.success__button, .error__button';

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

function hasOpenMessage() {
  return document.querySelector(MESSAGE_SELECTOR) !== null;
}

function hideMessage(messageElement) {
  messageElement.remove();
  document.removeEventListener('keydown', handleEscPress);
  document.removeEventListener('click', handleOutsideClick);
}

function handleEscPress(event) {
  if (!isEscapeKey(event)) {
    return;
  }

  const messageElement = document.querySelector(MESSAGE_SELECTOR);
  if (messageElement) {
    hideMessage(messageElement);
  }
}

const MESSAGE_INNER_SELECTOR = '.success__inner, .error__inner';

function handleOutsideClick(event) {
  const messageElement = document.querySelector(MESSAGE_SELECTOR);
  const innerElement = document.querySelector(MESSAGE_INNER_SELECTOR);
  if (messageElement && innerElement && !innerElement.contains(event.target)) {
    hideMessage(messageElement);
  }
}


function handleOutsideClickDelay() {
  document.addEventListener('click', handleOutsideClick);
}

function showMessage(template) {
  const messageClone = template.cloneNode(true);
  const messageElement = messageClone.querySelector(MESSAGE_SELECTOR);
  messageElement.classList.remove('hidden');
  messageElement.style.zIndex = '10';

  document.body.appendChild(messageClone);

  function handleCloseClick() {
    hideMessage(messageElement);
  }

  const closeButton = messageElement.querySelector(MESSAGE_BUTTON_SELECTOR);
  closeButton.addEventListener('click', handleCloseClick);

  document.addEventListener('keydown', handleEscPress);
  setTimeout(handleOutsideClickDelay, 0);
}

function showSuccess() {
  showMessage(successTemplate);
}

function showError() {
  showMessage(errorTemplate);
}

export { showSuccess, showError, hasOpenMessage };
