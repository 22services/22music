/* 22 Studio · core.js: DOM helpers, language, knobs, menus, dialogs, drag and drop. */
'use strict';
const S = window.S = { ui: {}, listeners: {} };
S.store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode or quota */ } } };
S.lang = (() => { const s = S.store.get('22s.lang'); if (s === 'fr' || s === 'en') return s; return /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; })();
/* Every visible text is written once in both languages: T('Play', 'Lecture'). Production jargon stays in English in French. */
const T = S.T = (en, fr) => (S.lang === 'fr' && fr !== undefined ? fr : en);
S.pick = (o) => (Array.isArray(o) ? T(o[0], o[1]) : o);
S.ui = {};
S.on = (ev, fn) => { ev.split(' ').forEach((e) => { (S.listeners[e] = S.listeners[e] || []).push(fn); }); };
S.emit = (ev, d) => { (S.listeners[ev] || []).forEach((f) => { try { f(d); } catch (e) { console.error('[22]', ev, e); } }); };
const clamp = S.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let uidN = 0; S.uid = (p) => (p || 'i') + Date.now().toString(36).slice(-6) + (uidN++).toString(36) + Math.floor(Math.random() * 1296).toString(36);
S.mod = (a, n) => ((a % n) + n) % n;
S.isMac = /Mac|iP/.test(navigator.platform || '');

