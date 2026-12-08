window.P = window.P || {};
(function (P) {
  const dict = { vi: {}, en: {} };
  const missing = {};
  const LOCALES = { vi: 'vi-VN', en: 'en-US' };

  P.locale = localStorage.getItem('vp.locale') || 'vi';

  function humanize(key) {
    const last = String(key).split('.').pop().replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
    return last.charAt(0).toUpperCase() + last.slice(1);
  }

  P.i18n = {
    dict, missing, locales: ['vi', 'en'],
    // map: { key: ['tiếng Việt', 'English'] }
    add(map) {
      for (const k in map) {
        const v = map[k];
        dict.vi[k] = v[0];
        dict.en[k] = v[1] === undefined ? v[0] : v[1];
      }
    },
    has(key) { return dict.vi[key] != null || dict.en[key] != null; },
    set(locale) {
      P.locale = locale;
      localStorage.setItem('vp.locale', locale);
      document.documentElement.lang = locale;
      if (P.render) P.render();
    },
  };

  function resolve(key, locale) {
    let s = dict[locale][key];
    if (s == null) s = dict.vi[key];
    return s;
  }

  P.t = function (key, params, locale) {
    let s = resolve(key, locale || P.locale);
    if (s == null) {
      missing[key] = (missing[key] || 0) + 1;
      s = humanize(key);
    }
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (params[k] != null ? params[k] : m));
    return s;
  };
  // first key that exists, else humanized last key
  P.tAny = function (keys, params) {
    for (const k of keys) if (P.i18n.has(k)) return P.t(k, params);
    return P.t(keys[keys.length - 1], params);
  };
  P.lbl = (x) => (typeof x === 'function' ? x() : x);
  P.tf = (name) => P.tAny(['f.' + name]);
  P.ts = (code) => (code == null || code === '' ? '' : P.tAny(['st.' + code]));
  P.L = (v, locale) => (v == null ? '' : typeof v === 'object' ? v[locale || P.locale] || v.vi || '' : String(v));

  const loc = () => LOCALES[P.locale];
  P.fmt = {
    num(n, digits) {
      if (n == null || n === '') return '';
      return new Intl.NumberFormat(loc(), { maximumFractionDigits: digits == null ? 2 : digits }).format(n);
    },
    money(n, cur) {
      if (n == null || n === '') return '';
      cur = cur || 'VND';
      return new Intl.NumberFormat(loc(), { style: 'currency', currency: cur, maximumFractionDigits: cur === 'VND' ? 0 : 2 }).format(n);
    },
    // Vietnamese readers expect "1,2 tỷ" and "850 tr", not Intl's "1,2 T"
    compact(n) {
      if (n == null || n === '') return '';
      const a = Math.abs(n);
      const steps = P.locale === 'vi' ? [[1e9, ' tỷ'], [1e6, ' tr'], [1e3, ' nghìn']] : [[1e9, 'B'], [1e6, 'M'], [1e3, 'K']];
      const s = steps.find(([v]) => a >= v);
      return s ? P.fmt.num(n / s[0], a / s[0] >= 100 ? 0 : 1) + s[1] : P.fmt.num(n, 0);
    },
    // 'YYYY-MM' to a short axis label: "T11/26" or "Nov 26"
    month(code) {
      const [y, m] = String(code).split('-');
      return P.locale === 'vi' ? 'T' + Number(m) + '/' + y.slice(2) : new Intl.DateTimeFormat('en-US', { month: 'short' }).format(new Date(Number(y), Number(m) - 1, 1)) + ' ' + y.slice(2);
    },
    vnd(n) { return n == null || n === '' ? '' : P.fmt.compact(n) + ' ₫'; },
    pct(n, digits) {
      if (n == null) return '';
      return new Intl.NumberFormat(loc(), { style: 'percent', maximumFractionDigits: digits == null ? 0 : digits }).format(n);
    },
    date(d) {
      if (!d) return '';
      return new Intl.DateTimeFormat(loc(), { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(d));
    },
    datetime(d) {
      if (!d) return '';
      return new Intl.DateTimeFormat(loc(), { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(d));
    },
    rel(d) {
      if (!d) return '';
      const days = Math.round((new Date(d) - new Date()) / 864e5);
      return new Intl.RelativeTimeFormat(loc(), { numeric: 'auto' }).format(days, 'day');
    },
  };

  // diacritic-insensitive match: "thuoc" finds "Thuốc"
  P.norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  P.collate = (a, b) => String(a).localeCompare(String(b), loc(), { numeric: true });
})(window.P);
