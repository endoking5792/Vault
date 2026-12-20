// Slide engine: renders compact slide specs into a structured pptxgenjs deck.
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");

const THEME = {
  name: "Obturation Seminar",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1F2A2E", lt1: "FFFFFF", dk2: "0E3B43", lt2: "EDF4F3",
    accent1: "D9603B", accent2: "2A7F7A", accent3: "D69A2D", accent4: "6F8387",
    accent5: "B23A48", accent6: "3F8F55", hlink: "2A7F7A", folHlink: "7A5C8E",
  },
};
const HEX = THEME.colors;

const W = 13.333, H = 7.5, MX = 0.6;
const BODY_Y = 1.4, BODY_H = 5.35; // body region: 1.4 → 6.75

let pres, C;
const warnings = [];
const iconCache = {};

async function icon(name, color) {
  const key = name + color;
  if (iconCache[key]) return iconCache[key];
  const Comp = fa[name];
  if (!Comp) throw new Error("icon missing " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  iconCache[key] = "image/png;base64," + buf.toString("base64");
  return iconCache[key];
}

// ---------- text helpers ----------
function rich(str, base = {}) {
  // **bold** and __italic__ markup → runs
  const out = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__)/g;
  let last = 0, m;
  while ((m = re.exec(str))) {
    if (m.index > last) out.push({ text: str.slice(last, m.index), options: { ...base } });
    const t = m[0];
    if (t.startsWith("**")) out.push({ text: t.slice(2, -2), options: { ...base, bold: true } });
    else out.push({ text: t.slice(2, -2), options: { ...base, italic: true } });
    last = m.index + t.length;
  }
  if (last < str.length) out.push({ text: str.slice(last), options: { ...base } });
  if (!out.length) out.push({ text: "", options: { ...base } });
  return out;
}
const plain = (s) => s.replace(/\*\*|__/g, "");

function estHeight(paras, pt, w) {
  // paras: [{text, indent}] ; returns inches
  const cw = 0.5 * pt / 72; // avg Calibri char width
  let lines = 0;
  for (const p of paras) {
    const avail = Math.max(1, w - 0.25 - (p.indent || 0));
    const perLine = Math.max(5, Math.floor(avail / cw));
    // word-wrap estimate
    const words = plain(p.text).split(/\s+/);
    let l = 1, cur = 0;
    for (const wd of words) {
      const len = wd.length + 1;
      if (cur + len > perLine && cur > 0) { l++; cur = len; } else cur += len;
    }
    lines += l;
  }
  return lines * pt * 1.2 / 72 + paras.length * pt * 0.45 / 72 + 0.15;
}
function fitSize(paras, w, h, sizes = [20, 18, 17, 16, 15, 14], ctx = "") {
  for (const s of sizes) if (estHeight(paras, s, w) <= h) return s;
  warnings.push(`OVERFLOW risk: ${ctx}`);
  return sizes[sizes.length - 1];
}

function bulletRuns(items, pt, color) {
  const runs = [];
  items.forEach((it, i) => {
    const sub = it.startsWith("- ");
    const txt = sub ? it.slice(2) : it;
    const parts = rich(txt, { fontSize: sub ? pt - 1 : pt, color: sub ? C.text1 : color });
    Object.assign(parts[0].options, { bullet: sub ? { code: "2013", indent: 18 } : { indent: 18 }, indentLevel: sub ? 1 : 0, paraSpaceAfter: sub ? 3 : 6 });
    if (i < items.length - 1) parts[parts.length - 1].options.breakLine = true;
    runs.push(...parts);
  });
  return runs;
}
function addBullets(slide, items, x, y, w, h, opts = {}) {
  const paras = items.map((t) => ({ text: t.startsWith("- ") ? t.slice(2) : t, indent: t.startsWith("- ") ? 0.55 : 0.3 }));
  const pt = opts.size || fitSize(paras, w, h, opts.sizes, opts.ctx);
  slide.addText(bulletRuns(items, pt, opts.color || C.text1), {
    x, y, w, h, valign: opts.valign || "top", isTextBox: true, margin: [4, 6, 4, 2], objectName: opts.name || "Body text",
  });
  return pt;
}
function addPara(slide, text, x, y, w, h, o = {}) {
  const paras = String(text).split("\n").map((t) => ({ text: t }));
  const pt = o.size || fitSize(paras, w, h, o.sizes || [18, 17, 16, 15, 14], o.ctx);
  const runs = [];
  String(text).split("\n").forEach((line, i, arr) => {
    const r = rich(line, { fontSize: pt, color: o.color || C.text1, italic: o.italic, bold: o.bold });
    r[0].options.paraSpaceAfter = 4;
    if (i < arr.length - 1) r[r.length - 1].options.breakLine = true;
    runs.push(...r);
  });
  slide.addText(runs, { x, y, w, h, valign: o.valign || "top", align: o.align || "left", isTextBox: true, margin: o.margin ?? [3, 4, 3, 4], objectName: o.name || "Text" });
  return pt;
}

