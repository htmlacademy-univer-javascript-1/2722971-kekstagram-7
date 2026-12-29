const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const REQUEST_TIMEOUT = 30000;

const request = async (url, {method = 'GET', body, signal} = {}) => {
  if (signal && signal.aborted) {
    throw new DOMException('Запрос отменён', 'AbortError');
  }

  const controller = new AbortController();
  const onAbort = () => controller.abort();
  const timer = setTimeout(onAbort, REQUEST_TIMEOUT);

  if (signal) {
    signal.addEventListener('abort', onAbort);
  }

  try {
    const response = await fetch(url, {method, body, signal: controller.signal});
    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status}`);
    }
    return method === 'GET' ? await response.json() : response;
  } finally {
    clearTimeout(timer);
    if (signal) {
      signal.removeEventListener('abort', onAbort);
    }
  }
};

const getPhotos = () => request(`${BASE_URL}/data`);

const sendPhoto = (data, signal) => request(BASE_URL, {method: 'POST', body: data, signal});

export {getPhotos, sendPhoto};
