const previewElement = document.querySelector('.img-upload__preview img');
const sampleElements = document.querySelectorAll('.effects__preview');
const defaultSource = previewElement.src;
let previewUrl;

const setPreview = (source, background) => {
  previewElement.src = source;
  sampleElements.forEach((sampleElement) => {
    sampleElement.style.backgroundImage = background;
  });
};

const clearPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    setPreview(defaultSource, '');
  }
};

const showPreview = (file) => {
  previewUrl = URL.createObjectURL(file);
  setPreview(previewUrl, `url("${previewUrl}")`);
};

export {previewElement, showPreview, clearPreview};
