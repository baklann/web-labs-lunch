'use strict';

function comboError(selected) {
  if (!selected.size) return 'Ничего не выбрано. Выберите блюда для заказа';
  const soup = selected.has('soup');
  const main = selected.has('main-course');
  const salad = selected.has('salad');
  if (soup && !main && !salad) return 'Выберите главное блюдо/салат/стартер';
  if (salad && !soup && !main) return 'Выберите суп или главное блюдо';
  if (!main && !soup) return 'Выберите главное блюдо';
  if (!selected.has('drink')) return 'Выберите напиток';
  return '';
}

function notice(message) {
  const dialog = document.createElement('dialog');
  dialog.className = 'notice';
  dialog.setAttribute('aria-label', 'Уведомление');
  const text = document.createElement('p');
  text.textContent = message;
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.textContent = 'Окей';
  ok.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.append(text, ok);
  document.body.append(dialog);
  dialog.showModal();
}
