'use strict';

const menu = document.querySelector('#menu');
const summary = document.querySelector('#summary');
const echoForm = document.querySelector('#order-form');
const checkoutBar = document.querySelector('#checkout-bar');
const menuStatus = document.querySelector('#menu-status');
let menuDishes = [];
let currentSelection = new Map();

function updateMenuSelection() {
  for (const card of menu.querySelectorAll('[data-dish]')) {
    const selected = currentSelection.get(card.closest('[data-category]').dataset.category)?.keyword === card.dataset.dish;
    card.classList.toggle('selected', selected);
    card.querySelector('button').setAttribute('aria-pressed', String(selected));
  }
  if (summary) orderSummary(summary, currentSelection);
  if (checkoutBar) {
    checkoutBar.hidden = !currentSelection.size;
    checkoutBar.querySelector('strong').textContent = priceText(orderTotal(currentSelection));
    const link = checkoutBar.querySelector('a');
    const valid = !comboError(currentSelection);
    if (valid) link.href = 'checkout.html';
    else link.removeAttribute('href');
    link.setAttribute('aria-disabled', String(!valid));
  }
  if (echoForm) {
    for (const field of echoForm.querySelectorAll('[data-dish-field]')) {
      field.value = currentSelection.get(field.dataset.dishField)?.keyword || '';
    }
  }
}

function renderCategory(section) {
  const active = section.querySelector('.filters .active')?.dataset.kind;
  const dishes = menuDishes.filter(dish => dish.category === section.dataset.category && (!active || dish.kind === active));
  const grid = section.querySelector('.menu-grid');
  grid.replaceChildren(...dishes.map(dish => dishCard(dish, {
    selected: currentSelection.get(dish.category)?.keyword === dish.keyword
  })));
  if (!dishes.length) {
    const empty = document.createElement('p');
    empty.textContent = 'В этой категории пока нет блюд.';
    grid.append(empty);
  }
}

menu.addEventListener('click', event => {
  const filter = event.target.closest('button[data-kind]');
  if (filter) {
    const section = filter.closest('[data-category]');
    const wasActive = filter.classList.contains('active');
    for (const button of section.querySelectorAll('button[data-kind]')) {
      const active = button === filter && !wasActive;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    renderCategory(section);
    filter.focus();
    return;
  }

  const card = event.target.closest('[data-dish]');
  if (!card) return;
  const dish = menuDishes.find(item => item.keyword === card.dataset.dish);
  if (!dish) return;
  currentSelection.set(dish.category, dish);
  if (checkoutBar) saveCart(currentSelection);
  updateMenuSelection();
});

if (echoForm) {
  echoForm.addEventListener('reset', () => {
    currentSelection.clear();
    queueMicrotask(updateMenuSelection);
  });
  echoForm.addEventListener('submit', event => {
    if (typeof comboError !== 'function') return;
    const error = comboError(currentSelection);
    if (error) {
      event.preventDefault();
      notice(error);
    }
  });
}

async function startMenu() {
  try {
    const dishes = typeof loadDishes === 'function' ? await loadDishes() : localDishes;
    menuDishes = [...dishes].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (checkoutBar) currentSelection = loadCart(menuDishes);
    menu.querySelectorAll('[data-category]').forEach(renderCategory);
    if (menuStatus) menuStatus.hidden = true;
  } catch (error) {
    if (menuStatus) menuStatus.textContent = error.message;
  }
  updateMenuSelection();
}

startMenu();
