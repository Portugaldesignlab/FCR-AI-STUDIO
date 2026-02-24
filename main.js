/* ═══════════════════════════════════════════════════════════════
   DESIGN ATLAS — Multi-Lane Infinite Canvas Engine v2
   Reads LANES, DESIGNERS, INFLUENCES from data.js
   ═══════════════════════════════════════════════════════════════ */

// ─── CAMERA STATE ──────────────────────────────────────────────
let camX = 0, camY = 0, scale = 0.45;
const MIN_SCALE = 0.15, MAX_SCALE = 2.5;

let isDragging = false, dragStartX = 0, dragStartY = 0, camStartX = 0, camStartY = 0;
let activeFilter = 'all';

// DOM refs
const world = document.getElementById('world');
const worldWrap = document.getElementById('world-wrap');
const hudEl = document.getElementById('hud');
const hintsEl = document.getElementById('hints');
const minimapEl = document.getElementById('minimap');
const mmCanvas = document.getElementById('mm-canvas');
const mmViewport = document.getElementById('minimap-viewport');
const overlay = document.getElementById('modal-overlay');
const zoomLabel = document.getElementById('zoom-label');
const mmCtx = mmCanvas.getContext('2d');

// ─── Lane side assignment: alternate above/below per lane ──────
const laneSideIndex = {};
function getSide(d) {
  if (d.sideOverride) return d.sideOverride;
  const key = d.lane;
  if (laneSideIndex[key] === undefined) laneSideIndex[key] = 0;
  const side = laneSideIndex[key] % 2 === 0 ? 'above' : 'below';
  laneSideIndex[key]++;
  return side;
}
// Sort designers by peakYear so alternation is chronological
const SORTED_DESIGNERS = [...DESIGNERS].sort((a, b) => a.peakYear - b.peakYear);
const designerSides = {};
SORTED_DESIGNERS.forEach(d => { designerSides[d.id] = getSide(d); });

// ─── SPLASH PARTICLES ─────────────────────────────────────────
(function () {
  const c = document.getElementById('splash-particles');
  for (let i = 0; i < 60; i++) {
    const d = document.createElement('div');
    const s = Math.random() * 3 + 1;
    Object.assign(d.style, {
      position: 'absolute', width: s + 'px', height: s + 'px', borderRadius: '50%',
      background: `hsl(${230 + Math.random() * 60},80%,75%)`,
      left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
      opacity: Math.random() * 0.5 + 0.1,
      animation: `float ${4 + Math.random() * 6}s ease-in-out ${Math.random() * 4}s infinite`
    });
    c.appendChild(d);
  }
})();

// ─── SPLASH → APP ──────────────────────────────────────────────
document.getElementById('enter-btn').addEventListener('click', () => {
  document.getElementById('splash').classList.add('hide');
  setTimeout(() => {
    document.getElementById('splash').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    hudEl.classList.add('visible');
    hintsEl.classList.add('visible');
    minimapEl.classList.add('visible');
    initCamera();
    buildWorld();
    applyCamera();
    setTimeout(revealCards, 100);
    drawMinimap();
  }, 800);
});

// ─── BUILD WORLD ───────────────────────────────────────────────
function buildWorld() {
  buildAmbientParticles();
  buildLaneSpines();
  buildLaneLabels();
  buildDecadeMarkers();
  buildInfluenceLines();
  buildCards();
}

// ─── AMBIENT PARTICLES ─────────────────────────────────────────
function buildAmbientParticles() {
  for (let i = 0; i < 100; i++) {
    const div = document.createElement('div');
    const sz = Math.random() * 2 + 0.5;
    Object.assign(div.style, {
      position: 'absolute', width: sz + 'px', height: sz + 'px', borderRadius: '50%',
      background: `hsl(${240 + Math.random() * 80},60%,70%)`,
      left: (Math.random() * 9000 + 100) + 'px',
      top: (Math.random() * 5600 + 100) + 'px',
      opacity: Math.random() * 0.2 + 0.04,
      pointerEvents: 'none', zIndex: '0',
      animation: `float ${5 + Math.random() * 8}s ease-in-out ${Math.random() * 5}s infinite`
    });
    world.appendChild(div);
  }
}

