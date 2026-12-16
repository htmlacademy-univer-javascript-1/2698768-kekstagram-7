const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';
const ESCAPE_KEY = 'Escape';
const DEFAULT_TIMEOUT_DELAY = 500;

const isEscapeKey = (event) => event.key === ESCAPE_KEY;

const debounce = (callback, timeoutDelay = DEFAULT_TIMEOUT_DELAY) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

export { HIDDEN_CLASS, MODAL_OPEN_CLASS, isEscapeKey, debounce };
