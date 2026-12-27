import {openPicture} from './picture.js';

const listElement = document.querySelector('.pictures__list');
const templateElement = document.querySelector('#picture').content.firstElementChild;

const createThumbnail = (photo, index) => {
  const thumbnailElement = templateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');
  thumbnailElement.dataset.index = index;
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  thumbnailElement.querySelector('.picture__likes').textContent = photo.likes;
  thumbnailElement.querySelector('.picture__comments').textContent = photo.comments.length;
  return thumbnailElement;
};

const initThumbnails = (photos) => {
  const thumbnails = new Map();
  const fragment = document.createDocumentFragment();
  photos.forEach((photo, index) => {
    const thumbnailElement = createThumbnail(photo, index);
    thumbnails.set(photo, thumbnailElement);
    fragment.append(thumbnailElement);
  });
  listElement.append(fragment);

  const onListClick = (evt) => {
    const thumbnailElement = evt.target.closest('.picture');
    if (thumbnailElement) {
      evt.preventDefault();
      openPicture(photos[thumbnailElement.dataset.index]);
    }
  };

  listElement.addEventListener('click', onListClick);
  return (filteredPhotos) => {
    listElement.replaceChildren(...filteredPhotos.map((photo) => thumbnails.get(photo)));
  };
};

export {initThumbnails};
