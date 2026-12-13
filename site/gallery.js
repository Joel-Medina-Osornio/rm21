(function () {
  const ZOOM = 2.2, SWIPE_MIN = 48, TAP_MAX = 12, PCT = 100, GRID = -1, SINGLE = 1;
  const REDUCED = '(prefers-reduced-motion: reduce)', VIEWBOX = '0 0 24 24', TITLE_ID = 'gal-title', IMG = 'img', LOCK = 'gal-lock';
  const KEY = { prev: 'ArrowLeft', next: 'ArrowRight' };
  const TXT = { close: 'Cerrar galería', back: 'Ver todas', prev: 'Foto anterior', next: 'Foto siguiente', works: ' obras', one: ' obra', of: ' / ', soon: 'Foto próximamente', zoomIn: 'Toca para acercar', zoomOut: 'Toca para alejar', grid: 'Cuadrícula de obras', thumbs: 'Miniaturas' };
  const ICON = { close: 'M6 6l12 12M18 6L6 18', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', back: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' };
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const CLS = { open: 'is-view', zoom: 'is-zoom', on: 'is-on', ready: 'is-ready' };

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
    if (!it.src) { const ph = el('div', cls + ' gal-ph'); ph.textContent = TXT.soon; return ph; }
    const im = el('img', cls, { src: it.src, alt: it.t, decoding: 'async', loading: eager ? 'eager' : 'lazy', draggable: 'false' });
    const done = () => im.classList.add(CLS.ready);
    const fail = () => { const ph = el('div', cls + ' gal-ph'); ph.textContent = TXT.soon; im.replaceWith(ph); };
    if (im.complete && im.naturalWidth) done(); else { im.addEventListener('load', done, { once: true }); im.addEventListener('error', fail, { once: true }); }
    return im;
  };

  class Gallery {
    constructor() { this.items = []; this.i = GRID; this.opener = null; this.build(); }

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
      foot.append(this.pos, this.cap, this.hint);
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
        if (this.i === GRID) return;
        if (e.key === KEY.prev) { e.preventDefault(); this.step(-1); }
        if (e.key === KEY.next) { e.preventDefault(); this.step(1); }
      });
      let x0 = null, y0 = 0, moved = false;
      this.stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; moved = false; });
      this.stage.addEventListener('pointermove', (e) => {
        if (x0 !== null && Math.abs(e.clientX - x0) > TAP_MAX) moved = true;
        if (this.stage.classList.contains(CLS.zoom)) this.pan(e);
      });
      this.stage.addEventListener('pointerup', (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
        const zoomed = this.stage.classList.contains(CLS.zoom);
        if (!zoomed && Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) { this.step(dx < 0 ? 1 : -1); return; }
        if (!moved && Math.abs(dx) < TAP_MAX) this.toggleZoom(e);
      });
      this.stage.addEventListener('pointercancel', () => { x0 = null; });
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
        b.addEventListener('click', () => this.show(i));
        return b;
      }));
    }

    renderThumbs() {
      this.thumbs.replaceChildren(...this.items.map((it, i) => {
        const b = el('button', 'gal-th', { type: 'button', 'aria-label': it.t });
        b.appendChild(media(it, 'gal-thm'));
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
      this.stage.classList.remove(CLS.zoom);
      this.stage.replaceChildren(media(it, 'gal-img', true));
      this.cap.textContent = it.t;
      this.pos.textContent = (this.i + 1) + TXT.of + n;
      this.hint.textContent = it.src ? TXT.zoomIn : '';
      Array.from(this.thumbs.children).forEach((b, k) => { b.classList.toggle(CLS.on, k === this.i); if (k === this.i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const cur = this.thumbs.children[this.i];
      if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: matchMedia(REDUCED).matches ? 'auto' : 'smooth' });
      const single = n <= SINGLE;
      this.prevBtn.hidden = single; this.nextBtn.hidden = single;
      if (!this.view.contains(document.activeElement)) this.nextBtn.focus({ preventScroll: true });
    }

    step(d) { if (this.i !== GRID && this.items.length > SINGLE) this.show(this.i + d); }

    toggleZoom(e) {
      const img = this.stage.querySelector(IMG);
      if (!img) return;
      const on = this.stage.classList.toggle(CLS.zoom);
      img.style.transform = on ? 'scale(' + ZOOM + ')' : '';
      this.hint.textContent = on ? TXT.zoomOut : TXT.zoomIn;
      if (on) this.pan(e);
    }

    pan(e) {
      const img = this.stage.querySelector(IMG);
      if (!img) return;
      const r = this.stage.getBoundingClientRect();
      const px = Math.min(PCT, Math.max(0, (e.clientX - r.left) / r.width * PCT));
      const py = Math.min(PCT, Math.max(0, (e.clientY - r.top) / r.height * PCT));
      img.style.transformOrigin = px + '% ' + py + '%';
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
