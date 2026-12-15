const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';
const ESCAPE_KEY = 'Escape';
const DEFAULT_TIMEOUT_DELAY = 500;

function isEscapeKey(event) {
  return event.key === ESCAPE_KEY;
}

function debounce(callback, timeoutDelay = DEFAULT_TIMEOUT_DELAY) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, args), timeoutDelay);
  };
}

export { HIDDEN_CLASS, MODAL_OPEN_CLASS, isEscapeKey, debounce };
