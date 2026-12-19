const paths = {
  search: 'M20.5 20.5 16 16 M4 10.5a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0',
  settings: 'M3 7h18M3 17h18M9 4v6m6 4v6',
  back: 'm15 5-7 7 7 7',
  note: 'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M18 3a2.1 2.1 0 0 1 3 3L11 16l-4 1 1-4Z',
  music: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0m12-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  home: 'm3 10 9-8 9 8v9q0 2-2 2h-4v-8H9v8H5q-2 0-2-2Z',
  coffee: 'M3 9h14v7q0 5-5 5H8q-5 0-5-5ZM17 10h1a3.5 3.5 0 1 1 0 7h-1M6 3v2m4-2v2m4-2v2',
  travel: 'm3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6 2V5',
  focus: 'M20.9 13A9 9 0 1 1 11 3a7 7 0 0 0 9.9 10Z',
  timer: 'M4 14a8 8 0 1 0 16 0 8 8 0 0 0-16 0M10 2h4M12 14l3-4m3-2 2-2',
  message: 'M21 11.6a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.4Z',
  camera: 'M5 6h2l2-3h6l2 3h2q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V9q0-3 3-3ZM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  list: 'm2 6 2 2 4-5M11 6h10M2 13l2 2 4-5M11 13h10M3 20h4m4 0h10',
  weather: 'M5 11a5 5 0 1 1 9-2M9 1v1M1 9h1m1-6 1 1m11-1-1 1M9 21a4 4 0 1 1 1-8 6 6 0 1 1 6 8Z',
  bike: 'M1 17a4 4 0 1 1 8 0 4 4 0 1 1-8 0m14 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0M5 17l5-8h6l-4 8-4-11H6m6 11H5m14 0L15 5h-3',
  card: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20M6 15h4',
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 3v4m8-4v4M3 11h18',
  link: 'M9 15l6-6m-5-1 3-3a4.25 4.25 0 0 1 6 6l-3 3m-2 2-3 3a4.25 4.25 0 0 1-6-6l3-3',
  pin: 'M20 10q0 4-8 12-8-8-8-12a8 8 0 1 1 16 0ZM9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0'
};

const peach = '#ff936f', mint = '#85deb7', blue = '#8fc6ff', pink = '#ffafd0';
const yellow = '#ffcf6a', lilac = '#c1acff';

// Each action is a label, icon, color, and optional example destination.
// Only the preview text is rendered. The phone never navigates to these URLs.
const actions = {
  note: ['Quick note', 'note', yellow, 'shortcuts://run-shortcut?name=Quick%20note'],
  music: ['Music', 'music', pink, 'music://'],
  home: ['Go home', 'home', blue, 'https://maps.apple.com/?daddr=Home'],
  coffee: ['Coffee', 'coffee', peach],
  focus: ['Focus', 'focus', lilac, 'shortcuts://run-shortcut?name=Focus'],
  message: ['Message', 'message', mint, 'sms:+12025550142'],
  travel: ['Travel', 'travel', mint],
  timer: ['Timer', 'timer', yellow, 'shortcuts://run-shortcut?name=Tea%20timer'],
  camera: ['Scan', 'camera', blue, 'shortcuts://run-shortcut?name=Scan%20receipt'],
  list: ['Groceries', 'list', lilac, 'shortcuts://run-shortcut?name=Groceries'],
  weather: ['Weather', 'weather', blue, 'https://www.weather.gov/'],
  bike: ['Bike ride', 'bike', peach, 'shortcuts://run-shortcut?name=Start%20ride'],
  library: ['Library', 'card', lilac],
  cinema: ['Cinema', 'card', pink],
  gym: ['Gym', 'card', mint],
  museum: ['Museum', 'card', blue],
  market: ['Market', 'card', yellow],
  calendar: ['Calendar', 'calendar', pink, 'calshow://'],
  docs: ['Web docs', 'link', mint, 'https://developer.mozilla.org/'],
  station: ['Station', 'pin', yellow, 'https://maps.apple.com/?q=Amsterdam%20Centraal'],
  trains: ['Trains', 'link', blue, 'https://www.ns.nl/']
};
const pages = {
  Home: ['note','music','home','coffee','focus','message','travel','timer','camera','list','weather','bike'],
  Cards: ['coffee','library','cinema','gym','museum','market'],
  Work: ['calendar','note','focus','camera','timer','docs'],
  Travel: ['station','trains','home','bike','weather','museum']
};
const app = document.querySelector('#app');
const phone = document.querySelector('.phone');
const screenPanel = document.querySelector('.screen');
const modal = document.querySelector('#demo');
let historyStack = ['Home'];
let query = '';