// ─── LANE SPINES ───────────────────────────────────────────────
function buildLaneSpines() {
  LANES.forEach(lane => {
    const spine = document.createElement('div');
    spine.className = 'lane-spine';
    Object.assign(spine.style, {
      position: 'absolute',
      left: '280px', right: '120px',
      top: lane.y + 'px',
      height: '2px',
      background: `linear-gradient(90deg,transparent,${lane.color} 5%,${lane.color} 95%,transparent)`,
      boxShadow: `0 0 18px ${lane.color}55, 0 0 50px ${lane.color}22`,
      zIndex: '1'
    });
    world.appendChild(spine);
  });
}

// ─── LANE LABELS (left edge) ───────────────────────────────────
function buildLaneLabels() {
  const container = document.getElementById('lane-labels');
  LANES.forEach(lane => {
    const el = document.createElement('div');
    Object.assign(el.style, {
      position: 'absolute',
      left: '10px',
      top: (lane.y - 14) + 'px',
      display: 'flex', flexDirection: 'column', gap: '2px',
    });
    el.innerHTML = `
      <div style="font-size:18px;line-height:1">${lane.flag}</div>
      <div style="font-family:var(--font-mono);font-size:9px;letter-spacing:2px;text-transform:uppercase;color:${lane.color};white-space:nowrap;max-width:180px;line-height:1.3">${lane.label}</div>
    `;
    container.appendChild(el);
  });
}

// ─── DECADE MARKERS ────────────────────────────────────────────
function buildDecadeMarkers() {
  const container = document.getElementById('decade-markers');
  const decades = [];
  for (let y = 1840; y <= 2010; y += 10) decades.push(y);

  decades.forEach(year => {
    const x = yearToX(year);
    // Full-height vertical guide line
    const vline = document.createElement('div');
    Object.assign(vline.style, {
      position: 'absolute',
      left: x + 'px', top: '0', width: '1px', height: WORLD_H + 'px',
      background: 'rgba(124,108,252,0.06)',
      pointerEvents: 'none', zIndex: '0'
    });
    container.appendChild(vline);

    // Year label at very top
    const label = document.createElement('div');
    Object.assign(label.style, {
      position: 'absolute',
      left: x + 'px', top: '20px',
      transform: 'translateX(-50%)',
      fontFamily: 'var(--font-mono)', fontSize: '10px',
      color: 'rgba(124,108,252,0.5)', letterSpacing: '2px',
      whiteSpace: 'nowrap', pointerEvents: 'none'
    });
    label.textContent = year;
    container.appendChild(label);

    // Dot on each lane
    LANES.forEach(lane => {
      const dot = document.createElement('div');
      Object.assign(dot.style, {
        position: 'absolute',
        left: x + 'px', top: lane.y + 'px',
        transform: 'translate(-50%,-50%)',
        width: '7px', height: '7px', borderRadius: '50%',
        background: lane.color, opacity: '0.6',
        pointerEvents: 'none', zIndex: '2'
      });
      container.appendChild(dot);
    });
  });

  // Century labels
  [{ year: 1900, label: "20th Century →" }, { year: 1840, label: "← 19th Century" }].forEach(({ year, label }) => {
    const el = document.createElement('div');
    Object.assign(el.style, {
      position: 'absolute',
      left: yearToX(year) + 'px', top: '52px',
      fontFamily: 'var(--font-display)', fontStyle: 'italic',
      fontSize: '13px', color: 'rgba(238,238,248,0.25)',
      transform: year === 1900 ? 'none' : 'translateX(-100%)',
      whiteSpace: 'nowrap', pointerEvents: 'none'
    });
    el.textContent = label;
    container.appendChild(el);
  });
}

