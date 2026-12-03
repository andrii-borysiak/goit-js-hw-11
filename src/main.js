import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import getImagesByQuery from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';
import errorIconUrl from './img/icon-error.svg';

const form = document.querySelector('.form');

form.addEventListener('submit', e => {
  e.preventDefault();

  clearGallery();
  showLoader();

  const searchText = new FormData(e.currentTarget).get('search-text');

  if (searchText.trim().length !== 0) {
    getImagesByQuery(searchText.trim())
      .then(data => {
        if (data.hits.length === 0) {
          iziToast.error({
            message:
              'Sorry, there are no images matching your search query. Please try again!',
            backgroundColor: '#ef4040',
            messageColor: '#fafafb',
            messageSize: '16',
            messageLineHeight: '24',
            iconUrl: errorIconUrl,
            maxWidth: 432,
            position: 'topRight',
          });
        } else {
          createGallery(data.hits);
        }
      })
      .catch(error => {
        iziToast.error({
          message: error.message,
          backgroundColor: '#ef4040',
          messageColor: '#fafafb',
          messageSize: '16',
          messageLineHeight: '24',
          iconUrl: errorIconUrl,
          maxWidth: 432,
          position: 'topRight',
        });
      })
      .finally(() => hideLoader());
  } else {
    hideLoader();
  }
});
