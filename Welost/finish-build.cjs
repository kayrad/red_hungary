const fs = require('node:fs');
const path = require('node:path');

const html = path.join(__dirname, 'out/html');
fs.copyFileSync(path.join(__dirname, 'out/game.json'), path.join(html, 'game.json'));

const revision = process.env.GITHUB_SHA;
if (revision && /^[0-9a-f]{40}$/i.test(revision)) {
  const index = path.join(html, 'index.html');
  const page = fs.readFileSync(index, 'utf8');
  const assets = /((?:href|src)="[\w.-]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"/gi;
  fs.writeFileSync(index, page.replace(assets, (_, url) => url + '?v=' + revision + '"'));
}