// ─── CARDS ─────────────────────────────────────────────────────
const cardEls = {};
const CARD_W = 210;

function buildCards() {
  const container = document.getElementById('cards-container');
  SORTED_DESIGNERS.forEach(d => {
    const lane = LANES.find(l => l.id === d.lane);
    if (!lane) return;
    const side = designerSides[d.id];
    const cx = yearToX(d.peakYear);
    const yOff = side === 'above' ? -240 : 24;
    const cardTop = lane.y + yOff;

    const el = document.createElement('div');
    el.className = `designer-card${side === 'above' ? ' above' : ''}`;
    el.id = `card-${d.id}`;
    el.dataset.categories = d.categories.join(',');
    el.dataset.lane = d.lane;
    el.style.left = (cx - CARD_W / 2) + 'px';
    el.style.top = cardTop + 'px';
    el.style.width = CARD_W + 'px';
    el.style.borderTopColor = lane.color;

    el.innerHTML = `
      <div style="font-family:var(--font-mono);font-size:8px;letter-spacing:2px;text-transform:uppercase;color:${lane.color};margin-bottom:8px">
        ${lane.flag} ${lane.label}
      </div>
      <div class="card-era">${d.born}–${d.died || 'present'} · ${d.nationality}</div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
        <div class="card-avatar" style="background:linear-gradient(135deg,${lane.color},${lane.color}88)">${d.emoji}</div>
        <div>
          <div class="card-name" style="font-size:15px">${d.name}</div>
        </div>
      </div>
      <div class="card-tagline">${d.tagline}</div>
      <div class="card-works">${d.works.slice(0, 2).map(w => `<span class="work-tag">${w.name}</span>`).join('')}</div>
      <div class="card-explore">Explore ›</div>
    `;
    el.addEventListener('click', () => openModal(d, lane));
    container.appendChild(el);
    cardEls[d.id] = el;

    // Vertical connector from card to lane spine
    const connH = side === 'above' ? Math.abs(yOff) - 10 : yOff;
    const conn = document.createElement('div');
    Object.assign(conn.style, {
      position: 'absolute',
      left: cx + 'px',
      top: side === 'above' ? (lane.y - Math.abs(yOff) + 10) + 'px' : lane.y + 'px',
      width: '1px', height: Math.abs(connH) + 'px',
      borderLeft: `1px dashed ${lane.color}55`,
      pointerEvents: 'none', zIndex: '1'
    });
    conn.classList.add('vline');
    conn.dataset.id = d.id;
    container.appendChild(conn);
  });
}

