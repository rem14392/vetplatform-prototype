// Loads the prototype into a minimal fake DOM so tools can drive it from node.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');

function el(tag) {
  const node = {
    nodeType: 1, tagName: tag, children: [], attrs: {}, listeners: {}, parentNode: null, className: '', style: {},
    setAttribute(k, v) { this.attrs[k] = v; }, getAttribute(k) { return this.attrs[k]; },
    addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); return c; },
    querySelector() { return null; }, closest() { return null; }, focus() {},
    get lastChild() { return this.children[this.children.length - 1] || null; },
    set textContent(v) { this.children = []; }, get textContent() { return ''; },
  };
  return node;
}
const byId = {};
const document = {
  documentElement: el('html'),
  createElement: el, createElementNS: (ns, t) => el(t), createTextNode: (t) => ({ nodeType: 3, text: t }),
  getElementById: (id) => (byId[id] = byId[id] || el('div')), querySelector: () => null, title: '',
};
const mem = {};
const localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
const location = { hash: '', reload() {} };
const win = { document, localStorage, location, console, Intl, Date, Math, JSON, setTimeout: () => 0, clearTimeout() {}, addEventListener() {} };
win.window = win;
const ctx = vm.createContext(win);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"?]+)/g)].map((m) => m[1]);
const problems = [];
for (const s of scripts) {
  const f = path.join(root, s);
  const only = process.env.MODULES && !process.env.ALL ? process.env.MODULES.split(',') : null;
  const base = path.basename(s, '.js');
  if (only && /js\/(modules|apps)\//.test(s) && !/^(home|dnm-)/.test(base) && !only.includes(base)) continue;
  if (!fs.existsSync(f)) { console.log('  (not built yet) ' + s); continue; }
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: s }); } catch (e) { problems.push('LOAD ' + s + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); }
}
module.exports = { P: win.P, win, location, problems, byId };
