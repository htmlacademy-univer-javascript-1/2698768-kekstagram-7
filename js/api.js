
const SEND_DATA_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/';
const GET_DATA_URL = `${SEND_DATA_URL}data`;
const HTTP_METHOD_POST = 'POST';

const getData = async () => {
  const response = await fetch(GET_DATA_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить данные');
  }

  return response.json();
};

const sendData = async (formData) => {
  const response = await fetch(SEND_DATA_URL, {
    method: HTTP_METHOD_POST,
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить данные');
  }
};

export { getData, sendData };
