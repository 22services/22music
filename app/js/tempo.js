/* 22 Studio · tempo.js: slow parts and fast parts in one song. The voice keeps its real speed in the breaks, the song climbs, the drop runs fast. */
'use strict';
(() => {
  const U = S.ui, R = S.rx, BAR = S.BAR, uid = S.uid, C = { s: '#5B9CF0', u: '#E3B04B', f: '#E3676C' };
  /* a detected tempo is rarely round: 94.02 and 94 are the same speed */
  const near = (a, b) => Math.abs(a / b - 1) < 0.03;
  const nb = (b) => S.num(b, b % 1 ? 1 : 0);
  R.zcol = (g) => (g.a !== g.b ? C.u : g.a < S.P.bpm ? C.s : C.f);

  /* ---------- zones ---------- */
  const before = (Z, t) => { let o = null; Z.forEach((z) => { if (z.t <= t) o = z; }); return o || { t: 0, v: 0 }; };
  const same = (a, b) => !!a.u === !!b.u && (a.u || (a.v || 0) === (b.v || 0));
  const tidy = (Z) => { const o = []; Z.sort((a, b) => a.t - b.t).forEach((z) => { if (!o.length || !same(o[o.length - 1], z)) o.push(z); }); if (o.length && !o.some((z) => z.u || z.v)) o.length = 0; if (o.length) S.P.tempo = o; else delete S.P.tempo; };
  const slowOf = () => { const P = S.P, v = R.vox(), z = (P.tempo || []).find((x) => !x.u && x.v); return P.slow || (z && z.v) || (v && v.bpm && v.mode !== 'off' ? v.bpm : 0) || P.bpm; };
  R.slowTempo = slowOf;
  const mk = (k, t) => (k === 'f' ? { t, v: 0 } : k === 'u' ? { t, u: 1, v: slowOf() } : { t, v: slowOf() });
  /* k: 's' slow, 'u' climb, 'f' fast, from tick a to tick b */
  R.tempoPaint = (a, b, k) => { const Z = (S.P.tempo || [{ t: 0, v: 0 }]).slice().sort((x, y) => x.t - y.t), after = Object.assign({}, before(Z, b), { t: b }), n = Z.filter((z) => z.t < a || z.t > b); n.push(mk(k, a), after); tidy(n); };
  R.tempoKind = (t) => { const z = before(S.P.tempo || [], t); return z.u ? 'u' : z.v ? 's' : 'f'; };
  /* first use: the song has one tempo. It becomes the slow one, and `fast` becomes the main tempo (patterns play at it). */
  R.tempoOpen = (fast) => { const P = S.P, s = slowOf(); if (P.tempo) return; if (P.bpm0 === undefined) P.bpm0 = P.bpm; P.slow = s; if (near(P.bpm, s)) { P.bpm = fast; P.tempo = [{ t: 0, v: s }]; } };
  /* used by "repeat": the tempo of [a, b) is copied right after b, what followed moves right */
  R.tempoCopy = (a, b) => { const l = b - a, Z = S.P.tempo.slice().sort((x, y) => x.t - y.t), loop = !!S.P.loop, z0 = Object.assign({}, before(Z, a), { t: b }), end = Object.assign({}, before(Z, b), { t: b + l }), mid = Z.filter((z) => z.t > a && z.t < b).map((z) => Object.assign({}, z, { t: z.t + l })), rest = Z.filter((z) => z.t > b).map((z) => Object.assign({}, z, { t: z.t + (loop ? l : 0) })); tidy([...Z.filter((z) => z.t < b), z0, ...mid, ...(loop || rest.length ? [end] : []), ...rest]); };

  /* ---------- what a sound does in the fast parts: '' follows, 'half' = half speed, 'mute' = silent ---------- */
  const fastZones = () => (S.P.tempo ? S.tmap(S.P).segs.filter((g) => g.a === g.b && g.a === S.P.bpm) : []);
  const cutAt = (id, t) => { const P = S.P; P.clips.slice().forEach((c) => { if (c.r !== id || t <= c.t || t >= c.t + c.l) return; const d = t - c.t; P.clips.push(Object.assign({}, c, { id: uid('l'), t, l: c.l - d, o: (c.o || 0) + d, zs: 1 })); c.l = d; }); };
  R.fastApply = () => { const P = S.P, how = P.fast || {};
    P.clips.forEach((c) => { const m = c.k === 'a' && S.media(c.r); if (m && m.hf) { c.r = m.hf; c.o = Math.round((c.o || 0) / 2); } if (c.zf) { delete c.zf; c.m = false; } });
    P.media = P.media.filter((m) => !m.hf);
    P.clips.filter((c) => c.zs).sort((a, b) => a.t - b.t).forEach((c) => { const p = P.clips.find((x) => x !== c && x.r === c.r && x.tr === c.tr && !x.m === !c.m && x.t + x.l === c.t && (x.o || 0) + x.l === (c.o || 0)); if (p) { p.l += c.l; P.clips.splice(P.clips.indexOf(c), 1); } });
    const Z = fastZones(); for (const id in how) { const m = S.media(id); if (!m || !how[id]) { delete how[id]; continue; } if (!Z.length) continue; Z.forEach((g) => { cutAt(id, g.t0); if (g.t1 < Infinity) cutAt(id, g.t1); }); let q = null; if (how[id] === 'half') { q = Object.assign({}, m, { id: uid('m'), hf: id, bpm: m.bpm * 2, name: m.name + ' ½' }); P.media.push(q); } P.clips.forEach((c) => { if (c.r !== id || !Z.some((g) => c.t >= g.t0 && c.t < g.t1)) return; if (q) { c.r = q.id; c.o = (c.o || 0) * 2; } else if (!c.m) { c.m = true; c.zf = 1; } }); }
    if (!Object.keys(how).length) delete P.fast; };
  R.tempoDone = (l) => { R.fastApply(); S.live(); S.retempo(); S.commit(l || 'tempo', 'clips mixer bpm'); };

  /* ---------- a ready-made hardstyle shape, in blocks of 8 bars ---------- */
  R.tempoShape = (fast) => { const P = S.P, n = Math.max(4, Math.ceil(S.songLen(P, true) / BAR / 8 - 0.01)); R.tempoOpen(fast); const A = n < 8 ? [['s', Math.max(1, Math.round(n * 0.35))], ['u', 1]] : [['s', Math.max(1, Math.round(n * 0.22))], ['u', 1], ['f', Math.max(2, Math.round(n * 0.3))], ['s', Math.max(1, Math.round(n * 0.14))], ['u', 1]]; P.tempo = []; let t = 0; A.forEach(([k, q]) => { P.tempo.push(mk(k, t)); t += q * 8 * BAR; }); P.tempo.push(mk('f', t)); R.tempoDone(); };

  /* ---------- the window ---------- */
  U.openTempo = () => { if (U.wins.tmp) { U.wins.tmp.redraw(true); U.show('tmp'); return; }
    U.win('tmp', { title: ['Slow parts and fast parts', 'Parties lentes et parties rapides'], icon: 'metro', w: 640, h: 600, minW: 320, minH: 300, make: (w, body) => { const root = h('div.plg'); body.append(root);
      let brush = 'f', size = 0, fast = 150, last = 0, lock = false;
      const NM = () => ({ s: T('Slow', 'Lent'), u: T('Climb', 'Accélère'), f: T('Fast', 'Rapide') });
      const isOne = () => !S.P.tempo, slowNow = () => isOne() && near(S.P.bpm, slowOf()), kind = (t) => (isOne() ? (slowNow() ? 's' : 'f') : R.tempoKind(t)), F = () => (slowNow() ? fast : S.P.bpm);
      const go = (label) => { lock = true; try { R.tempoDone(label); } finally { lock = false; } draw(); };
      const setSlow = (v) => { v = clamp(Math.round(v * 100) / 100, 20, 300); const P = S.P, o = slowOf(); if (slowNow()) P.bpm = v; (P.tempo || []).forEach((z) => { if (z.v === o) z.v = v; }); P.slow = v; go('bpm'); };
      const setFast = (v) => { v = clamp(Math.round(v * 100) / 100, 20, 300); if (slowNow()) { fast = v; draw(); return; } S.P.bpm = v; go('bpm'); };
      const num = (k, v, set) => { const ask = () => S.ask(NM()[k] + ' (BPM)', nb(v), (x) => { x = parseFloat(x.replace(',', '.')); if (x) set(x); }); return h('div.tsp', { style: { borderColor: C[k] } }, h('small', NM()[k]), h('button.ib.sm', { 'aria-label': NM()[k] + ' −1', onclick: () => set(v - 1) }, '−'), h('button.tv', { title: T('Click to type', 'Clique pour saisir'), onclick: ask }, nb(v)), h('span.t2', 'BPM'), h('button.ib.sm', { 'aria-label': NM()[k] + ' +1', onclick: () => set(v + 1) }, '+')); };
      /* how loud the voice is in a block, to see where it sings */
      const voice = (a, b) => { const v = R.vox(), pk = v && S.peaks(v.smp), buf = v && S.bufs[v.smp]; if (!pk || !buf || !v.bpm) return null; const n = pk.length / 2, o = []; for (let i = 0; i < 8; i++) { const t = a + (b - a) * (i + 0.5) / 8, c = S.P.clips.find((x) => { const m = x.k === 'a' && S.media(x.r); return m && (m.id === v.id || m.hf === v.id) && t >= x.t && t < x.t + x.l; }); if (!c) { o.push(0); continue; } const m = S.media(c.r), w0 = 60 / 96 / m.bpm / buf.duration, i0 = Math.floor((t - c.t + (c.o || 0)) * w0 * n), i1 = i0 + Math.max(1, Math.floor((b - a) / 8 * w0 * n)); let q = 0; for (let j = Math.max(0, i0); j < i1 && j < n; j++) q = Math.max(q, pk[j * 2 + 1], -pk[j * 2]); o.push(q); } return o; };
      const draw = () => { const P = S.P, L = Math.ceil(S.songLen(P, true) / BAR), N = Math.max(1, Math.ceil(L / size)), nm = NM(), sl = slowOf(), f = F(), vx = R.vox(), M = S.tmap(P), top = root.scrollTop; let mx = 0.02; const cells = Array.from({ length: N }, (_, i) => { const a = i * size * BAR, b = (i + 1) * size * BAR, v = voice(a, b); if (v) mx = Math.max(mx, ...v); return { a, b, v, k: kind((a + b) / 2) }; });
        const els = cells.map((c, i) => h('button.tzb', { 'data-i': String(i), style: { background: C[c.k] }, 'aria-label': T('Bars', 'Mesures') + ' ' + (c.a / BAR + 1) + '-' + Math.min(L, c.b / BAR) + ': ' + nm[c.k], onclick: (e) => { if (e.detail === 0) paint(i, i); } }, h('b', String(c.a / BAR + 1)), h('span.tbv', { 'aria-hidden': 'true' }, (c.v || []).map((x) => h('i', { style: { height: Math.max(6, x / mx * 100) + '%' } }))), h('small', nm[c.k])));
        const paint = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); last = cells[a].a; if (cells.slice(a, b + 1).every((c) => c.k === brush)) return; R.tempoOpen(f); if (a === 0 && b === N - 1) S.P.tempo = brush === 'f' ? [{ t: 0, v: 0 }] : [mk(brush, 0)]; else R.tempoPaint(cells[a].a, b === N - 1 ? 1e6 * BAR : cells[b].b, brush); go(); };
        const grid = h('div.tgrid', { onpointerdown: (e) => { const at = (x, y) => { const q = document.elementFromPoint(x, y), t = q && q.closest && q.closest('.tzb'); return t && els.includes(t) ? els.indexOf(t) : -1; }; const i0 = at(e.clientX, e.clientY); if (i0 < 0 || e.button) return; let j = i0; const show = () => els.forEach((el, k) => { const on = k >= Math.min(i0, j) && k <= Math.max(i0, j); el.style.background = C[on ? brush : cells[k].k]; el.lastChild.textContent = nm[on ? brush : cells[k].k]; }); show(); S.drag(e, (ev) => { const q = at(ev.clientX, ev.clientY); if (q >= 0 && q !== j) { j = q; show(); } }, () => paint(i0, j)); } }, els);
        const snd = P.media.filter((m) => !m.hf && m.bpm && m.mode === 'stretch' && m.rx !== 'fx' && P.clips.some((c) => { const x = S.media(c.r); return c.k === 'a' && x && (x.id === m.id || x.hf === m.id); })), ups = M.segs.some((g) => g.a !== g.b), end = R.tempoKind(1e6 * BAR);
        const okV = vx && vx.bpm && Math.abs(vx.bpm - sl) < 0.05;
        root.replaceChildren(...[h('p.say', T('A song can change speed. Choose a colour, then paint your song with it.', 'Un morceau peut changer de vitesse. Choisis une couleur, puis peins ton morceau avec.')),
          h('div.row', num('s', sl, setSlow), h('b.tar', '→'), num('f', f, setFast), vx && vx.bpm ? (okV ? h('span.tok', '✓ ' + T('Slow = the real speed of the voice', 'Lent = la vraie vitesse de la voix')) : h('button.btn.sm', { onclick: () => setSlow(vx.bpm) }, T('Slow = the voice’s speed', 'Lent = la vitesse de la voix') + ' (' + nb(vx.bpm) + ')')) : null),
          h('div.tbr', [['s', nb(sl) + ' BPM', ['For the breaks', 'Pour les breaks']], ['u', nb(sl) + ' → ' + nb(f), ['Before the drop', 'Avant le drop']], ['f', nb(f) + ' BPM', ['For the drops', 'Pour les drops']]].map(([k, b, d]) => h('button' + (brush === k ? '.on' : ''), { 'aria-pressed': String(brush === k), style: { '--c': C[k] }, onclick: () => { brush = k; draw(); } }, h('i'), h('b', nm[k]), h('span', b), h('small', S.pick(d))))),
          grid,
          h('div.row', h('span.t2', T('One block =', 'Un bloc =')), U.seg([2, 4, 8].map((x) => [x, [x + ' bars', x + ' mesures']]), size, (v) => { size = v; draw(); }), h('span.t2', T('Length of the song:', 'Durée du morceau :') + ' ' + S.time(M.sec(L * BAR)))),
          h('div.row', h('button.btn', { onclick: () => { lock = true; try { R.tempoShape(f); } finally { lock = false; } draw(); S.toast(T('Slow break, climb, fast drop: twice. Now move the colours where you want.', 'Break lent, accélération, drop rapide : deux fois. Maintenant, déplace les couleurs où tu veux.'), { t: T('Undo', 'Annuler'), f: S.undo }); } }, T('Do it for me: break, climb, drop', 'Le faire pour moi : break, accélération, drop')), P.tempo ? h('button.btn.ghost', { onclick: () => { P.bpm = P.bpm0 || P.bpm; delete P.tempo; delete P.slow; delete P.bpm0; delete P.fast; go(); } }, T('One speed again', 'Une seule vitesse')) : null),
          ups && end === 'u' ? h('p.say', T('The song ends while it climbs: paint a fast block after the climb, so it has somewhere to go.', 'Le morceau se termine en pleine accélération : peins un bloc rapide après, pour qu’elle arrive quelque part.')) : null,
          fastZones().length && !M.flat && snd.length ? h('div.now', { style: 'margin:0' }, h('b', T('In the fast parts, what does each sound do?', 'Dans les parties rapides, que fait chaque son ?')), h('p', T(`Faster = the voice says its words ${S.num(f / sl, 1)} times quicker. Half = it sings on ${nb(f / 2)}, which is half of ${nb(f)}: calmer, and still on the beat, but it gets through fewer words. Silent = room for your kick and your melody.`, `Plus vite = la voix dit ses mots ${S.num(f / sl, 1)} fois plus vite. Moitié = elle chante à ${nb(f / 2)}, la moitié de ${nb(f)} : plus calme et toujours sur le temps, mais elle dit moins de mots. Silence = de la place pour ton kick et ta mélodie.`)),
            snd.map((m) => h('div.tsn', h('span', h('i.dot', { style: { background: m.color } }), m.name), U.seg([['', [`Faster ×${S.num(P.bpm / m.bpm, 1)}`, `Plus vite ×${S.num(P.bpm / m.bpm, 1)}`]], ['half', [`Half ×${S.num(P.bpm / m.bpm / 2, 1)}`, `Moitié ×${S.num(P.bpm / m.bpm / 2, 1)}`]], ['mute', ['Silent', 'Silence']]], (P.fast || {})[m.id] || '', (v) => { P.fast = Object.assign({}, P.fast || {}, { [m.id]: v }); go(); })))) : null,
          h('div.row.pgo', h('button.btn.main', { onclick: () => R.hear(last) }, S.icon('play', 14), T('Listen from bar', 'Écouter dès la mesure') + ' ' + (last / BAR + 1)), ups ? h('button.btn', { onclick: () => { const g = S.tmap(S.P).segs.find((x) => x.a !== x.b); last = Math.max(0, g.t0 - 2 * BAR); draw(); R.hear(last); } }, T('Listen to the climb', 'Écouter l’accélération')) : null)].filter(Boolean)); root.scrollTop = top; };
      w.redraw = (first) => { if (lock) return; if (first) { size = S.songLen(S.P, true) / BAR > 128 ? 8 : 4; last = 0; brush = slowNow() || !isOne() ? 'f' : 's'; } draw(); }; w.redraw(true); } }); U.show('tmp'); };
  let tm = 0; const again = (first) => { clearTimeout(tm); tm = setTimeout(() => { const w = U.wins.tmp; if (w && w.redraw && U.isOpen('tmp')) w.redraw(first); }, 60); };
  S.on('load', (x) => again(x !== 'undo')); S.on('project', () => again(false)); S.on('bpm', () => again(false)); S.on('sample', () => again(false));

  /* a voice pushed far from its speed: say once that it can stay slow in the breaks */
  const told = new Set(); let tt = 0;
  S.on('bpm', () => { clearTimeout(tt); tt = setTimeout(() => { const P = S.P, v = R.vox(); if (!v || P.tempo || !v.bpm || v.mode !== 'stretch' || told.has(P.id) || P.bpm / v.bpm < 1.25) return; told.add(P.id); S.toast(T(`The voice now runs ${S.num(P.bpm / v.bpm, 1)} times faster. Keep it at ${nb(v.bpm)} in the breaks?`, `La voix va maintenant ${S.num(P.bpm / v.bpm, 1)} fois plus vite. La garder à ${nb(v.bpm)} dans les breaks ?`), { t: T('Choose the slow parts', 'Choisir les parties lentes'), f: () => U.openTempo() }); }, 900); });
})();
