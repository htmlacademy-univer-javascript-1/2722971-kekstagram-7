import {openModal, closeModal} from './modal.js';

const COMMENTS_PER_PAGE = 5;

const dialogElement = document.querySelector('.big-picture');
const imageElement = dialogElement.querySelector('.big-picture__img img');
const captionElement = dialogElement.querySelector('.social__caption');
const likesElement = dialogElement.querySelector('.likes-count');
const totalElement = dialogElement.querySelector('.comments-count');
const shownElement = dialogElement.querySelector('.comments-shown');
const listElement = dialogElement.querySelector('.social__comments');
const templateElement = document.querySelector('#comment').content.firstElementChild;
const loaderElement = dialogElement.querySelector('.comments-loader');
const closeButtonElement = dialogElement.querySelector('.big-picture__cancel');

const createComment = ({avatar, name, message}) => {
  const itemElement = templateElement.cloneNode(true);
  const iconElement = itemElement.querySelector('.social__picture');
  iconElement.src = avatar;
  iconElement.alt = name;
  itemElement.querySelector('.social__text').textContent = message;
  return itemElement;
};

const showNextComments = (comments) => {
  const start = listElement.childElementCount;
  const nextComments = comments.slice(start, start + COMMENTS_PER_PAGE);
  listElement.append(...nextComments.map(createComment));
  shownElement.textContent = listElement.childElementCount;
  loaderElement.classList.toggle('hidden', listElement.childElementCount === comments.length);
};

const onCloseButtonClick = () => closeModal();
const onPictureEscape = () => closeModal();

const openPicture = ({url, description, likes, comments}) => {
  imageElement.src = url;
  imageElement.alt = description;
  captionElement.textContent = description;
  likesElement.textContent = likes;
  totalElement.textContent = comments.length;
  listElement.replaceChildren();
  showNextComments(comments);

  const signal = openModal(dialogElement, closeButtonElement, onPictureEscape);
  const onLoaderClick = () => showNextComments(comments);
  loaderElement.addEventListener('click', onLoaderClick, {signal});
  closeButtonElement.addEventListener('click', onCloseButtonClick, {signal});
};

export {openPicture};
