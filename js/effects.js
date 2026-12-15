import { HIDDEN_CLASS } from './utils.js';

const DEFAULT_EFFECT = 'none';

const EFFECTS = {
  none: { min: 0, max: 1, step: 0.1, filter: 'none', unit: '' },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' },
};

const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const uploadPreview = document.querySelector('.img-upload__preview img');
const defaultEffectInput = document.querySelector('#effect-none');

let currentEffect = DEFAULT_EFFECT;

noUiSlider.create(effectLevelSlider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

function applyFilter(effectValue) {
  if (currentEffect === DEFAULT_EFFECT) {
    effectLevelValue.value = '';
    uploadPreview.style.filter = 'none';
    return;
  }

  effectLevelValue.value = effectValue;
  const effect = EFFECTS[currentEffect];
  uploadPreview.style.filter = `${effect.filter}(${effectValue}${effect.unit})`;
}

function handleEffectChange(event) {
  if (event.target.name !== 'effect') {
    return;
  }

  currentEffect = event.target.value;
  const effect = EFFECTS[currentEffect];

  if (currentEffect === DEFAULT_EFFECT) {
    effectLevel.classList.add(HIDDEN_CLASS);
  } else {
    effectLevel.classList.remove(HIDDEN_CLASS);
  }

  effectLevelSlider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
  });

  applyFilter(effect.max);
}

function handleSliderUpdate(values) {
  const effectValue = parseFloat(values[0]);
  applyFilter(effectValue);
}

function resetEffects() {
  currentEffect = DEFAULT_EFFECT;
  defaultEffectInput.checked = true;
  effectLevel.classList.add(HIDDEN_CLASS);
  uploadPreview.style.filter = 'none';
  effectLevelValue.value = '';
}

effectsList.addEventListener('change', handleEffectChange);
effectLevelSlider.noUiSlider.on('update', handleSliderUpdate);

export { resetEffects };