/* h('div.cls#id', {attrs, onclick}, children…) */
const h = S.h = (sel, at, ...kids) => {
  const m = sel.split(/(?=[.#])/), el = document.createElement(m[0] || 'div');
  m.slice(1).forEach((x) => { if (x[0] === '.') el.classList.add(x.slice(1)); else el.id = x.slice(1); });
  if (at && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { kids.unshift(at); at = null; }
  for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue;
    if (k.startsWith('on')) el[k] = v; else if (k === 'style' && typeof v === 'object') { for (const p in v) { if (p.startsWith('--')) el.style.setProperty(p, v[p]); else el.style[p] = v[p]; } } else if (k === 'html') el.innerHTML = v; else if (k in el && k !== 'list' && k !== 'style' && typeof v !== 'string') el[k] = v; else if (k === 'value') el.value = v; else el.setAttribute(k, v === true ? '' : v); }
  const add = (c) => { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(add); else el.append(c.nodeType ? c : String(c)); };
  kids.forEach(add); return el; };

/* Icons: 20 px stroke set drawn for the app. */
const IC = { play: '<path d="M6 4l10 6-10 6z" fill="currentColor" stroke="none"/>', pause: '<path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" stroke="none"/>', stop: '<rect x="5" y="5" width="10" height="10" rx="1" fill="currentColor" stroke="none"/>', rec: '<circle cx="10" cy="10" r="5" fill="currentColor" stroke="none"/>',
  undo: '<path d="M4 8h8a4 4 0 010 8H8M4 8l3.5-3.5M4 8l3.5 3.5"/>', redo: '<path d="M16 8H8a4 4 0 000 8h4M16 8l-3.5-3.5M16 8l-3.5 3.5"/>', plus: '<path d="M10 4v12M4 10h12"/>', close: '<path d="M5 5l10 10M15 5L5 15"/>', max: '<rect x="4.5" y="4.5" width="11" height="11" rx="1"/>', down: '<path d="M5 8l5 5 5-5"/>', left: '<path d="M12 5l-5 5 5 5"/>', right: '<path d="M8 5l5 5-5 5"/>', search: '<circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/>', star: '<path d="M10 3.5l2 4.3 4.6.5-3.4 3.2.9 4.7L10 13.9l-4.1 2.3.9-4.7L3.4 8.3l4.6-.5z"/>',
  songs: '<path d="M8 15V5l8-1.5V13"/><circle cx="6" cy="15" r="2"/><circle cx="14" cy="13" r="2"/>', wave: '<path d="M3 10h1.5M6 7v6M8.5 4v12M11 7v6M13.5 5.5v9M16 8.5v3"/>', keys: '<rect x="3" y="4" width="14" height="12" rx="1"/><path d="M7.7 4v12M12.3 4v12M6.5 4v6.5h2.4V4M11.1 4v6.5h2.4V4"/>', grid: '<rect x="3" y="4" width="3" height="5"/><rect x="8.5" y="4" width="3" height="5"/><rect x="14" y="4" width="3" height="5"/><rect x="3" y="11" width="3" height="5"/><rect x="8.5" y="11" width="3" height="5"/><rect x="14" y="11" width="3" height="5"/>', roll: '<path d="M3 5h5M8 9h6M5 13h4M12 15h5"/><path d="M3 3v14"/>', list: '<rect x="3" y="4" width="7" height="3"/><rect x="7" y="8.5" width="8" height="3"/><rect x="4" y="13" width="12" height="3"/>', mixer: '<path d="M5 3v14M10 3v14M15 3v14"/><rect x="3.4" y="10" width="3.2" height="3" fill="currentColor"/><rect x="8.4" y="6" width="3.2" height="3" fill="currentColor"/><rect x="13.4" y="11" width="3.2" height="3" fill="currentColor"/>', fx: '<path d="M3 13c3 0 3-7 6-7s3 8 8 8"/><circle cx="9" cy="6" r="1.3" fill="currentColor"/>', folder: '<path d="M3 6V4.5h5L9.5 6H17v10H3z"/>', book: '<path d="M10 5.5C8 4 5.5 4 3 4.5V15c2.5-.5 5-.5 7 1 2-1.5 4.5-1.5 7-1V4.5C14.5 4 12 4 10 5.5zM10 5.5V16"/>', up: '<path d="M10 13V4M6 7.5L10 3.5l4 4M4 13v3h12v-3"/>', dl: '<path d="M10 3.5V13M6 9.5l4 4 4-4M4 14v2.5h12V14"/>', pen: '<path d="M4 16l1-3.5L13.5 4 16 6.5 7.5 15z"/>', brush: '<path d="M13 3l4 4-7 7-4-4zM6 10l-2.5 6.5L10 14"/>', del: '<path d="M5 6h10M8 6V4h4v2M6.5 6l.7 10h5.6l.7-10"/>', mute: '<path d="M4 8v4h3l4 3V5L7 8zM13.5 8l3.5 4M17 8l-3.5 4"/>', slice: '<path d="M14 3L6 14M4 17l2-3"/><path d="M3 9h4M11 9h6" stroke-dasharray="2 1.5"/>', slip: '<path d="M4 10h12M4 10l3-3M4 10l3 3M16 10l-3-3M16 10l-3 3"/>', select: '<rect x="4" y="4" width="12" height="12" stroke-dasharray="2.5 2"/>', metro: '<path d="M7.5 3.5h5L15 16.5H5zM10 13l4-7"/>', loop: '<path d="M6 6h7a3.5 3.5 0 010 7M14 14H7a3.5 3.5 0 010-7M13 3.5L15.5 6 13 8.5M7 11.5L4.5 14 7 16.5"/>', mic: '<rect x="7.5" y="3" width="5" height="9" rx="2.5"/><path d="M5 10a5 5 0 0010 0M10 15v2.5"/>', menu: '<path d="M4 6h12M4 10h12M4 14h12"/>', help: '<path d="M7.5 7.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.5M10 14.5v.5"/>', check: '<path d="M4.5 10.5l3.5 3.5 7.5-8"/>', magnet: '<path d="M5 4v6a5 5 0 0010 0V4h-3v6a2 2 0 01-4 0V4z"/>', dots: '<circle cx="5" cy="10" r="1.2" fill="currentColor"/><circle cx="10" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.2" fill="currentColor"/>' };
S.icon = (n, sz) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 20 20'); s.setAttribute('width', sz || 16); s.setAttribute('height', sz || 16); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.6'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = IC[n] || ''; return s; };
S.btn = (ico, title, fn, cls) => h('button.ib' + (cls || ''), { title, 'aria-label': title, onclick: fn }, S.icon(ico));

/* One pointer-drag helper for the whole app. */
S.drag = (e, move, up) => { const el = e.target, id = e.pointerId; try { el.setPointerCapture(id); } catch (x) { /* element may be gone */ }
  const mv = (ev) => { if (ev.pointerId === id) move(ev); }, end = (ev) => { if (ev.pointerId !== id) return; window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', end, true); window.removeEventListener('pointercancel', end, true); if (up) up(ev); };
  window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', end, true); window.addEventListener('pointercancel', end, true); };

/* Hint bar: like FL Studio, the status line says what is under the mouse. */
S.hint = (t) => { if (S.hintEl && S.hintEl.textContent !== t) S.hintEl.textContent = t; };

/* Knob. o: {label, min, max, def, value, fmt, step, curve ('log'), onchange(v), oncommit(), size, color, target}. Drag up/down, wheel, double-click = default, Alt+click types a value, right-click = menu. */
S.knob = (o) => { let v = o.value; const sz = o.size || 30, R = 11, log = o.curve === 'log';
  const to = (x) => (log ? Math.log(x / o.min) / Math.log(o.max / o.min) : (x - o.min) / (o.max - o.min)), from = (p) => { let x = log ? o.min * Math.pow(o.max / o.min, p) : o.min + p * (o.max - o.min); if (o.step) x = Math.round(x / o.step) * o.step; return clamp(x, o.min, o.max); };
  const el = h('div.knob', { tabIndex: 0, role: 'slider', 'aria-label': S.pick(o.label) || '', style: { '--kc': o.color || 'var(--ac)' } }), bip = o.min < 0 && o.max > 0 && !log;
  el.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 28 28"><path class="kt" fill="none"/><path class="ka" fill="none"/><circle cx="14" cy="14" r="8" class="kb"/><path class="kp"/></svg>` + (o.label && !o.bare ? `<span class="kl"></span>` : '');
  if (o.label && !o.bare) el.querySelector('.kl').textContent = S.pick(o.label);
  const pt = (p, r) => { const a = (-225 + p * 270) * Math.PI / 180; return (14 + Math.cos(a) * r).toFixed(2) + ' ' + (14 + Math.sin(a) * r).toFixed(2); }, arc = (a, b) => { if (b < a) [a, b] = [b, a]; if (b - a < 0.004) return ''; return `M${pt(a, R)}A${R} ${R} 0 ${(b - a) * 270 > 180 ? 1 : 0} 1 ${pt(b, R)}`; };
  el.querySelector('.kt').setAttribute('d', arc(0, 1));
  const f = () => (o.fmt ? o.fmt(v) : String(Math.round(v * 100) / 100)), draw = () => { const p = clamp(to(v), 0, 1); el.querySelector('.ka').setAttribute('d', arc(bip ? to(0) : 0, p)); el.querySelector('.kp').setAttribute('d', `M${pt(p, 3)}L${pt(p, 8)}`); el.setAttribute('aria-valuetext', f()); el.setAttribute('aria-valuenow', Math.round(v * 1000) / 1000); };
  const say = () => S.hint((S.pick(o.label) || '') + ': ' + f()), set = (x, c) => { v = x; draw(); say(); o.onchange(v); if (c && o.oncommit) o.oncommit(v); };
  el.setValue = (x) => { if (x !== v) { v = x; draw(); } };
  el.onpointerdown = (e) => { if (e.button === 2) return; e.preventDefault(); e.stopPropagation(); el.focus({ preventScroll: true }); if (e.altKey) { S.ask(S.pick(o.label), f(), (t) => { const n = parseFloat(String(t).replace(',', '.')); if (!isNaN(n)) set(clamp(o.parse ? o.parse(n) : n, o.min, o.max), true); }); return; }
    let p = to(v), y = e.clientY, x = e.clientX, moved = false; S.drag(e, (ev) => { p = clamp(p + ((y - ev.clientY) + (ev.clientX - x)) / (ev.shiftKey || ev.ctrlKey ? 900 : 170), 0, 1); y = ev.clientY; x = ev.clientX; moved = true; set(from(p)); }, () => { if (moved && o.oncommit) o.oncommit(v); }); };
  el.ondblclick = (e) => { e.stopPropagation(); if (o.def !== undefined) set(o.def, true); };
  let wt; el.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); set(from(clamp(to(v) - Math.sign(e.deltaY) * (e.ctrlKey ? 0.005 : 0.03), 0, 1))); clearTimeout(wt); wt = setTimeout(() => o.oncommit && o.oncommit(v), 350); }, { passive: false });
  el.onkeydown = (e) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); set(o.step ? clamp(v + d * o.step, o.min, o.max) : from(clamp(to(v) + d * 0.02, 0, 1)), true); } };
  el.onmouseenter = say; el.oncontextmenu = (e) => { e.preventDefault(); e.stopPropagation(); S.menu(e.clientX, e.clientY, [{ t: T('Reset', 'Réinitialiser'), f: () => o.def !== undefined && set(o.def, true) }, { t: T('Type a value…', 'Saisir une valeur…'), f: () => S.ask(S.pick(o.label), f(), (t) => { const n = parseFloat(String(t).replace(',', '.')); if (!isNaN(n)) set(clamp(o.parse ? o.parse(n) : n, o.min, o.max), true); }) }, o.target && { t: T('Create automation clip', 'Créer un clip d’automation'), f: () => S.makeAutomation(o.target, S.pick(o.label), to(v)) }]); };
  draw(); return el; };
