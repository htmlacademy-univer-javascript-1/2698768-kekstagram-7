const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

function changeScale(scalePercent) {
  scaleValue.value = `${scalePercent}%`;
  previewImage.style.transform = `scale(${scalePercent / 100})`;
}

function handleSmallerClick() {
  const currentValue = parseInt(scaleValue.value, 10);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);
  changeScale(newValue);
}

function handleBiggerClick() {
  const currentValue = parseInt(scaleValue.value, 10);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);
  changeScale(newValue);
}

function resetScale() {
  changeScale(MAX_SCALE);
}

scaleSmaller.addEventListener('click', handleSmallerClick);
scaleBigger.addEventListener('click', handleBiggerClick);

export { resetScale };
