// The pencil on the front page. It writes a headline, draws its picture, then crosses out
// the ending and writes the next one. Scrolling decides which of the three is on.
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement,
  stage = $('.stage'),
  track = $('.track'),
  verb = $('.verb'),
  end = $('.end'),
  ink = $('.ink'),
  pen = $('.pen'),
  scenes = $$('.scene'),
  next = $('.next');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const LINES = [
  ['teaches', 'people to build things.'],
  ['makes', 'news anchors dance.'],
  ['makes', 'things.\nWhat are you building?'],
];
const ART = ['code', 'dance', 'mine'],
  LAST = LINES.length - 1;
// the ground runs the full width, even when a drawing had to shrink to fit
const ground = () =>
  $$('.stage .pic').forEach((s) => {
    const p = $('.desk', s),
      v = s.viewBox.baseVal,
      r = s.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const d = (p.dataset.d ??= p.getAttribute('d')),
      k = live ? Math.max(1, r.width / Math.min(r.width / v.width, r.height / v.height) / v.width) : 1;
    p.setAttribute(
      'd',
      d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(x * k).toFixed(1)} ${y}`),
    );
  });
// where the pen waits, in each drawing's own numbers: wide, slim
const REST = [
  [
    [640, 214],
    [346, 34],
  ],
  [
    [916, 212],
    [474, 26],
  ],
  [
    [818, 214],
    [300, 20],
  ],
];
const pic = (i) => $$(`.stage [data-id=${ART[i]}]`).find((e) => e.getClientRects().length);
let size = 80,
  run = 0,
  at = -1,
  tip = { x: 0, y: 0 },
  live = false,
  pace = 1, // how fast the pen works
  busy = false,
  since = 0;

class Stop extends Error {}
const ok = (id) => {
  if (id !== run) throw new Stop();
};
const tween = (ms, id, f) =>
  new Promise((done, no) => {
    let last = performance.now(),
      spent = 0;
    (function go(t) {
      if (id !== run) return no(new Stop());
      spent += Math.max(0, t - last) * pace;
      last = Math.max(last, t);
      const k = Math.min(1, spent / ms);
      f(k);
      k < 1 ? requestAnimationFrame(go) : done();
    })(last);
  });
// short pauses add up, so a hurried pen can write several letters in one frame
let owed = 0;
const nap = async (ms, id) => {
  ok(id);
  owed += ms;
  if (owed / pace < 12) return;
  const all = owed;
  owed = 0;
  await tween(all, id, () => {});
};
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2);
const box = (el) => {
  const a = el.getBoundingClientRect(),
    b = stage.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
};

// the pen
const put = (x, y, r = 0) => {
  tip = { x, y };
  pen.style.transform = `translate(${x.toFixed(1)}px,${(y - size).toFixed(1)}px) rotate(${r.toFixed(1)}deg)`;
};
const go = (x, y, id, ms) => {
  const a = { ...tip },
    d = Math.hypot(x - a.x, y - a.y);
  return tween(ms ?? Math.min(420, 90 + d * 0.45), id, (k) => {
    k = ease(k);
    put(a.x + (x - a.x) * k, a.y + (y - a.y) * k - Math.sin(k * Math.PI) * Math.min(40, d * 0.12), Math.sin(k * Math.PI) * 5);
  });
};
const spot = (i) => {
  const p = pic(i),
    m = p.getScreenCTM(),
    o = stage.getBoundingClientRect(),
    [x, y] = REST[i][p.classList.contains('slim') ? 1 : 0];
  return [x * m.a + m.e - o.left, y * m.d + m.f - o.top];
};
const rest = (id) => go(...spot(at), id, 420);

// a stroke with some pressure in it
function stroke(d, W) {
  const NS = 'http://www.w3.org/2000/svg',
    m = document.createElementNS(NS, 'path'),
    p = document.createElementNS(NS, 'path');
  m.setAttribute('d', d);
  const len = m.getTotalLength(),
    n = Math.max(12, Math.min(110, Math.round(len / 5))),
    pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      a = m.getPointAtLength(len * t),
      b = m.getPointAtLength(Math.min(len, len * t + 0.6)),
      z = m.getPointAtLength(Math.max(0, len * t - 0.6)),
      dx = b.x - z.x,
      dy = b.y - z.y,
      L = Math.hypot(dx, dy) || 1;
    const h = Math.max(
      0.4,
      (W / 2) *
        (0.62 + 0.38 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.12))) *
        (0.92 + 0.08 * Math.sin(len + t * 17)) *
        (t > 0.88 ? 1 - (t - 0.88) * 4 : 1),
    );
    pts.push([a.x - (dy / L) * h, a.y + (dx / L) * h, a.x + (dy / L) * h, a.y - (dx / L) * h, a.x, a.y]);
  }
  ink.append(p);
  return (k) => {
    const q = pts.slice(0, Math.max(2, Math.ceil(pts.length * k))),
      f = (v) => v.toFixed(1);
    p.setAttribute(
      'd',
      'M' +
        q.map((a) => f(a[0]) + ' ' + f(a[1])).join('L') +
        'L' +
        [...q]
          .reverse()
          .map((a) => f(a[2]) + ' ' + f(a[3]))
          .join('L') +
        'Z',
    );
    const e = q[q.length - 1];
    return { x: e[4], y: e[5] };
  };
}
const draw = async (d, W, ms, id) => {
  const s = stroke(d, W),
    a = s(0);
  await go(a.x, a.y, id);
  await tween(ms, id, (k) => {
    const e = s(ease(k));
    put(e.x, e.y, 3);
  });
};
function rows(els) {
  const rs = [];
  els
    .map(box)
    .filter((r) => r.w > 1)
    .forEach((r) => {
      const p = rs[rs.length - 1];
      if (p && Math.abs(p.y - r.y) < r.h / 2) p.w = r.x + r.w - p.x;
      else rs.push({ ...r });
    });
  return rs;
}
async function cross(els, id, ms = 430) {
  const rs = rows(els),
    sum = rs.reduce((n, r) => n + r.w, 0);
  for (const [i, r] of rs.entries()) {
    const y = r.y + r.h * 0.57,
      h = Math.min(8, r.h * 0.05),
      u = i % 2 ? -0.6 : 1;
    await draw(
      `M${r.x - 4} ${y + h * u}C${r.x + r.w * 0.3} ${y - h * 0.7 * u} ${r.x + r.w * 0.65} ${y + h * 0.6 * u} ${r.x + r.w + 5} ${y - h * u}`,
      Math.max(2.6, r.h * 0.058),
      ms > 9 ? Math.max(130, (ms * r.w) / sum) : 1,
      id,
    );
  }
}

// the words
const spell = (w) => {
  const s = document.createElement('span');
  s.className = 'wd';
  [...w].forEach((c) => {
    const l = document.createElement('span');
    l.className = 'l';
    l.textContent = c;
    s.append(l);
  });
  return s;
};
const setVerb = (w) => {
  verb.replaceChildren(spell(w));
  verb.dataset.w = w;
  return $$('.l', verb);
};
function set(text) {
  end.replaceChildren(
    ...text.split('\n').map((row) => {
      const b = document.createElement('span');
      b.className = 'br';
      row.split(' ').forEach((w, n, all) => b.append(spell(w), n < all.length - 1 ? ' ' : ''));
      return b;
    }),
  );
  return $$('.l', end);
}
const word = (n) => $$('.wd', end)[n];
async function write(ls, id) {
  ls.forEach((l) => {
    l.style.opacity = 0;
    l.style.color = 'var(--pen)';
  });
  const rs = ls.map(box),
    y = (r) => r.y + r.h * 0.74;
  await go(rs[0].x, y(rs[0]), id);
  for (const [n, l] of ls.entries()) {
    const r = rs[n];
    l.style.opacity = 1;
    put(r.x + r.w, y(r) + (n % 2 ? -3 : 3), n % 2 ? 2 : -1);
    await nap(n && Math.abs(rs[n - 1].y - r.y) > r.h / 2 ? 90 : 30, id);
  }
  await nap(160, id);
  ls.forEach((l) => {
    l.style.transition = 'color .5s';
    l.style.color = '';
  });
}

// the drawings, one line after the other
async function sketch(svg, id, total) {
  ground();
  const o = stage.getBoundingClientRect();
  let sum = 0;
  const all = $$('path', svg).map((p) => {
    const L = p.getTotalLength(),
      a = sum;
    sum += L ** 0.72 + 3;
    p.style.strokeDasharray = `0 ${L + 9}`;
    p.style.opacity = 0;
    return { p, L, a, b: sum, m: p.getScreenCTM() };
  });
  let n = 0,
    s = { ...tip };
  await tween(total, id, (k) => {
    const t = k * sum;
    while (n < all.length - 1 && all[n].b <= t) {
      const q = all[n++].p;
      q.style.opacity = 1;
      q.style.strokeDasharray = '';
    }
    const { p, L, a, b, m } = all[n],
      l = L * Math.min(1, (t - a) / (b - a)),
      q = p.getPointAtLength(l);
    p.style.opacity = 1;
    p.style.strokeDasharray = `${l} ${L + 9}`;
    s = {
      x: s.x + (q.x * m.a + q.y * m.c + m.e - o.left - s.x) * 0.5,
      y: s.y + (q.x * m.b + q.y * m.d + m.f - o.top - s.y) * 0.5,
    };
    put(s.x, s.y, 2);
  });
  whole(svg);
}
const whole = (svg) =>
  $$('path', svg).forEach((p) => {
    p.style.strokeDasharray = '';
    p.style.opacity = '';
  });
const drawn = async (i, id, ms) => {
  await sketch(pic(i), id, ms);
  pic(i).classList.add('done');
};

// what happens on each screen
const act = [
  async (id) => {
    await drawn(0, id, 1600);
  },
  async (id) => {
    word(2).classList.add('dance');
    await drawn(1, id, 1600);
  },
  async (id) => {
    await drawn(2, id, 1500);
  },
];

const tell = (s) => {
  s.classList.add('told');
  next.classList.add('told');
};
function clean() {
  ink.replaceChildren();
  $$('.done').forEach((e) => e.classList.remove('done'));
  $$('.stage .pic').forEach(whole);
}
const seen = new Set();
try {
  [...(sessionStorage.seen || '')].forEach((n) => seen.add(+n));
} catch {}
const remember = (i) => {
  seen.add(i);
  try {
    sessionStorage.seen = [...seen].join('');
  } catch {}
};
async function show(i) {
  const id = ++run,
    first = at < 0,
    [v, rest_] = LINES[i];
  // the whole show once; quicker for people who leave early or have seen this screen in this visit
  pace = seen.has(i) ? 3 : busy ? 2 : 1;
  busy = true;
  since = performance.now();
  owed = 0;
  at = i;
  next.classList.remove('told');
  try {
    let same = verb.dataset.w === v && !first;
    if (!first) {
      const ls = $$('.l', end);
      $$('.dance', end).forEach((e) => e.classList.remove('dance'));
      scenes.forEach((s) => s.classList.add('bye'));
      ink.replaceChildren();
      if (!same) await cross($$('.l', verb), id, 180);
      await cross(ls, id);
      await nap(110, id);
    }
    clean();
    scenes.forEach((s) => s.classList.remove('on', 'told', 'bye'));
    end.replaceChildren();
    const s = scenes[i];
    $$('.pic path', s).forEach((p) => {
      p.style.opacity = 0;
    });
    if (first) {
      setVerb(v).forEach((l) => {
        l.style.opacity = 0;
      });
      const f = box($('.say'));
      put(f.x + f.w * 0.4, f.y + f.h * 1.5);
      await nap(420, id);
    }
    const a = same ? [] : setVerb(v),
      b = set(rest_);
    const w = write([...a, ...b], id);
    s.classList.add('on');
    await w;
    await act[i](id);
    await rest(id);
    await nap(400, id);
    tell(s); // the words wait for the drawing
    busy = false;
    remember(i);
  } catch (e) {
    if (!(e instanceof Stop)) throw e;
  }
}
function settle(i) {
  // no show, just the finished screen
  const id = ++run;
  at = i;
  busy = false;
  clean();
  scenes.forEach((s, n) => {
    s.classList.toggle('on', n === i);
    s.classList.remove('told', 'bye');
  });
  tell(scenes[i]);
  setVerb(LINES[i][0]);
  set(LINES[i][1]);
  ground();
  requestAnimationFrame(async () => {
    try {
      ok(id);
      put(...spot(i));
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
    }
  });
}

// scroll, tap or press a key while the pen is still busy, and it hurries up
const hurry = () => {
  if (live && busy && performance.now() - since > 700) pace = 6;
};
let wheel = 0;
addEventListener(
  'wheel',
  (e) => {
    if (e.timeStamp - wheel > 250) hurry(); // a new push, not the end of the one that brought you here
    wheel = e.timeStamp;
  },
  { passive: true },
);
stage.addEventListener('pointerdown', hurry, { passive: true });
addEventListener('keydown', (e) => {
  if (!e.repeat && [' ', 'Enter', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) hurry();
});

// scrolling is what moves the edit along
const far = () => track.offsetHeight - stage.offsetHeight;
const where = () => Math.max(0, Math.min(LAST, Math.floor((-track.getBoundingClientRect().top / far()) * LINES.length)));
const look = () => {
  if (!live) return;
  const i = where();
  if (i !== at) show(i);
};
next.addEventListener('click', (e) => {
  if (at === LAST) return;
  e.preventDefault();
  scrollTo({ top: track.getBoundingClientRect().top + scrollY + (far() * (at + 1.5)) / LINES.length });
});
addEventListener('scroll', look, { passive: true });
let W = innerWidth,
  H = innerHeight,
  tm;
addEventListener('resize', () => {
  clearTimeout(tm);
  tm = setTimeout(() => {
    if (innerWidth === W && Math.abs(innerHeight - H) < 140) return;
    W = innerWidth;
    H = innerHeight;
    mode();
  }, 180);
});
function mode() {
  size = parseFloat(getComputedStyle(pen).width) || 80;
  const was = live && at >= 0,
    can = !calm.matches && innerHeight >= 500 && innerWidth >= 300;
  live = can;
  root.classList.toggle('live', can);
  root.classList.toggle('calm', !can);
  ground();
  if (!can) {
    ++run;
    at = -1;
    clean();
    verb.replaceChildren();
    return;
  }
  if (was) settle(where());
  else show(where());
}
calm.addEventListener('change', mode);
root.classList.add('live');
root.classList.remove('calm');
document.fonts.ready.then(mode);
