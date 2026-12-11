'use strict';

function configureDelivery(form, enforceCurrentTime = false) {
  const time = form.elements.delivery_time;
  const radios = [...form.querySelectorAll('[name=delivery_type]')];
  const sync = () => {
    const byTime = form.elements.delivery_type.value === 'by_time';
    time.disabled = !byTime;
    time.required = byTime;
    time.setCustomValidity('');
    const enforce = typeof enforceCurrentTime === 'function' ? enforceCurrentTime() : enforceCurrentTime;
    if (!byTime || !time.value || !enforce) return;

    const currentTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).format(new Date());
    if (time.value < currentTime) time.setCustomValidity('Выберите время не раньше текущего времени в Москве.');
  };
  radios.forEach(radio => radio.addEventListener('change', sync));
  time.addEventListener('input', sync);
  form.addEventListener('reset', () => queueMicrotask(sync));
  sync();
  return sync;
}

const initialOrderForm = document.querySelector('#order-form[data-echo]');
if (initialOrderForm) configureDelivery(initialOrderForm);