S.sel = (opts, val, fn, title) => { const s = h('select.sel', { title, 'aria-label': title, onchange: () => fn(s.value) }, opts.map(([v, l]) => h('option', { value: String(v) }, S.pick(l)))); s.value = String(val); return s; };

/* Menus (nested through `sub`), dialogs, toasts. */
let openMenu = [];
S.closeMenus = (from) => { while (openMenu.length > (from || 0)) openMenu.pop().remove(); };
S.menu = (x, y, items, lvl) => { lvl = lvl || 0; S.closeMenus(lvl); const m = h('div.menu', { role: 'menu' });
  items.filter(Boolean).forEach((it) => { if (it === '-') { m.append(h('div.msep')); return; } if (it.head) { m.append(h('div.mhead', it.head)); return; }
    const b = h('button.mi' + (it.off ? '.off' : ''), { role: 'menuitem', disabled: !!it.off }, h('span.mc', it.on ? S.icon('check', 13) : it.color ? h('i.dot', { style: { background: it.color } }) : ''), h('span.mt', it.t), it.k ? h('kbd', it.k) : '', it.sub ? S.icon('right', 12) : '');
    b.onclick = () => { if (it.sub) { open(); return; } S.closeMenus(); it.f && it.f(); };
    const open = () => { const r = b.getBoundingClientRect(); S.menu(r.right - 2, r.top - 5, it.sub, lvl + 1); }; b.onmouseenter = () => { if (it.sub) open(); else S.closeMenus(lvl + 1); }; m.append(b); });
  document.body.append(m); openMenu.push(m); const r = m.getBoundingClientRect(); m.style.left = Math.max(4, Math.min(x, innerWidth - r.width - 6)) + 'px'; m.style.top = Math.max(4, Math.min(y, innerHeight - r.height - 6)) + 'px';
  if (!lvl) setTimeout(() => { const f = m.querySelector('.mi:not(.off)'); if (f) f.focus({ preventScroll: true }); }); m.onkeydown = (e) => { const L = [...m.querySelectorAll('.mi:not(.off)')], i = L.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); L[(i + 1) % L.length].focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); L[(i - 1 + L.length) % L.length].focus(); } e.stopPropagation(); if (e.key === 'Escape') S.closeMenus(); }; return m; };
