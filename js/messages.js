import {openModal, closeModal} from './modal.js';

const LOAD_ERROR = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать ещё раз.';

const createMessage = (selector) => {
  const messageElement = document.querySelector(selector).content.firstElementChild.cloneNode(true);
  const buttonElement = messageElement.querySelector('button');

  const closeMessage = () => {
    closeModal();
    messageElement.remove();
  };

  const onMessageClick = (evt) => {
    if (evt.target === messageElement || evt.target === buttonElement) {
      closeMessage();
    }
  };
  const onMessageEscape = () => closeMessage();

  return () => {
    document.body.append(messageElement);
    const signal = openModal(messageElement, buttonElement, onMessageEscape, false);
    messageElement.addEventListener('click', onMessageClick, {signal});
  };
};

const showSuccess = createMessage('#success');
const showUploadError = createMessage('#error');

const showLoadError = () => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.setAttribute('role', 'alert');
  alertElement.textContent = LOAD_ERROR;
  document.body.prepend(alertElement);
};

export {showSuccess, showUploadError, showLoadError};
