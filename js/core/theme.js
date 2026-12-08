(function (P) {
  const DEFAULT = { color: '#0f5a4f', accent: '#f2c14e', logo: null };
  P.brandPresets = [
    { color: '#0f5a4f', accent: '#f2c14e' }, { color: '#1d4e89', accent: '#f4a259' }, { color: '#7a2e2e', accent: '#e9c46a' },
    { color: '#2f5d1e', accent: '#f6d55c' }, { color: '#4b3b8f', accent: '#5ed3c6' }, { color: '#8a4b12', accent: '#ffd166' },
  ];

  const hex = (s) => { const m = /^#?([0-9a-f]{6})$/i.exec(String(s || '').trim()); return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : null; };
  const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const lum = (rgb) => { const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const BLACK = [0, 0, 0], WHITE = [255, 255, 255], NIGHT = [14, 22, 20];

  // white text on the brand colour must reach 4.5:1, so a light pick is darkened until it does
  function readable(rgb) {
    let c = rgb;
    for (let i = 0; i < 20 && lum(c) > 0.18; i++) c = mix(c, BLACK, 0.1);
    return c;
  }
  P.readableColor = (c) => toHex(readable(hex(c) || hex(DEFAULT.color)));
  P.contrast = (a, b) => { const x = lum(hex(a)), y = lum(hex(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  function palette(brand, dark) {
    const base = readable(hex(brand.color) || hex(DEFAULT.color));
    const accent = hex(brand.accent) || hex(DEFAULT.accent);
    const tint = (t) => toHex(dark ? mix(base, NIGHT, t) : mix(base, WHITE, t));
    return {
      '--brand-950': toHex(mix(base, BLACK, 0.55)), '--brand-900': toHex(mix(base, BLACK, 0.35)), '--brand-800': toHex(dark ? mix(base, WHITE, 0.45) : mix(base, BLACK, 0.18)),
      '--brand-700': toHex(base), '--brand-600': toHex(dark ? mix(base, WHITE, 0.4) : mix(base, WHITE, 0.12)),
      '--brand-100': tint(dark ? 0.62 : 0.84), '--brand-50': tint(dark ? 0.76 : 0.92),
      '--primary-hover': toHex(dark ? mix(base, WHITE, 0.12) : mix(base, BLACK, 0.18)),
      '--gold': toHex(accent), '--ring': '0 0 0 3px rgba(' + base.map(Math.round).join(',') + ',' + (dark ? 0.55 : 0.28) + ')',
    };
  }

  P.brand = (tenant) => Object.assign({}, DEFAULT, (tenant || P.tenant() || {}).brand || {});

  const TKEY = 'vp.theme';
  const read = () => { try { return localStorage.getItem(TKEY); } catch (e) { return null; } };
  P.theme = {
    get: () => (read() === 'dark' ? 'dark' : 'light'),
    toggle() { try { localStorage.setItem(TKEY, P.theme.get() === 'dark' ? 'light' : 'dark'); } catch (e) { /* storage blocked */ } P.render(); },
    apply() {
      const root = document.documentElement;
      if (!root.style || !root.style.setProperty) return;
      const dark = P.theme.get() === 'dark';
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      const vars = palette(P.brand(), dark);
      for (const k in vars) root.style.setProperty(k, vars[k]);
    },
  };
})(window.P);
