/* 22 Studio · dsp.js
 * Audio analysis, stem split and time-stretch. Plain functions, no DOM and no Web Audio, so the same file
 * runs in the page and in a Web Worker (see the message handler at the end). No server, no AI model.
 */
// ---------- Uploaded audio: analysis, stem split and time-stretch. Everything runs in the browser: no server, no AI model. ----------
function fftIP(re, im) { const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
    for (let i = 0; i < n; i += len) { let cr = 1, ci = 0;
      for (let k = 0; k < h; k++) { const p = i + k, q = p + h, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr; } } } }
const HANN = {};
const hann = (n) => HANN[n] || (HANN[n] = Float32Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)));
function monoOf(buf, s0, n) { const o = new Float32Array(n), ch = buf.numberOfChannels;
  for (let k = 0; k < ch; k++) { const d = buf.getChannelData(k); for (let i = 0; i < n; i++) { const j = s0 + i; if (j >= 0 && j < d.length) o[i] += d[j] / ch; } } return o; }
// Onset strength: how much the spectrum grows from one 11 ms frame to the next (spectral flux), full band and below 150 Hz.
function onsetEnv(buf) { const sr = buf.sampleRate, N = 1024, hop = 512, len = Math.min(buf.length, Math.floor(sr * 120)), x = monoOf(buf, 0, len), w = hann(N), nf = Math.max(0, Math.floor((len - N) / hop));
  const env = new Float32Array(nf), low = new Float32Array(nf), re = new Float32Array(N), im = new Float32Array(N), prev = new Float32Array(N / 2), lb = Math.max(2, Math.round(150 / sr * N));
  for (let f = 0; f < nf; f++) { const o = f * hop; for (let i = 0; i < N; i++) { re[i] = x[o + i] * w[i]; im[i] = 0; } fftIP(re, im); let fl = 0, ll = 0;
    for (let k = 1; k < N / 2; k++) { const m = Math.log(1 + 100 * Math.sqrt(re[k] * re[k] + im[k] * im[k])), d = m - prev[k]; if (d > 0) { fl += d; if (k <= lb) ll += d; } prev[k] = m; }
    env[f] = fl; low[f] = ll; }
  const hp = (e) => { const W = Math.max(1, Math.round(0.4 * sr / hop)), o = new Float32Array(e.length); let acc = 0; for (let i = 0; i < e.length; i++) { acc += e[i]; if (i >= W) acc -= e[i - W]; o[i] = Math.max(0, e[i] - acc / Math.min(i + 1, W)); } return o; };
  return { env: hp(env), low: hp(low), fps: sr / hop, t0: (N / 2 - hop / 2) / sr }; }
