/* Mini runtime: renders the RM21 template (sc-if / sc-for / {{path}}) and patches the DOM in place. */
(function () {
  const RX = /\{\{\s*([^}]+?)\s*\}\}/g;
  const EV = { onclick: 'click', oninput: 'input', onchange: 'change' };
  const wire = (el, ev) => { for (const k in EV) { const fn = ev[EV[k]]; el[k] = fn ? (e) => fn(e) : null; } };
  const get = (scope, path) => {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    const parts = path.split('.'); let v = scope;
    for (const k of parts) { if (v == null) return undefined; v = v[k]; }
    return v;
  };
  const interp = (str, scope) => {
    const m = str.match(/^\{\{\s*([^}]+?)\s*\}\}$/);
    if (m) return get(scope, m[1]);
    return str.replace(RX, (_, p) => { const v = get(scope, p); return v == null ? '' : String(v); });
  };
  const META = new WeakMap();
  const strip = (v) => v.replace(/^\{\{|\}\}$/g, '');
  const metaOf = (n) => {
    let m = META.get(n);
    if (m) return m;
    m = { attrs: [], path: null, as: null };
    const tag = n.localName;
    if (tag === 'sc-if') m.path = strip(n.getAttribute('value'));
    else if (tag === 'sc-for') { m.path = strip(n.getAttribute('list')); m.as = n.getAttribute('as') || 'item'; }
    else for (const a of Array.from(n.attributes)) {
      if (a.name.startsWith('hint-placeholder')) continue;
      if (EV[a.name]) { m.attrs.push({ name: a.name, ev: EV[a.name], path: strip(a.value) }); continue; }
      m.attrs.push({ name: a.name, value: a.value, dyn: a.value.indexOf('{{') >= 0 });
    }
    META.set(n, m);
    return m;
  };
  function build(tpl, scope, out) {
    for (const n of Array.from(tpl.childNodes)) {
      if (n.nodeType === 3) { const t = n.data; out.push({ t: 3, d: t.indexOf('{{') >= 0 ? interp(t, scope) : t }); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.localName, m = metaOf(n);
      if (tag === 'sc-if') { if (get(scope, m.path)) build(n, scope, out); continue; }
      if (tag === 'sc-for') {
        const list = get(scope, m.path) || [];
        list.forEach((it, i) => { const sc = Object.create(scope); sc[m.as] = it; sc.$index = i; build(n, sc, out); });
        continue;
      }
      const a = [], ta = {}, ev = {};
      for (const x of m.attrs) {
        if (x.ev) { ev[x.ev] = get(scope, x.path); continue; }
        let v = x.value;
        if (x.dyn) { v = interp(v, scope); if (v == null || v === false) continue; v = String(v); }
        a.push(x.name, v); ta[x.name] = 1;
      }
      const kids = []; build(tag === 'template' ? n.content : n, scope, kids);
      out.push({ t: 1, n, a, ta, ev, kids });
    }
  }
  function make(v) {
    if (v.t === 3) return document.createTextNode(v.d);
    const el = document.createElementNS(v.n.namespaceURI, v.n.localName);
    for (let i = 0; i < v.a.length; i += 2) el.setAttribute(v.a[i], v.a[i + 1]);
    el._ta = v.ta; el._ev = v.ev; wire(el, v.ev);
    for (const k of v.kids) el.appendChild(make(k));
    return el;
  }
  function patchChildren(parent, fresh) {
    const old = parent.childNodes;
    for (let i = 0; i < fresh.length; i++) {
      const o = old[i], f = fresh[i];
      if (!o) { parent.appendChild(make(f)); continue; }
      if (o.nodeType !== f.t || (f.t === 1 && (o.nodeName !== f.n.nodeName || o.namespaceURI !== f.n.namespaceURI))) { parent.replaceChild(make(f), o); continue; }
      if (f.t === 3) { if (o.data !== f.d) o.data = f.d; continue; }
      const prev = o._ta || {};
      for (const name in prev) if (!f.ta[name] && o.hasAttribute(name)) o.removeAttribute(name);
      for (let k = 0; k < f.a.length; k += 2) if (o.getAttribute(f.a[k]) !== f.a[k + 1]) o.setAttribute(f.a[k], f.a[k + 1]);
      o._ta = f.ta; o._ev = f.ev; wire(o, f.ev);
      patchChildren(o, f.kids);
    }
    while (old.length > fresh.length) parent.removeChild(parent.lastChild);
  }
  class DCLogic {
    constructor() { this.state = {}; this._q = false; }
    setState(x) { Object.assign(this.state, typeof x === 'function' ? x(this.state) : x); if (!this._q) { this._q = true; Promise.resolve().then(() => { this._q = false; this._render(); this.componentDidUpdate && this.componentDidUpdate(); }); } }
    _render() { const out = []; build(this._tpl, this.renderVals(), out); patchChildren(this._host, out); }
  }
  window.DCLogic = DCLogic;
  window.mountDC = (Comp, tplEl, host) => { const c = new Comp(); c._tpl = tplEl.content; c._host = host; c._render(); c.componentDidMount && c.componentDidMount(); return c; };
})();
