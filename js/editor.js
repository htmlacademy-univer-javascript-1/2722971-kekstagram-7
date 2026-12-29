import {overlayElement, previewElement, effectsElement} from './upload-elements.js';

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const HANDLE_ATTRIBUTES = [{'aria-label': 'Интенсивность эффекта'}];

const EFFECT_SETTINGS = {
  chrome: {filter: 'grayscale', range: {min: 0, max: 1}, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', range: {min: 0, max: 1}, step: 0.1, unit: ''},
  marvin: {filter: 'invert', range: {min: 0, max: 100}, step: 1, unit: '%'},
  phobos: {filter: 'blur', range: {min: 0, max: 3}, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', range: {min: 1, max: 3}, step: 0.1, unit: ''}
};

const controlsElement = overlayElement.querySelector('.scale');
const scaleElement = controlsElement.querySelector('.scale__control--value');
const smallerButtonElement = controlsElement.querySelector('.scale__control--smaller');
const biggerButtonElement = controlsElement.querySelector('.scale__control--bigger');
const containerElement = overlayElement.querySelector('.img-upload__effect-level');
const levelElement = containerElement.querySelector('.effect-level__value');
const sliderElement = containerElement.querySelector('.effect-level__slider');

let scale = MAX_SCALE;
let currentEffect;

const setScale = (value) => {
  scale = Math.max(MIN_SCALE, Math.min(value, MAX_SCALE));
  scaleElement.value = `${scale}%`;
  previewElement.style.transform = `scale(${scale / MAX_SCALE})`;
};

const onSmallerButtonClick = () => setScale(scale - SCALE_STEP);
const onBiggerButtonClick = () => setScale(scale + SCALE_STEP);

const onSliderUpdate = (formattedValues, handle, values) => {
  const {filter, unit} = currentEffect;
  const value = values[handle];
  levelElement.value = value;
  previewElement.style.filter = `${filter}(${value}${unit})`;
};

const clearEffect = () => {
  containerElement.classList.add('hidden');
  previewElement.style.filter = '';
  levelElement.value = '';
  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.destroy();
  }
};

const onEffectsChange = (evt) => {
  currentEffect = EFFECT_SETTINGS[evt.target.value];
  if (!currentEffect) {
    clearEffect();
    return;
  }

  const {range, step} = currentEffect;
  const options = {range, step, start: range.max};
  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.updateOptions(options);
    return;
  }
  containerElement.classList.remove('hidden');
  noUiSlider.create(sliderElement, {
    ...options,
    connect: 'lower',
    handleAttributes: HANDLE_ATTRIBUTES
  });
  sliderElement.noUiSlider.on('update', onSliderUpdate);
};

const resetEditor = () => {
  setScale(MAX_SCALE);
  clearEffect();
};

const enableEditor = (signal) => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick, {signal});
  biggerButtonElement.addEventListener('click', onBiggerButtonClick, {signal});
  effectsElement.addEventListener('change', onEffectsChange, {signal});
};

export {enableEditor, resetEditor};
