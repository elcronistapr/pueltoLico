{
  const $ = s => document.querySelector(s), svg = $('#map'), panel = $('#panel');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const C = Math.cos(18.22 * Math.PI / 180), xy = ll => [(ll[0] + 67.3) * C * 1000, (18.53 - ll[1]) * 1000];
  const COL = { A: 'var(--a)', B: 'var(--b)', C: 'var(--c)', N: '#ff6fae' };
  const ST = { ok: 'Confirmado para esta fecha', usual: 'Abre según su horario habitual', call: 'Llama antes de ir' };
  const ICO = {
    ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/>',
    web: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>',
    tel: '<path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3c0 1.5-1 2.5-2.5 2.5C10.500 20 4 13.500 3.500 6 3.500 4.500 4.500 3.500 6 3.500z"/>',
    vid: '<rect x="2.500" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    map: '<path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'
  };
  const GL = { h: '<path d="M4 20V8h3v2h3V8h4v2h3V8h3v12h-6v-5h-4v5z"/>', m: '<path d="M3 9l9-5 9 5v2H3zM5 12h3v6H5zM10.500 12h3v6h-3zM16 12h3v6h-3zM3 19h18v2H3z"/>', c: '<path d="M7 3v7a2.500 2.500 0 0 1-1.500 2.300V21h-2v-8.700A2.500 2.500 0 0 1 2 10V3h1.500v6h1V3H6v6h1zM17 3c2.500 1 3.500 4 3.500 7s-1 4-2 4.500V21h-2V3z" transform="translate(1.500 0)"/>', b: '<path d="M4 4h16l-7 8.500V19h4v2H7v-2h4v-6.500z"/>', q: '<path d="M12 20.500C5 15.500 3 12 3 8.800A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 9 1.800c0 3.200-2 6.700-9 11.700z"/>', p: '<path d="M12 3a9 9 0 0 1 9 9h-8v7a1.500 1.500 0 0 0 3 0h2a3.500 3.500 0 0 1-7 0v-7H3a9 9 0 0 1 9-9z"/>', n: '<path d="M12 2l6 8h-3l4 6h-5.500v5h-3v-5H5l4-6H6z"/>', e: '<path d="M12 2.500l2.800 6 6.700.8-5 4.600 1.300 6.600L12 17.300l-5.800 3.200 1.300-6.600-5-4.600 6.700-.8z"/>' };
  const glyph = c => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${GL[c]}</svg>`;
  const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
  const link = (k, url, a, b) => `<a href="${url}" target="_blank" rel="noopener">${ico(k)}<span>${a}<small>${b}</small></span><em aria-hidden="true">›</em></a>`;
  const min = t => { const [h, m] = t.split(':'); return h * 60 + +m; };
  const clock = m => { m = Math.round(m) % 1440; const h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };

  // Dibujo base
  const hills = [[-66.97, 18.17, 150, 95], [-66.76, 18.19, 170, 115], [-66.55, 18.17, 180, 110], [-66.33, 18.19, 170, 105], [-66.08, 18.12, 150, 80], [-65.79, 18.29, 85, 65]];
  const seas = [['Océano Atlántico', -66.45, 18.56], ['Mar Caribe', -66.45, 17.86]];
  const ro = xy(DIB.rosa.ll), rumbos = Array.from({ length: 16 }, (_, i) => `M${ro[0]} ${ro[1]}l${(Math.cos(i * Math.PI / 8) * 3500).toFixed(0)} ${(Math.sin(i * Math.PI / 8) * 3500).toFixed(0)}`).join('');
  svg.innerHTML = `<defs><radialGradient id="hg"><stop offset="0" stop-color="var(--hill)" stop-opacity=".6"/><stop offset="1" stop-color="var(--hill)" stop-opacity="0"/></radialGradient><pattern id="olas" width="90" height="60" patternUnits="userSpaceOnUse"><path d="M8 16q7-7 14 0t14 0M52 44q7-7 14 0t14 0" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/></pattern><clipPath id="lc"><path d="${GEO.land}"/></clipPath><clipPath id="bx"><path d="${CIUDAD.box}"/></clipPath><radialGradient id="beam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
  <g id="w"><rect x="-4000" y="-4000" width="10000" height="9000" fill="url(#olas)" id="mar"/><path class="rumbo" d="${rumbos}"/><path class="land" d="${GEO.land}"/><g clip-path="url(#lc)">${hills.map(h => { const p = xy(h); return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${h[2]}" ry="${h[3]}" fill="url(#hg)"/>`; }).join('')}</g><path class="bar" d="${CIUDAD.bar}"/><path class="inner" d="${GEO.inner}"/><path class="hw" d="${CIUDAD.hw}"/><g id="city"><path class="sea" d="${CIUDAD.box}"/><g clip-path="url(#bx)"><path class="cland" d="${CIUDAD.main}${CIUDAD.isl}${CIUDAD.cat}"/><path class="sea" d="${CIUDAD.lag}"/></g><path class="park" d="${CIUDAD.parks}"/><path class="beach" d="${CIUDAD.beach}"/>${[3, 2, 1].map(c => { const d = CIUDAD.st.filter(q => q[1] === c).map(q => q[2]).join(''); return `<path class="st0 c${c}" d="${d}"/><path class="st1 c${c}" d="${d}"/>`; }).join('')}</g><g id="routes"></g></g><g id="dib"></g><g id="towns"></g><g id="pins"></g><g id="car"></g>`;
  const world = $('#w'), gT = $('#towns'), gP = $('#pins'), gC = $('#car'), gR = $('#routes'), city = $('#city'), gD = $('#dib');
  gD.innerHTML = `<g id="cartela">${CARTELA}</g>` + Object.keys(DIB).sort((a, b) => DIB[a].pr - DIB[b].pr).map(k => `<g class="pin d" data-d="${k}"><rect x="-50" y="-50" width="100" height="100" fill="transparent"/>${DIB[k].s}</g>`).join('');
  const dibs = [...gD.querySelectorAll('.d')], cart = $('#cartela');
  const MAIN = ['San Juan', 'Bayamón', 'Arecibo', 'Mayagüez', 'Ponce', 'Caguas', 'Humacao', 'Fajardo', 'Guayama', 'Utuado', 'Aguadilla', 'Vieques', 'Culebra', 'Cayey', 'Hatillo', 'Jayuya', 'Naranjito'];
  gC.innerHTML = `<g id="lights" display="none"><path d="M12-5 58-22V22L12 5z" fill="url(#beam)"/></g><ellipse cx="0" cy="2" rx="20" ry="12" fill="#0003"/><g fill="#1b2226"><rect x="-13" y="-11" width="7" height="22" rx="2"/><rect x="6" y="-11" width="7" height="22" rx="2"/></g><rect x="-18" y="-9" width="36" height="18" rx="6" fill="#ffc62e" stroke="#fff" stroke-width="2"/><rect x="-11" y="-6.500" width="17" height="13" rx="3.500" fill="#fff"/><path d="M7-6.500c3 0 4 3 4 6.500s-1 6.500-4 6.500z" fill="#29424c"/><path d="M-12-6v12" stroke="#29424c" stroke-width="2.500"/>`;

  // Cámara
  let cam = { x: 1000, y: 330, k: 1 }, goal = null, S = { day: 0, plan: 'A', sel: null, u: 0, play: false, near: true, mode: 'r', cat: '', zona: '', txt: '' }, trip;
  const phone = () => innerWidth < 860;
  const area = () => phone() ? { l: 34, t: 74, r: innerWidth - 72, b: innerHeight - panel.offsetHeight - 30 } : { l: 440, t: 44, r: innerWidth - 100, b: innerHeight - 44 };
  const scr = p => [(p[0] - cam.x) * cam.k + innerWidth / 2, (p[1] - cam.y) * cam.k + innerHeight / 2];
  const clampK = k => Math.min(140, Math.max(.16, k));
  function look(pts, maxK) {
    const a = area(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = clampK(Math.min(maxK, Math.max(40, a.r - a.l - 40) / (x1 - x0 + .1), Math.max(40, a.b - a.t - 40) / (y1 - y0 + .1)));
    goal = { x: (x0 + x1) / 2 + (innerWidth / 2 - (a.l + a.r) / 2) / k, y: (y0 + y1) / 2 + (innerHeight / 2 - (a.t + a.b) / 2) / k, k };
    if (calm) { cam = goal; goal = null; } draw();
  }
  const fit = () => S.plan === 'N' ? look(trip.plan.r.filter(s => !LUGARES[s[0]].casa).map(s => xy(LUGARES[s[0]].ll)), 34) : look(trip.pts, 16);
  // Al recorrer: vista general, y acercamiento cuando el tramo es muy corto
  function follow(i) { const P = trip.legs[i].pts, s = Math.max(...[0, 1].map(n => Math.max(...P.map(p => p[n])) - Math.min(...P.map(p => p[n])))), a = area(), w = Math.max(...trip.pts.map(p => p[0])) - Math.min(...trip.pts.map(p => p[0])); look(s * 4 < w || S.plan === 'N' ? P : trip.pts, s * 4 < w ? 34 : 16); }

  // Ruta suavizada
  function curve(P) {
    if (P.length < 3) return P; const o = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
      for (let j = 0; j < 10; j++) { const t = j / 10, q = t * t, r = q * t; o.push([0, 1].map(n => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * q + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * r))); }
    }
    o.push(P[P.length - 1]); return o;
  }
  function build(plan) {
    const legs = plan.r.slice(1).map((s, i) => {
      const pts = curve([LUGARES[plan.r[i][0]].ll, ...(s[4] || []), LUGARES[s[0]].ll].map(xy)), len = [0];
      for (let j = 1; j < pts.length; j++) len.push(len[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      return { pts, len };
    });
    return { plan, legs, pts: legs.flatMap(l => l.pts), d: legs.map(l => 'M' + l.pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')).join('') };
  }
  // u recorre tramos (peso 3) y estancias (peso 1)
  function at(u) {
    const r = trip.plan.r, n = trip.legs.length, tot = n * 3 + n - 1; let w = u * tot;
    for (let i = 0; i < n; i++) {
      const L = trip.legs[i], t0 = min(r[i][2]), t1 = min(r[i + 1][1]);
      if (w <= 3 || i === n - 1 && w <= 3.0001) {
        const f = Math.min(1, w / 3), e = f * f * (3 - 2 * f), s = e * L.len[L.len.length - 1]; let j = 1; while (j < L.len.length - 1 && L.len[j] < s) j++;
        const a = L.pts[j - 1], b = L.pts[j], g = (s - L.len[j - 1]) / (L.len[j] - L.len[j - 1] || 1);
        return { p: [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g], rot: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, off: Math.max(0, 1 - Math.min(f, 1 - f) / .12), t: t0 + (t1 - t0) * e, stop: f >= 1 ? i + 1 : f <= 0 ? i : -1, to: i + 1 };
      }
      w -= 3;
      if (i < n - 1) { if (w <= 1) { const P = L.pts, a = P[P.length - 2], b = P[P.length - 1]; return { p: b, off: 1, rot: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, t: t1 + (min(r[i + 1][2]) - t1) * w, stop: i + 1, to: i + 1 }; } w -= 1; }
    }
  }
  const uOf = i => { const n = trip.legs.length, tot = n * 3 + n - 1; return i === 0 ? 0 : i === n ? 1 : ((i - 1) * 4 + 3) / tot; };

  // Lugares visibles en modo explorar
  const flat = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const TODOS = Object.keys(LUGARES).filter(id => !LUGARES[id].casa);
  const found = () => { const q = flat(S.txt.trim()); return TODOS.filter(id => { const L = LUGARES[id]; return (!S.cat || L.c === S.cat) && (!S.zona || L.z === S.zona) && (!q || flat([L.n, L.t, L.d, L.hi || '', ZONAS[L.z], CATS[L.c][0]].join(' ')).includes(q)); }); };
  const km = (a, b) => Math.hypot((a[0] - b[0]) * C, a[1] - b[1]) * 111.2;
  const dist = d => d < 1.6 ? `${Math.max(1, Math.round(d * 1.3 / .075))} min a pie` : `a ${d < 10 ? d.toFixed(1).replace('.', ',') : Math.round(d)} km`;
  const around = id => TODOS.filter(x => x !== id).map(x => [x, km(LUGARES[id].ll, LUGARES[x].ll)]).sort((a, b) => a[1] - b[1]).slice(0, 6);

  // Pintado
  function draw() {
    world.setAttribute('transform', `translate(${innerWidth / 2 - cam.x * cam.k} ${innerHeight / 2 - cam.y * cam.k}) scale(${cam.k})`);
    const pins = [], boxes = [[innerWidth - 80, 0, innerWidth + 400, 226], [-400, 0, phone() ? 12 : 418, innerHeight], [innerWidth - 4, 0, innerWidth + 400, innerHeight]]; const hit = b => boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    const seen = {}; trip.plan.r.forEach((s, i) => { (seen[s[0]] = seen[s[0]] || []).push(i); });
    const ex = S.mode === 'x', list = ex ? [] : Object.entries(seen).map(([id, ix]) => ({ id, i: ix[0], alt: 0 })).concat((trip.plan.alt || []).map(id => ({ id, i: -1, alt: 1 })));
    const have = new Set(list.map(o => o.id)); if (S.sel && !have.has(S.sel)) { list.push({ id: S.sel, i: -1, alt: 3 }); have.add(S.sel); }
    const extra = ex ? found() : S.near ? near().concat(TODOS) : []; extra.forEach(id => { if (!have.has(id)) { have.add(id); list.push({ id, i: -1, alt: 2 }); } });
    // Láminas: crecen con el mapa y ceden el sitio al acercarse
    const kD = cam.k, fade = Math.max(0, Math.min(1, (3 - kD) / 1.3)), put = [], stop1 = kD < 3 ? list.filter(o => o.alt < 2).map(o => scr(xy(LUGARES[o.id].ll))) : [];
    $('#mar').style.display = kD > 3.5 ? 'none' : ''; gD.style.opacity = fade; gD.style.display = fade ? '' : 'none';
    if (fade) {
      const cs = Math.min(1.5, Math.max(.32, kD * 1.15)), cp = scr(xy([-66.62, 18.735])); cart.style.display = phone() && !ex ? 'none' : ''; cart.setAttribute('transform', `translate(${cp[0].toFixed(1)} ${cp[1].toFixed(1)}) scale(${cs.toFixed(3)})`);
      dibs.forEach(g => {
        const d = DIB[g.dataset.d], q = scr(xy(d.ll)), s = Math.min(230, Math.max(phone() ? 40 : 44, d.u * kD)), h = s * .44;
        const b = [q[0] - h, q[1] - h, q[0] + h, q[1] + h], no = put.some(a => b[0] < a[2] - 5 && b[2] > a[0] + 5 && b[1] < a[3] - 5 && b[3] > a[1] + 5) || stop1.some(a => a[0] > b[0] - 8 && a[0] < b[2] + 8 && a[1] > b[1] - 8 && a[1] < b[3] + 8);
        g.style.display = no ? 'none' : ''; if (no) return; put.push(b); g.setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) scale(${(s / 100).toFixed(3)})`);
      });
    }
    // Agrupa los que se pisan
    const gap = cam.k > 40 ? 20 : 27, show = [];
    list.forEach(o => {
      o.p = scr(xy(LUGARES[o.id].ll)); o.n = 0; const [x, y] = o.p;
      if (o.alt === 2) { if (x < -20 || y < -20 || x > innerWidth + 20 || y > innerHeight + 20) return; const g = show.find(q => Math.hypot(q.p[0] - x, q.p[1] - y) < gap); if (g) { g.n++; (g.in = g.in || []).push(o.id); return; } }
      show.push(o);
    });
    show.forEach(o => { const z = o.alt === 2 ? 13 : 16; boxes.push([o.p[0] - z, o.p[1] - z, o.p[0] + z, o.p[1] + z]); });
    show.forEach(o => {
      const L = LUGARES[o.id], [x, y] = o.p, on = S.sel === o.id, grp = o.alt === 2 && o.n > 0, far = o.alt === 2 && (grp || cam.k < (ex ? 1.6 : 4.5)), w = L.n.length * (o.alt === 2 ? 7 : 7.6) + 8, c = COL[S.plan], cc = CATS[L.c][1]; let lab = '';
      if (!far) for (const [dx, dy, an] of [[20, 5, 'start'], [-20, 5, 'end'], [0, 32, 'middle'], [0, -22, 'middle']]) {
        const l = x + dx - (an === 'start' ? 0 : an === 'end' ? w : w / 2), b = [l, y + dy - 13, l + w, y + dy + 5];
        if (!hit(b) || on && dy === -22) { boxes.push(b); lab = `<text class="nm${o.alt === 2 ? ' s' : ''}" x="${dx}" y="${dy}" style="text-anchor:${an}">${L.n}</text>`; break; }
      }
      const cat = (r, g) => `<circle r="${r}" fill="${cc}" stroke="#fff" stroke-width="2"/><g fill="#fff" transform="scale(${g}) translate(-12 -12)">${GL[L.c]}</g>`;
      const mark = grp ? `<circle r="15" fill="var(--card)" stroke="${ex && S.cat ? cc : 'var(--ink)'}" stroke-width="2.500"/><text class="gn" y="5">${o.n + 1}</text>` : L.casa ? `<circle r="13" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M-6 0 0-6 6 0M-4-1v6H4v-6" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : o.alt === 2 ? cat(11, .56) : o.alt === 3 ? cat(17, .9) : o.alt ? `<circle r="12" fill="var(--card)" stroke="${c}" stroke-width="3"/><circle r="4" fill="${c}"/>` : `<circle r="${on ? 18 : 14}" fill="${c}" stroke="var(--card)" stroke-width="3"/><text y="5">${o.i}</text>${o.n ? `<g transform="translate(13 -13)"><circle r="9" fill="var(--ink)" stroke="var(--card)" stroke-width="2"/><text class="bn" y="4">+${o.n}</text></g>` : ''}`;
      pins.push(`<g class="pin" ${grp ? `data-g="${[o.id].concat(o.in).join(' ')}"` : `data-id="${o.id}"`} transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${o.alt === 2 ? 17 : 24}" fill="transparent"/>${mark}${lab}</g>`);
    });
    gP.innerHTML = pins.reverse().join('');
    const k = cam.k; if (k < 3) put.forEach(b => boxes.push([b[0] + 4, b[1] + 4, b[2] - 4, b[3] - 4])); city.style.opacity = Math.max(0, Math.min(1, (k - 2.2) / 1.2)); city.style.display = k > 2.2 ? '' : 'none'; $('.bar').style.opacity = Math.max(0, Math.min(.9, (k - 1.3) / 2));
    ['c1', 'c2', 'c3'].forEach((q, i) => { const w = Math.max([1.6, .7, .4][i], Math.min([15, 12, 9][i], k * [.32, .24, .16][i])); city.querySelectorAll('.' + q).forEach(e => { e.style.strokeWidth = e.classList.contains('st0') ? w + 2 : w; e.style.display = k < [0, 6, 14][i] ? 'none' : ''; }); });
    const all = seas.map(s => ({ n: s[0], p: scr(xy([s[1], s[2]])), c: 'big' })).concat(k > 3 ? CIUDAD.z.map(t => ({ n: t[0], p: scr([t[1], t[2]]), c: /Bah|Lag/.test(t[0]) ? 'big' : 'zone' })) : [], k < 14 ? GEO.towns.filter(t => k > 1.1 || MAIN.includes(t[0])).map(t => ({ n: t[0], p: scr([t[1], t[2]]), c: k > 1.1 ? 'town' : 'main' })) : [], k > 4.5 && k < 30 ? CIUDAD.bn.map(t => ({ n: t[0], p: scr([t[1], t[2]]), c: 'bn' })) : []);
    // Rótulos de calles, girados con el trazo
    let rot = '';
    if (k > 11) CIUDAD.st.forEach(q => { if (k < [11, 22, 45][q[1] - 1]) return; const a = scr(q[3][0]), b = scr(q[3][1]), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, w = q[0].length * 3.2 + 4; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < w * 1.1 || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return; let g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (g > 90) g -= 180; if (g < -90) g += 180; const f = Math.abs(g) > 45, bx = f ? [x - 8, y - w, x + 8, y + w] : [x - w, y - 8, x + w, y + 8]; if (hit(bx)) return; boxes.push(bx); rot += `<text class="str" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})" y="4">${q[0]}</text>`; });
    gT.innerHTML = rot + all.map(o => { const [x, y] = o.p, w = o.n.length * 3.7 + 4, b = [x - w, y - 12, x + w, y + 6]; if (x < -50 || y < -20 || x > innerWidth + 50 || y > innerHeight + 20 || hit(b)) return ''; boxes.push(b); return `<text class="${o.c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${o.n}</text>`; }).join('');
    if (!ex) drawCar();
  }
  let last = -9, leg = -1;
  function drawCar() {
    const c = at(S.u), [x, y] = scr(c.p), flip = Math.abs(c.rot) > 90 ? ' scale(1 -1)' : '';
    gC.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - c.off * 30).toFixed(1)}) rotate(${c.rot.toFixed(1)})${flip}`); gC.style.pointerEvents = 'none';
    const r = trip.plan.r, name = LUGARES[r[c.stop < 0 ? c.to : c.stop][0]].n;
    $('#now span').textContent = c.stop < 0 ? 'Hacia ' + name : name; $('#now b').textContent = clock(c.t);
    if (document.activeElement !== $('#seek') || S.play) $('#seek').value = Math.round(S.u * 1000);
    if (c.stop !== last) { last = c.stop; document.querySelectorAll('#stops li').forEach(li => li.classList.toggle('here', +li.dataset.i === c.stop)); }
  }

  // Panel
  const TOUR = MONTANA.concat(INTERES.filter(id => id !== 'morro' && id !== 'sancris'));
  function tour() { S.sel = null; S.near = S.tour = true; $('#znear').setAttribute('aria-pressed', true); look(TOUR.map(id => xy(LUGARES[id].ll)), 16); }
  function near() { const own = new Set(trip.plan.r.map(s => s[0]).concat(trip.plan.alt || [])), o = []; trip.plan.r.forEach(s => (LUGARES[s[0]].alt || []).forEach(id => { if (!own.has(id) && !o.includes(id)) o.push(id); })); return o; }
  const mini = (ids, note) => `<div class="links">${ids.map((id, i) => `<button data-id="${id}"><i style="--c:${CATS[LUGARES[id].c][1]}">${glyph(LUGARES[id].c)}</i><span>${LUGARES[id].n}<small>${LUGARES[id].t}${note ? ' · ' + note[i] : ''}</small></span><em aria-hidden="true">›</em></button>`).join('')}</div>`;
  function explore() {
    const F = found(), by = {}; F.forEach(id => (by[LUGARES[id].z] = by[LUGARES[id].z] || []).push(id));
    $('#cats').innerHTML = `<button data-c="" aria-pressed="${!S.cat}">Todo</button>` + Object.keys(CATS).map(c => `<button data-c="${c}" aria-pressed="${S.cat === c}" style="--c:${CATS[c][1]}">${glyph(c)}${CATS[c][0]}</button>`).join('');
    $('#zona').innerHTML = '<option value="">Todas las zonas</option>' + Object.keys(ZONAS).map(z => `<option value="${z}"${S.zona === z ? ' selected' : ''}>${ZONAS[z]}</option>`).join('');
    $('#body').innerHTML = F.length ? `<p class="sub">${F.length} ${F.length === 1 ? 'lugar' : 'lugares'}</p>` + Object.keys(ZONAS).filter(z => by[z]).map(z => `<h3>${ZONAS[z]}</h3>${mini(by[z])}`).join('') + '<p class="note">El dibujo de las calles es orientativo. Para llegar, usa Google Maps.</p>' : '<h2>Nada con ese filtro</h2><p>Prueba con otra palabra o quita la categoría.</p><button id="clear">Quitar filtros</button>';
    $('#body').scrollTop = 0;
  }
  const xfit = () => { const F = found(); if (F.length === TODOS.length) return look(phone() ? [[60, -90], [1960, 620]] : [[-120, -240], [1975, 800]], 2); if (F.length) look(F.map(id => xy(LUGARES[id].ll)), S.zona || F.length < 4 ? 60 : 30); };
  function mode(m) {
    S.mode = m; S.sel = null; stop(); const x = m === 'x'; document.body.classList.toggle('ex', x); document.body.classList.toggle('night', !x && S.plan === 'N');
    $('#modes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); gR.style.display = gC.style.display = x ? 'none' : '';
    if (x) { explore(); xfit(); } else { list(); fit(); }
    try { history.replaceState(null, '', x ? '#explorar' : `#dia-${DIAS[S.day].d}-${S.plan.toLowerCase()}`); } catch (e) {}
  }
  const gmaps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + (/^[\d.]/.test(q) ? '' : ', Puerto Rico'));
  function dirs() {
    const q = trip.plan.r.map(s => { const L = LUGARES[s[0]]; return (L.q || L.n) + (/^[\d.]/.test(L.q || '') ? '' : ', Puerto Rico'); });
    return 'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=' + encodeURIComponent(q[0]) + '&destination=' + encodeURIComponent(q[q.length - 1]) + '&waypoints=' + encodeURIComponent(q.slice(1, -1).join('|'));
  }
  function list() {
    const P = trip.plan, rest = ids => ids.filter(id => !P.r.some(s => s[0] === id)), li = (id, i, h, note, cls) => `<li class="${cls}" data-i="${i}"><button data-id="${id}"><i>${cls === 'h' ? '⌂' : cls === 'alt' ? '·' : i}</i><span><b>${LUGARES[id].n}</b><small>${h}${h && note ? ' · ' : ''}${note || ''}</small></span><em aria-hidden="true">›</em></button></li>`;
    $('#body').innerHTML = `<h2>${P.n}</h2><p class="sub">${P.s}</p>${P.f ? `<p class="warn"><b>Pronóstico</b> (consultado el 23 de diciembre). ${P.f} <a href="https://www.weather.gov/sju" target="_blank" rel="noopener">Boletín oficial</a></p>` : ''}${P.w ? `<p class="warn">${P.w}</p>` : ''}<ol id="stops">${P.r.map((s, i) => li(s[0], i, clock(min(s[1] || s[2])), i ? s[3] : 'Salida', LUGARES[s[0]].casa ? 'h' : '')).join('')}${(P.alt || []).map(id => li(id, 'x', 'Alternativa', LUGARES[id].t, 'alt')).join('')}</ol>${near().length ? `<h3>Cerca, si algo está lleno</h3>${mini(near())}` : ''}<h3>Clásicos para improvisar</h3>${mini(rest(CLASICOS))}<button id="tour">Ver la montaña en el mapa</button><a class="go" href="${dirs()}" target="_blank" rel="noopener">Abrir la ruta en Google Maps</a><p class="note">Horas sugeridas. El trazado del mapa es orientativo: para conducir, usa Google Maps.</p>`;
    $('#body').scrollTop = 0; last = -9;
  }
  function card(id) {
    const L = LUGARES[id], s = S.mode === 'r' && trip.plan.r.find(r => r[0] === id), st = s && s[5] || L.st, k = [], full = L.n + ' Puerto Rico';
    if (L.ig) k.push(link('ig', `https://www.instagram.com/${L.ig}/`, 'Instagram', '@' + L.ig));
    if (L.fb) k.push(link('web', L.fb[0], 'Facebook', L.fb[1]));
    if (L.web) k.push(link('web', L.web[0], 'Página web', L.web[1]));
    if (L.tel) k.push(link('tel', 'tel:+1' + L.tel.replace(/\D/g, ''), 'Teléfono', L.tel));
    (L.vid || []).forEach(v => k.push(link('vid', 'https://www.youtube.com/watch?v=' + v[0], v[1], 'Video en YouTube')));
    if (!L.casa) { if (!L.vid) k.push(link('vid', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(full), 'Buscar videos', 'YouTube')); k.push(link('map', gmaps(L.q || L.n), 'Fotos y opiniones', 'Google Maps')); }
    $('#body').innerHTML = `<button id="back">‹ ${S.mode === 'x' ? 'Explorar' : trip.plan.n}</button><div class="top" style="--c:${CATS[L.c][1]}"><i>${glyph(L.c)}</i><div><h2>${L.n}</h2><p class="sub">${L.t}</p></div></div>${st ? `<p class="st ${st}">${ST[st]}</p>` : ''}<p>${L.d}</p>${L.hi ? `<div class="hist"><h3>Un poco de historia</h3><p>${L.hi}</p></div>` : ''}${L.h || L.dir || L.tip ? `<dl>${L.h ? `<dt>Horario</dt><dd>${L.h}</dd>` : ''}${L.dir ? `<dt>Dirección</dt><dd>${L.dir}</dd>` : ''}${L.tip ? `<dt>Consejo</dt><dd>${L.tip}</dd>` : ''}</dl>` : ''}${L.casa ? '' : `<a class="go" href="${gmaps(L.q || L.n)}" target="_blank" rel="noopener">Cómo llegar</a>`}${k.length ? `<div class="links">${k.join('')}</div>` : ''}${L.alt ? `<h3>Si está lleno</h3>${mini(L.alt)}` : ''}${L.casa ? '' : `<h3>Qué hay cerca</h3>${mini(around(id).map(a => a[0]), around(id).map(a => dist(a[1])))}`}`;
    $('#body').scrollTop = 0;
  }
  function open(id, keep) {
    S.sel = id; if (S.mode === 'r') stop(); panel.classList.remove('min'); const i = S.mode === 'x' ? -1 : trip.plan.r.findIndex(r => r[0] === id); if (i >= 0 && !keep) S.u = uOf(i);
    card(id); const p = xy(LUGARES[id].ll), city1 = 'vtosl'.includes(LUGARES[id].z), k0 = Math.max(goal ? goal.k : cam.k, city1 ? 34 : 5), z = 1; look([[p[0] - z, p[1] - z], [p[0] + z, p[1] + z]], k0);
  }
  function lamina(k) {
    const d = DIB[k]; stop(); panel.classList.remove('min'); S.sel = null;
    $('#body').innerHTML = `<button id="back">‹ ${S.mode === 'x' ? 'Explorar' : trip.plan.n}</button><svg class="dbx" viewBox="-54 -56 108 110" aria-hidden="true">${d.s}</svg><h2>${d.n}</h2><p class="sub">${d.t}</p><p>${d.d}</p>${d.hi ? `<div class="hist"><h3>Un poco de historia</h3><p>${d.hi}</p></div>` : ''}<div class="links">${link('vid', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(d.n + ' Puerto Rico'), 'Buscar videos', 'YouTube')}</div>${d.ids.length ? `<h3>Dónde encontrarlo</h3>${mini(d.ids)}` : ''}`;
    $('#body').scrollTop = 0; draw();
  }
  function close() { S.sel = null; if (S.mode === 'x') { explore(); S.zona || S.cat || S.txt ? xfit() : draw(); return; } list(); S.tour ? tour() : fit(); }
  function group(ids) { const P = ids.map(id => xy(LUGARES[id].ll)); look(P, Math.min(130, Math.max(cam.k * 2.2, 6))); }

  // Estado
  const PLAY = '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 2.500v15l13-7.500z"/></svg>', PAUSE = '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 3h4.500v14H4zM11.500 3H16v14h-4.500z"/></svg>';
  function stop() { S.play = false; $('#play').innerHTML = PLAY; $('#play').setAttribute('aria-label', 'Recorrer la ruta'); }
  function set(day, plan, first) {
    const D = DIAS[day]; if (!D.planes[plan]) plan = 'A'; Object.assign(S, { day, plan, sel: null, u: 0, tour: false }); trip = build(D.planes[plan]); stop();
    document.body.classList.toggle('night', plan === 'N'); document.body.style.setProperty('--p', COL[plan]); $('#lights').setAttribute('display', plan === 'N' ? 'inline' : 'none');
    $('#days').innerHTML = DIAS.map((d, i) => `<button data-d="${i}" aria-pressed="${i === day}">${d.w}<b>${d.d}</b></button>`).join('');
    $('#plans').innerHTML = Object.keys(D.planes).map(k => `<button data-p="${k}" aria-pressed="${k === plan}">${k === 'N' ? 'Noche' : 'Plan ' + k}</button>`).join('');
    const ghost = plan === 'N' ? [] : Object.keys(D.planes).filter(k => k !== plan && k !== 'N');
    gR.innerHTML = ghost.map(k => `<path class="rt" d="${build(D.planes[k]).d}" stroke="${COL[k]}" stroke-width="3" stroke-dasharray="2 8" opacity=".55"/>`).join('') + `<path class="rt" d="${trip.d}" stroke="var(--card)" stroke-width="9"/><path class="rt" d="${trip.d}" stroke="${COL[plan]}" stroke-width="5"/>`;
    list(); fit(); if (first) { cam = goal || cam; goal = null; draw(); }
    try { history.replaceState(null, '', `#dia-${D.d}-${plan.toLowerCase()}`); } catch (e) {}
  }
  function route() { if (location.hash === '#explorar') { if (!trip) set(0, 'A', 1); return mode('x'); } if (S.mode === 'x') mode('r'); const m = /^#dia-(\d+)-([abcn])$/.exec(location.hash), i = m ? DIAS.findIndex(d => d.d === +m[1]) : 0; set(Math.max(0, i), m ? m[2].toUpperCase() : 'A', 1); }

  let t0 = 0;
  function tick(t) {
    const dt = Math.min(60, t - t0); t0 = t; let dirty = false;
    if (goal) { const f = 1 - Math.pow(.0018, dt / 1000 * 1.6); cam.x += (goal.x - cam.x) * f; cam.y += (goal.y - cam.y) * f; cam.k *= Math.pow(goal.k / cam.k, f); if (Math.abs(goal.k / cam.k - 1) < .002 && Math.hypot(goal.x - cam.x, goal.y - cam.y) * cam.k < .6) { cam = goal; goal = null; } dirty = true; }
    if (S.play) { S.u += dt / ((trip.legs.length * 4 - 1) * 1150); if (S.u >= 1) { S.u = 1; stop(); } const g = at(S.u); if (S.play && g.stop !== g.to && g.to !== leg) { leg = g.to; follow(leg - 1); } if (!S.play) fit(); if (!dirty) drawCar(); }
    if (dirty) draw(); requestAnimationFrame(tick);
  }

  // Eventos
  $('#days').onclick = e => { const b = e.target.closest('[data-d]'); if (b) set(+b.dataset.d, S.plan); };
  $('#plans').onclick = e => { const b = e.target.closest('[data-p]'); if (b) set(S.day, b.dataset.p); };
  $('#body').onclick = e => { if (e.target.closest('#back')) return close(); if (e.target.closest('#tour')) return tour(); if (e.target.closest('#clear')) { Object.assign(S, { cat: '', zona: '', txt: '' }); $('#q').value = ''; explore(); return xfit(); } const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id); };
  $('#modes').onclick = e => { const b = e.target.closest('[data-m]'); if (b && b.dataset.m !== S.mode) mode(b.dataset.m); };
  $('#cats').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { S.cat = b.dataset.c; S.sel = null; const x = $('#cats').scrollLeft; explore(); $('#cats').scrollLeft = x; xfit(); } };
  $('#zona').onchange = e => { S.zona = e.target.value; S.sel = null; explore(); xfit(); };
  $('#q').oninput = e => { S.txt = e.target.value; S.sel = null; explore(); xfit(); };
  $('#play').onclick = () => { if (S.play) return stop(); S.tour = false; if (S.sel) close(); if (S.u >= 1) S.u = 0; leg = -1; S.play = true; $('#play').innerHTML = PAUSE; $('#play').setAttribute('aria-label', 'Pausar'); };
  $('#seek').oninput = e => { stop(); S.u = e.target.value / 1000; drawCar(); };
  $('#grab').onclick = () => { panel.classList.toggle('min'); setTimeout(() => S.sel || (S.mode === 'x' ? xfit() : fit()), 320); };
  const zoom = (f, x = innerWidth / 2, y = innerHeight / 2) => { const c = goal || cam, k = clampK(c.k * f), wx = c.x + (x - innerWidth / 2) / c.k, wy = c.y + (y - innerHeight / 2) / c.k; return { k, x: wx - (x - innerWidth / 2) / k, y: wy - (y - innerHeight / 2) / k }; };
  const mid = () => { const a = area(); return [(a.l + a.r) / 2, (a.t + a.b) / 2]; };
  $('#zin').onclick = () => { goal = zoom(1.7, ...mid()); }; $('#zout').onclick = () => { goal = zoom(1 / 1.7, ...mid()); }; $('#zfit').onclick = () => { S.tour = false; S.mode === 'x' ? xfit() : fit(); };
  $('#znear').onclick = e => { S.near = !S.near; $('#znear').setAttribute('aria-pressed', S.near); draw(); };
  svg.addEventListener('wheel', e => { e.preventDefault(); goal = null; cam = zoom(Math.exp(-e.deltaY * .0016), e.clientX, e.clientY); draw(); }, { passive: false });
  const pt = new Map(); let moved = 0, down = null;
  svg.addEventListener('pointerdown', e => { if (!pt.size) { moved = 0; down = e.target.closest('.pin'); } pt.set(e.pointerId, [e.clientX, e.clientY]); svg.setPointerCapture(e.pointerId); goal = null; svg.classList.add('drag'); });
  svg.addEventListener('pointermove', e => {
    const o = pt.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
    if (pt.size === 1) { cam.x -= (n[0] - o[0]) / cam.k; cam.y -= (n[1] - o[1]) / cam.k; moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]); }
    else { moved = 99; const q = [...pt.entries()].find(p => p[0] !== e.pointerId)[1], d0 = Math.hypot(o[0] - q[0], o[1] - q[1]), d1 = Math.hypot(n[0] - q[0], n[1] - q[1]); cam = zoom(d1 / (d0 || 1), (n[0] + q[0]) / 2, (n[1] + q[1]) / 2); }
    pt.set(e.pointerId, n); draw();
  });
  const up = e => { pt.delete(e.pointerId); if (!pt.size) { svg.classList.remove('drag'); if (e.type === 'pointerup' && moved < 8 && down) down.dataset.d ? lamina(down.dataset.d) : down.dataset.g ? group(down.dataset.g.split(' ')) : open(down.dataset.id); down = null; } };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  addEventListener('resize', () => S.sel || S.mode === 'x' ? draw() : fit()); addEventListener('hashchange', route);
  addEventListener('keydown', e => { if (e.key === 'Escape' && S.sel) close(); });
  route(); requestAnimationFrame(t => { t0 = t; tick(t); });
}
