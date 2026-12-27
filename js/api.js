const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const REQUEST_TIMEOUT = 30000;

const request = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }
  return response;
};

const getPhotos = async () => {
  const response = await request(`${BASE_URL}/data`, {signal: AbortSignal.timeout(REQUEST_TIMEOUT)});
  return response.json();
};

const sendPhoto = (data, signal) => request(BASE_URL, {
  method: 'POST',
  body: data,
  signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT)])
});

export {getPhotos, sendPhoto};
