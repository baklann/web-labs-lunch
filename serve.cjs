'use strict';

const { createServer } = require('node:http');
const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const { join } = require('node:path');

const types = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  png: 'image/png'
};
const allowed = /^\/(lab-(?:0[2-9]|10))\/(?:(assets)\/)?([a-z0-9_-]+\.(html|css|js|png))?$/i;

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (pathname === '/') {
    response.writeHead(302, { Location: '/lab-10/landing.html' }).end();
    return;
  }
  const route = pathname.match(allowed);
  if (!route || (route[2] ? route[4] !== 'png' : route[4] === 'png')) {
    response.writeHead(404).end();
    return;
  }
  const [, lab, asset, file = 'index.html', type = 'html'] = route;
  const target = join(__dirname, lab, asset || '', file);
  try {
    const information = await stat(target);
    if (!information.isFile()) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[type.toLowerCase()],
      'Content-Length': information.size
    });
    createReadStream(target).pipe(response);
  } catch {
    response.writeHead(404).end();
  }
});

const port = Number(process.argv[2] || 8080);
server.listen(port, '127.0.0.1', () => {
  console.log('http://127.0.0.1:' + server.address().port + '/');
});
