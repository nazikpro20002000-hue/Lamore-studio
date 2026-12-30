// Поведінка в браузері: меню мов, галерея, поле для малювання.
(() => {
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.lang[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.lang[open]').forEach((d) => { d.open = false; });
  });

  function gallery(root) {
    const box = root.querySelector('.shots');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const go = (dir) => box.scrollBy({ left: dir * (box.querySelector('figure').offsetWidth + 14), behavior: calm ? 'auto' : 'smooth' });
    root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.go)));
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
    });
  }

  function drawing(root) {
    const svg = root.querySelector('svg:not(.i)');
    const unit = root.dataset.unit;
    const CELL = 20; // клітинка на екрані
    const CM = 2.5; // сантиметрів в одному пікселі
    let tool = 'rect', snap = true, current = null;
    // Приклад, щоб поле не було порожнім
    let shapes = [
      { k: 'rect', a: [100, 80], b: [260, 200] },
      { k: 'circle', a: [200, 280], b: [240, 280] },
    ];
    const cm = (px) => Math.round(px * CM);
    const text = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="600" fill="#0b4f8a" stroke="#fcf8e8" stroke-width="4" paint-order="stroke">${s}</text>`;

    function view(s) {
      const [x1, y1] = s.a, [x2, y2] = s.b;
      const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1), len = Math.hypot(x2 - x1, y2 - y1);
      const st = 'stroke="#141414" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
      if (s.k === 'pencil') return `<polyline points="${s.p.map((q) => q.join()).join(' ')}" fill="none" ${st}/>`;
      if (s.k === 'line') return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${st}/>${text((x1 + x2) / 2, (y1 + y2) / 2 - 9, `${cm(len)} ${unit}`)}`;
      if (s.k === 'rect') return `<rect x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${w}" height="${h}" fill="#f5c400" fill-opacity=".35" ${st}/>${text((x1 + x2) / 2, (y1 + y2) / 2 + 5, `${cm(w)} × ${cm(h)} ${unit}`)}`;
      return `<circle cx="${x1}" cy="${y1}" r="${len}" fill="#8cd957" fill-opacity=".55" ${st}/>${text(x1, y1 + 5, `⌀ ${cm(len * 2)} ${unit}`)}`;
    }
    const render = () => { svg.innerHTML = shapes.concat(current || []).map(view).join(''); };
    const point = (e) => {
      const r = svg.getBoundingClientRect();
      const p = [e.clientX - r.left, e.clientY - r.top];
      return snap && tool !== 'pencil' ? p.map((v) => Math.round(v / CELL) * CELL) : p.map((v) => Math.round(v * 10) / 10);
    };
    svg.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      e.preventDefault();
      root.classList.add('used');
      try { svg.setPointerCapture(e.pointerId); } catch (_) { /* не критично */ }
      const p = point(e);
      current = { k: tool, a: p, b: p, p: [p] };
      render();
    });
    svg.addEventListener('pointermove', (e) => {
      if (!current) return;
      current.b = point(e);
      if (current.k === 'pencil') current.p.push(current.b);
      render();
    });
    const end = () => {
      if (!current) return;
      const size = current.k === 'pencil' ? current.p.length > 2 : Math.hypot(current.b[0] - current.a[0], current.b[1] - current.a[1]) > 4;
      if (size) shapes.push(current);
      current = null;
      render();
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);

    root.querySelectorAll('[data-tool]').forEach((b) => b.addEventListener('click', () => {
      tool = b.dataset.tool;
      root.querySelectorAll('[data-tool]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));
    root.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.act === 'snap') { snap = !snap; b.setAttribute('aria-pressed', snap); }
      if (b.dataset.act === 'undo') shapes.pop();
      if (b.dataset.act === 'clear') shapes = [];
      render();
    }));
    render();
  }

  window.siteMount = (root) => {
    root.querySelectorAll('[data-gallery]').forEach(gallery);
    root.querySelectorAll('[data-draw]').forEach(drawing);
  };
  window.siteMount(document);
})();
