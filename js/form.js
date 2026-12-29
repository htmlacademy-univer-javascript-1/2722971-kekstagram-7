import {sendPhoto} from './api.js';
import {enableEditor, resetEditor} from './editor.js';
import {showSuccess, showUploadError} from './messages.js';
import {openModal, closeModal} from './modal.js';
import {showPreview, clearPreview} from './preview.js';
import {formElement, overlayElement} from './upload-elements.js';
import {createValidation} from './validation.js';

const PENDING_LABEL = 'Публикую…';

const inputElement = formElement.querySelector('.img-upload__input');
const cancelButtonElement = overlayElement.querySelector('.img-upload__cancel');
const submitButtonElement = overlayElement.querySelector('.img-upload__submit');
const submitLabel = submitButtonElement.textContent;
const validator = createValidation(formElement);

const setPending = (pending) => {
  submitButtonElement.disabled = pending;
  submitButtonElement.textContent = pending ? PENDING_LABEL : submitLabel;
};

const onFormReset = () => {
  resetEditor();
  clearPreview();
  validator.reset();
  setPending(false);
};

const closeForm = () => {
  closeModal();
  formElement.reset();
};

const onCancelButtonClick = () => closeForm();

const onFormEscape = () => {
  if (!validator.hasFocus()) {
    closeForm();
  }
};

const submitForm = async (signal) => {
  setPending(true);
  try {
    await sendPhoto(new FormData(formElement), signal);
  } catch (error) {
    if (!signal.aborted) {
      setPending(false);
      showUploadError();
    }
    return;
  }
  if (!signal.aborted) {
    closeForm();
    showSuccess();
  }
};

const onFileChange = () => {
  const [file] = inputElement.files;
  if (!file) {
    return;
  }
  showPreview(file);
  const signal = openModal(overlayElement, cancelButtonElement, onFormEscape);
  enableEditor(signal);

  const onFormSubmit = (evt) => {
    evt.preventDefault();
    if (!submitButtonElement.disabled && validator.validate()) {
      submitForm(signal);
    }
  };

  cancelButtonElement.addEventListener('click', onCancelButtonClick, {signal});
  formElement.addEventListener('submit', onFormSubmit, {signal});
};

inputElement.addEventListener('change', onFileChange);
formElement.addEventListener('reset', onFormReset);
