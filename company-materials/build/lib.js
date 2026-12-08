const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');
const SKILL = '/root/.claude/skills/synced/e8f7d05e-3ed1-48bd-a917-79ca0720bc29_92223521-e56e-41b9-8297-e5a53a8d40af/pptx';
const { applyTheme } = require(SKILL + '/scripts/apply_theme.js');
const ASSETS = path.join(__dirname, '..', 'assets');
const dims = JSON.parse(fs.readFileSync(path.join(ASSETS, 'dims.json')));

const FONT = 'Pretendard';
const sz = n => (n >= 28 ? n : n > 20 ? Math.round(n * 1.06 * 2) / 2 : Math.round(n * 1.22 * 2) / 2);
const THEME = {
  name: 'IMPIX',
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: '1C2333', lt1: 'FFFFFF', dk2: '1B2A55', lt2: 'EEF3FA',
    accent1: '2F8FD8', accent2: '4CC3D2', accent3: '5B6B94', accent4: 'F0A93B',
    accent5: '8FB4E3', accent6: 'D5DDEB', hlink: '2F8FD8', folHlink: '5B6B94',
  },
};
const HEX = { navy: '1B2A55', blue: '2F8FD8', cyan: '4CC3D2', ink: '1C2333', slate: '5B6B94', line: 'D5DDEB', tint: 'EEF3FA' };

function makeDeck(docLabel, title) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
  pres.title = title;
  pres.company = '주식회사 임픽스';
  const C = pres.SchemeColor;
  pres.defineSlideMaster({
    title: 'CONTENT',
    background: { color: 'FFFFFF' },
    objects: [
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.6, w: 12.13, h: 0.8, fontSize: 32, bold: true, color: C.text2, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
      { text: { text: 'IMPIX  |  ' + docLabel, options: { x: 0.6, y: 7.02, w: 6, h: 0.28, fontSize: 11, color: C.accent3, margin: 0 } } },
    ],
    slideNumber: { x: 11.9, y: 7.02, w: 0.83, h: 0.28, fontSize: 11, color: C.accent3, align: 'right' },
  });
  pres.defineSlideMaster({ title: 'DARK', background: { color: '1B2A55' }, objects: [] });
  return { pres, C };
}

function T(s, text, x, y, w, h, o = {}) {
  o = Object.assign({}, o);
  if (o.fontSize) o.fontSize = sz(o.fontSize); else o.fontSize = sz(14);
  if (Array.isArray(text)) text = text.map(r => (r.options && r.options.fontSize) ? Object.assign({}, r, { options: Object.assign({}, r.options, { fontSize: sz(r.options.fontSize) }) }) : r);
  s.addText(text, Object.assign({ x, y, w, h, color: '1C2333', margin: 0, valign: 'top', isTextBox: true, fontFace: FONT }, o));
}

function kicker(s, C, txt, dark) {
  T(s, txt, 0.6, 0.3, 9, 0.28, { fontSize: 11, bold: true, color: dark ? C.accent2 : C.accent1, charSpacing: 2, objectName: 'kicker' });
}

function content(pres, C, kick, title) {
  const s = pres.addSlide({ masterName: 'CONTENT' });
  kicker(s, C, kick);
  s.addText(title, { placeholder: 'title' });
  return s;
}

function card(s, C, x, y, w, h, o = {}) {
  s.addShape('roundRect', Object.assign({ x, y, w, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { type: 'none' }, objectName: 'card' }, o));
}

function img(s, name, x, y, w, h, o = {}) {
  const d = dims[name];
  if (!d) throw new Error('missing asset ' + name);
  const r = d.w / d.h;
  let iw = w, ih = w / r;
  if (ih > h) { ih = h; iw = h * r; }
  s.addImage({ path: path.join(ASSETS, name), x: x + (w - iw) / 2, y: y + (h - ih) / 2, w: iw, h: ih, objectName: name, altText: o.alt || name });
}

function circleNum(s, C, n, x, y, d = 0.56, fill) {
  s.addShape('ellipse', { x, y, w: d, h: d, fill: { color: fill || C.accent1 }, line: { type: 'none' }, objectName: 'num-bg' });
  T(s, String(n), x, y, d, d, { align: 'center', valign: 'middle', fontSize: 16, bold: true, color: C.background1, objectName: 'num' });
}

function pill(s, C, text, x, y, w, h, o = {}) {
  s.addShape('roundRect', { x, y, w, h, rectRadius: h / 2, fill: { color: o.fill || C.accent1 }, line: { type: 'none' }, objectName: 'pill-bg' });
  T(s, text, x, y, w, h, { align: 'center', valign: 'middle', fontSize: o.size || 12, bold: true, color: o.color || C.background1, objectName: 'pill' });
}

// stat: big number + unit, label, sub
function stat(s, C, x, y, w, h, num, unit, label, sub) {
  card(s, C, x, y, w, h);
  T(s, [{ text: num, options: { fontSize: 44, bold: true, color: C.text2 } }, { text: unit, options: { fontSize: 22, bold: true, color: C.accent1 } }], x + 0.3, y + 0.25, w - 0.6, 0.95, { valign: 'middle', objectName: 'stat-num' });
  T(s, label, x + 0.3, y + 1.25, w - 0.6, 0.4, { fontSize: 16, bold: true, objectName: 'stat-label' });
  if (sub) T(s, sub, x + 0.3, y + 1.68, w - 0.6, h - 1.8, { fontSize: 12, color: C.accent3, objectName: 'stat-sub' });
}

function bar(pres, s, o) {
  s.addChart(pres.charts.BAR, [{ name: o.name || o.title, labels: o.labels, values: o.values }], {
    x: o.x, y: o.y, w: o.w, h: o.h, barDir: o.dir || 'col', chartColors: [o.color || HEX.blue], barGapWidthPct: 55,
    showTitle: true, title: o.title, titleFontSize: 16, titleColor: HEX.navy, titleFontFace: '+mn-lt', titleBold: true,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 14, dataLabelColor: HEX.ink, dataLabelFontFace: '+mn-lt',
    catAxisLabelColor: HEX.slate, catAxisLabelFontSize: 13, catAxisLabelFontFace: '+mn-lt',
    valAxisHidden: true, valAxisMinVal: 0, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false,
    dataLabelFormatCode: o.fmt || '#,##0',
  });
}

async function save(pres, file) {
  await pres.writeFile({ fileName: file });
  await applyTheme(file, THEME);
}

module.exports = { sz, makeDeck, T, kicker, content, card, img, circleNum, pill, stat, bar, save, HEX, FONT, THEME };