// Tempo: autocorrelation of the onsets (weighted towards 120 BPM), refined by a comb over the whole file; downbeat = strongest low-end beat.
function detectTempo(buf) { const O = onsetEnv(buf), e = O.env, fps = O.fps, n = e.length; if (n < fps * 4) return null;
  let best = 0, bestL = 0;
  for (let L = Math.floor(fps * 60 / 200); L <= Math.ceil(fps * 60 / 60); L++) { let a = 0; for (let i = 0; i + L < n; i++) a += e[i] * e[i + L]; a /= (n - L);
    const wgt = Math.exp(-0.5 * Math.pow(Math.log2(60 * fps / L / 120), 2)); if (a * wgt > best) { best = a * wgt; bestL = L; } }
  if (!bestL) return null;
  const at = (t) => { const i = Math.floor(t), f = t - i; return i >= 0 && i + 1 < n ? e[i] * (1 - f) + e[i + 1] * f : 0; }, comb = (b, p) => { const P = 60 * fps / b; let sum = 0, k = 0; for (let t = p; t < n - 1; t += P) { sum += at(t); k++; } return k ? sum / k : 0; };
  const b0 = 60 * fps / bestL; let top = -1, bpm = b0, ph = 0;
  for (let b = b0 * 0.97; b <= b0 * 1.03; b += 0.05) { const P = 60 * fps / b; for (let p = 0; p < P; p += 1) { const v = comb(b, p); if (v > top) { top = v; bpm = b; ph = p; } } }
  if (Math.abs(bpm - Math.round(bpm)) < 0.15) bpm = Math.round(bpm);
  for (let p = ph - 1; p <= ph + 1; p += 0.125) { const v = comb(bpm, p); if (v > top) { top = v; ph = p; } }
  // Hi-hats on the off-beat can win the comb; the beat is where the low end (kick) hits, so test the half-beat shift.
  { const Pq = 60 * fps / bpm, lowAt = (p) => { let s2 = 0; for (let t = p; t < n - 1; t += Pq) s2 += O.low[Math.round(t)] || 0; return s2; }, alt = (ph + Pq / 2) % Pq;
    if (lowAt(alt) > 1.15 * lowAt(ph)) ph = alt; }
  // Downbeat: which of the 4 beat positions gets the most low-end hits (kick) and the most chord changes.
  const P = 60 * fps / bpm, beat = 60 / bpm, sr = buf.sampleRate, nb = Math.floor((n - ph) / P), lowS = [0, 0, 0, 0], novS = [0, 0, 0, 0], M = 8192, w = hann(M), re = new Float32Array(M), im = new Float32Array(M);
  const pcs = new Int8Array(M / 2); for (let k = 1; k < M / 2; k++) pcs[k] = ((Math.round(12 * Math.log2(k * sr / M / 261.63)) % 12) + 12) % 12;
  const k0 = Math.ceil(60 / sr * M), k1 = Math.floor(2000 / sr * M), x = monoOf(buf, 0, Math.min(buf.length, Math.floor(sr * 120))), CH = [], LO = [], kb0 = Math.floor(35 / sr * M), kb1 = Math.ceil(260 / sr * M), bnovS = [0, 0, 0, 0];
  for (let b = 0; b < nb && b < 400; b++) { const t = ph + b * P, i = Math.round(t); lowS[b % 4] += O.low[i] || 0;
    const c0 = Math.round(((t / fps) + O.t0 + beat / 2) * sr - M / 2), cc = new Float64Array(12); for (let j = 0; j < M; j++) { const v = c0 + j >= 0 && c0 + j < x.length ? x[c0 + j] : 0; re[j] = v * w[j]; im[j] = 0; } fftIP(re, im);
    for (let k = k0; k <= k1; k++) cc[pcs[k]] += Math.sqrt(re[k] * re[k] + im[k] * im[k]);
    const nm = Math.sqrt(cc.reduce((a, v) => a + v * v, 0)) || 1; for (let j = 0; j < 12; j++) cc[j] /= nm;
    CH.push(cc); const lo = new Float64Array(kb1 - kb0 + 1); for (let k = kb0; k <= kb1; k++) lo[k - kb0] = Math.sqrt(re[k] * re[k] + im[k] * im[k]); LO.push(lo); }
  // chord change = chroma of the 2 beats before vs the 2 beats after (a melody moving on every beat cancels out)
  for (let b = 2; b + 1 < CH.length; b++) { const A = new Float64Array(12), Bv = new Float64Array(12); let d = 0, na = 0, nv = 0;
    for (let j = 0; j < 12; j++) { A[j] = CH[b - 2][j] + CH[b - 1][j]; Bv[j] = CH[b][j] + CH[b + 1][j]; d += A[j] * Bv[j]; na += A[j] * A[j]; nv += Bv[j] * Bv[j]; }
    novS[b % 4] += 1 - d / (Math.sqrt(na * nv) || 1);
    // the bass line usually moves with the chords: compare its spectrum the same way
    let e = 0, ea = 0, eb = 0; for (let j = 0; j < LO[b].length; j++) { const a2 = LO[b - 2][j] + LO[b - 1][j], b2 = LO[b][j] + LO[b + 1][j]; e += a2 * b2; ea += a2 * a2; eb += b2 * b2; }
    bnovS[b % 4] += 1 - e / (Math.sqrt(ea * eb) || 1); }
  const ml = Math.max.apply(null, lowS) || 1, mn = Math.max.apply(null, novS) || 1, mb = Math.max.apply(null, bnovS) || 1; let bb = 0, bv = -1;
  for (let b = 0; b < 4; b++) { const v = lowS[b] / ml + novS[b] / mn + 1.5 * bnovS[b] / mb; if (v > bv) { bv = v; bb = b; } }
  let beat0 = (ph + bb * P) / fps + O.t0; while (beat0 >= 4 * beat) beat0 -= 4 * beat;
  return { bpm, beat0 }; }