S.menuAt = (el, items) => { const r = el.getBoundingClientRect(); return S.menu(r.left, r.bottom + 3, items); };
document.addEventListener('pointerdown', (e) => { if (openMenu.length && !e.target.closest('.menu')) S.closeMenus(); }, true);
S.modal = (title, body, btns, cls) => { const prev = document.activeElement, close = () => { ov.remove(); if (prev && prev.focus) prev.focus({ preventScroll: true }); };
  const box = h('div.modal' + (cls || ''), { role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('div.mhd', h('h2', title), S.btn('close', T('Close', 'Fermer'), () => close())), h('div.mbd', body), btns ? h('div.mft', btns.map((b) => h('button.btn' + (b.main ? '.main' : ''), { onclick: () => { if (b.f && b.f() === false) return; close(); } }, b.t))) : null);
  const ov = h('div.ov', { onpointerdown: (e) => { if (e.target === ov) close(); }, onkeydown: (e) => { e.stopPropagation(); if (e.key === 'Escape') close(); if (e.key === 'Tab') { const q = [...ov.querySelectorAll('button,input,select,audio,[tabindex]')].filter((x) => !x.disabled && x.offsetParent), i = q.indexOf(document.activeElement); if (q.length && (e.shiftKey ? i <= 0 : i === q.length - 1)) { e.preventDefault(); q[e.shiftKey ? q.length - 1 : 0].focus(); } } } }, box); ov._close = close; document.body.append(ov); const f = box.querySelector('input,textarea,.main,button'); if (f) f.focus(); return close; };
S.ask = (title, val, fn) => { const i = h('input.inp', { type: 'text', value: val == null ? '' : String(val), 'aria-label': title, style: 'width:100%' }), ok = () => { fn(i.value.trim()); }; const c = S.modal(title, i, [{ t: T('Cancel', 'Annuler') }, { t: 'OK', main: 1, f: ok }], '.small'); i.onkeydown = (e) => { if (e.key === 'Enter') { ok(); c(); } }; i.select(); };
S.confirm = (title, txt, yes, fn) => S.modal(title, h('p', txt), [{ t: T('Cancel', 'Annuler') }, { t: yes, main: 1, f: fn }], '.small');
S.toast = (t, act) => { let w = document.getElementById('toasts'); if (!w) document.body.append(w = h('div#toasts', { role: 'status', 'aria-live': 'polite' })); const e = h('div.toast', t, act ? h('button.lnk', { onclick: () => { act.f(); e.remove(); } }, act.t) : null); w.querySelectorAll('.toast:not(.busy)').forEach((x) => x.remove()); w.append(e); setTimeout(() => e.remove(), act ? 7000 : 3800); return e; };
S.busy = (t) => { const bar = h('i'), e = h('div.toast.busy', h('span', t), h('div.pbar', bar)); let w = document.getElementById('toasts'); if (!w) document.body.append(w = h('div#toasts', { role: 'status', 'aria-live': 'polite' })); w.append(e); return { set: (p, tt) => { bar.style.width = Math.round(p * 100) + '%'; if (tt) e.firstChild.textContent = tt; }, end: () => e.remove() }; };

/* Drag and drop. Internal drags use pointer events (works with mouse, pen and touch, and inside sandboxed frames); files from the
 * computer use the browser's native events. Both end up in the same place: the closest element with a `_drop` handler:
 *   el._drop = { ok(payload) → bool, over(payload, x, y), leave(), drop(payload, x, y) }                                         */
S.dropAt = (x, y, pl) => { let el = document.elementFromPoint(x, y); while (el) { if (el._drop && el._drop.ok(pl)) return el; el = el.parentElement; } return null; };
let dropEl = null; const setDrop = (el, pl, x, y) => { if (dropEl && dropEl !== el) { dropEl.classList.remove('dropon'); dropEl._drop.leave && dropEl._drop.leave(); } dropEl = el; if (el) { el.classList.add('dropon'); el._drop.over && el._drop.over(pl, x, y); } };
S.dragItem = (e, pl, label, onclick) => { if (e.button) return; const x0 = e.clientX, y0 = e.clientY; let g = null;
  S.drag(e, (ev) => { if (!g && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 5) { g = h('div.dghost', S.icon({ sample: 'wave', preset: 'keys', fx: 'fx', song: 'songs', pattern: 'grid', clip: 'list' }[pl.type] || 'wave', 14), label); document.body.append(g); document.body.classList.add('dragging'); S.emit('drag', pl); }
    if (g) { g.style.transform = `translate(${ev.clientX + 12}px,${ev.clientY + 10}px)`; const t = S.dropAt(ev.clientX, ev.clientY, pl); setDrop(t, pl, ev.clientX, ev.clientY); g.classList.toggle('ok', !!t); } },
  (ev) => { if (g) { g.remove(); document.body.classList.remove('dragging'); S.emit('dragend'); const t = dropEl; setDrop(null); if (t && ev.type !== 'pointercancel') t._drop.drop(pl, ev.clientX, ev.clientY); } else if (onclick && ev.type !== 'pointercancel') onclick(ev); }); };
const hasFiles = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files'), FPL = { type: 'files' };
let fileDrag = 0;
document.addEventListener('dragover', (e) => { if (!hasFiles(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; if (!fileDrag) { fileDrag = 1; document.body.classList.add('dragging', 'filedrag'); S.emit('drag', FPL); } setDrop(S.dropAt(e.clientX, e.clientY, FPL), FPL, e.clientX, e.clientY); });
const endFile = () => { fileDrag = 0; document.body.classList.remove('dragging', 'filedrag'); S.emit('dragend'); };
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget && fileDrag) { setDrop(null); endFile(); } });
document.addEventListener('drop', async (e) => { if (!hasFiles(e)) return; e.preventDefault(); const t = dropEl, x = e.clientX, y = e.clientY, files = await S.filesOf(e.dataTransfer); setDrop(null); endFile(); if (!files.length) return; const pl = { type: 'files', files }; if (t) t._drop.drop(pl, x, y); else S.importFiles(files); });
/* Dropped folders are read recursively, so a whole sample pack can be dropped at once. */
S.filesOf = async (dt) => { const ents = [...(dt.items || [])].map((i) => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean), out = [], plain = [...dt.files]; if (!ents.some((x) => x.isDirectory)) return plain;
  const walk = async (en, path) => { if (out.length > 600) return; if (en.isFile) { const f = await new Promise((r) => en.file(r, () => r(null))); if (f) { f._folder = path; out.push(f); } } else if (en.isDirectory) { const rd = en.createReader(); for (;;) { const b = await new Promise((r) => rd.readEntries(r, () => r([]))); if (!b.length) break; for (const c of b) await walk(c, path ? path + '/' + en.name : en.name); } } };
  for (const en of ents) await walk(en, ''); return out; };

