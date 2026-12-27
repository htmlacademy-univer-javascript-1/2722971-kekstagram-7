const RANDOM_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const Filter = {
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed'
};

const filtersElement = document.querySelector('.img-filters');
let activeButtonElement = filtersElement.querySelector(`.${ACTIVE_CLASS}`);

const getRandomPhotos = (photos) => {
  const remainingPhotos = photos.slice();
  const count = Math.min(RANDOM_COUNT, remainingPhotos.length);
  return Array.from({length: count}, () => {
    const index = Math.floor(Math.random() * remainingPhotos.length);
    return remainingPhotos.splice(index, 1)[0];
  });
};

const compareComments = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const initFilters = (photos, onFilterChange) => {
  const discussedPhotos = photos.slice().sort(compareComments);
  let timer;

  const getFilteredPhotos = () => {
    switch (activeButtonElement.id) {
      case Filter.RANDOM:
        return getRandomPhotos(photos);
      case Filter.DISCUSSED:
        return discussedPhotos;
      default:
        return photos;
    }
  };

  const onFiltersClick = (evt) => {
    const buttonElement = evt.target.closest('.img-filters__button');
    if (!buttonElement || buttonElement === activeButtonElement) {
      return;
    }
    activeButtonElement.classList.remove(ACTIVE_CLASS);
    activeButtonElement = buttonElement;
    activeButtonElement.classList.add(ACTIVE_CLASS);
    clearTimeout(timer);
    timer = setTimeout(() => onFilterChange(getFilteredPhotos()), RENDER_DELAY);
  };

  filtersElement.addEventListener('click', onFiltersClick);
  filtersElement.classList.remove('img-filters--inactive');
};

export {initFilters};