function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
}
function glyph(id) {
  const [, shape, color] = actions[id];
  return `<span class="glyph" style="--tone:${color}">${icon(shape)}</span>`;
}
function tile(id, style = 'tile') {
  return `<button class="${style}" data-open="${id}">${glyph(id)}${actions[id][0]}</button>`;
}
function toolbar(title, root = false) {
  return `<div class="toolbar">
    ${root ? '' : '<button data-back aria-label="Back">' + icon('back') + '</button>'}
    <strong tabindex="-1">${title}</strong>
    ${root ? '<button data-open="Search" aria-label="Search">' + icon('search') + '</button><button data-open="Settings" aria-label="Settings">' + icon('settings') + '</button>' : ''}
  </div>`;
}
function matches() {
  const found = Object.keys(actions).filter(id => actions[id][0].toLowerCase().includes(query.trim().toLowerCase()));
  app.querySelector('.matches').innerHTML = found.map(id => tile(id, 'hit')).join('') || 'No matching actions';
}
function render(focus = true) {
  const view = historyStack.at(-1);
  const root = historyStack.length === 1;
  if (pages[view]) {
    const tabs = ['Home', 'Cards', 'Work'].map(name =>
      `<button data-tab="${name}" aria-pressed="${view === name}">${name}</button>`).join('');
    app.innerHTML = toolbar(view, root) + `<div class="tiles">${pages[view].map(id => tile(id)).join('')}</div>
      ${root ? '<div class="tabs">' + tabs + '</div>' : ''}`;
  } else if (view === 'Search') {
    app.innerHTML = toolbar(view) + `<label class="searchbox">${icon('search')}<input type="search" aria-label="Find actions and cards" placeholder="Actions and cards"></label><div class="matches"></div>`;
    const input = app.querySelector('input');
    input.value = query;
    input.oninput = () => { query = input.value; matches(); };
    matches();
    input.focus({preventScroll: true});
    return;
  } else if (view === 'Settings') {
    app.innerHTML = toolbar(view) + `<button class="choice" data-theme>Light mode <span>${screenPanel.classList.contains('light') ? 'On' : 'Off'}</span></button>
      <button class="choice" data-reset>Reset demo</button>`;
  } else {
    const [label,,,url] = actions[view];
    const kind = url?.startsWith('shortcuts:') ? 'Run Apple Shortcut' : url?.startsWith('https:') ? 'Open website' : 'Open app';
    const preview = url
      ? `${glyph(view)}<strong>${kind}</strong><code>${url}</code><small>Preview only. Nothing was launched.</small>`
      : `<img src="/${view}.svg" alt="Sample QR code for ${label}"><strong>DEMO-${view.toUpperCase()}</strong><small>Sample membership card</small>`;
    app.innerHTML = toolbar(label) + '<div class="result" role="status">' + preview + '</div>';
  }
  if (focus) app.querySelector('strong').focus({preventScroll: true});
}
function openAction(id) {
  if (id === 'Search') query = '';
  historyStack.push(id === 'travel' ? 'Travel' : id);
  render();
}
function reset() {
  screenPanel.classList.remove('light');
  historyStack = ['Home'];
  render();
}
app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.open) return openAction(data.open);
  if ('reset' in data) return reset();
  if (data.tab) historyStack = [data.tab];
  if ('back' in data) historyStack.pop();
  if ('theme' in data) screenPanel.classList.toggle('light');
  render();
});
function showDemo(example) {
  modal.append(phone);
  modal.showModal();
  if (example) {
    historyStack = ['Home'];
    openAction(example);
  } else {
    app.querySelector('strong').focus({preventScroll:true});
  }
}
document.querySelector('#try').onclick = () => showDemo();
for (const link of document.querySelectorAll('[data-example]')) {
  link.onclick = () => showDemo(link.dataset.example);
}
document.querySelector('#close').onclick = () => modal.close();
document.querySelector('#reset').onclick = reset;
modal.addEventListener('close', () => document.querySelector('#dock').append(phone));
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
render(false);