// ---------- layouts ----------
function defineLayouts() {
  pres.defineSlideMaster({
    title: "TITLE",
    background: { color: C.text2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: MX, y: 2.0, w: 9.6, h: 1.9, fontSize: 40, bold: true, color: C.background1, valign: "bottom", align: "left", fontFace: "Cambria" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: MX, y: 4.05, w: 9.6, h: 0.9, fontSize: 20, color: C.background2, valign: "top", align: "left" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "SECTION",
    background: { color: C.text2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 2.75, y: 2.35, w: 9.9, h: 1.6, fontSize: 40, bold: true, color: C.background1, valign: "bottom", align: "left", fontFace: "Cambria" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 2.75, y: 4.05, w: 9.9, h: 1.3, fontSize: 18, color: C.background2, valign: "top", align: "left" }, text: "" } },
    ],
    slideNumber: { x: 12.25, y: 6.95, w: 0.6, h: 0.35, fontSize: 11, color: C.background2, align: "right" },
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.35, w: W - 2 * MX, h: 0.85, fontSize: 30, bold: true, color: C.text2, valign: "middle", align: "left", fontFace: "Cambria", margin: 0 }, text: "" } },
      { text: { text: "Topic 4 · Cold Lateral & Warm Compaction", options: { x: MX, y: 6.98, w: 4.6, h: 0.32, fontSize: 10, color: C.accent4, margin: 0 } } },
    ],
    slideNumber: { x: 12.25, y: 6.95, w: 0.6, h: 0.35, fontSize: 11, color: C.accent4, align: "right" },
  });
}

function srcTag(slide, src) {
  if (!src) return;
  const supp = src === "SUPP" || src.startsWith("SUPP");
  const label = supp ? "SUPP" : "REPO";
  const txt = supp ? (src === "SUPP" ? "Supplementary – standard endodontic texts; verify before presenting" : src.replace(/^SUPP:?\s*/, "")) : src;
  slide.addText([
    { text: label + " · ", options: { bold: true, color: supp ? C.accent3 : C.accent2, fontSize: 10 } },
    { text: txt, options: { color: C.accent4, fontSize: 10 } },
  ], { x: 5.3, y: 6.98, w: 6.85, h: 0.32, align: "right", margin: 0, isTextBox: true, objectName: "Source tag" });
}

let currentSection = "";
function newSlide(master, title) {
  const s = pres.addSlide({ masterName: master, sectionTitle: currentSection });
  if (title) s.addText(title, { placeholder: "title" });
  return s;
}

// ---------- shape helpers ----------
function card(slide, x, y, w, h, fill = C.background2, name = "Card") {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0.5 }, rectRadius: 0.08, objectName: name });
}
async function iconCircle(slide, x, y, d, name, bg = C.accent1, fg = "FFFFFF") {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg }, objectName: "Icon circle" });
  slide.addImage({ data: await icon(name, fg), x: x + d * 0.22, y: y + d * 0.22, w: d * 0.56, h: d * 0.56, altText: name.replace(/^Fa/, "") + " icon", objectName: "Icon" });
}
function arrow(slide, x1, y1, x2, y2, color = C.accent4, width = 1.75, head = true) {
  const o = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(Math.abs(x2 - x1), 0.001), h: Math.max(Math.abs(y2 - y1), 0.001), line: { color, width }, objectName: "Arrow" };
  if (head) o.line.endArrowType = "triangle";
  if (x2 < x1) o.flipH = true;
  if (y2 < y1) o.flipV = true;
  slide.addShape(pres.shapes.LINE, o);
}
function poly(slide, pts, fill, line, name = "Shape") {
  const minx = Math.min(...pts.map((p) => p[0])), miny = Math.min(...pts.map((p) => p[1]));
  const maxx = Math.max(...pts.map((p) => p[0])), maxy = Math.max(...pts.map((p) => p[1]));
  const points = pts.map((p) => ({ x: p[0] - minx, y: p[1] - miny }));
  points.push({ close: true });
  slide.addShape(pres.shapes.CUSTOM_GEOMETRY, {
    x: minx, y: miny, w: Math.max(maxx - minx, 0.01), h: Math.max(maxy - miny, 0.01), points,
    fill: fill ? { color: fill } : { type: "none" }, line: line ? { color: line, width: 1 } : { type: "none" }, objectName: name,
  });
}

