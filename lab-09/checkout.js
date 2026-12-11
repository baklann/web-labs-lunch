'use strict';

const checkoutForm = document.querySelector('#order-form');
const syncDelivery = configureDelivery(checkoutForm, true);
const checkoutSummary = document.querySelector('#summary');
const checkoutCards = document.querySelector('#checkout-cards');
const checkoutEmpty = document.querySelector('#checkout-empty');
const checkoutStatus = document.querySelector('#checkout-status');
const send = checkoutForm.querySelector('button[type=submit]');
let selectedDishes = new Map();

function renderCheckout() {
  checkoutCards.replaceChildren(...[...selectedDishes.values()].map(dish => dishCard(dish, { remove: true })));
  checkoutEmpty.hidden = Boolean(selectedDishes.size);
  orderSummary(checkoutSummary, selectedDishes, true);
}

checkoutCards.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const keyword = button.closest('[data-dish]').dataset.dish;
  const dish = [...selectedDishes.values()].find(item => item.keyword === keyword);
  if (!dish) return;
  selectedDishes.delete(dish.category);
  saveCart(selectedDishes);
  renderCheckout();
  (checkoutCards.querySelector('button') || checkoutEmpty.querySelector('a')).focus();
});

checkoutForm.addEventListener('submit', async event => {
  event.preventDefault();
  const error = comboError(selectedDishes);
  if (error) {
    notice(error);
    return;
  }
  syncDelivery();
  if (!checkoutForm.reportValidity()) return;

  const fields = Object.fromEntries(new FormData(checkoutForm));
  fields.subscribe = Number(Boolean(fields.subscribe));
  for (const dish of selectedDishes.values()) {
    fields[dish.category.replace('-', '_') + '_id'] = dish.id;
  }

  send.disabled = true;
  checkoutCards.querySelectorAll('button').forEach(button => { button.disabled = true; });
  try {
    await apiRequest('orders', { method: 'POST', body: fields });
    selectedDishes.clear();
    saveCart(selectedDishes);
    checkoutForm.reset();
    renderCheckout();
    notice('Заказ успешно оформлен.');
  } catch (error) {
    notice(error.message);
  } finally {
    send.disabled = false;
    checkoutCards.querySelectorAll('button').forEach(button => { button.disabled = false; });
  }
});

async function startCheckout() {
  try {
    selectedDishes = loadCart(await loadDishes());
    checkoutStatus.hidden = true;
    renderCheckout();
    send.disabled = false;
  } catch (error) {
    checkoutStatus.textContent = error.message;
  }
}
startCheckout();