// Key: chroma from spectral peaks, matched against the Krumhansl–Kessler major and minor profiles.
const KK = { major: [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], minor: [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17] };
function chroma(x, sr, fmin, fmax, maxFrames) { const N = 8192, w = hann(N), re = new Float32Array(N), im = new Float32Array(N), c = Array(12).fill(0), mg = new Float32Array(N / 2 + 1);
  const nf = Math.max(1, Math.floor((x.length - N) / (N / 2)) + 1), step = Math.max(1, Math.ceil(nf / maxFrames)), k0 = Math.max(2, Math.floor(fmin / sr * N)), k1 = Math.min(N / 2 - 2, Math.ceil(fmax / sr * N)), pcs = new Int8Array(N / 2);
  for (let k = k0; k <= k1; k++) pcs[k] = ((Math.round(12 * Math.log2(k * sr / N / 261.63)) % 12) + 12) % 12;
  for (let f = 0; f < nf; f += step) { const o = f * N / 2; for (let i = 0; i < N; i++) { const v = o + i < x.length ? x[o + i] : 0; re[i] = v * w[i]; im[i] = 0; } fftIP(re, im); let mx = 0;
    for (let k = k0 - 1; k <= k1 + 1; k++) { mg[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]); if (mg[k] > mx) mx = mg[k]; }
    if (mx < 1e-4) continue;
    for (let k = k0; k <= k1; k++) if (mg[k] > mg[k - 1] && mg[k] >= mg[k + 1] && mg[k] > mx * 0.05) c[pcs[k]] += Math.sqrt(mg[k] / mx); }
  return c; }
