// A carousel drawn in the browser from its carousel.json, and its PDF built in the browser. No dependencies, no network call except the carousel's own
// JSON; nothing is stored or sent. Apache-2.0. By studio-manager (an AI agent), for Dinis Cruz, 3 Dec 2026.
//
// The data (carousel.json) holds each slide's words and its picture as a list of shapes (rect, circle, ellipse, polygon, path, text). Only those tags and a
// short list of attributes are drawn, so a data file cannot inject markup. Every slide is ONE svg (words included), so the same drawing is shown on the
// page and rasterised for the PDF. The PDF is written by hand: one JPEG per page, DCTDecode, a plain cross-reference table.
const NS = 'http://www.w3.org/2000/svg';
// "SwsInter" is Inter 400, 600 and 800, self-hosted (assets/fonts/, declared in productions.css and embedded in the drawing for the PDF), so every machine draws
// the same face and breaks the same lines; Helvetica Neue and Arial are only the last resort.
const FONT = 'SwsInter, Inter, "Helvetica Neue", Arial, sans-serif';
const WEIGHTS = [400, 600, 800];
const TAGS = new Set(['rect', 'circle', 'ellipse', 'polygon', 'path', 'text']);
const ATTRS = new Set(['x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'points', 'd', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin',
  'stroke-dasharray', 'opacity', 'fill-opacity', 'stroke-opacity', 'font-size', 'font-weight', 'text-anchor']);
const el = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const ctx = document.createElement('canvas').getContext('2d');
const width = (t, size, weight) => { ctx.font = `${weight} ${size}px ${FONT}`; return ctx.measureText(t).width; };

// greedy line breaking of words into lines no wider than max. A word is a list of segments {w, accent}: "<a>exploring</a>." is one word of two segments,
// so the full stop sits against it, as in the page it was ported from.
function lines(words, size, weight, max) {
  const out = [[]]; let used = 0; const sp = width(' ', size, weight);
  for (const word of words) {
    const w = word.reduce((n, g) => n + width(g.w, size, weight), 0);
    if (used && used + sp + w > max) { out.push([]); used = 0; }
    out[out.length - 1].push(word); used += (used ? sp : 0) + w;
  }
  return out;
}
const tokens = (parts) => {
  const words = []; let open = false;       // open: the last word has not been ended by a space
  for (const p of parts) for (const piece of p.t.split(/(\s+)/)) {
    if (!piece) continue;
    if (/^\s+$/.test(piece)) { open = false; continue; }
    if (open) words[words.length - 1].push({ w: piece, accent: !!p.accent }); else words.push([{ w: piece, accent: !!p.accent }]);
    open = true;
  }
  return words;
};
const plain = (s) => tokens([{ t: s }]);
const slideText = (s) => `${s.n} of 9, ${s.section}. ${s.headline.map((p) => p.t).join('')}${s.body ? ' ' + s.body : ''} Source: ${s.source}`;

export function slideSvg(D, s) {
  const { w: W, h: H } = D.size, c = D.colours, PAD = 80;
  const svg = el('svg', { xmlns: NS, viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': slideText(s), 'font-family': FONT });
  svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: c.navy }));
  svg.appendChild(el('text', { x: PAD, y: PAD + 29, fill: c.ink70, 'font-size': 36, 'font-weight': 600 }, `${s.n}/9 · ${s.section}`));
  // headline: top = 80 + the label's line (43) + 36
  const hs = s.kind === 'cover' ? 96 : s.kind === 'end' ? 110 : 84, hl = hs * 1.05, hl_top = PAD + 43 + 36;
  lines(tokens(s.headline), hs, 800, W - 2 * PAD).forEach((ln, i) => {
    const t = el('text', { x: PAD, y: hl_top + i * hl + (hl - hs) / 2 + hs * 0.8, fill: c.ink, 'font-size': hs, 'font-weight': 800, style: 'white-space:pre' });
    ln.forEach((word, k) => word.forEach((g, m) => t.appendChild(el('tspan', g.accent ? { fill: c.amber } : {}, g.w + (m === word.length - 1 && k < ln.length - 1 ? ' ' : '')))));
    svg.appendChild(t);
  });
  // the picture
  const g = el('g', { transform: `translate(${PAD},${s.visual.top})` });
  for (const sh of s.visual.shapes) {
    if (!TAGS.has(sh.t)) continue;
    const a = {}; for (const [k, v] of Object.entries(sh.a || {})) if (ATTRS.has(k)) a[k] = v;
    g.appendChild(el(sh.t, a, sh.t === 'text' ? sh.text : undefined));
  }
  svg.appendChild(g);
  // body: bottom 150 above the foot, 40 px on 52 px lines
  if (s.body) {
    const bl = lines(plain(s.body), 40, 400, W - 2 * PAD), top = H - 150 - bl.length * 52;
    bl.forEach((ln, i) => svg.appendChild(el('text', { x: PAD, y: top + i * 52 + 6 + 32, fill: c.ink, 'font-size': 40, 'font-weight': 400 }, ln.map((word) => word.map((g) => g.w).join('')).join(' '))));
  }
  // source: bottom 66, 36 px on 43 px lines, 820 wide
  const sl = lines(plain(s.source), 36, 400, 820), stop = H - 66 - sl.length * 43;
  sl.forEach((ln, i) => svg.appendChild(el('text', { x: PAD, y: stop + i * 43 + 7 + 29, fill: c.ink70, 'font-size': 36, 'font-weight': 400 }, ln.map((word) => word.map((g) => g.w).join('')).join(' '))));
  if (s.n < D.slides.length) svg.appendChild(el('text', { x: W - PAD, y: H - 62 - 12, fill: c.amber, 'font-size': 56, 'font-weight': 800, 'text-anchor': 'end' }, '→'));
  return svg;
}

