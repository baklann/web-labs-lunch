'use strict';

const orderRows = document.querySelector('#order-rows');
const orderTable = document.querySelector('#order-table');
const historyStatus = document.querySelector('#history-status');
const detailsDialog = document.querySelector('#details-dialog');
const editDialog = document.querySelector('#edit-dialog');
const deleteDialog = document.querySelector('#delete-dialog');
const editForm = document.querySelector('#edit-form');
let editingOrder;
const syncEditDelivery = configureDelivery(editForm, () =>
  editingOrder?.delivery_type !== 'by_time' ||
  editForm.elements.delivery_time.value !== editingOrder.delivery_time?.slice(0, 5)
);
const dishIndex = new Map();
const timestamp = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Moscow'
});
let orders = [];


function orderDishes(order) {
  return categories.map(category => {
    const id = Number(order[category.id.replace('-', '_') + '_id']);
    return id > 0 ? dishIndex.get(id) || { name: 'Блюдо № ' + id, price: null } : null;
  });
}

function orderPrice(dishes) {
  const items = dishes.filter(Boolean);
  return items.some(dish => dish.price === null)
    ? 'Стоимость уточняется'
    : priceText(items.reduce((sum, dish) => sum + dish.price, 0));
}

function orderDate(value) {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime()) ? timestamp.format(date) : '—';
}

function deliveryLabel(order) {
  return order.delivery_type === 'by_time' ? String(order.delivery_time || '—').slice(0, 5) : 'Как можно скорее (с 7:00 до 23:00)';
}

function renderHistory() {
  orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  orderRows.replaceChildren();
  orders.forEach((order, index) => {
    const row = orderRows.insertRow();
    const dishes = orderDishes(order);
    for (const value of [
      index + 1, orderDate(order.created_at), dishes.filter(Boolean).map(dish => dish.name).join(', ') || '—',
      orderPrice(dishes), deliveryLabel(order)
    ]) row.insertCell().textContent = value;

    const actions = row.insertCell();
    const controls = document.createElement('div');
    controls.className = 'actions';
    actions.append(controls);
    for (const [action, label] of [['details', 'Подробнее'], ['edit', 'Редактирование'], ['delete', 'Удаление']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.action = action;
      button.dataset.id = order.id;
      button.textContent = label;
      controls.append(button);
    }
  });
  orderTable.hidden = !orders.length;
  historyStatus.hidden = Boolean(orders.length);
  historyStatus.textContent = orders.length ? '' : 'У вас пока нет оформленных заказов.';
}

function showDetails(order) {
  const list = detailsDialog.querySelector('dl');
  const dishes = orderDishes(order);
  const fields = [
    ['Дата оформления', orderDate(order.created_at)], ['Имя', order.full_name], ['Email', order.email],
    ['Телефон', order.phone], ['Адрес доставки', order.delivery_address],
    ['Время доставки', deliveryLabel(order)], ['Комментарий', order.comment],
    ['Рассылка', Number(order.subscribe) ? 'Да' : 'Нет'],
    ...categories.map(({name}, index) => {
      const dish = dishes[index];
      return [name, dish ? dish.name + (dish.price === null ? '' : ' · ' + priceText(dish.price)) : '—'];
    }),
    ['Стоимость заказа', orderPrice(dishes)]
  ];
  list.replaceChildren(...fields.map(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value || '—';
    row.append(term, description);
    return row;
  }));
  detailsDialog.showModal();
}

const editableFields = ['full_name', 'email', 'phone', 'delivery_address', 'comment'];

orderRows.addEventListener('click', event => {
  const action = event.target.closest('button[data-action]');
  if (!action) return;
  const order = orders.find(item => String(item.id) === action.dataset.id);
  if (!order) return;
  if (action.dataset.action === 'details') {
    showDetails(order);
    return;
  }
  editingOrder = order;
  if (action.dataset.action === 'edit') {
    for (const field of editableFields) editForm.elements[field].value = order[field] ?? '';
    editForm.elements.delivery_type.value = order.delivery_type;
    editForm.elements.delivery_time.value = order.delivery_time?.slice(0, 5) || '';
    syncEditDelivery();
    editDialog.showModal();
  } else {
    deleteDialog.querySelector('p').textContent = 'Удалить заказ № ' + order.id + '?';
    deleteDialog.showModal();
  }
});

for (const dialog of [detailsDialog, editDialog, deleteDialog]) {
  dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('cancel', event => {
    if (dialog.querySelector('[aria-busy=true]')) event.preventDefault();
  });
}

async function changeOrder(dialog, method, body) {
  const order = editingOrder;
  const controls = [...dialog.querySelectorAll('button')];
  controls.forEach(button => { button.disabled = true; });
  const form = dialog.querySelector('form');
  form.setAttribute('aria-busy', 'true');
  try {
    const saved = await apiRequest('orders/' + encodeURIComponent(order.id), { method, body });
    orders = method === 'DELETE'
      ? orders.filter(item => item.id !== order.id)
      : orders.map(item => item.id === order.id ? { ...item, ...body, ...saved } : item);
    dialog.close();
    renderHistory();
    notice(method === 'DELETE' ? 'Заказ успешно удалён.' : 'Заказ успешно изменён.');
  } catch (error) {
    notice(error.message);
  } finally {
    controls.forEach(button => { button.disabled = false; });
    form.removeAttribute('aria-busy');
  }
}

editForm.addEventListener('submit', event => {
  event.preventDefault();
  syncEditDelivery();
  if (!editForm.reportValidity()) return;
  const changed = Object.fromEntries([...new FormData(editForm)].filter(([name, value]) => {
    const saved = editingOrder[name] ?? '';
    return value !== (name === 'delivery_time' ? String(saved).slice(0, 5) : String(saved));
  }));
  if (!Object.keys(changed).length) {
    editDialog.close();
    return;
  }
  changeOrder(editDialog, 'PUT', changed);
});
deleteDialog.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  changeOrder(deleteDialog, 'DELETE');
});

async function startHistory() {
  try {
    const [savedOrders, dishes] = await Promise.all([apiRequest('orders'), loadDishes()]);
    if (!Array.isArray(savedOrders)) throw new Error('Сервер вернул заказы в неожиданном формате.');
    dishes.forEach(dish => dishIndex.set(dish.id, dish));
    orders = savedOrders;
    renderHistory();
  } catch (error) {
    historyStatus.textContent = error.message;
  }
}
startHistory();


