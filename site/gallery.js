(function () {
  const SWIPE_MIN = 48, TAP_MAX = 12, GRID = -1, SINGLE = 1, HALF = 2, PINCH = 2, MAIN_BTN = 0, PX = 'px';
  const Z = { min: 1, max: 5, tap: 2, step: 1.25, wheel: 0.0025, pinchWheel: 0.01, line: 16, slider: 0.1, eps: 0.01 };
  const SMALL = '(max-width: 640px)', VIDEO = 'VIDEO', VID_CLS = 'gal-vid', PLAY_CLS = 'gal-play', REDUCED = '(prefers-reduced-motion: reduce)', VIEWBOX = '0 0 24 24', TITLE_ID = 'gal-title', IMG = 'img', LOCK = 'gal-lock';
  const KEY = { prev: 'ArrowLeft', next: 'ArrowRight', zIn: ['+', '='], zOut: ['-', '_'], zReset: '0' };
  const TXT = { close: 'Cerrar galería', back: 'Ver todas', prev: 'Foto anterior', next: 'Foto siguiente', works: ' obras', one: ' obra', of: ' / ', soon: 'Foto próximamente', zoomIn: 'Toca, pellizca o usa la rueda para acercar', zoomOut: 'Arrastra para moverte', zIn: 'Acercar', zOut: 'Alejar', zReset: 'Restablecer zoom', zLevel: 'Nivel de zoom', zBar: 'Zoom', grid: 'Cuadrícula de obras', thumbs: 'Miniaturas' };
  const ICON = { close: 'M6 6l12 12M18 6L6 18', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', zIn: 'M12 6v12M6 12h12', zOut: 'M6 12h12', zReset: 'M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4', back: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' };
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const CLS = { open: 'is-view', zoom: 'is-zoom', drag: 'is-drag', on: 'is-on', ready: 'is-ready' };

  const el = (tag, cls, attrs) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k]));
    return n;
  };
  const icon = (d) => {
    const s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', VIEWBOX); s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d); s.appendChild(p);
    return s;
  };
  const iconBtn = (cls, label, d) => { const b = el('button', 'gal-ib ' + cls, { type: 'button', 'aria-label': label, title: label }); b.appendChild(icon(d)); return b; };
  const media = (it, cls, eager) => {
    if (it.vid && eager) {
      const v = el('video', cls + ' ' + VID_CLS, { poster: it.src, controls: '', playsinline: '', preload: 'metadata', 'aria-label': it.t });
      v.muted = true;
      v.src = (matchMedia(SMALL).matches && it.vsm) || it.vid;
      return v;
    }
    if (!it.src) { const ph = el('div', cls + ' gal-ph'); ph.textContent = TXT.soon; return ph; }
    const im = el('img', cls, { src: it.src, alt: it.t, decoding: 'async', loading: eager ? 'eager' : 'lazy', draggable: 'false' });
    const done = () => im.classList.add(CLS.ready);
    const fail = () => { const ph = el('div', cls + ' gal-ph'); ph.textContent = TXT.soon; im.replaceWith(ph); };
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener('load', done, { once: true }); im.addEventListener('error', fail, { once: true }); }
    return im;
  };

  class Gallery {
    constructor() { this.items = []; this.i = GRID; this.opener = null; this.z = Z.min; this.tx = 0; this.ty = 0; this.build(); }

    build() {
      const d = this.dlg = el('dialog', 'lbx', { 'aria-labelledby': TITLE_ID });
      const head = el('div', 'gal-head');
      this.backBtn = iconBtn('gal-back', TXT.back, ICON.back);
      const tw = el('div', 'gal-tw');
      this.title = el('h2', 'gal-title', { id: TITLE_ID });
      this.count = el('span', 'gal-count');
      tw.append(this.title, this.count);
      this.closeBtn = iconBtn('gal-close', TXT.close, ICON.close);
      head.append(this.backBtn, tw, this.closeBtn);

      this.grid = el('div', 'gal-grid');
      this.cols = el('div', 'gal-cols', { role: 'group', 'aria-label': TXT.grid });
      this.grid.appendChild(this.cols);

      const view = this.view = el('div', 'gal-view');
      this.stage = el('div', 'gal-stage');
      this.prevBtn = iconBtn('gal-nav gal-prev', TXT.prev, ICON.prev);
      this.nextBtn = iconBtn('gal-nav gal-next', TXT.next, ICON.next);
      const foot = el('div', 'gal-foot');
      this.cap = el('span', 'gal-cap', { 'aria-live': 'polite' });
      this.pos = el('span', 'gal-pos');
      this.hint = el('span', 'gal-hint');
      this.zbar = el('div', 'gal-zoom', { role: 'group', 'aria-label': TXT.zBar });
      this.zOut = iconBtn('gal-zb', TXT.zOut, ICON.zOut);
      this.zRange = el('input', 'gal-zr', { type: 'range', min: Z.min, max: Z.max, step: Z.slider, value: Z.min, 'aria-label': TXT.zLevel });
      this.zIn = iconBtn('gal-zb', TXT.zIn, ICON.zIn);
      this.zReset = iconBtn('gal-zb', TXT.zReset, ICON.zReset);
      this.zbar.append(this.zOut, this.zRange, this.zIn, this.zReset);
      foot.append(this.pos, this.cap, this.zbar, this.hint);
      this.thumbs = el('div', 'gal-thumbs', { role: 'group', 'aria-label': TXT.thumbs });
      view.append(this.prevBtn, this.stage, this.nextBtn, foot, this.thumbs);

      d.append(head, this.grid, view);
      document.body.appendChild(d);
      this.wire();
    }

    wire() {
      this.closeBtn.addEventListener('click', () => this.dlg.close());
      this.backBtn.addEventListener('click', () => this.showGrid());
      this.prevBtn.addEventListener('click', () => this.step(-1));
      this.nextBtn.addEventListener('click', () => this.step(1));
      this.dlg.addEventListener('cancel', (e) => { if (this.i !== GRID) { e.preventDefault(); this.showGrid(); } });
      this.dlg.addEventListener('close', () => this.onClose());
      this.dlg.addEventListener('keydown', (e) => {
        if (this.i === GRID || e.target === this.zRange) return;
        if (e.key === KEY.prev) { e.preventDefault(); this.step(-1); }
        if (e.key === KEY.next) { e.preventDefault(); this.step(1); }
      });
      this.zOut.addEventListener('click', () => this.zoomAt(this.z / Z.step));
      this.zIn.addEventListener('click', () => this.zoomAt(this.z * Z.step));
      this.zReset.addEventListener('click', () => this.zoomAt(Z.min));
      this.zRange.addEventListener('input', () => this.zoomAt(parseFloat(this.zRange.value)));
      this.stage.addEventListener('wheel', (e) => {
        if (!this.img()) return;
        e.preventDefault();
        const dy = e.deltaMode ? e.deltaY * Z.line : e.deltaY;
        this.zoomAt(this.z * Math.exp(-dy * (e.ctrlKey ? Z.pinchWheel : Z.wheel)), this.rel(e));
      }, { passive: false });
      const pts = new Map();
      let x0 = 0, y0 = 0, moved = false, last = null, pinch = null;
      let multi = false;
      const spread = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), m: { x: (a.x + b.x) / HALF, y: (a.y + b.y) / HALF } }; };
      this.stage.addEventListener('pointerdown', (e) => {
        if (e.button > MAIN_BTN || e.target.tagName === VIDEO) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (e.isTrusted) this.stage.setPointerCapture(e.pointerId);
        if (pts.size === SINGLE) { x0 = e.clientX; y0 = e.clientY; moved = false; last = { x: e.clientX, y: e.clientY }; }
        if (pts.size === PINCH) { pinch = { ...spread(), z: this.z }; moved = true; multi = true; }
        this.stage.classList.add(CLS.drag);
      });
      this.stage.addEventListener('pointermove', (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (Math.hypot(e.clientX - x0, e.clientY - y0) > TAP_MAX) moved = true;
        if (pinch && pts.size === PINCH) {
          const c = spread();
          this.zoomAt(pinch.z * c.d / pinch.d, this.rel({ clientX: c.m.x, clientY: c.m.y }));
          return;
        }
        if (this.z > Z.min && last) { this.panBy(e.clientX - last.x, e.clientY - last.y); }
        last = { x: e.clientX, y: e.clientY };
      });
      const end = (e, cancel) => {
        if (!pts.has(e.pointerId)) return;
        pts.delete(e.pointerId);
        if (pts.size) { pinch = null; const [p] = [...pts.values()]; last = { x: p.x, y: p.y }; return; }
        this.stage.classList.remove(CLS.drag);
        pinch = null; last = null;
        const wasMulti = multi; multi = false;
        if (cancel || wasMulti || (moved && this.z > Z.min)) return;
        const dx = e.clientX - x0, dy = e.clientY - y0;
        if (this.z <= Z.min && Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) { this.step(dx < 0 ? 1 : -1); return; }
        if (!moved && this.z <= Z.min) this.zoomAt(Z.tap, this.rel(e));
      };
      this.stage.addEventListener('pointerup', (e) => end(e, false));
      this.stage.addEventListener('pointercancel', (e) => end(e, true));
      this.dlg.addEventListener('keydown', (e) => {
        if (this.i === GRID || e.target === this.zRange || e.ctrlKey || e.metaKey || e.altKey) return;
        if (KEY.zIn.includes(e.key)) { e.preventDefault(); this.zoomAt(this.z * Z.step); }
        if (KEY.zOut.includes(e.key)) { e.preventDefault(); this.zoomAt(this.z / Z.step); }
        if (e.key === KEY.zReset) { e.preventDefault(); this.zoomAt(Z.min); }
      });
    }

    open(title, items, start, opener) {
      this.items = items; this.opener = opener || null;
      this.title.textContent = title;
      this.count.textContent = items.length + (items.length === SINGLE ? TXT.one : TXT.works);
      this.renderGrid(); this.renderThumbs();
      document.documentElement.classList.add(LOCK);
      this.dlg.showModal();
      if (start !== GRID) this.show(start); else this.showGrid();
    }

    renderGrid() {
      this.cols.replaceChildren(...this.items.map((it, i) => {
        const b = el('button', 'gal-tile', { type: 'button', 'aria-label': it.t });
        const lab = el('span', 'gal-lab'); lab.textContent = it.t;
        b.append(media(it, 'gal-tm'), lab);
        if (it.vid) b.appendChild(el('span', PLAY_CLS, { 'aria-hidden': 'true' }));
        b.addEventListener('click', () => this.show(i));
        return b;
      }));
    }

    renderThumbs() {
      this.thumbs.replaceChildren(...this.items.map((it, i) => {
        const b = el('button', 'gal-th', { type: 'button', 'aria-label': it.t });
        b.appendChild(media(it, 'gal-thm'));
        if (it.vid) b.appendChild(el('span', PLAY_CLS, { 'aria-hidden': 'true' }));
        b.addEventListener('click', () => this.show(i));
        return b;
      }));
    }

    showGrid() {
      const last = this.i; this.i = GRID;
      this.dlg.classList.remove(CLS.open);
      this.backBtn.hidden = true;
      const t = this.cols.children[last] || this.cols.children[0];
      if (t) t.focus({ preventScroll: last === GRID });
      if (last === GRID) this.grid.scrollTop = 0;
    }

    show(i) {
      const n = this.items.length;
      this.i = (i + n) % n;
      const it = this.items[this.i];
      this.dlg.classList.add(CLS.open);
      this.backBtn.hidden = false;
      this.stage.replaceChildren(media(it, 'gal-img', true));
      this.zbar.hidden = !it.src || !!it.vid;
      this.resetZoom();
      this.cap.textContent = it.t;
      this.pos.textContent = (this.i + 1) + TXT.of + n;
      Array.from(this.thumbs.children).forEach((b, k) => { b.classList.toggle(CLS.on, k === this.i); if (k === this.i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const cur = this.thumbs.children[this.i];
      if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: matchMedia(REDUCED).matches ? 'auto' : 'smooth' });
      const single = n <= SINGLE;
      this.prevBtn.hidden = single; this.nextBtn.hidden = single;
      if (!this.view.contains(document.activeElement)) this.nextBtn.focus({ preventScroll: true });
    }

    step(d) { if (this.i !== GRID && this.items.length > SINGLE) this.show(this.i + d); }

    img() { return this.stage.querySelector(IMG); }

    rel(e) { const r = this.stage.getBoundingClientRect(); return { x: e.clientX - r.left - r.width / HALF, y: e.clientY - r.top - r.height / HALF }; }

    resetZoom() { this.z = Z.min; this.tx = 0; this.ty = 0; this.apply(); }

    zoomAt(z, p) {
      if (!this.img()) return;
      const nz = Math.min(Z.max, Math.max(Z.min, z)), at = p || { x: 0, y: 0 }, k = nz / this.z;
      this.tx = at.x - (at.x - this.tx) * k; this.ty = at.y - (at.y - this.ty) * k; this.z = nz;
      this.apply();
    }

    panBy(dx, dy) { this.tx += dx; this.ty += dy; this.apply(); }

    apply() {
      const img = this.img(), r = this.stage.getBoundingClientRect();
      if (img && img.naturalWidth && r.width) {
        const fit = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
        const mx = Math.max(0, (img.naturalWidth * fit * this.z - r.width) / HALF), my = Math.max(0, (img.naturalHeight * fit * this.z - r.height) / HALF);
        this.tx = Math.min(mx, Math.max(-mx, this.tx)); this.ty = Math.min(my, Math.max(-my, this.ty));
      }
      const on = this.z > Z.min + Z.eps;
      if (!on) { this.z = Z.min; this.tx = 0; this.ty = 0; }
      if (img) img.style.transform = on ? 'translate(' + this.tx + PX + ',' + this.ty + PX + ') scale(' + this.z + ')' : '';
      this.stage.classList.toggle(CLS.zoom, on);
      this.zRange.value = this.z;
      const f = document.activeElement;
      this.zOut.disabled = !on; this.zReset.disabled = !on; this.zIn.disabled = this.z >= Z.max;
      if (f && f.disabled && this.zbar.contains(f)) this.zRange.focus();
      this.hint.textContent = img ? (on ? TXT.zoomOut : TXT.zoomIn) : '';
    }

    onClose() {
      document.documentElement.classList.remove(LOCK);
      this.i = GRID;
      this.dlg.classList.remove(CLS.open);
      this.stage.replaceChildren();
      if (this.opener && this.opener.isConnected) this.opener.focus({ preventScroll: true });
      this.opener = null;
    }
  }

  let inst = null;
  window.rmGallery = { GRID, open: (title, items, start, opener) => { if (!inst) inst = new Gallery(); inst.open(title, items, start, opener); } };
})();
