import { isEscapeKey } from './utils.js';

const MESSAGE_SELECTOR = '.success, .error';
const MESSAGE_INNER_SELECTOR = '.success__inner, .error__inner';
const MESSAGE_BUTTON_SELECTOR = '.success__button, .error__button';
const MESSAGE_Z_INDEX = '10';

const successTemplateElement = document.querySelector('#success').content;
const errorTemplateElement = document.querySelector('#error').content;

const hasOpenMessage = () => document.querySelector(MESSAGE_SELECTOR) !== null;

const hideMessage = (messageElement) => {
  messageElement.remove();
  document.removeEventListener('keydown', onDocumentKeydown);
  document.removeEventListener('click', onDocumentClick);
};

function onDocumentKeydown(event) {
  if (!isEscapeKey(event)) {
    return;
  }

  const messageElement = document.querySelector(MESSAGE_SELECTOR);
  if (messageElement) {
    hideMessage(messageElement);
  }
}

function onDocumentClick(event) {
  const messageElement = document.querySelector(MESSAGE_SELECTOR);
  const innerElement = document.querySelector(MESSAGE_INNER_SELECTOR);
  if (messageElement && innerElement && !innerElement.contains(event.target)) {
    hideMessage(messageElement);
  }
}

const onOutsideClickDelay = () => {
  document.addEventListener('click', onDocumentClick);
};

const showMessage = (templateElement) => {
  const messageCloneElement = templateElement.cloneNode(true);
  const messageElement = messageCloneElement.querySelector(MESSAGE_SELECTOR);
  messageElement.classList.remove('hidden');
  messageElement.style.zIndex = MESSAGE_Z_INDEX;

  document.body.appendChild(messageCloneElement);

  const onCloseButtonClick = () => {
    hideMessage(messageElement);
  };

  const closeButtonElement = messageElement.querySelector(MESSAGE_BUTTON_SELECTOR);
  closeButtonElement.addEventListener('click', onCloseButtonClick);

  document.addEventListener('keydown', onDocumentKeydown);
  setTimeout(onOutsideClickDelay, 0);
};

const showSuccess = () => {
  showMessage(successTemplateElement);
};

const showError = () => {
  showMessage(errorTemplateElement);
};

export { showSuccess, showError, hasOpenMessage };
