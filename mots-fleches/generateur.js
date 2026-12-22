// Générateur de grilles de mots fléchés.
// La grille fait R lignes × C colonnes. La ligne 0 et la colonne 0 ne portent que des
// cases définitions ; les lettres vont dans la zone [1..R-1] × [1..C-1].
// Toute suite de 2 lettres ou plus, en ligne ou en colonne, est un mot du dictionnaire,
// et sa définition est dans la case juste avant (à gauche → ou au-dessus ↓).
(function (G) {
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => {
      s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  // pool : [{w, d, ia}] — avoid : Set de mots récents à éviter
  function attempt(pool, dict, byLetter, R, C, avoid, rnd) {
    const g = new Array(R * C).fill('');
    const used = new Set();
    const inA = (r, c) => r >= 1 && c >= 1 && r < R && c < C;
    const get = (r, c) => (inA(r, c) ? g[r * C + c] : '');

    function runStr(r, c, dr, dc, ch) {
      let r0 = r, c0 = c;
      while (get(r0 - dr, c0 - dc)) { r0 -= dr; c0 -= dc; }
      let s = '', rr = r0, cc = c0;
      while (inA(rr, cc) && (g[rr * C + cc] || (rr === r && cc === c))) {
        s += rr === r && cc === c ? ch : g[rr * C + cc];
        rr += dr; cc += dc;
      }
      return s;
    }

    function check(p, r, c, h, free) {
      const w = p.w, L = w.length, dr = h ? 0 : 1, dc = h ? 1 : 0;
      const er = r + dr * (L - 1), ec = c + dc * (L - 1);
      if (!inA(r, c) || !inA(er, ec)) return null;
      if (get(r - dr, c - dc) || get(er + dr, ec + dc)) return null;
      let cross = 0, perp = 0;
      const news = [];
      for (let i = 0; i < L; i++) {
        const rr = r + dr * i, cc = c + dc * i, ch = g[rr * C + cc];
        if (ch) {
          if (ch !== w[i]) return null;
          cross++;
        } else {
          const s = runStr(rr, cc, dc, dr, w[i]);
          if (s.length > 1) {
            if (!dict.has(s) || used.has(s) || s === w || news.includes(s)) return null;
            news.push(s); perp++;
          }
        }
      }
      if (cross === L) return null;
      if (free ? cross !== 0 : cross === 0) return null;
      return { cross, perp };
    }

    function place(w, r, c, h) {
      for (let i = 0; i < w.length; i++) g[(r + (h ? 0 : i)) * C + c + (h ? i : 0)] = w[i];
      used.clear();
      for (const x of runs()) used.add(x.w);
    }

    function runs() {
      const out = [];
      for (let r = 1; r < R; r++) {
        let c = 1;
        while (c < C) {
          if (!g[r * C + c]) { c++; continue; }
          const s = c; let w = '';
          while (c < C && g[r * C + c]) w += g[r * C + c++];
          if (w.length > 1) out.push({ w, r, c: s, h: true });
        }
      }
      for (let c = 1; c < C; c++) {
        let r = 1;
        while (r < R) {
          if (!g[r * C + c]) { r++; continue; }
          const s = r; let w = '';
          while (r < R && g[r * C + c]) w += g[r++ * C + c];
          if (w.length > 1) out.push({ w, r: s, c, h: false });
        }
      }
      return out;
    }

    const runLen = (r, c, h) => (h ? (get(r, c - 1) || get(r, c + 1)) : (get(r - 1, c) || get(r + 1, c))) ? 2 : 1;
    const maxL = Math.max(R, C) - 1;

    // Premier mot : un long mot de Claude, posé au hasard
    const seeds = pool.filter(p => p.ia && p.w.length >= Math.min(5, maxL - 1) && !avoid.has(p.w));
    const seedList = seeds.length ? seeds : pool.filter(p => p.w.length >= 4);
    for (let k = 0; k < 40; k++) {
      const p = seedList[Math.floor(rnd() * seedList.length)];
      const h = rnd() < (C >= R ? 0.6 : 0.4);
      const span = h ? C - 1 : R - 1, other = h ? R - 1 : C - 1;
      if (p.w.length > span) continue;
      const a = 1 + Math.floor(rnd() * (span - p.w.length + 1));
      const b = 1 + Math.floor(rnd() * other);
      const r = h ? b : a, c = h ? a : b;
      if (check(p, r, c, h, true)) { place(p.w, r, c, h); break; }
    }

    let free = 0;
    for (let guard = 0; guard < 400; guard++) {
      const cands = [];
      for (let idx = 0; idx < g.length; idx++) {
        const ch = g[idx];
        if (!ch) continue;
        const r = Math.floor(idx / C), c = idx % C;
        for (const h of [true, false]) {
          if (runLen(r, c, h) > 1) continue;
          const list = byLetter[ch];
          if (!list) continue;
          for (const [pi, i] of list) {
            const p = pool[pi];
            if (used.has(p.w)) continue;
            const r0 = h ? r : r - i, c0 = h ? c - i : c;
            const k = check(p, r0, c0, h, false);
            if (!k) continue;
            const sc = k.cross * 5 + k.perp * 7 + p.w.length * 0.9 + (p.ia ? 5 : 0)
              - (avoid.has(p.w) ? 9 : 0) + rnd() * 5;
            cands.push({ p, r: r0, c: c0, h, sc });
          }
        }
      }
      if (!cands.length) {
        // Plus de croisement possible : on tente un mot isolé dans un coin vide
        if (free >= 3) break;
        let ok = false;
        const fresh = pool.filter(p => !used.has(p.w) && p.w.length >= 3);
        for (let k = 0; k < 120 && fresh.length; k++) {
          const p = fresh[Math.floor(rnd() * fresh.length)];
          const h = rnd() < 0.5;
          const r = 1 + Math.floor(rnd() * (R - 1)), c = 1 + Math.floor(rnd() * (C - 1));
          if (check(p, r, c, h, true)) { place(p.w, r, c, h); ok = true; break; }
        }
        free++;
        if (!ok) break;
        continue;
      }
      cands.sort((a, b) => b.sc - a.sc);
      const top = cands.slice(0, 4);
      const pick = top[Math.floor(rnd() * rnd() * top.length)];
      place(pick.p.w, pick.r, pick.c, pick.h);
    }

    const words = runs();
    let letters = 0;
    for (const ch of g) if (ch) letters++;
    const clueCells = new Set(words.map(x => (x.h ? x.r * C + x.c - 1 : (x.r - 1) * C + x.c)));
    const dead = R * C - letters - clueCells.size;
    const area = (R - 1) * (C - 1);
    const ia = words.filter(x => dict.get(x.w).ia).length;
    const stale = words.filter(x => avoid.has(x.w)).length;
    const score = (letters / area) * 100 - dead * 0.7 + ia * 0.6 - stale * 1.5;
    return { g, words, score, letters, dead };
  }

  function generate(pool, R, C, opts, done) {
    const dict = new Map();
    for (const p of pool) if (!dict.has(p.w)) dict.set(p.w, p);
    const list = [...dict.values()];
    const byLetter = {};
    list.forEach((p, pi) => { for (let i = 0; i < p.w.length; i++) (byLetter[p.w[i]] ||= []).push([pi, i]); });
    const avoid = opts.avoid || new Set();
    const rnd = rng(opts.seed || Date.now());
    const budget = opts.budget || 1200;
    const t0 = Date.now();
    let best = null, n = 0;
    const sync = !done;
    function step() {
      const t1 = Date.now();
      while (Date.now() - t1 < 60) {
        const res = attempt(list, dict, byLetter, R, C, avoid, rnd);
        n++;
        if (!best || res.score > best.score) best = res;
        if (Date.now() - t0 > budget && n >= 4) {
          best.words.forEach(x => { x.d = dict.get(x.w).d; });
          best.tries = n;
          return sync ? best : done(best);
        }
        opts.progress?.(Math.min(1, (Date.now() - t0) / budget));
      }
      if (sync) return step();
      setTimeout(step, 0);
    }
    return step();
  }

  G.MFGen = { generate, rng };
})(typeof window !== 'undefined' ? window : globalThis);