/* Scrollable canvas: native scrollbars, crisp drawing, one redraw per frame. */
S.view = (o) => { const cv = h('canvas'), sp = h('div.vsp'), box = h('div.vbox', { tabIndex: 0 }, h('div.vst', cv), sp), g = cv.getContext('2d'); let q = false, W = 0, H = 0;
  const v = { el: box, cv, g, get w() { return W; }, get h() { return H; }, get sx() { return box.scrollLeft; }, get sy() { return box.scrollTop; },
    size() { sp.style.width = o.width() + 'px'; sp.style.height = o.height() + 'px'; }, draw() { if (q) return; q = true; requestAnimationFrame(() => { q = false; v.now(); }); },
    now() { const w = box.clientWidth, hh = box.clientHeight, d = devicePixelRatio || 1; if (!w || !hh) return; if (W !== w || H !== hh || cv._d !== d) { W = w; H = hh; cv._d = d; cv.width = Math.round(w * d); cv.height = Math.round(hh * d); cv.style.width = w + 'px'; cv.style.height = hh + 'px'; } g.setTransform(d, 0, 0, d, 0, 0); o.draw(g, W, H, box.scrollLeft, box.scrollTop); },
    pos(e) { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; } };
  box.addEventListener('scroll', () => v.draw()); new ResizeObserver(() => { v.size(); v.draw(); }).observe(box); v.size(); return v; };