// ---------- canal diagram panel ----------
// items in canal coordinates: depth 0 (orifice) → 1 (working length / apex)
function canalPanel(slide, x, y, w, h, items = [], caption, o = {}) {
  const cap = caption ? 0.55 : 0;
  const ph = h - cap;
  const cx = x + w / 2;
  const top = y + 0.35, bot = y + ph - 0.1;
  const L = bot - top;
  const rootTop = Math.min(w * 0.36, 0.95), rootApex = 0.16;
  const canTop = o.flare === false ? 0.2 : (o.canTop || 0.56), canApex = o.canApex || 0.05;
  const hw = (d) => (canTop + (canApex - canTop) * d) / 2; // canal half width at depth
  const yd = (d) => top + L * d;
  // crown stub
  poly(slide, [[cx - rootTop / 2 - 0.12, y], [cx + rootTop / 2 + 0.12, y], [cx + rootTop / 2, top], [cx - rootTop / 2, top]], HEX.lt2, HEX.accent4, "Crown");
  // root
  poly(slide, [[cx - rootTop / 2, top], [cx + rootTop / 2, top], [cx + rootApex / 2, bot], [cx, bot + 0.07], [cx - rootApex / 2, bot]], "F4EDE4", HEX.accent4, "Root");
  // canal (empty)
  poly(slide, [[cx - hw(0), top - 0.02], [cx + hw(0), top - 0.02], [cx + hw(1), yd(1)], [cx - hw(1), yd(1)]], o.sealer ? HEX.accent3 : "FFFFFF", HEX.accent4, "Canal");
  for (const it of items) {
    if (it.t === "fill") { // homogeneous GP between depths
      const a = it.from ?? 0, b = it.to ?? 1, f = it.frac ?? 0.92;
      poly(slide, [[cx - hw(a) * f, yd(a)], [cx + hw(a) * f, yd(a)], [cx + hw(b) * f, yd(b)], [cx - hw(b) * f, yd(b)]], it.color || HEX.accent1, null, "Gutta-percha fill");
    } else if (it.t === "cone") { // cone from above orifice to depth `to`
      const b = it.to ?? 1, off = it.off || 0, f = it.frac ?? 0.6;
      const a = -0.08;
      const c0 = cx + off * hw(0), c1 = cx + off * hw(b) * 0.8;
      const w0 = hw(0) * f, w1 = Math.max(hw(b) * f * 0.6, 0.012);
      poly(slide, [[c0 - w0, yd(a)], [c0 + w0, yd(a)], [c1 + w1, yd(b)], [c1 - w1, yd(b)]], it.color || HEX.accent1, "8A3A22", "Gutta-percha cone");
    } else if (it.t === "spreader") {
      const b = it.to ?? 0.9, off = it.off ?? 0.5;
      const c0 = cx + off * hw(0), c1 = cx + off * hw(b) * 0.7;
      poly(slide, [[c0 - 0.05, y - 0.15], [c0 + 0.05, y - 0.15], [c1, yd(b)]], "9AA5A8", "4E5A5D", "Spreader");
    } else if (it.t === "plugger") {
      const b = it.to ?? 0.5, f = it.frac ?? 0.75, pw = hw(b) * f;
      slide.addShape(pres.shapes.RECTANGLE, { x: cx - pw, y: y - 0.15, w: pw * 2, h: yd(b) - y + 0.15, fill: { color: it.heat ? HEX.accent5 : "9AA5A8" }, line: { color: "4E5A5D", width: 0.75 }, objectName: it.heat ? "Heated plugger" : "Plugger" });
    } else if (it.t === "seg") {
      const a = it.from, b = it.to, f = 0.92;
      poly(slide, [[cx - hw(a) * f, yd(a)], [cx + hw(a) * f, yd(a)], [cx + hw(b) * f, yd(b)], [cx - hw(b) * f, yd(b)]], it.color || "F0A07F", "8A3A22", "Back-fill segment");
    } else if (it.t === "heat") {
      const d = it.at ?? 0.5;
      for (const s of [-1, 1]) slide.addText("≋", { x: cx + s * (hw(d) + 0.12) - 0.15, y: yd(d) - 0.17, w: 0.3, h: 0.34, fontSize: 16, color: C.accent5, align: "center", margin: 0, isTextBox: true, objectName: "Heat mark" });
    } else if (it.t === "mark") { // dimension label on right
      const d = it.at;
      arrow(slide, cx + rootTop / 2 + 0.38, yd(d), cx + hw(d) + 0.04, yd(d), C.text2, 1, true);
      slide.addText(it.label, { x: cx + rootTop / 2 + 0.4, y: yd(d) - 0.2, w: Math.max(0.5, x + w - (cx + rootTop / 2 + 0.4)), h: 0.4, fontSize: 11, color: C.text2, margin: 0, valign: "middle", isTextBox: true, objectName: "Label" });
    } else if (it.t === "lmark") { // dimension label on left
      const d = it.at;
      arrow(slide, cx - rootTop / 2 - 0.38, yd(d), cx - hw(d) - 0.04, yd(d), C.text2, 1, true);
      slide.addText(it.label, { x: x, y: yd(d) - 0.2, w: Math.max(0.5, cx - rootTop / 2 - 0.42 - x), h: 0.4, fontSize: 11, color: C.text2, margin: 0, align: "right", valign: "middle", isTextBox: true, objectName: "Label" });
    } else if (it.t === "down") {
      arrow(slide, cx, y - 0.32, cx, y - 0.02, C.accent5, 2.25, true);
    } else if (it.t === "lateral") { // lateral canal branch at depth, side
      const d = it.at, s = it.side || 1;
      const x0 = cx + s * hw(d), x1 = cx + s * (rootTop / 2 - (rootTop / 2 - rootApex / 2) * d);
      poly(slide, [[x0, yd(d) - 0.03], [x1, yd(d) - 0.01], [x1, yd(d) + 0.01], [x0, yd(d) + 0.03]], it.filled ? HEX.accent1 : "FFFFFF", HEX.accent4, "Lateral canal");
    }
  }
  if (caption) slide.addText(caption, { x: x - 0.05, y: y + ph + 0.05, w: w + 0.1, h: cap - 0.05, fontSize: 12, color: C.text2, align: "center", valign: "top", margin: 0, isTextBox: true, objectName: "Caption", bold: true });
}

