'use strict';

document.querySelector('#feedback-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = 'Имя: ' + data.get('name') + '\r\nEmail: ' + data.get('email') + '\r\n\r\n' + data.get('message');
  location.href = 'mailto:lunch@example.com?subject=' + encodeURIComponent('Обратная связь — Ланч на двоих') +
    '&body=' + encodeURIComponent(body);
});
