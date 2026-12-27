import './form.js';
import {getPhotos} from './api.js';
import {initFilters} from './filters.js';
import {showLoadError} from './messages.js';
import {initThumbnails} from './thumbnails.js';

const onPhotosLoad = (photos) => {
  const onFilterChange = initThumbnails(photos);
  initFilters(photos, onFilterChange);
};

getPhotos().then(onPhotosLoad).catch(showLoadError);
