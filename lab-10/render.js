'use strict';

const categories = [
  { id: 'soup', name: 'Суп', heading: 'Выберите суп' },
  { id: 'main-course', name: 'Главное блюдо', heading: 'Выберите главное блюдо' },
  { id: 'salad', name: 'Салат или стартер', heading: 'Выберите салат или стартер' },
  { id: 'drink', name: 'Напиток', heading: 'Выберите напиток' },
  { id: 'dessert', name: 'Десерт', heading: 'Выберите десерт' }
];

const priceText = value => new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 2, minimumFractionDigits: 0
}).format(value);

function dishCard(dish, { remove = false, selected = false } = {}) {
  const card = document.createElement('div');
  card.className = 'dish';
  card.classList.toggle('selected', selected);
  card.dataset.dish = dish.keyword;

  const image = document.createElement('img');
  image.src = dish.image;
  image.alt = dish.name;
  image.loading = 'lazy';
  card.append(image);

  for (const [className, text] of [
    ['price', priceText(dish.price)], ['name', dish.name], ['weight', dish.count]
  ]) {
    const paragraph = document.createElement('p');
    paragraph.className = className;
    paragraph.textContent = text;
    card.append(paragraph);
  }

  const action = document.createElement('button');
  action.type = 'button';
  action.textContent = remove ? 'Удалить' : 'Добавить';
  action.setAttribute('aria-label', action.textContent + ' — ' + dish.name);
  if (!remove) action.setAttribute('aria-pressed', String(selected));
  card.append(action);
  return card;
}

function orderSummary(element, selected, checkout = false) {
  const empty = document.createElement('p');
  empty.textContent = 'Ничего не выбрано';
  if (!checkout && !selected.size) {
    element.replaceChildren(empty);
    return;
  }

  const list = document.createElement('dl');
  for (const category of categories) {
    if (!document.querySelector('[data-category="' + category.id + '"]') && !checkout) continue;
    const row = document.createElement('div');
    const label = document.createElement('dt');
    const value = document.createElement('dd');
    const dish = selected.get(category.id);
    label.textContent = category.name;
    value.textContent = dish
      ? dish.name + ' · ' + priceText(dish.price)
      : category.id === 'drink' ? 'Напиток не выбран' : 'Блюдо не выбрано';
    row.append(label, value);
    list.append(row);
  }
  const total = document.createElement('p');
  total.textContent = 'Стоимость заказа: ' + priceText(orderTotal(selected));
  element.replaceChildren(list, total);
}

const orderTotal = selected => [...selected.values()].reduce((sum, item) => sum + item.price, 0);