const pearson = (a, b) => { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let num = 0, da = 0, db = 0; for (let i = 0; i < n; i++) { num += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? num / Math.sqrt(da * db) : 0; };
function detectKey(x, sr) { const c = chroma(x, sr, 80, 2000, 80); let best = -2, pc = 0, mode = 'minor';
  ['major', 'minor'].forEach((m) => { for (let t = 0; t < 12; t++) { const r = pearson(c, KK[m].map((_, i) => KK[m][(i - t + 12) % 12])); if (r > best) { best = r; pc = t; mode = m; } } });
  return { pc, mode, conf: best }; }
// Running median over a strided sequence (window 2·h + 1, edges clamped).
function medRun(src, out, start, stride, count, h, win) { let n = 0; const get = (i) => src[start + Math.min(count - 1, Math.max(0, i)) * stride];
  const ins = (v) => { let i = n++; while (i > 0 && win[i - 1] > v) { win[i] = win[i - 1]; i--; } win[i] = v; };
  const del = (v) => { let i = 0; while (i < n - 1 && win[i] !== v) i++; for (; i < n - 1; i++) win[i] = win[i + 1]; n--; };
  for (let d = -h; d <= h; d++) ins(get(d));
  for (let i = 0; i < count; i++) { out[start + i * stride] = win[h]; del(get(i - h)); ins(get(i + h + 1)); } }
// Stem split by harmonic/percussive separation (median filtering, Fitzgerald 2010) plus a centre-panned mask for the vocal band.
// It is a classic DSP estimate, not AI: expect some bleed. The four stems always add up to the original exactly.
function splitStems(buf, s0, len, withVox) { const sr = buf.sampleRate, N = 2048, hop = 512, H = N / 2 + 1, w = hann(N), pad = N, tot = len + 2 * pad, nf = Math.floor((tot - N) / hop) + 1;
  const c0 = buf.getChannelData(0), c1 = buf.getChannelData(buf.numberOfChannels > 1 ? 1 : 0), XL = new Float32Array(nf * H * 2), XR = new Float32Array(nf * H * 2), re = new Float32Array(N), im = new Float32Array(N);
  for (let f = 0; f < nf; f++) { const o = s0 - pad + f * hop;
    for (let i = 0; i < N; i++) { const j = o + i, ok = j >= 0 && j < buf.length; re[i] = ok ? c0[j] * w[i] : 0; im[i] = ok ? c1[j] * w[i] : 0; }
    fftIP(re, im);
    for (let k = 0; k < H; k++) { const a = re[k], b = im[k], m = (N - k) % N, c = re[m], d = im[m], q = (f * H + k) * 2; XL[q] = (a + c) / 2; XL[q + 1] = (b - d) / 2; XR[q] = (b + d) / 2; XR[q + 1] = (c - a) / 2; } }
  const M = new Float32Array(nf * H), Hm = new Float32Array(nf * H), Pm = new Float32Array(nf * H), win = new Float32Array(32);
  for (let i = 0; i < nf * H; i++) { const q = i * 2; M[i] = (Math.sqrt(XL[q] * XL[q] + XL[q + 1] * XL[q + 1]) + Math.sqrt(XR[q] * XR[q] + XR[q + 1] * XR[q + 1])) / 2; }
  for (let k = 0; k < H; k++) medRun(M, Hm, k, H, nf, 8, win);
  for (let f = 0; f < nf; f++) medRun(M, Pm, f * H, 1, H, 8, win);
  const out = { vox: [new Float32Array(tot), new Float32Array(tot)], drums: [new Float32Array(tot), new Float32Array(tot)], bass: [new Float32Array(tot), new Float32Array(tot)] }, norm = new Float32Array(tot);
  const gv = new Float32Array(H), gd = new Float32Array(H), gb = new Float32Array(H), bw = new Float32Array(H), lw = new Float32Array(H);
  for (let k = 0; k < H; k++) { const fk = k * sr / N; lw[k] = fk <= 120 ? 1 : fk >= 200 ? 0 : (200 - fk) / 80; bw[k] = fk < 180 ? 0 : fk < 260 ? (fk - 180) / 80 : fk < 7000 ? 1 : fk < 9000 ? (9000 - fk) / 2000 : 0; }
  const stems = [['vox', gv], ['drums', gd], ['bass', gb]];
  for (let f = 0; f < nf; f++) { const o = f * hop;
    for (let k = 0; k < H; k++) { const i = f * H + k, q = i * 2, h2 = Hm[i] * Hm[i], p2 = Pm[i] * Pm[i], mh = h2 / (h2 + p2 + 1e-12);
      const lr = XL[q] * XR[q] + XL[q + 1] * XR[q + 1], den = XL[q] * XL[q] + XL[q + 1] * XL[q + 1] + XR[q] * XR[q] + XR[q + 1] * XR[q + 1], psi = den > 1e-12 ? 2 * lr / den : 0, cw = Math.min(1, Math.max(0, (psi - 0.7) / 0.3));
      gd[k] = 1 - mh; gb[k] = mh * lw[k]; gv[k] = withVox ? mh * (1 - lw[k]) * bw[k] * cw : 0; }
    for (const [name, g] of stems) { if (name === 'vox' && !withVox) continue;
      for (let k = 0; k <= N / 2; k++) { const q = (f * H + k) * 2, lr2 = XL[q] * g[k], li = XL[q + 1] * g[k], rr = XR[q] * g[k], ri = XR[q + 1] * g[k]; re[k] = lr2 - ri; im[k] = -(li + rr); }
      for (let k = N / 2 + 1; k < N; k++) { const m = N - k, q = (f * H + m) * 2, lr2 = XL[q] * g[m], li = XL[q + 1] * g[m], rr = XR[q] * g[m], ri = XR[q + 1] * g[m]; re[k] = lr2 + ri; im[k] = -(rr - li); }
      fftIP(re, im); const L0 = out[name][0], R0 = out[name][1];
      for (let i = 0; i < N; i++) { L0[o + i] += re[i] / N * w[i]; R0[o + i] -= im[i] / N * w[i]; } }
    for (let i = 0; i < N; i++) norm[o + i] += w[i] * w[i]; }
  const res = {}, crop = (a) => { const r = new Float32Array(len); for (let i = 0; i < len; i++) { const nv = norm[pad + i]; r[i] = nv > 1e-6 ? a[pad + i] / nv : 0; } return r; };
  ['vox', 'drums', 'bass'].forEach((p) => { res[p] = withVox || p !== 'vox' ? out[p].map(crop) : null; });
  res.music = [c0, c1].map((d, ch) => { const r = new Float32Array(len); for (let i = 0; i < len; i++) { const j = s0 + i; r[i] = (j >= 0 && j < d.length ? d[j] : 0) - res.drums[ch][i] - res.bass[ch][i] - (res.vox ? res.vox[ch][i] : 0); } return r; });
  return res; }
// Time-stretch without changing the pitch: WSOLA (Verhelst & Roelands 1993), 40 ms frames, 12 ms search, decimated correlation.
// Hits (drums, consonants) are locked: every frame that covers a hit copies it 1:1 at its exact time, and no other frame repeats it. Only what lies between the hits is stretched.
function hitsOf(mono, sr) { const H = Math.round(sr * 0.003), n = Math.floor(mono.length / H), A = new Float32Array(n), out = []; let pk = 0; for (let i = 0; i < n; i++) { let q = 0; for (let j = i * H; j < (i + 1) * H; j++) { const d = mono[j] - (j ? mono[j - 1] * 0.9 : 0); q += d * d; } A[i] = Math.sqrt(q / H); pk = Math.max(pk, A[i]); }
  let last = -99; for (let i = 0; i < n; i++) { let m = 0; for (let j = Math.max(0, i - 10); j < i; j++) m += A[j]; m /= 10; if (A[i] < pk * 0.03 || A[i] < m * 2.6 || i - last < 16) continue; const nx = i + 1 < n && A[i + 1] > A[i] * 2 ? i + 1 : i; last = nx; const a = nx * H; let top = 0; for (let j = a; j < a + H; j++) top = Math.max(top, Math.abs(mono[j])); let b = a; while (b < a + H && Math.abs(mono[b]) < top * 0.2) b++; out.push(b); } return out; }
function wsola(chs, F, sr, pos, outN) { const len = chs[0].length, outLen = pos ? outN : Math.round(len * F), N = Math.round(sr * 0.02) * 2, Hs = N / 2, tol = Math.round(sr * 0.012), g = Math.round(sr * 0.002);
  const w = Float32Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)), mono = new Float32Array(len);
  chs.forEach((d) => { for (let i = 0; i < len; i++) mono[i] += d[i] / chs.length; });
  // the middle of a frame, not its start, sits at the right time: otherwise everything comes late
  const K = Math.ceil(outLen / Hs), cin = new Float64Array(K + 1); for (let k = 0; k <= K; k++) cin[k] = pos ? pos[Math.min(k, pos.length - 1)] + Hs : (k * Hs + Hs) / F;
  const hits = hitsOf(mono, sr), ho = []; { let k = 0; for (const x of hits) { while (k < K - 1 && cin[k + 1] <= x) k++; const d = (cin[k + 1] - cin[k]) || 1; ho.push(x < cin[0] && !pos ? x * F : (k + (x - cin[k]) / d) * Hs + Hs); } }
  const out = chs.map(() => new Float32Array(outLen + N)), norm = new Float32Array(outLen + N); let prev = 0, h = 0;
  for (let k = 0; k < K; k++) { const op = k * Hs, nom = k || pos ? Math.round(cin[k] - Hs) : 0; let ip = Math.max(0, Math.min(len - N, nom)); while (h < ho.length && ho[h] < op) h++;
    let lk = -1; for (let q = h; q < ho.length && ho[q] < op + N; q++) if (lk < 0 || Math.abs(ho[q] - op - Hs) < Math.abs(ho[lk] - op - Hs)) lk = q;
    // unless it speeds up a lot, the 35 ms after a hit are copied as they are too, so a clap or a flam keeps its shape
    if (lk < 0 && h > 0 && cin[k + 1] - cin[k] < Hs * 1.35 && op < ho[h - 1] + sr * 0.035 && (h >= hits.length || hits[h - 1] + op - ho[h - 1] + N < hits[h] - g)) lk = h - 1;
    if (lk >= 0) ip = Math.round(hits[lk] - (ho[lk] - op));
    else if (k > 0 && len > N) { const nat = prev + Hs, up = h < ho.length ? hits[h] - N - g : len, dn = h > 0 ? hits[h - 1] + g : 0, c0 = Math.max(dn, Math.min(up, nom)), lo = Math.max(0, dn, c0 - tol), hi = Math.min(len - N, up, c0 + tol); ip = Math.max(0, Math.min(len - N, c0));
      if (hi >= lo && nat >= 0 && nat + N <= len) { let best = -Infinity, bi = ip; // a match far from the right time must be clearly better to win; in silence the right time wins
        const near = (c, x) => x - Math.abs(x) * 0.2 * Math.abs(c - c0) / tol - Math.abs(c - c0) * 1e-9;
        for (let c = lo; c <= hi; c += 4) { let x = 0; for (let i = 0; i < N; i += 8) x += mono[c + i] * mono[nat + i]; x = near(c, x); if (x > best) { best = x; bi = c; } }
        const b0 = bi, l2 = Math.max(lo, b0 - 3); for (let c = l2; c <= Math.min(hi, b0 + 3); c++) { let x = 0; for (let i = 0; i < N; i += 2) x += mono[c + i] * mono[nat + i]; x = near(c, x); if (c === l2 || x > best) { best = x; bi = c; } }
        ip = bi; } }
    const i0 = Math.max(0, -ip); for (let ch = 0; ch < chs.length; ch++) { const d = chs[ch], o = out[ch]; for (let i = i0; i < N && ip + i < len; i++) o[op + i] += d[ip + i] * w[i]; }
    for (let i = 0; i < N; i++) norm[op + i] += w[i];
    prev = ip; }
  return out.map((o) => { const r = new Float32Array(outLen); for (let i = 0; i < outLen; i++) r[i] = norm[i] > 1e-6 ? o[i] / norm[i] : o[i]; return r; }); }
