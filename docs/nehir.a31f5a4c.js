// Sayfanın başındaki nehir. Uygulamadaki çizimin aynısı: soldan giren tek ses altı kola ayrılır,
// kolların kalınlığı o anki düzeydir. Kanal adına basınca kol susar.
(() => {
  const canvas = document.querySelector('.nehir canvas');
  const names = document.querySelector('.adlar');
  if (!canvas || !canvas.getContext) return;
  const buttons = [...names.querySelectorAll('button')];
  const hint = names.querySelector('.ipucu');
  const gap = document.querySelector('.govde');
  const colors = ['#ff6a4d', '#ffc145', '#4f8bff', '#35cdb2', '#f3e3c2', '#e28bc4'];
  const mirrored = document.documentElement.dir === 'rtl';
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const STEP = 6, SPEED = 420;

  // Uydurma bir şarkının altı kanalı: 96 vuruş/dakika, 8 ölçü, saniyede 60 düzey.
  const FPS = 60, SIXTEENTH = 0.15625, BARS = 8, LENGTH = Math.round(BARS * 16 * SIXTEENTH * FPS);
  const levels = (() => {
    const out = Array.from({ length: 6 }, () => new Float32Array(LENGTH));
    const random = (k) => { const s = Math.sin(k * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
    const hit = (channel, at, strength, attack, hold, decay) => {
      const start = Math.round(at * SIXTEENTH * FPS);
      for (let i = 0; i / FPS < attack + hold + decay * 5; i++) {
        const s = i / FPS, v = s < attack ? s / attack : s < attack + hold ? 1 : Math.exp(-(s - attack - hold) / decay);
        const j = (start + i) % LENGTH;
        out[channel][j] = Math.max(out[channel][j], strength * v);
      }
    };
    for (let bar = 0; bar < BARS; bar++) {
      const o = bar * 16;
      [0, 7, 10].forEach((s) => hit(1, o + s, s ? 0.86 : 0.97, 0.01, 0.02, 0.13));
      [4, 12].forEach((s) => hit(1, o + s, 0.8, 0.008, 0.02, 0.16));
      [2, 6, 10, 14].forEach((s) => hit(1, o + s, 0.36, 0.006, 0, 0.06));
      [[0, 0.3], [3, 0.12], [7, 0.24], [10, 0.3], [14, 0.14]].forEach(([s, l], i) => hit(2, o + s, 0.72 + 0.2 * random(o + i), 0.02, l, 0.16));
      const words = [[2, 4, 5, 7, 8, 11, 12, 14], [0, 1, 3, 4, 7, 8], [2, 3, 5, 7, 8, 10, 12, 13, 15], [0, 2, 4]][bar % 4];
      words.forEach((s, i) => hit(0, o + s, 0.6 + 0.38 * random(o * 3 + i), 0.05, i === words.length - 1 ? 0.5 : 0.1, 0.15));
      [0, 3, 6, 8, 11, 14].forEach((s, i) => hit(3, o + s, 0.45 + 0.4 * random(o * 5 + i), 0.012, 0.03, 0.26));
      (bar % 2 ? [0, 6, 11] : [0, 8]).forEach((s, i) => hit(4, o + s, 0.62 + 0.28 * random(o * 7 + i), 0.012, 0.05, 0.62));
    }
    for (let i = 0; i < LENGTH; i++) {
      const p = (i / LENGTH) * Math.PI * 2;
      out[5][i] = 0.42 + 0.16 * Math.sin(p * 4) + 0.1 * Math.sin(p * 11 + 1);
    }
    // Vuruşların önü sivri kalmasın.
    const kernel = [];
    for (let i = -14; i <= 14; i++) kernel.push(Math.exp((-i * i) / 40));
    const all = kernel.reduce((a, b) => a + b);
    return out.map((a) => a.map((_, i) => kernel.reduce((sum, w, j) => sum + w * a[(i + j - 14 + LENGTH) % LENGTH], 0) / all));
  })();
  const level = (channel, seconds) => {
    const x = (((seconds * FPS) % LENGTH) + LENGTH) % LENGTH, i = Math.floor(x), f = x - i;
    return levels[channel][i] * (1 - f) + levels[channel][(i + 1) % LENGTH] * f;
  };
  // Gövdenin kalınlığı tavana çarpıp köşe yapmasın, yaklaştıkça yavaşlasın.
  const soften = (x) => (x < 0.7 ? x : 0.7 + 0.3 * Math.tanh((x - 0.7) / 0.3));
  const ease = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };

  let place = null;
  const open = colors.map(() => 1), muted = colors.map(() => false);
  let flow = quiet.matches ? 1 : 0;

  const words = document.createRange();
  words.selectNodeContents(document.querySelector('.soz h1'));

  // Ölçüler. Dar ekranda nehir yazıların altında, kendi şeridinde akar.
  function measure() {
    const box = canvas.getBoundingClientRect(), scale = Math.min(2, devicePixelRatio || 1);
    const narrow = matchMedia('(max-width: 820px)').matches;
    canvas.width = Math.round(box.width * scale);
    canvas.height = Math.round(box.height * scale);
    const width = box.width, top = narrow ? 20 : 104, pitch = (box.height - top - (narrow ? 8 : 40)) / 6;
    const rows = colors.map((_, i) => top + pitch * (i + 0.5) + 12);
    const space = gap.getBoundingClientRect(), title = words.getBoundingClientRect();
    // Kollar başlığın son harfine değmeden ayrılır.
    const free = (mirrored ? box.right - title.left : title.right - box.left) - 70;
    place = {
      scale, width, rows, pitch,
      middle: narrow ? (rows[0] + rows[5]) / 2 : space.top - box.top + space.height / 2,
      split: narrow ? width * 0.13 : Math.max(width * 0.42, free), arrive: width * (narrow ? 0.52 : 0.7),
      trunk: narrow ? [30, 44] : [Math.min(46, space.height * 0.28), Math.min(76, space.height * 0.44)],
      rest: narrow ? 4 : 6, swell: Math.min(52, pitch * (narrow ? 0.42 : 0.46)),
    };
    buttons.forEach((button, i) => {
      const s = button.style, start = `${place.arrive + (narrow ? 4 : 14)}px`;
      s.left = mirrored ? 'auto' : start;
      s.right = mirrored ? start : 'auto';
      s.top = `${rows[i] - place.swell / 2 - (narrow ? 38 : 48)}px`;
    });
    hint.style[mirrored ? 'right' : 'left'] = `${place.arrive + 14}px`;
  }

  function draw(time) {
    const p = place, c = canvas.getContext('2d'), count = Math.ceil(p.width / STEP) + 5;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    const k = p.scale;
    c.setTransform(mirrored ? -k : k, 0, 0, k, mirrored ? canvas.width : 0, 0);

    const wide = colors.map(() => new Float32Array(count)), slot = colors.map(() => new Float32Array(count));
    const trunk = new Float32Array(count);
    for (let a = 0; a < count; a++) {
      const x = a * STEP, at = time - x / SPEED;
      let total = 0, loud = 0;
      for (let i = 0; i < 6; i++) {
        const v = level(i, at);
        loud += v;
        wide[i][a] = p.rest + p.swell * v * flow;
        total += wide[i][a];
      }
      trunk[a] = p.trunk[0] + p.trunk[1] * soften(loud / 3.4) * flow;
      // Gövdede kanallar bitişiktir; ayrımdan sonra her kol kendi kalınlığına kavuşur.
      const own = ease((x - p.split) / ((p.arrive - p.split) * 0.37));
      let y = p.middle - (total * own + trunk[a] * (1 - own)) / 2;
      for (let i = 0; i < 6; i++) {
        wide[i][a] *= own + ((1 - own) * trunk[a]) / total;
        slot[i][a] = y + wide[i][a] / 2;
        y += wide[i][a];
      }
    }

    const begin = Math.floor(p.split / STEP);
    c.fillStyle = '#fff';
    c.beginPath();
    for (let a = 0; a <= begin + 1; a++) c.lineTo(a * STEP, p.middle - trunk[a] / 2);
    for (let a = begin + 1; a >= 0; a--) c.lineTo(a * STEP, p.middle + trunk[a] / 2);
    c.closePath();
    c.fill();

    colors.forEach((color, i) => {
      const y = p.rows[i], upper = [], lower = [];
      const center = (a) => { const t = ease((a * STEP - p.split) / (p.arrive - p.split)); return slot[i][a] * (1 - t) + y * t; };
      for (let a = begin; a < count - 1; a++) {
        const x = a * STEP;
        const t = ease(((x - p.split) / (p.arrive - p.split)) * 1.5), shut = 1 - t + t * open[i];
        const slope = (center(a + 1) - center(a - 1)) / (2 * STEP);
        const half = Math.max(1.5, (wide[i][a] * shut * Math.hypot(1, slope)) / 2);
        // Bitişik kolların arasında ince çizgi kalmasın; gövdenin dış kenarı ise kabarmasın.
        const join = t < 0.02 ? 0.6 : 0;
        upper.push([x, center(a) - half - (i > 0 ? join : 0)]);
        lower.push([x, center(a) + half + (i < 5 ? join : 0)]);
      }
      const last = upper.length - 1;
      const paint = c.createLinearGradient(p.split + 8, 0, p.arrive - (p.arrive - p.split) * 0.26, 0);
      paint.addColorStop(0, '#fff');
      paint.addColorStop(1, open[i] > 0.5 ? color : '#5e7679');
      c.fillStyle = paint;
      c.beginPath();
      c.moveTo(...upper[0]);
      upper.forEach((q) => c.lineTo(...q));
      for (let a = last; a >= 0; a--) c.lineTo(...lower[a]);
      c.closePath();
      c.fill();
    });
  }

  let frame = 0, before = 0, seen = true, settle = 0;
  function tick(now) {
    const passed = Math.min(0.1, (now - before) / 1000);
    before = now;
    if (quiet.matches) {
      open.forEach((_, i) => { open[i] = muted[i] ? 0 : 1; });
      flow = 1;
      draw(14.4);
      frame = 0;
      return;
    }
    flow += (1 - flow) * (1 - Math.exp(-2.2 * passed));
    open.forEach((v, i) => { open[i] = v + ((muted[i] ? 0 : 1) - v) * (1 - Math.exp(-9 * passed)); });
    draw(now / 1000);
    frame = seen && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => {
    muted[i] = !muted[i];
    button.setAttribute('aria-pressed', muted[i]);
    wake();
  }));
  const resize = () => { clearTimeout(settle); measure(); settle = setTimeout(wake, 0); if (quiet.matches || !frame) wake(); };
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(resize).observe(document.querySelector('.soz'));
  if (document.fonts) document.fonts.ready.then(resize);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  quiet.addEventListener('change', wake);
  measure();
  wake();
})();

