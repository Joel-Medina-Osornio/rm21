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
  function build(tpl, scope, out) {
    for (const n of Array.from(tpl.childNodes)) {
      if (n.nodeType === 3) { const t = n.data; out.push(document.createTextNode(t.indexOf('{{') >= 0 ? interp(t, scope) : t)); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.localName;
      if (tag === 'sc-if') { if (get(scope, n.getAttribute('value').replace(/^\{\{|\}\}$/g, ''))) build(n, scope, out); continue; }
      if (tag === 'sc-for') {
        const list = get(scope, n.getAttribute('list').replace(/^\{\{|\}\}$/g, '')) || [];
        const as = n.getAttribute('as') || 'item';
        list.forEach((it, i) => { const sc = Object.create(scope); sc[as] = it; sc.$index = i; build(n, sc, out); });
        continue;
      }
      const el = n.cloneNode(false); const attrs = {}; const ev = {};
      for (const a of Array.from(el.attributes)) {
        if (a.name.startsWith('hint-placeholder')) { el.removeAttribute(a.name); continue; }
        if (EV[a.name]) { ev[EV[a.name]] = get(scope, a.value.replace(/^\{\{|\}\}$/g, '')); el.removeAttribute(a.name); continue; }
        if (a.value.indexOf('{{') >= 0) {
          const v = interp(a.value, scope);
          if (v == null || v === false) { el.removeAttribute(a.name); continue; }
          el.setAttribute(a.name, String(v));
        }
        attrs[a.name] = 1;
      }
      for (const a of Array.from(el.attributes)) attrs[a.name] = 1;
      el._ta = attrs; el._ev = ev;
      const kids = []; build(n.localName === 'template' ? n.content : n, scope, kids); kids.forEach((k) => el.appendChild(k));
      out.push(el);
    }
  }
  function patchChildren(parent, fresh) {
    const old = parent.childNodes;
    for (let i = 0; i < fresh.length; i++) {
      const o = old[i], f = fresh[i];
      if (!o) { parent.appendChild(f); bind(f); continue; }
      if (o.nodeType !== f.nodeType || o.nodeName !== f.nodeName || (o.namespaceURI !== f.namespaceURI)) { parent.replaceChild(f, o); bind(f); continue; }
      if (o.nodeType === 3) { if (o.data !== f.data) o.data = f.data; continue; }
      const prev = o._ta || {};
      for (const name in prev) if (!f._ta[name] && o.hasAttribute(name)) o.removeAttribute(name);
      for (const a of Array.from(f.attributes)) if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
      o._ta = f._ta; o._ev = f._ev; wire(o, f._ev);
      patchChildren(o, Array.from(f.childNodes));
    }
    while (old.length > fresh.length) parent.removeChild(parent.lastChild);
  }
  function bind(el) {
    if (el.nodeType !== 1) return;
    if (el._ev) wire(el, el._ev);
    for (const k of el.childNodes) bind(k);
  }
  class DCLogic {
    constructor() { this.state = {}; this._q = false; }
    setState(x) { Object.assign(this.state, typeof x === 'function' ? x(this.state) : x); if (!this._q) { this._q = true; Promise.resolve().then(() => { this._q = false; this._render(); this.componentDidUpdate && this.componentDidUpdate(); }); } }
    _render() { const out = []; build(this._tpl, this.renderVals(), out); patchChildren(this._host, out); }
  }
  window.DCLogic = DCLogic;
  window.mountDC = (Comp, tplEl, host) => { const c = new Comp(); c._tpl = tplEl.content; c._host = host; c._render(); c.componentDidMount && c.componentDidMount(); return c; };
})();