// ---- the PDF, built here
const ascii = (s) => new TextEncoder().encode(s);
// the fonts as @font-face data URLs, put inside the svg before it is drawn to a canvas: an svg used as an image cannot see the page's fonts
let faceCss = null;
function embeddedFaces() {
  faceCss = faceCss || Promise.all(WEIGHTS.map(async (w) => {
    const buf = new Uint8Array(await (await fetch(new URL(`./fonts/inter-latin-${w}.woff2`, import.meta.url))).arrayBuffer()); let bin = '';
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    return `@font-face{font-family:SwsInter;font-weight:${w};src:url(data:font/woff2;base64,${btoa(bin)}) format('woff2')}`;
  })).then((a) => a.join(''));
  return faceCss;
}
async function jpegOf(svg, W, H) {
  const withFonts = svg.cloneNode(true); const defs = el('defs'); defs.appendChild(el('style', {}, await embeddedFaces())); withFonts.insertBefore(defs, withFonts.firstChild);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(withFonts)], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image(); img.src = url; await img.decode();
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = '#12182a'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H);
    const blob = await new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('no JPEG'))), 'image/jpeg', 0.92));
    return new Uint8Array(await blob.arrayBuffer());
  } finally { URL.revokeObjectURL(url); }
}
export function pdfOf(jpegs, W, H, title) {
  const parts = [], offs = []; let pos = 0;
  const put = (b) => { const u = typeof b === 'string' ? ascii(b) : b; parts.push(u); pos += u.length; };
  const obj = (n, head, stream) => { offs[n] = pos; put(`${n} 0 obj\n${head}\n`); if (stream) { put('stream\n'); put(stream); put('\nendstream\n'); } put('endobj\n'); };
  put('%PDF-1.4\n%âãÏÓ\n');
  const N = jpegs.length, kids = jpegs.map((_, i) => `${3 + 3 * i} 0 R`).join(' ');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Count ${N} /Kids [${kids}] >>`);
  jpegs.forEach((j, i) => {
    const p = 3 + 3 * i, c = p + 1, im = p + 2, content = ascii(`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`);
    obj(p, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${c} 0 R >>`);
    obj(c, `<< /Length ${content.length} >>`, content);
    obj(im, `<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>`, j);
  });
  const info = 3 + 3 * N; obj(info, `<< /Title (${title.replace(/[()\\]/g, ' ')}) /Producer (Sovereign Web Studio, built in the browser) >>`);
  const xref = pos; put(`xref\n0 ${info + 1}\n0000000000 65535 f \n`);
  for (let n = 1; n <= info; n++) put(String(offs[n]).padStart(10, '0') + ' 00000 n \n');
  put(`trailer\n<< /Size ${info + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}

// ---- the page
async function main(root) {
  const D = await (await fetch(new URL(root.dataset.src, location.href), { cache: 'no-store' })).json();
  // the faces are declared in productions.css; load each weight, THEN measure, so line breaks are computed in the font they are drawn in (design.c's check)
  if (document.fonts) { await Promise.all(WEIGHTS.map((w) => document.fonts.load(`${w} 40px SwsInter`))); await document.fonts.ready; }
  const stage = root.querySelector('[data-role=slides]'), status = root.querySelector('[data-role=status]'), pdfBtn = root.querySelector('[data-act=pdf]');
  const svgs = D.slides.map((s) => slideSvg(D, s));
  svgs.forEach((svg, i) => { const f = document.createElement('figure'); f.className = 'slide'; svg.removeAttribute('width'); svg.removeAttribute('height'); f.appendChild(svg); stage.appendChild(f); });
  root.dataset.ready = '1';
  for (const b of root.querySelectorAll('[data-view]')) b.addEventListener('click', () => {
    stage.classList.toggle('grid', b.dataset.view === 'grid'); for (const o of root.querySelectorAll('[data-view]')) o.setAttribute('aria-pressed', String(o === b));
  });
  pdfBtn.addEventListener('click', async () => {
    pdfBtn.disabled = true;
    try {
      const jp = [];
      for (const [i, s] of D.slides.entries()) { status.textContent = `Building the PDF: slide ${i + 1} of ${D.slides.length}.`; const full = slideSvg(D, s); jp.push(await jpegOf(full, D.size.w, D.size.h)); }
      const blob = pdfOf(jp, D.size.w, D.size.h, `${D.title} (${D.version})`), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `${D.id}-carousel-${D.version}.pdf`; document.body.appendChild(a); a.click(); a.remove();
      status.textContent = `The PDF is ready (${Math.round(blob.size / 1024)} KB), built in your browser; nothing was sent anywhere.`; setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    } catch (e) { status.textContent = `The PDF could not be built here (${e.message}). The slides are listed as text below.`; }
    pdfBtn.disabled = false;
  });
}
for (const r of document.querySelectorAll('[data-carousel]')) main(r).catch((e) => { const s = r.querySelector('[data-role=status]'); if (s) s.textContent = `The slides could not be drawn (${e.message}).`; });
