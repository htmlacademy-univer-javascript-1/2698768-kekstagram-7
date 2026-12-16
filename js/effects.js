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

const effectsListElement = document.querySelector('.effects__list');
const effectLevelElement = document.querySelector('.img-upload__effect-level');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const effectLevelSliderElement = document.querySelector('.effect-level__slider');
const uploadPreviewElement = document.querySelector('.img-upload__preview img');
const defaultEffectInputElement = document.querySelector('#effect-none');

let currentEffect = DEFAULT_EFFECT;

noUiSlider.create(effectLevelSliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

const applyFilter = (effectValue) => {
  if (currentEffect === DEFAULT_EFFECT) {
    effectLevelValueElement.value = '';
    uploadPreviewElement.style.filter = 'none';
    return;
  }

  effectLevelValueElement.value = effectValue;
  const effect = EFFECTS[currentEffect];
  uploadPreviewElement.style.filter = `${effect.filter}(${effectValue}${effect.unit})`;
};

const onEffectsListChange = (event) => {
  if (event.target.name !== 'effect') {
    return;
  }

  currentEffect = event.target.value;
  const effect = EFFECTS[currentEffect];

  if (currentEffect === DEFAULT_EFFECT) {
    effectLevelElement.classList.add(HIDDEN_CLASS);
  } else {
    effectLevelElement.classList.remove(HIDDEN_CLASS);
  }

  effectLevelSliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
  });

  applyFilter(effect.max);
};

const onSliderUpdate = (values) => {
  const effectValue = parseFloat(values[0]);
  applyFilter(effectValue);
};

const resetEffects = () => {
  currentEffect = DEFAULT_EFFECT;
  defaultEffectInputElement.checked = true;
  effectLevelElement.classList.add(HIDDEN_CLASS);
  uploadPreviewElement.style.filter = 'none';
  effectLevelValueElement.value = '';
};

const initEffects = () => {
  effectsListElement.addEventListener('change', onEffectsListChange);
  effectLevelSliderElement.noUiSlider.on('update', onSliderUpdate);
};

const destroyEffects = () => {
  effectsListElement.removeEventListener('change', onEffectsListChange);
  effectLevelSliderElement.noUiSlider.off('update');
};

export { resetEffects, initEffects, destroyEffects };