// ─── INFLUENCE SVG ─────────────────────────────────────────────
function buildInfluenceLines() {
  const svg = document.getElementById('influence-svg');
  svg.setAttribute('width', WORLD_W);
  svg.setAttribute('height', WORLD_H);

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <marker id="arr" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
      <path d="M0,0 L5,2.5 L0,5 Z" fill="rgba(62,207,178,0.5)"/>
    </marker>
  `;
  svg.appendChild(defs);

  INFLUENCES.forEach(([fromId, toId]) => {
    const from = DESIGNERS.find(d => d.id === fromId);
    const to = DESIGNERS.find(d => d.id === toId);
    if (!from || !to) return;

    const fromLane = LANES.find(l => l.id === from.lane);
    const toLane = LANES.find(l => l.id === to.lane);
    if (!fromLane || !toLane) return;

    const x1 = yearToX(from.peakYear), y1 = fromLane.y;
    const x2 = yearToX(to.peakYear), y2 = toLane.y;
    const sameLane = from.lane === to.lane;
    const midY = sameLane ? y1 + (y1 === y2 ? -60 : 0) : (y1 + y2) / 2;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const d = `M${x1},${y1} C${x1},${midY} ${x2},${midY} ${x2},${y2}`;
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', sameLane ? `${fromLane.color}30` : 'rgba(62,207,178,0.15)');
    path.setAttribute('stroke-width', '1.2');
    path.setAttribute('marker-end', 'url(#arr)');
    path.setAttribute('filter', 'url(#glow)');
    path.classList.add('inf-path');
    path.dataset.from = fromId;
    path.dataset.to = toId;
    svg.appendChild(path);
  });
}

// ─── REVEAL STAGGER ────────────────────────────────────────────
function revealCards() {
  SORTED_DESIGNERS.forEach((d, i) => {
    setTimeout(() => {
      const el = cardEls[d.id];
      if (el) el.classList.add('revealed');
    }, 60 * i);
  });
}

// ─── CAMERA ────────────────────────────────────────────────────
function initCamera() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const midX = yearToX(1910);
  const midY = (LANES[1].y + LANES[3].y) / 2; // between USA and Nordic
  camX = vw / 2 - midX * scale;
  camY = vh / 2 - midY * scale;
}

function applyCamera() {
  world.style.transform = `translate(${camX}px,${camY}px) scale(${scale})`;
  zoomLabel.textContent = Math.round(scale * 100) + '%';
  updateMinimap();
}

// ─── PAN ───────────────────────────────────────────────────────
worldWrap.addEventListener('mousedown', e => {
  if (e.button !== 0) return;
  isDragging = true;
  dragStartX = e.clientX; dragStartY = e.clientY;
  camStartX = camX; camStartY = camY;
  worldWrap.classList.add('dragging');
});
window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  camX = camStartX + (e.clientX - dragStartX);
  camY = camStartY + (e.clientY - dragStartY);
  applyCamera();
});
window.addEventListener('mouseup', () => {
  isDragging = false;
  worldWrap.classList.remove('dragging');
});

// Touch pan
let lastTouch = null;
worldWrap.addEventListener('touchstart', e => {
  if (e.touches.length === 1) lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
worldWrap.addEventListener('touchmove', e => {
  if (e.touches.length === 1 && lastTouch) {
    camX += e.touches[0].clientX - lastTouch.x;
    camY += e.touches[0].clientY - lastTouch.y;
    lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    applyCamera();
  }
}, { passive: true });
worldWrap.addEventListener('touchend', () => { lastTouch = null; });

// ─── ZOOM ──────────────────────────────────────────────────────
worldWrap.addEventListener('wheel', e => {
  e.preventDefault();
  const rect = worldWrap.getBoundingClientRect();
  const mx = e.clientX - rect.left, my = e.clientY - rect.top;
  const wx = (mx - camX) / scale, wy = (my - camY) / scale;
  const delta = e.deltaY < 0 ? 1.08 : 0.93;
  scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * delta));
  camX = mx - wx * scale; camY = my - wy * scale;
  applyCamera();
}, { passive: false });

// Pinch
let initDist = null, initScale = null;
worldWrap.addEventListener('touchstart', e => {
  if (e.touches.length === 2) {
    initDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    initScale = scale;
  }
}, { passive: true });
worldWrap.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && initDist) {
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, initScale * d / initDist));
    applyCamera();
  }
}, { passive: true });

// ─── KEYBOARD ──────────────────────────────────────────────────
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === '0') { initCamera(); applyCamera(); return; }
  if (e.key === '+' || e.key === '=') { scale = Math.min(MAX_SCALE, scale * 1.15); applyCamera(); }
  if (e.key === '-') { scale = Math.max(MIN_SCALE, scale / 1.15); applyCamera(); }
  // Jump to lane with number keys 1-7
  const idx = parseInt(e.key) - 1;
  if (idx >= 0 && idx < LANES.length) jumpToLane(LANES[idx]);
});

function jumpToLane(lane) {
  const vw = window.innerWidth, vh = window.innerHeight;
  camX = vw / 2 - yearToX(1940) * scale;
  camY = vh / 2 - lane.y * scale;
  applyCamera();
}

// ─── FILTER ────────────────────────────────────────────────────
document.getElementById('filter-pills').addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  activeFilter = pill.dataset.filter;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  applyFilter();
});

function applyFilter() {
  DESIGNERS.forEach(d => {
    const el = cardEls[d.id];
    if (!el) return;
    const match = activeFilter === 'all' || d.categories.includes(activeFilter) || d.lane === activeFilter;
    el.style.opacity = match ? '1' : '0.08';
    el.style.pointerEvents = match ? 'auto' : 'none';
    const vline = document.querySelector(`.vline[data-id="${d.id}"]`);
    if (vline) vline.style.opacity = match ? '1' : '0.05';
  });
  document.querySelectorAll('.inf-path').forEach(p => {
    const from = DESIGNERS.find(d => d.id == p.dataset.from);
    const to = DESIGNERS.find(d => d.id == p.dataset.to);
    const match = activeFilter === 'all'
      || (from && (from.categories.includes(activeFilter) || from.lane === activeFilter))
      || (to && (to.categories.includes(activeFilter) || to.lane === activeFilter));
    p.style.opacity = match ? '1' : '0.03';
  });
  drawMinimap();
}

// ─── MINIMAP ───────────────────────────────────────────────────
function drawMinimap() {
  const W = 160, H = 90;
  mmCanvas.width = W; mmCanvas.height = H;
  const sx = W / WORLD_W, sy = H / WORLD_H;
  mmCtx.fillStyle = 'rgba(14,14,28,0.9)';
  mmCtx.fillRect(0, 0, W, H);

  // Lane lines on minimap
  LANES.forEach(lane => {
    mmCtx.strokeStyle = lane.color + '60';
    mmCtx.lineWidth = 1;
    mmCtx.beginPath();
    mmCtx.moveTo(0, lane.y * sy); mmCtx.lineTo(W, lane.y * sy);
    mmCtx.stroke();
  });

  // Designer dots
  DESIGNERS.forEach(d => {
    const lane = LANES.find(l => l.id === d.lane);
    if (!lane) return;
    const match = activeFilter === 'all' || d.categories.includes(activeFilter) || d.lane === activeFilter;
    mmCtx.fillStyle = match ? lane.color + 'cc' : lane.color + '22';
    mmCtx.beginPath();
    mmCtx.arc(yearToX(d.peakYear) * sx, lane.y * sy, 2, 0, Math.PI * 2);
    mmCtx.fill();
  });
}

function updateMinimap() {
  drawMinimap();
  const vw = window.innerWidth, vh = window.innerHeight;
  const wx = -camX / scale, wy = -camY / scale;
  const ww = vw / scale, wh = vh / scale;
  const sx = 160 / WORLD_W, sy = 90 / WORLD_H;
  mmViewport.style.left = Math.max(0, wx * sx) + 'px';
  mmViewport.style.top = Math.max(0, wy * sy) + 'px';
  mmViewport.style.width = Math.min(160, ww * sx) + 'px';
  mmViewport.style.height = Math.min(90, wh * sy) + 'px';
}

minimapEl.addEventListener('click', e => {
  const rect = minimapEl.getBoundingClientRect();
  const wx = (e.clientX - rect.left) / 160 * WORLD_W;
  const wy = (e.clientY - rect.top) / 90 * WORLD_H;
  camX = window.innerWidth / 2 - wx * scale;
  camY = window.innerHeight / 2 - wy * scale;
  applyCamera();
});

// ─── MODAL ─────────────────────────────────────────────────────
function openModal(d, lane) {
  document.getElementById('modal-avatar').textContent = d.emoji;
  document.getElementById('modal-name').textContent = d.name;
  document.getElementById('modal-dates').textContent =
    `${d.born}–${d.died || 'present'} · ${d.nationality} · ${lane.flag} ${lane.label}`;

  const influencedBy = INFLUENCES
    .filter(([, to]) => to === d.id).map(([f]) => DESIGNERS.find(x => x.id === f)).filter(Boolean);
  const influencedOthers = INFLUENCES
    .filter(([fr]) => fr === d.id).map(([, t]) => DESIGNERS.find(x => x.id === t)).filter(Boolean);

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-section">
      <div class="modal-section-title">Biography</div>
      <div class="modal-bio">${d.bio}</div>
    </div>
    <div class="modal-quote">"${d.quote}"</div>
    <div class="modal-section">
      <div class="modal-section-title">Iconic Works</div>
      <div class="modal-works-grid">
        ${d.works.map(w => `<div class="modal-work-item"><div class="modal-work-icon">${w.icon}</div><div class="modal-work-name">${w.name}</div><div class="modal-work-year">${w.year}</div></div>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Design Categories</div>
      <div class="modal-tags">
        ${d.categories.map(c => `<span class="modal-tag">${c}</span>`).join('')}
        <span class="modal-tag" style="color:${lane.color};border-color:${lane.color}40">${lane.flag} ${lane.label}</span>
      </div>
    </div>
    ${influencedBy.length ? `<div class="modal-section"><div class="modal-section-title">Influenced By</div><div class="modal-influence-list">${influencedBy.map(x => `<div class="modal-influence-item"><span class="inf-arrow">↗</span>${x.emoji} ${x.name} <span style="font-size:10px;color:var(--muted);margin-left:auto">${LANES.find(l => l.id === x.lane)?.flag}</span></div>`).join('')}</div></div>` : ''}
    ${influencedOthers.length ? `<div class="modal-section"><div class="modal-section-title">Influenced</div><div class="modal-influence-list">${influencedOthers.map(x => `<div class="modal-influence-item"><span class="inf-arrow">→</span>${x.emoji} ${x.name} <span style="font-size:10px;color:var(--muted);margin-left:auto">${LANES.find(l => l.id === x.lane)?.flag}</span></div>`).join('')}</div></div>` : ''}
  `;

  document.querySelector('.modal-hero-bg').style.background =
    `linear-gradient(135deg, ${lane.color}35, ${lane.color}10)`;

  overlay.classList.add('visible');
  highlightRelated(d.id, lane);
}

function closeModal() {
  overlay.classList.remove('visible');
  clearHighlights();
}

document.getElementById('modal-close').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

function highlightRelated(id, lane) {
  const related = new Set([id]);
  INFLUENCES.forEach(([f, t]) => { if (f === id || t === id) { related.add(f); related.add(t); } });
  DESIGNERS.forEach(d => {
    const el = cardEls[d.id]; if (!el) return;
    if (related.has(d.id)) {
      el.style.borderTopColor = lane.color;
      el.style.boxShadow = `0 0 30px ${lane.color}66`;
    } else el.style.opacity = '0.1';
  });
  document.querySelectorAll('.inf-path').forEach(p => {
    const f = parseInt(p.dataset.from), t = parseInt(p.dataset.to);
    if (f === id || t === id) {
      p.setAttribute('stroke', `${lane.color}80`);
      p.setAttribute('stroke-width', '2.5');
    } else p.style.opacity = '0.02';
  });
}

function clearHighlights() {
  DESIGNERS.forEach(d => {
    const el = cardEls[d.id]; if (!el) return;
    el.style.opacity = ''; el.style.boxShadow = ''; el.style.borderTopColor = '';
  });
  document.querySelectorAll('.inf-path').forEach(p => {
    const from = DESIGNERS.find(d => d.id == p.dataset.from);
    const fromLane = LANES.find(l => l.id === from?.lane);
    const to = DESIGNERS.find(d => d.id == p.dataset.to);
    const sameLane = from?.lane === to?.lane;
    p.setAttribute('stroke', sameLane ? `${fromLane?.color}30` : 'rgba(62,207,178,0.15)');
    p.setAttribute('stroke-width', '1.2');
    p.style.opacity = '';
  });
  applyFilter();
}

// ─── RESIZE ────────────────────────────────────────────────────
window.addEventListener('resize', applyCamera);
