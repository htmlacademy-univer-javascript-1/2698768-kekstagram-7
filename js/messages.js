const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

function onEscPress(event) {
  if (event.key === 'Escape') {
    const message = document.querySelector('.success, .error');
    if (message) {
      hideMessage(message);
    }
  }
}

function onDocumentClick(event) {
  const message = document.querySelector('.success, .error');
  if (message && !message.contains(event.target)) {
    hideMessage(message);
  }
}

function hideMessage(messageElement) {
  messageElement.remove();
  document.removeEventListener('keydown', onEscPress);
  document.removeEventListener('click', onDocumentClick);
}

function showMessage(template) {
  const messageClone = template.cloneNode(true);
  const messageElement = messageClone.querySelector('.success, .error');

  document.body.appendChild(messageClone);

  const closeButton = messageElement.querySelector('.success__button, .error__button');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      hideMessage(messageElement);
    });
  }

  document.addEventListener('keydown', onEscPress);

  setTimeout(() => {
    document.addEventListener('click', onDocumentClick);
  }, 0);
}

const showSuccess = () => showMessage(successTemplate);
const showError = () => showMessage(errorTemplate);

export { showSuccess, showError };