// ---------- renderers ----------
const R = {};

R.title = async (d) => {
  const s = newSlide("TITLE");
  s.addText(d.title, { placeholder: "title" });
  s.addText(d.sub, { placeholder: "body" });
  s.addText(d.meta, { x: MX, y: 5.3, w: 9, h: 1.4, fontSize: 15, color: C.background2, isTextBox: true, valign: "top", margin: 0, objectName: "Presenter details" });
  // decorative canal panel on right
  canalPanel(s, 10.6, 1.0, 2.1, 5.6, [{ t: "fill", from: 0, to: 1 }], null, { canTop: 0.5 });
  return s;
};

R.sec = async (d) => {
  const s = newSlide("SECTION");
  s.addText(d.title, { placeholder: "title" });
  if (d.sub) s.addText(d.sub, { placeholder: "body" });
  s.addText(String(d.num).padStart(2, "0"), { x: MX, y: 2.3, w: 2.0, h: 1.7, fontSize: 88, bold: true, fontFace: "Cambria", color: C.accent1, valign: "bottom", margin: 0, isTextBox: true, objectName: "Section number" });
  return s;
};

R.bul = async (d) => {
  const s = newSlide("CONTENT", d.title);
  if (d.key || d.icon) {
    addBullets(s, d.b, MX, BODY_Y, 7.75, BODY_H, { ctx: d.title, sizes: [22, 20, 18, 17, 16, 15, 14] });
    const cx = 8.75, cw = W - MX - cx;
    if (d.key) {
      card(s, cx, BODY_Y + 0.1, cw, BODY_H - 0.2, C.background2, "Key point card");
      await iconCircle(s, cx + 0.35, BODY_Y + 0.45, 0.75, d.icon || "FaLightbulb");
      s.addText(d.keyLabel || "KEY POINT", { x: cx + 1.25, y: BODY_Y + 0.55, w: cw - 1.4, h: 0.55, fontSize: 14, bold: true, color: C.accent1, charSpacing: 2, margin: 0, valign: "middle", isTextBox: true, objectName: "Key label" });
      addPara(s, d.key, cx + 0.35, BODY_Y + 1.45, cw - 0.6, BODY_H - 1.75, { sizes: [20, 18, 17, 16, 15, 14], color: C.text2, ctx: d.title + " key" });
    } else {
      await iconCircle(s, 9.55, 2.55, 2.6, d.icon, C.background2, HEX.accent2);
    }
  } else {
    addBullets(s, d.b, MX, BODY_Y, W - 2 * MX, BODY_H, { ctx: d.title, sizes: [24, 22, 20, 18, 17, 16, 15, 14] });
  }
  return s;
};