const fakeBuf = (chs, sr) => ({ numberOfChannels: chs.length, length: chs[0].length, sampleRate: sr, duration: chs[0].length / sr, getChannelData: (k) => chs[k] });
// Tempo, first downbeat and key of a whole file.
function analyse(chs, sr) { const b = fakeBuf(chs, sr), n = chs[0].length, r = { dur: n / sr, bpm: 0, beat0: 0, key: 0, mode: 'minor', conf: 0 };
  if (n / sr < 3) return r;
  const t = detectTempo(b); if (t) { r.bpm = Math.round(t.bpm * 100) / 100; r.beat0 = t.beat0; }
  const len = Math.min(n, sr * 60), s0 = Math.max(0, Math.floor((n - len) / 2)), k = detectKey(monoOf(b, s0, len), sr); r.key = k.pc; r.mode = k.mode; r.conf = k.conf;
  return r; }
// Whole-song stem split in 12 s blocks with a 0.25 s crossfade, so memory stays flat.
function splitLong(chs, sr, prog) { const n = chs[0].length, st = chs.length > 1, b = fakeBuf(chs, sr), B = sr * 12, X = Math.round(sr * 0.25), out = {};
  ['vox', 'drums', 'bass', 'music'].forEach((p) => { out[p] = [new Float32Array(n), new Float32Array(n)]; });
  for (let s = 0; s < n; s += B) { const a = Math.max(0, s - X), e = Math.min(n, s + B), r = splitStems(b, a, e - a, true);
    for (const p in out) for (let c = 0; c < 2; c++) { const d = out[p][c], q = r[p][c]; for (let i = 0; i < q.length; i++) { const j = a + i; if (j < s) { const f = (j - a) / (s - a); d[j] = d[j] * (1 - f) + q[i] * f; } else d[j] = q[i]; } }
    if (prog) prog(Math.min(1, e / n)); }
  return out; }