// "Hangi kanal ne işe yarar": her kol kendi kanalının yazısının altından başlar, aşağıda hepsi beyazda birleşir.
(() => {
  const picture = document.querySelector('.birlesme');
  const terms = [...document.querySelectorAll('.alti dt')];
  if (!picture || !window.ResizeObserver) return;
  const mirrored = document.documentElement.dir === 'rtl';
  new ResizeObserver(() => {
    const width = picture.clientWidth, height = picture.clientHeight, rows = 40;
    const boxes = terms.map((t) => t.getBoundingClientRect());
    // Kanallar tek sıradaysa kollar yazılarla hizalanır, değilse eşit aralıkla iner.
    const aligned = boxes.every((b) => Math.abs(b.top - boxes[0].top) < 2);
    picture.setAttribute('viewBox', `0 0 ${width} ${height}`);
    picture.querySelectorAll('path').forEach((path, i) => {
      const from = aligned ? (mirrored ? width - boxes[i].right : boxes[i].left) + 3 : ((i + 0.5) * width) / 6;
      const left = [], right = [];
      for (let k = 0; k <= rows; k++) {
        const r = k / rows, spread = r ** 2.7;
        left.push(`${((from - 3) * (1 - spread) + ((i * width) / 6 - 0.6) * spread).toFixed(1)} ${(r * height).toFixed(1)}`);
        right.unshift(`${((from + 3) * (1 - spread) + (((i + 1) * width) / 6 + 0.6) * spread).toFixed(1)} ${(r * height).toFixed(1)}`);
      }
      path.setAttribute('d', `M${left.join('L')}L${right.join('L')}Z`);
    });
  }).observe(picture);
})();