R.two = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const gap = 0.35, cw = (W - 2 * MX - gap) / 2;
  const top = BODY_Y + (d.intro ? 0.65 : 0);
  if (d.intro) addPara(s, d.intro, MX, BODY_Y - 0.05, W - 2 * MX, 0.6, { sizes: [17, 16, 15, 14], ctx: d.title + " intro" });
  const hgt = BODY_H - (d.intro ? 0.65 : 0);
  const cols = [d.l, d.r];
  const icons = d.pc ? ["FaCheckCircle", "FaTimesCircle"] : [d.l.icon || "FaLayerGroup", d.r.icon || "FaFire"];
  const iconBg = d.pc ? [C.accent6, C.accent5] : [C.accent2, C.accent1];
  for (let i = 0; i < 2; i++) {
    const x = MX + i * (cw + gap);
    card(s, x, top, cw, hgt);
    await iconCircle(s, x + 0.25, top + 0.22, 0.6, icons[i], iconBg[i]);
    s.addText(cols[i].h, { x: x + 1.0, y: top + 0.2, w: cw - 1.15, h: 0.65, fontSize: 19, bold: true, color: C.text2, valign: "middle", margin: 0, isTextBox: true, objectName: "Card heading" });
    addBullets(s, cols[i].b, x + 0.2, top + 1.0, cw - 0.4, hgt - 1.1, { ctx: d.title + " col" + i, sizes: [20, 18, 17, 16, 15, 14] });
  }
  return s;
};

function splitRows(d, colW, fs) {
  const pages = [[]];
  let hAcc = 0;
  const avail = BODY_H - 0.1;
  const cellLines = (t, w) => { const per = Math.max(4, Math.floor((w - 0.2) / (0.48 * fs / 72))); let l = 1, cur = 0; for (const wd of plain(String(t)).split(/\s+/)) { const n = wd.length + 1; if (cur + n > per && cur > 0) { l++; cur = n; } else cur += n; } return l; };
  const rowH = (r) => Math.max(...r.map((c, j) => cellLines(c, colW[j]))) * fs * 1.2 / 72 + 0.14;
  const headH = rowH(d.head);
  hAcc = headH;
  for (const r of d.rows) {
    const rh = rowH(r);
    if (hAcc + rh > avail && pages[pages.length - 1].length) { pages.push([]); hAcc = headH; }
    pages[pages.length - 1].push(r);
    hAcc += rh;
  }
  return pages;
}
R.tbl = async (d) => {
  const tw = W - 2 * MX;
  const ncol = d.head.length;
  let colW;
  if (d.cw) { const sum = d.cw.reduce((a, b) => a + b, 0); colW = d.cw.map((c) => (c / sum) * tw); }
  else {
    const lens = d.head.map((h, j) => Math.max(plain(h).length, ...d.rows.map((r) => Math.min(plain(String(r[j])).length, 60))));
    const sum = lens.reduce((a, b) => a + Math.max(b, 12), 0);
    colW = lens.map((l) => (Math.max(l, 12) / sum) * tw);
  }
  let fs = d.fs, pages;
  if (!fs) { for (fs of [20, 18, 17, 16, 15, 14]) { pages = splitRows(d, colW, fs); if (pages.length === 1) break; } }
  pages = splitRows(d, colW, fs);
  const slides = [];
  for (let p = 0; p < pages.length; p++) {
    const s = newSlide("CONTENT", d.title + (p ? " (contd.)" : ""));
    const rows = [d.head.map((h) => ({ text: h, options: { bold: true, color: C.background1, fill: { color: C.text2 }, fontSize: fs, valign: "middle" } }))];
    pages[p].forEach((r, i) => rows.push(r.map((c, j) => ({
      text: rich(String(c), { fontSize: fs, color: C.text1, bold: j === 0 && !d.nobold }),
      options: { fill: { color: i % 2 ? C.background1 : C.background2 }, valign: "middle", fontSize: fs },
    }))));
    s.addTable(rows, { x: MX, y: BODY_Y, w: tw, colW, border: { type: "solid", pt: 0.75, color: "C9D6D4" }, margin: [4, 6, 4, 6], fontFace: "Calibri", objectName: "Table" });
    slides.push(s);
    if (pages.length > 1 && p > 0) s._contd = true;
  }
  return slides;
};

