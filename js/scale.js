const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const PERCENT_DIVISOR = 100;

const scaleSmallerElement = document.querySelector('.scale__control--smaller');
const scaleBiggerElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

const changeScale = (scalePercent) => {
  scaleValueElement.value = `${scalePercent}%`;
  previewImageElement.style.transform = `scale(${scalePercent / PERCENT_DIVISOR})`;
};

const onScaleSmallerClick = () => {
  const currentValue = parseInt(scaleValueElement.value, 10);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);
  changeScale(newValue);
};

const onScaleBiggerClick = () => {
  const currentValue = parseInt(scaleValueElement.value, 10);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);
  changeScale(newValue);
};

const resetScale = () => {
  changeScale(MAX_SCALE);
};

const initScale = () => {
  scaleSmallerElement.addEventListener('click', onScaleSmallerClick);
  scaleBiggerElement.addEventListener('click', onScaleBiggerClick);
};

const destroyScale = () => {
  scaleSmallerElement.removeEventListener('click', onScaleSmallerClick);
  scaleBiggerElement.removeEventListener('click', onScaleBiggerClick);
};

export { resetScale, initScale, destroyScale };