S.rr = (g, x, y, w, hh, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, Math.max(0.5, w), hh, Math.min(r, w / 2, hh / 2)); else g.rect(x, y, w, hh); };
S.alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/* Music helpers. Key 60 = C4. */
S.NN = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
S.noteName = (k) => S.NN[S.mod(k, 12)] + (Math.floor(k / 12) - 1);
S.SOLF = ['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
S.SCALES = { minor: [0, 2, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], pentaMinor: [0, 3, 5, 7, 10], pentaMajor: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10] };
S.SCN = { minor: ['minor', 'mineur'], major: ['major', 'majeur'], dorian: ['Dorian', 'dorien'], phrygian: ['Phrygian', 'phrygien'], harmonic: ['harmonic minor', 'mineur harmonique'], pentaMinor: ['minor pentatonic', 'pentatonique mineur'], pentaMajor: ['major pentatonic', 'pentatonique majeur'], blues: ['blues', 'blues'] };
/* Correct names inside a key: one letter per note, so C♯ minor has D♯ and never E♭. Returns {pitch class: name}. */
S.spell = (pc, mode) => { pc = S.mod(pc, 12); const sc = S.SCALES[mode] && S.SCALES[mode].length === 7 ? S.SCALES[mode] : S.SCALES[/major/i.test(mode) ? 'major' : 'minor'], N = [0, 2, 4, 5, 7, 9, 11], L = S.lang === 'fr' ? ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'] : ['C', 'D', 'E', 'F', 'G', 'A', 'B']; let best = null; for (let r = 0; r < 7; r++) { const o = {}; let cost = 0; sc.forEach((x, i) => { const l = (r + i) % 7, d = S.mod(pc + x - N[l] + 6, 12) - 6; cost += Math.abs(d) > 1 ? 50 : Math.abs(d) * (d < 0 ? 1.01 : 1); o[S.mod(pc + x, 12)] = L[l] + ({ 1: '♯', '-1': '♭', 0: '' }[d] || ''); }); if (!best || cost < best[0]) best = [cost, o]; } return best[1]; };
S.keyName = (pc, mode) => (S.spell(pc, mode)[S.mod(pc, 12)] || S.NN[S.mod(pc, 12)]) + ' ' + S.pick(S.SCN[mode] || [mode, mode]);
S.scaleOf = (P) => S.SCALES[P.mode] || S.SCALES.minor;
S.inScale = (P, k) => S.scaleOf(P).includes(S.mod(k - P.key, 12));
S.degKey = (P, d, base) => { const sc = S.scaleOf(P); return (base || 60) + P.key + 12 * Math.floor(d / sc.length) + sc[S.mod(d, sc.length)]; };
S.db = (g) => (g < 0.003 ? '−∞' : (20 * Math.log10(g) >= 0 ? '+' : '−') + Math.abs(20 * Math.log10(g)).toFixed(1).replace('.', S.lang === 'fr' ? ',' : '.')) + ' dB';
S.num = (x, d) => { const s = Number(x).toFixed(d === undefined ? 1 : d); return S.lang === 'fr' ? s.replace('.', ',') : s; };
S.time = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
S.COL = ['#E3676C', '#DE9150', '#D9B95A', '#9CC75E', '#4FB98A', '#2EC4B6', '#58B2DE', '#6F8FE8', '#9180E3', '#B87FD9', '#D77FA9', '#A3A6AD'];