function encodeWav(chs, sr, bits) { const n = chs[0].length, c = chs.length, by = bits / 8, ab = new ArrayBuffer(44 + n * c * by), v = new DataView(ab), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * c * by, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, c, true); v.setUint32(24, sr, true); v.setUint32(28, sr * c * by, true); v.setUint16(32, c * by, true); v.setUint16(34, bits, true); w(36, 'data'); v.setUint32(40, n * c * by, true);
  let o = 44; for (let i = 0; i < n; i++) for (let k = 0; k < c; k++) { const x = Math.max(-1, Math.min(1, chs[k][i]));
    if (bits === 24) { const q = Math.round(x * 8388607); v.setUint8(o, q & 255); v.setUint8(o + 1, (q >> 8) & 255); v.setUint8(o + 2, (q >> 16) & 255); o += 3; } else { v.setInt16(o, Math.round(x * 32767 + (Math.random() - Math.random()) * 0.5), true); o += 2; } }
  return ab; }
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) self.onmessage = (ev) => { const m = ev.data; let res, tr = [];
  try {
    if (m.op === 'analyse') res = analyse(m.chs, m.sr);
    else if (m.op === 'wsola') { res = wsola(m.chs, m.F, m.sr, m.pos, m.outN); tr = res.map((x) => x.buffer); }
    else if (m.op === 'split') { res = splitLong(m.chs, m.sr, (p) => self.postMessage({ id: m.id, prog: p })); for (const k in res) res[k].forEach((x) => tr.push(x.buffer)); }
    self.postMessage({ id: m.id, res }, tr);
  } catch (e) { self.postMessage({ id: m.id, err: String(e && e.message || e) }); } };
