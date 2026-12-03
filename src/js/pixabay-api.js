import axios from 'axios';

function getImagesByQuery(query) {
  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key: '58953672-6c39b3b3aa2f1c3cd00537bcd',
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}

export default getImagesByQuery;