R.steps = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const n = d.s.length;
  const gap = 0.12, ih = (BODY_H - gap * (n - 1)) / n;
  for (let i = 0; i < n; i++) {
    const [h, t] = d.s[i];
    const y = BODY_Y + i * (ih + gap);
    card(s, MX, y, W - 2 * MX, ih, i % 2 ? C.background1 : C.background2, "Step row");
    const dd = Math.min(0.62, ih - 0.12);
    s.addShape(pres.shapes.OVAL, { x: MX + 0.18, y: y + (ih - dd) / 2, w: dd, h: dd, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: "Step number" });
    s.addText(String((d.start || 1) + i), { x: MX + 0.18, y: y + (ih - dd) / 2, w: dd, h: dd, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "Step number text" });
    s.addText(h, { x: MX + 1.0, y, w: 3.0, h: ih, fontSize: n > 6 ? 15 : 17, bold: true, color: C.text2, valign: "middle", margin: 0, isTextBox: true, objectName: "Step heading" });
    addPara(s, t, MX + 4.1, y, W - 2 * MX - 4.25, ih, { valign: "middle", sizes: [19, 18, 17, 16, 15, 14], ctx: d.title + " step " + (i + 1) });
  }
  return s;
};

R.cards = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const n = d.c.length;
  const cols = n <= 3 ? n : n === 4 ? 2 : 3;
  const rows = Math.ceil(n / cols);
  const gap = 0.3;
  const top = BODY_Y + (d.intro ? 0.6 : 0), hh = BODY_H - (d.intro ? 0.6 : 0);
  if (d.intro) addPara(s, d.intro, MX, BODY_Y - 0.05, W - 2 * MX, 0.55, { sizes: [17, 16, 15, 14], ctx: d.title + " intro" });
  const cw = (W - 2 * MX - gap * (cols - 1)) / cols, ch = (hh - gap * (rows - 1)) / rows;
  for (let i = 0; i < n; i++) {
    const c = d.c[i];
    const x = MX + (i % cols) * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap);
    card(s, x, y, cw, ch);
    await iconCircle(s, x + 0.22, y + 0.22, 0.55, c.i || "FaTooth", c.bg || C.accent2);
    s.addText(c.h, { x: x + 0.9, y: y + 0.17, w: cw - 1.05, h: 0.65, fontSize: 17, bold: true, color: C.text2, valign: "middle", margin: 0, isTextBox: true, objectName: "Card heading" });
    addPara(s, c.t, x + 0.22, y + 0.9, cw - 0.4, ch - 1.0, { sizes: [20, 18, 17, 16, 15, 14], ctx: d.title + " card " + c.h });
  }
  return s;
};

R.def = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const hasB = d.b && d.b.length;
  const ch = hasB ? 2.45 : BODY_H - 0.3;
  card(s, MX, BODY_Y + 0.05, W - 2 * MX, ch, C.background2, "Definition card");
  s.addText("“", { x: MX + 0.25, y: BODY_Y - 0.05, w: 0.8, h: 1.0, fontSize: 72, fontFace: "Cambria", color: C.accent1, margin: 0, isTextBox: true, objectName: "Quote mark" });
  s.addText(d.term, { x: MX + 1.05, y: BODY_Y + 0.2, w: 10.5, h: 0.5, fontSize: 18, bold: true, color: C.accent1, charSpacing: 1, margin: 0, isTextBox: true, objectName: "Term" });
  addPara(s, d.text, MX + 1.05, BODY_Y + 0.72, W - 2 * MX - 1.4, ch - 1.15, { italic: true, sizes: [22, 20, 18, 17, 16], color: C.text2, ctx: d.title + " def" });
  if (d.cite) s.addText("— " + d.cite, { x: MX + 1.05, y: BODY_Y + ch - 0.45, w: 10.5, h: 0.35, fontSize: 13, color: C.accent4, margin: 0, isTextBox: true, objectName: "Citation" });
  if (hasB) addBullets(s, d.b, MX, BODY_Y + ch + 0.3, W - 2 * MX, BODY_H - ch - 0.3, { ctx: d.title + " bullets" });
  return s;
};

