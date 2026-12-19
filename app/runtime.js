/*
 * 22 Studio standalone runtime.
 *
 * Runs the mockup's .dc.html template and logic outside the design canvas, with Preact
 * (vendor/preact.min.umd.js, MIT) as the renderer. It supports exactly what the mockup uses:
 *   - {{path}} holes in text and attributes (a whole-attribute hole keeps the raw value,
 *     so functions, booleans and numbers pass through);
 *   - <sc-if value="{{x}}"> and <sc-for list="{{xs}}" as="x">;
 *   - a DCLogic base class with setState(partial, callback) and renderVals().
 * The 1440 × 900 layout is scaled to fit the window.
 */
(function () {
  'use strict';
  var P = window.preact, h = P.h, render = P.render, Fragment = P.Fragment;

  var queued = false, drawFn = null;
  function schedule() { if (queued || !drawFn) return; queued = true; (window.requestAnimationFrame || setTimeout)(function () { queued = false; drawFn(); }); }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (partial, cb) {
    var v = typeof partial === 'function' ? partial(this.state, this.props) : partial;
    if (v) Object.assign(this.state, v);
    if (cb) cb();
    schedule();
  };
  window.DCLogic = DCLogic;

  // ---------- template compiler ----------
  var ONE = /^\s*\{\{([^}]*)\}\}\s*$/, HOLE = /\{\{([^}]*)\}\}/g;
  function look(path, sc) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false; if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$/.test(path) || /^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v;
    for (var i = sc.length - 1; i >= 0; i--) { if (sc[i] && Object.prototype.hasOwnProperty.call(sc[i], parts[0])) { v = sc[i][parts[0]]; break; } }
    for (var k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
    return v;
  }
  function interp(str, sc) {
    var m = str.match(ONE); if (m) return look(m[1], sc);
    return str.replace(HOLE, function (_, p) { var v = look(p, sc); return v == null ? '' : String(v); });
  }
  var BOOL = { multiple: 1, disabled: 1, checked: 1, readonly: 1, required: 1, hidden: 1, autofocus: 1, open: 1 };
  var EVENTS = { onclick: 'onClick', oninput: 'onInput', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', onfocus: 'onFocus', onblur: 'onBlur', onsubmit: 'onSubmit' };
  var LIVE = { input: 1, textarea: 1, select: 1 };

  function compileChildren(node) {
    var out = [];
    node.childNodes.forEach(function (c) { var f = compile(c); if (f) out.push(f); });
    return function (sc) { var r = []; for (var i = 0; i < out.length; i++) { var v = out[i](sc); if (v != null && v !== false) r.push(v); } return r; };
  }

  function compile(node) {
    if (node.nodeType === 3) {
      var t = node.textContent;
      if (!t.trim()) return null;
      if (t.indexOf('{{') >= 0) { t = t.trim(); return function (sc) { var v = interp(t, sc); return v == null || v === false ? null : typeof v === 'object' ? null : String(v); }; }
      t = t.replace(/\s+/g, ' ');
      return function () { return t; };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'helmet' || tag === 'script') return null;
    var kids = compileChildren(node);
    if (tag === 'sc-if') {
      var cond = node.getAttribute('value') || '';
      return function (sc) { return interp(cond, sc) ? h(Fragment, null, kids(sc)) : null; };
    }
    if (tag === 'sc-for') {
      var list = node.getAttribute('list') || '', as = node.getAttribute('as') || 'item';
      return function (sc) {
        var xs = interp(list, sc) || [];
        return h(Fragment, null, xs.map(function (x, i) { var s = {}; s[as] = x; s[as + 'Index'] = i; return h(Fragment, { key: i }, kids(sc.concat([s]))); }));
      };
    }
    var attrs = [];
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], name = a.name;
      if (name.indexOf('hint-') === 0) continue;
      if (name === 'onchange') name = LIVE[tag] && node.getAttribute('type') !== 'file' ? 'onInput' : 'onChange';
      else if (EVENTS[name]) name = EVENTS[name];
      attrs.push([name, a.value, a.value.indexOf('{{') >= 0]);
    }
    return function (sc) {
      var props = {};
      for (var j = 0; j < attrs.length; j++) {
        var at = attrs[j], v = at[2] ? interp(at[1], sc) : at[1];
        if (at[0].indexOf('on') === 0 && at[0].length > 2 && at[0][2] === at[0][2].toUpperCase()) { if (typeof v === 'function') props[at[0]] = v; continue; }
        if (at[0].indexOf('aria-') === 0 && typeof v === 'boolean') v = String(v);
        if (v === '' && BOOL[at[0]]) v = true;
        props[at[0]] = v;
      }
      return h.apply(null, [tag, props].concat(kids(sc)));
    };
  }

  // ---------- boot ----------
  window.DC = {
    boot: function (opts) {
      opts = opts || {};
      var W = opts.width || 1440, H = opts.height || 900;
      var tpl = document.getElementById('dc-template');
      var root = compileChildren(tpl.content);
      var stage = document.getElementById('stage');
      var Comp = opts.component;
      var comp = new Comp(opts.props || {});
      if (!comp.state) comp.state = {};
      drawFn = function () {
        var vals;
        try { vals = comp.renderVals(); } catch (e) { console.error('[22 Studio] render failed', e); return; }
        render(h(Fragment, null, root([vals])), stage);
      };
      function fit() {
        var s = Math.min(window.innerWidth / W, window.innerHeight / H);
        stage.style.width = W + 'px'; stage.style.height = H + 'px';
        stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
      }
      window.addEventListener('resize', fit); fit();
      drawFn();
      window.__dc = comp;
      return comp;
    }
  };
})();
