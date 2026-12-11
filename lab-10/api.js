'use strict';

const courseApi = 'https://web-basics-api-gagashaggy.msk1.amvera.tech';
const keyName = 'lunch-course-api-key';

async function apiRequest(path, { method = 'GET', body } = {}) {
  const key = sessionStorage.getItem(keyName);
  if (!key) throw new Error('Укажите персональный ключ API в настройках.');
  const url = new URL('/labs/api/' + path, courseApi);
  url.searchParams.set('api_key', key);
  let response;
  try {
    response = await fetch(url, {
      method,
      ...(body === undefined ? {} : {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
    });
  } catch {
    throw new Error('Сервер недоступен. Проверьте подключение и повторите попытку.');
  }

  const result = await response.json().catch(() => null);
  if (!response.ok || result?.error) {
    throw new Error(result?.error || 'Сервер вернул ошибку (' + response.status + ').');
  }
  return result;
}

async function loadDishes() {
  const dishes = await apiRequest('dishes/default');
  if (!Array.isArray(dishes)) throw new Error('Сервер вернул меню в неожиданном формате.');
  return dishes.map(dish => ({
    ...dish,
    id: Number(dish.id),
    price: Number(dish.price),
    category: { main_course: 'main-course', main: 'main-course', beverage: 'drink' }[dish.category] || dish.category,
    image: new URL(dish.image, courseApi + '/').href
  }));
}

const settingsForm = document.querySelector('#api-form');
if (settingsForm) {
  const details = settingsForm.closest('details');
  if (!sessionStorage.getItem(keyName)) details.open = true;
  settingsForm.addEventListener('submit', event => {
    event.preventDefault();
    const key = settingsForm.elements.key.value.trim();
    if (!key) return;
    sessionStorage.setItem(keyName, key);
    location.reload();
  });
}

function cartKey() {
  return 'lunch-cart:' + new URL('.', location.href).pathname;
}

function loadCart(dishes) {
  let ids;
  try {
    ids = JSON.parse(localStorage.getItem(cartKey()) || '[]');
  } catch {
    ids = [];
  }
  const allowed = new Set(Array.isArray(ids) ? ids : []);
  return new Map(dishes.filter(dish => allowed.has(dish.id)).map(dish => [dish.category, dish]));
}

function saveCart(selected) {
  if (!selected.size) localStorage.removeItem(cartKey());
  else localStorage.setItem(cartKey(), JSON.stringify([...selected.values()].map(dish => dish.id)));
}