R.stat = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const n = d.st.length, gap = 0.3, cw = (W - 2 * MX - gap * (n - 1)) / n, ch = 1.9;
  d.st.forEach((st, i) => {
    const x = MX + i * (cw + gap);
    card(s, x, BODY_Y + 0.05, cw, ch);
    s.addText(st[0], { x, y: BODY_Y + 0.15, w: cw, h: 1.0, fontSize: st[0].length > 7 ? 36 : 48, bold: true, fontFace: "Cambria", color: C.accent1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "Stat value" });
    addPara(s, st[1], x + 0.15, BODY_Y + 1.15, cw - 0.3, 0.75, { align: "center", sizes: [15, 14], color: C.text2, ctx: d.title + " stat" });
  });
  if (d.b) addBullets(s, d.b, MX, BODY_Y + ch + 0.35, W - 2 * MX, BODY_H - ch - 0.35, { ctx: d.title + " bullets" });
  return s;
};

R.timeline = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const n = d.ev.length, ly = BODY_Y + BODY_H / 2;
  s.addShape(pres.shapes.LINE, { x: MX, y: ly, w: W - 2 * MX, h: 0, line: { color: C.accent4, width: 2 }, objectName: "Timeline axis" });
  const step = (W - 2 * MX) / n;
  d.ev.forEach(([yr, txt], i) => {
    const cx = MX + step * (i + 0.5);
    s.addShape(pres.shapes.OVAL, { x: cx - 0.13, y: ly - 0.13, w: 0.26, h: 0.26, fill: { color: C.accent1 }, line: { color: C.background1, width: 2 }, objectName: "Timeline dot" });
    const up = i % 2 === 0;
    s.addText(yr, { x: cx - step / 2, y: up ? ly - 0.62 : ly + 0.2, w: step, h: 0.42, fontSize: 18, bold: true, fontFace: "Cambria", color: C.accent1, align: "center", margin: 0, isTextBox: true, objectName: "Year" });
    addPara(s, txt, cx - step / 2 - 0.15 + 0.05, up ? BODY_Y : ly + 0.65, step + 0.2, up ? ly - 0.65 - BODY_Y : BODY_Y + BODY_H - ly - 0.65, { align: "center", valign: up ? "bottom" : "top", sizes: [15, 14, 13], ctx: d.title + " " + yr });
  });
  return s;
};

R.img = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const hasB = d.b && d.b.length;
  const areaW = hasB ? 7.6 : W - 2 * MX;
  const n = d.ph.length, gap = 0.3, pw = (areaW - gap * (n - 1)) / n, phh = BODY_H - 0.1;
  for (let i = 0; i < n; i++) {
    const x = MX + i * (pw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: BODY_Y + 0.05, w: pw, h: phh, rectRadius: 0.06, fill: { color: C.background2 }, line: { color: C.accent4, width: 1.25, dashType: "dash" }, objectName: "Image placeholder" });
    s.addImage({ data: await icon("FaXRay", HEX.accent4), x: x + pw / 2 - 0.4, y: BODY_Y + phh / 2 - 0.9, w: 0.8, h: 0.8, altText: "Image placeholder icon", objectName: "Placeholder icon" });
    addPara(s, "INSERT: " + d.ph[i], x + 0.15, BODY_Y + phh / 2, pw - 0.3, phh / 2 - 0.2, { align: "center", sizes: [15, 14, 13], color: C.text2, ctx: d.title + " ph" });
  }
  if (hasB) addBullets(s, d.b, MX + areaW + 0.35, BODY_Y, W - 2 * MX - areaW - 0.35, BODY_H, { ctx: d.title + " bullets" });
  return s;
};

R.diag = async (d) => {
  const s = newSlide("CONTENT", d.title);
  const hasB = d.b && d.b.length;
  const areaW = hasB ? (d.aw || 7.4) : W - 2 * MX;
  const n = d.p.length, gap = 0.15, pw = (areaW - gap * (n - 1)) / n;
  d.p.forEach((p, i) => canalPanel(s, MX + i * (pw + gap), BODY_Y + 0.35, pw, BODY_H - 0.35, p.items, p.cap, p.o || {}));
  if (hasB) addBullets(s, d.b, MX + areaW + 0.3, BODY_Y, W - 2 * MX - areaW - 0.3, BODY_H, { ctx: d.title + " bullets", sizes: [18, 17, 16, 15, 14] });
  return s;
};

R.custom = async (d) => {
  const s = newSlide("CONTENT", d.title);
  await d.draw(s, { pres, C, HEX, addBullets, addPara, card, iconCircle, arrow, poly, canalPanel, MX, W, BODY_Y, BODY_H });
  return s;
};

R.mcq = async (d) => {
  const s = newSlide("CONTENT", d.title || "Quick Check");
  addPara(s, d.q, MX, BODY_Y, W - 2 * MX, 1.0, { sizes: [22, 20, 18, 17], bold: true, color: C.text2, ctx: "mcq q" });
  const gap = 0.25, cw = (W - 2 * MX - gap) / 2, ch = 0.95;
  d.o.forEach((o, i) => {
    const x = MX + (i % 2) * (cw + gap), y = BODY_Y + 1.15 + Math.floor(i / 2) * (ch + gap);
    card(s, x, y, cw, ch);
    s.addText("ABCD"[i], { x: x + 0.15, y: y + 0.15, w: 0.65, h: 0.65, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, shape: pres.shapes.OVAL, fill: { color: C.accent2 }, isTextBox: true, objectName: "Option letter" });
    addPara(s, o, x + 0.95, y, cw - 1.05, ch, { valign: "middle", sizes: [17, 16, 15, 14], ctx: "mcq opt" });
  });
  const ay = BODY_Y + 1.15 + 2 * (ch + gap) + 0.05;
  card(s, MX, ay, W - 2 * MX, BODY_Y + BODY_H - ay, "E3F0E6", "Answer card");
  addPara(s, `**Answer: ${"ABCD"[d.a]}.** ${d.e}`, MX + 0.2, ay, W - 2 * MX - 0.4, BODY_Y + BODY_H - ay, { valign: "middle", sizes: [17, 16, 15, 14], ctx: "mcq ans" });
  return s;
};

R.refs = async (d) => {
  const s = newSlide("CONTENT", d.title);
  addBullets(s, d.b, MX, BODY_Y, W - 2 * MX, BODY_H, { sizes: [15, 14, 13], ctx: d.title });
  return s;
};

R.end = async (d) => {
  const s = newSlide("TITLE");
  s.addText(d.title, { placeholder: "title" });
  s.addText(d.sub || "", { placeholder: "body" });
  canalPanel(s, 10.6, 1.0, 2.1, 5.6, [{ t: "fill", from: 0, to: 1 }, { t: "lateral", at: 0.6, side: 1, filled: true }], null, { canTop: 0.5 });
  return s;
};

async function build(specs, out) {
  pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Root Canal Obturation Techniques: Cold Lateral Compaction and Warm Compaction";
  pres.subject = "Endodontics seminar – Theme 4, Topic 4";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  C = pres.SchemeColor;
  defineLayouts();
  let count = 0;
  for (const d of specs) {
    if (d.type === "sec") { currentSection = d.title; pres.addSection({ title: d.title }); }
    if (d.type === "title") { currentSection = "Introduction"; pres.addSection({ title: "Introduction" }); }
    const fn = R[d.type];
    if (!fn) throw new Error("unknown type " + d.type);
    let res = await fn(d);
    const arr = Array.isArray(res) ? res : [res];
    arr.forEach((s, i) => {
      if (d.src && !["sec", "title", "end"].includes(d.type)) srcTag(s, d.src);
      if (d.n) s.addNotes(i ? "(Continued) " + d.n : d.n);
      count++;
    });
  }
  await pres.writeFile({ fileName: out });
  // Theme colours are written by an external helper (apply_theme.js); without it PowerPoint shows the stock Office palette.
  if (process.env.PPTX_SKILL) {
    const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
    await applyTheme(out, THEME);
  } else warnings.push("PPTX_SKILL not set: theme colours not applied");
  return { count, warnings };
}

module.exports = { build, THEME };
