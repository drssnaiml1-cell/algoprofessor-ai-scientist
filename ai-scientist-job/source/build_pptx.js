// AlgoProfessor — The AI Scientist Job 2026 (navy & gold, icon-rich)
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/267b61cf-2852-4e09-bb1a-f1c118039f03_aca1a7c8-de4d-4174-ba14-212ec2169ef6/pptx/scripts/apply_theme.js");

const D = JSON.parse(fs.readFileSync(__dirname + "/content.json", "utf8"));
const HEX = { navy: "0B1F3A", navy2: "1C3A63", gold: "C9A227", pale: "F3F5F9", muted: "5A6B85", palegold: "F4ECD2", dgold: "8A6D12" };
const THEME = {
  name: "AlgoProfessor Navy Gold", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: HEX.navy, lt1: "FFFFFF", dk2: HEX.navy2, lt2: HEX.pale, accent1: HEX.gold, accent2: HEX.navy2,
    accent3: HEX.palegold, accent4: HEX.muted, accent5: "2E6DB4", accent6: HEX.dgold, hlink: "2E6DB4", folHlink: HEX.muted }
};
const OUT = __dirname + "/AlgoProfessor_AI_Scientist_2026.pptx";
const LOGO = __dirname + "/logo_orig.png", LOGO_AR = 1240 / 772;
const ICON = (n, c) => `${__dirname}/icons/${n}_${c}.png`;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "The AI Scientist - AlgoProfessor 2026";
pres.author = "Dr S Satyanarayana";
pres.company = "AlgoProfessor AI R&amp;D Solutions";
const C = pres.SchemeColor;
const W = 13.333, M = 0.6;

// ---------- layouts ----------
pres.defineSlideMaster({ title: "DARK_PLAIN", background: { color: HEX.navy }, objects: [] });
pres.defineSlideMaster({ title: "DARK", background: { color: HEX.navy }, objects: [] });
pres.defineSlideMaster({
  title: "CONTENT", background: { color: "FFFFFF" },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 1.75, y: 0.3, w: W - 3.5, h: 0.85,
      fontFace: "Cambria", fontSize: 30, bold: true, color: C.text1, valign: "middle", align: "center", margin: 0 }, text: "" } },
    { image: { path: LOGO, x: W - M - 1.15, y: 0.25, w: 1.15, h: 1.15 / LOGO_AR, altText: "AlgoProfessor logo" } },
    { text: { text: D.meta.footer, options: { x: M, y: 7.02, w: 8, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
  ],
  slideNumber: { x: W - M - 0.6, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: C.accent6, align: "right" },
});

let sec = "Opening";
const S = (m) => pres.addSlide({ masterName: m, sectionTitle: sec });
const T = (s, t) => s.addText(t, { placeholder: "title" });
const TX = (s, text, o) => s.addText(text, Object.assign({ margin: 0, isTextBox: true, valign: "top" }, o));
const card = (s, x, y, w, h, fill) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || C.background2 }, line: { color: fill || C.background2 } });
function icon(s, x, y, d, name, style = "gold") {
  // style: gold (gold disc, navy icon) | navy (navy disc, gold icon) | white (white disc, navy icon) | ring (navy disc + gold ring, gold icon)
  const fill = { gold: C.accent1, navy: C.text1, white: C.background1, ring: C.text1 }[style];
  const line = style === "ring" ? { color: C.accent1, width: 2 } : { color: fill };
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line, objectName: "icon-" + name });
  const ic = { gold: "n", navy: "g", white: "n", ring: "g" }[style], k = d * 0.52;
  s.addImage({ path: ICON(name, ic), x: x + (d - k) / 2, y: y + (d - k) / 2, w: k, h: k, altText: name.replace(/^Fa/, "") + " icon" });
}
function arrow(s, x, y, w, color) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: color || C.accent1, width: 2, endArrowType: "triangle" } });
}
function bullets(s, items, x, y, w, h, size = 16, color, gap = 8) {
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: i < items.length - 1, paraSpaceAfter: gap } })),
    { x, y, w, h, fontSize: size, color: color || C.text1, valign: "top", margin: 0, isTextBox: true });
}
function darkBadge(s) { // logo badge for dark section slides
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: W - M - 1.6, y: 0.3, w: 1.6, h: 1.6 / LOGO_AR * 0.92 + 0.12, rectRadius: 0.08, fill: { color: C.background1 }, line: { color: C.accent1, width: 1 } });
  s.addImage({ path: LOGO, x: W - M - 1.5, y: 0.36, w: 1.4, h: 1.4 / LOGO_AR, altText: "AlgoProfessor logo" });
}

const R = {};
R.title = () => {
  const s = S("DARK_PLAIN");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 0.45, w: 2.7, h: 2.7 / LOGO_AR * 0.9 + 0.15, rectRadius: 0.1, fill: { color: C.background1 }, line: { color: C.accent1, width: 1.5 } });
  s.addImage({ path: LOGO, x: M + 0.12, y: 0.5, w: 2.46, h: 2.46 / LOGO_AR, altText: "AlgoProfessor logo" });
  TX(s, D.meta.title, { x: M, y: 2.35, w: 7.4, h: 0.95, fontFace: "Cambria", fontSize: 50, bold: true, color: C.background1 });
  TX(s, D.meta.subtitle, { x: M, y: 3.35, w: 7.0, h: 0.95, fontFace: "Cambria", fontSize: 24, color: C.accent1 });
  TX(s, D.meta.tagline, { x: M, y: 4.4, w: 7.4, h: 0.45, fontSize: 17, italic: true, color: C.background2 });
  s.addText([{ text: D.meta.author, options: { bold: true, breakLine: true } }, { text: D.meta.role, options: { breakLine: true } }, { text: D.meta.date }],
    { x: M, y: 5.6, w: 7.4, h: 1.1, fontSize: 14, color: C.background1, margin: 0, valign: "top", isTextBox: true });
  // orbit figure: AI Scientist at the centre of the work
  const cx = 10.2, cy = 3.75, r = 2.15;
  s.addShape(pres.shapes.OVAL, { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, fill: { color: C.text1 }, line: { color: C.accent1, width: 1.25, dashType: "dash" }, objectName: "orbit" });
  icon(s, cx - 0.85, cy - 0.85, 1.7, "FaBrain", "ring");
  TX(s, "AI Scientist", { x: cx - 1.2, y: cy + 0.95, w: 2.4, h: 0.4, align: "center", fontSize: 15, bold: true, color: C.accent1 });
  ["FaDatabase", "FaFlask", "FaRobot", "FaChartLine", "FaRocket", "FaShieldHalved"].forEach((n, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 3, d = 0.75;
    icon(s, cx + r * Math.cos(a) - d / 2, cy + r * Math.sin(a) - d / 2, d, n, "gold");
  });
};
R.agenda = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const half = Math.ceil(d.items.length / 2);
  d.items.forEach((it, i) => {
    const col = i < half ? 0 : 1, row = i % half, x = M + 0.3 + col * 6.2, y = 1.75 + row * 1.65;
    card(s, x, y, 5.8, 1.35);
    icon(s, x + 0.25, y + 0.25, 0.85, it[3], "navy");
    TX(s, it[0], { x: x + 1.35, y: y + 0.2, w: 0.8, h: 0.35, fontSize: 13, bold: true, color: C.accent6 });
    TX(s, it[1], { x: x + 1.35, y: y + 0.48, w: 4.3, h: 0.42, fontFace: "Cambria", fontSize: 20, bold: true, color: C.text1 });
    TX(s, it[2], { x: x + 1.35, y: y + 0.9, w: 4.3, h: 0.35, fontSize: 14, color: C.accent4 });
  });
};
R.section = (d) => {
  sec = d.title;
  const s = S("DARK"); darkBadge(s);
  icon(s, M + 0.2, 2.3, 2.6, d.icon, "ring");
  TX(s, "PART " + d.num, { x: 3.8, y: 2.35, w: 8.5, h: 0.45, fontSize: 18, bold: true, color: C.accent1, charSpacing: 4 });
  TX(s, d.title, { x: 3.8, y: 2.85, w: 8.5, h: 1.3, fontFace: "Cambria", fontSize: 42, bold: true, color: C.background1, valign: "middle" });
  TX(s, d.sub, { x: 3.8, y: 4.2, w: 8.5, h: 0.6, fontSize: 20, italic: true, color: C.accent1 });
};
R.definition = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  card(s, M, 1.4, W - 2 * M, 1.85, C.text1);
  TX(s, "“", { x: M + 0.25, y: 1.35, w: 0.8, h: 1.0, fontFace: "Cambria", fontSize: 72, color: C.accent1 });
  TX(s, d.quote, { x: M + 1.1, y: 1.5, w: W - 2 * M - 1.5, h: 1.65, fontFace: "Cambria", fontSize: 18, italic: true, color: C.background1, valign: "middle" });
  const n = d.pillars.length, gap = 0.45, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.pillars.forEach((p, i) => {
    const x = M + i * (cw + gap);
    card(s, x, 3.6, cw, 3.15);
    icon(s, x + cw / 2 - 0.5, 3.8, 1.0, p[2], "navy");
    TX(s, p[0], { x: x + 0.2, y: 4.95, w: cw - 0.4, h: 0.5, align: "center", fontFace: "Cambria", fontSize: 22, bold: true, color: C.text1 });
    TX(s, p[1], { x: x + 0.25, y: 5.5, w: cw - 0.5, h: 1.15, align: "center", fontSize: 14, color: C.text2 });
    if (i < n - 1) arrow(s, x + cw + 0.05, 4.3, gap - 0.1);
  });
};
R.grid = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const cols = d.cols, rows = Math.ceil(d.cards.length / cols), gap = 0.3, top = 1.45, bottom = d.note ? 6.3 : 6.8;
  const cw = (W - 2 * M - gap * (cols - 1)) / cols, ch = (bottom - top - gap * (rows - 1)) / rows;
  d.cards.forEach((c, i) => {
    const x = M + (i % cols) * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap);
    card(s, x, y, cw, ch);
    icon(s, x + 0.25, y + 0.25, 0.8, c[2], "navy");
    TX(s, c[0], { x: x + 1.2, y: y + 0.25, w: cw - 1.35, h: 0.8, fontFace: "Cambria", fontSize: cols > 3 ? 15 : 19, bold: true, color: C.text1, valign: "middle" });
    TX(s, c[1], { x: x + 0.25, y: y + 1.25, w: cw - 0.5, h: ch - 1.35, fontSize: cols > 3 ? 14 : 16, color: C.text2 });
  });
  if (d.note) TX(s, d.note, { x: M, y: 6.45, w: W - 2 * M, h: 0.4, fontSize: 13, italic: true, color: C.accent6 });
};
R.flow = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  TX(s, d.intro, { x: M, y: 1.3, w: W - 2 * M, h: 0.4, fontSize: 17, italic: true, color: C.accent6, align: "center" });
  const n = d.steps.length, gap = 0.3, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.steps.forEach((st, i) => {
    const x = M + i * (cw + gap), cx = x + cw / 2;
    card(s, x, 2.75, cw, 2.75);
    icon(s, cx - 0.55, 1.9, 1.1, st[2], i % 2 ? "gold" : "navy");
    TX(s, String(i + 1) + ". " + st[0], { x: x + 0.1, y: 3.25, w: cw - 0.2, h: 0.5, align: "center", fontFace: "Cambria", fontSize: 19, bold: true, color: C.text1 });
    TX(s, st[1], { x: x + 0.18, y: 3.85, w: cw - 0.36, h: 1.55, align: "center", fontSize: 15, color: C.text2 });
    if (i < n - 1) arrow(s, cx + 0.6, 2.45, cw + gap - 1.2);
  });
  card(s, M, 5.85, W - 2 * M, 0.9, C.text1);
  TX(s, d.outcome, { x: M + 0.35, y: 5.85, w: W - 2 * M - 0.7, h: 0.9, fontSize: 16, bold: true, color: C.accent1, valign: "middle", align: "center" });
};
R.cards = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const n = d.cards.length, gap = 0.25, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.cards.forEach((c, i) => {
    const x = M + i * (cw + gap);
    card(s, x, 1.45, cw, 5.3);
    icon(s, x + cw / 2 - 0.6, 1.7, 1.2, c[4], "navy");
    TX(s, c[0], { x: x + 0.15, y: 3.05, w: cw - 0.3, h: 0.75, align: "center", fontFace: "Cambria", fontSize: 18, bold: true, color: C.text1, valign: "middle" });
    TX(s, c[1], { x: x + 0.2, y: 3.85, w: cw - 0.4, h: 1.2, align: "center", fontSize: 15, color: C.text2 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.2, y: 5.2, w: cw - 0.4, h: 0.62, rectRadius: 0.06, fill: { color: C.background1 }, line: { color: C.background1 } });
    TX(s, [{ text: "Who: ", options: { bold: true, color: C.accent6 } }, { text: c[2] }], { x: x + 0.3, y: 5.2, w: cw - 0.6, h: 0.62, fontSize: 13, color: C.text1, valign: "middle", align: "center" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.2, y: 5.95, w: cw - 0.4, h: 0.62, rectRadius: 0.06, fill: { color: C.accent3 }, line: { color: C.accent3 } });
    TX(s, [{ text: "When: ", options: { bold: true, color: C.accent6 } }, { text: c[3] }], { x: x + 0.3, y: 5.95, w: cw - 0.6, h: 0.62, fontSize: 13, color: C.text1, valign: "middle", align: "center" });
  });
};
R.roles = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const n = d.roles.length, gap = 0.3, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.roles.forEach((r, i) => {
    const x = M + i * (cw + gap), hi = i === n - 1;
    card(s, x, 1.45, cw, 5.3, hi ? C.text1 : C.background2);
    icon(s, x + cw / 2 - 0.55, 1.7, 1.1, r[4], hi ? "gold" : "navy");
    TX(s, r[0], { x: x + 0.15, y: 2.95, w: cw - 0.3, h: 0.5, align: "center", fontFace: "Cambria", fontSize: 21, bold: true, color: hi ? C.accent1 : C.text1 });
    [["Core question", r[1]], ["Main output", r[2]], ["Measured by", r[3]]].forEach(([k, v], j) => {
      const y = 3.6 + j * 1.02;
      TX(s, k.toUpperCase(), { x: x + 0.3, y, w: cw - 0.6, h: 0.28, fontSize: 11, bold: true, charSpacing: 1, color: hi ? C.accent1 : C.accent6 });
      TX(s, v, { x: x + 0.3, y: y + 0.28, w: cw - 0.6, h: 0.7, fontSize: 15, color: hi ? C.background1 : C.text1 });
    });
  });
};
R.scenario = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  // chip + tools
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 1.25, w: 3.7, h: 0.44, rectRadius: 0.22, fill: { color: C.accent1 }, line: { color: C.accent1 } });
  s.addImage({ path: ICON(d.icon, "n"), x: M + 0.18, y: 1.32, w: 0.3, h: 0.3, altText: d.domain + " icon" });
  TX(s, ("Scenario " + d.num + "  ·  " + d.domain).toUpperCase(), { x: M + 0.55, y: 1.25, w: 3.1, h: 0.44, fontSize: 12, bold: true, color: C.text1, valign: "middle", charSpacing: 1 });
  TX(s, "Tools: " + d.tools, { x: M + 3.95, y: 1.25, w: 8.2, h: 0.44, fontSize: 14, italic: true, color: C.accent4, valign: "middle" });
  // pipeline band
  const by = 1.9, bh = 1.3;
  card(s, M, by, W - 2 * M, bh);
  const labels = ["INPUT", "AI MODEL", "OUTPUT", "IMPACT"], seg = (W - 2 * M) / 4;
  d.pipe.forEach(([ic, lab], i) => {
    const x = M + i * seg + 0.2;
    icon(s, x, by + 0.25, 0.8, ic, i === 1 ? "gold" : "navy");
    TX(s, labels[i], { x: x + 0.95, y: by + 0.22, w: seg - 1.62, h: 0.28, fontSize: 11, bold: true, charSpacing: 1, color: C.accent6 });
    TX(s, lab, { x: x + 0.95, y: by + 0.5, w: seg - 1.62, h: 0.65, fontSize: 15, bold: true, color: C.text1 });
    if (i < 3) arrow(s, M + (i + 1) * seg - 0.32, by + 0.65, 0.42);
  });
  // bottom row
  const top = 3.4, H = 3.4;
  card(s, M, top, 3.3, H, C.text1);
  TX(s, "The situation", { x: M + 0.25, y: top + 0.2, w: 2.8, h: 0.45, fontFace: "Cambria", fontSize: 19, bold: true, color: C.accent1 });
  TX(s, d.situation, { x: M + 0.25, y: top + 0.75, w: 2.85, h: H - 0.9, fontSize: 15, color: C.background1 });
  const ax = M + 3.55, aw = 5.55;
  TX(s, "What the AI Scientist does", { x: ax, y: top, w: aw, h: 0.4, fontFace: "Cambria", fontSize: 18, bold: true, color: C.text1 });
  d.actions.forEach((a, i) => {
    const y = top + 0.5 + i * 0.58;
    s.addShape(pres.shapes.OVAL, { x: ax, y: y + 0.06, w: 0.4, h: 0.4, fill: { color: C.accent1 }, line: { color: C.accent1 } });
    TX(s, String(i + 1), { x: ax, y: y + 0.06, w: 0.4, h: 0.4, align: "center", valign: "middle", fontSize: 13, bold: true, color: C.text1 });
    TX(s, a, { x: ax + 0.55, y, w: aw - 0.55, h: 0.52, fontSize: 15, color: C.text1, valign: "middle" });
  });
  const rx = ax + aw + 0.25, rw = W - M - rx;
  card(s, rx, top, rw, H * 0.5 - 0.08);
  TX(s, "Deliverables", { x: rx + 0.2, y: top + 0.12, w: rw - 0.4, h: 0.35, fontFace: "Cambria", fontSize: 15, bold: true, color: C.text1 });
  bullets(s, d.deliverables, rx + 0.2, top + 0.52, rw - 0.35, H * 0.5 - 0.65, 13, C.text1, 3);
  card(s, rx, top + H * 0.5 + 0.08, rw, H * 0.5 - 0.08, C.accent3);
  TX(s, "Success measured by", { x: rx + 0.2, y: top + H * 0.5 + 0.2, w: rw - 0.4, h: 0.35, fontFace: "Cambria", fontSize: 15, bold: true, color: C.accent6 });
  bullets(s, d.measures, rx + 0.2, top + H * 0.5 + 0.6, rw - 0.35, H * 0.5 - 0.7, 13, C.text1, 3);
};
R.day = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  s.addShape(pres.shapes.LINE, { x: M + 0.32, y: 1.75, w: 0, h: 4.75, line: { color: C.accent1, width: 2 }, objectName: "day-line" });
  d.slots.forEach((sl, i) => {
    const y = 1.45 + i * 0.76;
    icon(s, M, y, 0.64, sl[2], i % 2 ? "gold" : "navy");
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M + 0.85, y: y + 0.1, w: 1.0, h: 0.44, rectRadius: 0.06, fill: { color: C.text1 }, line: { color: C.text1 } });
    TX(s, sl[0], { x: M + 0.85, y: y + 0.1, w: 1.0, h: 0.44, align: "center", valign: "middle", fontSize: 14, bold: true, color: C.accent1 });
    TX(s, sl[1], { x: M + 2.05, y: y + 0.05, w: 5.4, h: 0.55, fontSize: 16, color: C.text1, valign: "middle" });
  });
  card(s, 8.4, 1.45, 4.33, 5.3);
  TX(s, "Where the time goes", { x: 8.6, y: 1.6, w: 3.9, h: 0.5, fontFace: "Cambria", fontSize: 19, bold: true, color: C.text1, align: "center" });
  s.addChart(pres.charts.DOUGHNUT, [{ name: "Time", labels: ["Experiments", "Data", "Reading", "Writing", "Meetings"], values: [40, 20, 15, 15, 10] }], {
    x: 8.55, y: 2.1, w: 4.0, h: 4.5, holeSize: 55, chartColors: [HEX.navy, HEX.gold, HEX.navy2, HEX.dgold, "9AA7BC"],
    showPercent: true, showValue: false, showLegend: true, legendPos: "b", legendFontSize: 12, legendFontFace: "+mn-lt",
    dataLabelColor: "FFFFFF", dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", legendColor: HEX.navy,
  });
};
R.week = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const n = d.days.length, gap = 0.25, cw = (W - 2 * M - gap * (n - 1)) / n;
  d.days.forEach((dy, i) => {
    const x = M + i * (cw + gap), cx = x + cw / 2;
    card(s, x, 2.25, cw, 4.5);
    s.addShape(pres.shapes.OVAL, { x: cx - 0.45, y: 1.4, w: 0.9, h: 0.9, fill: { color: C.text1 }, line: { color: C.accent1, width: 2 } });
    TX(s, dy[0], { x: cx - 0.45, y: 1.4, w: 0.9, h: 0.9, align: "center", valign: "middle", fontSize: 16, bold: true, color: C.accent1 });
    if (i < n - 1) arrow(s, cx + 0.5, 1.85, cw + gap - 1.0);
    icon(s, cx - 0.45, 2.55, 0.9, dy[4], "gold");
    TX(s, dy[1], { x: x + 0.15, y: 3.6, w: cw - 0.3, h: 0.5, align: "center", fontFace: "Cambria", fontSize: 21, bold: true, color: C.text1 });
    TX(s, dy[2], { x: x + 0.2, y: 4.15, w: cw - 0.4, h: 1.3, align: "center", fontSize: 15, color: C.text2 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 5.65, w: cw - 0.3, h: 0.9, rectRadius: 0.06, fill: { color: C.accent3 }, line: { color: C.accent3 } });
    TX(s, [{ text: "Output", options: { bold: true, color: C.accent6, breakLine: true, fontSize: 11 } }, { text: dy[3] }], { x: x + 0.25, y: 5.65, w: cw - 0.5, h: 0.9, align: "center", valign: "middle", fontSize: 14, color: C.text1 });
  });
};
R.cycle = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const cx = W / 2, cy = 4.15, rx = 4.35, ry = 1.85, bw = 3.5, bh = 1.3;
  s.addShape(pres.shapes.OVAL, { x: cx - rx, y: cy - ry, w: 2 * rx, h: 2 * ry, fill: { color: C.background1 }, line: { color: C.accent1, width: 2, dashType: "dash" }, objectName: "loop" });
  s.addShape(pres.shapes.OVAL, { x: cx - 1.25, y: cy - 1.0, w: 2.5, h: 2.0, fill: { color: C.text1 }, line: { color: C.accent1, width: 2.5 } });
  s.addImage({ path: ICON("FaBrain", "g"), x: cx - 0.32, y: cy - 0.8, w: 0.64, h: 0.64, altText: "Brain icon" });
  TX(s, "Research loop", { x: cx - 1.2, y: cy - 0.05, w: 2.4, h: 0.6, align: "center", fontFace: "Cambria", fontSize: 18, bold: true, color: C.accent1 });
  d.steps.forEach((st, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / d.steps.length;
    const x = cx + rx * Math.cos(a) - bw / 2, y = cy + ry * Math.sin(a) - bh / 2;
    card(s, x, y, bw, bh);
    icon(s, x + 0.15, y + 0.3, 0.7, st[2], "navy");
    TX(s, (i + 1) + ". " + st[0], { x: x + 1.0, y: y + 0.1, w: bw - 1.1, h: 0.42, fontFace: "Cambria", fontSize: 16, bold: true, color: C.text1 });
    TX(s, st[1], { x: x + 1.0, y: y + 0.5, w: bw - 1.1, h: 0.78, fontSize: 14, color: C.text2 });
  });
};
R.jd = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const gap = 0.3, cw = (W - 2 * M - 2 * gap) / 3;
  d.cols.forEach((c, i) => {
    const x = M + i * (cw + gap), dk = i === 0;
    card(s, x, 1.45, cw, 5.3, dk ? C.text1 : C.background2);
    icon(s, x + 0.3, 1.65, 0.75, c[2], dk ? "gold" : "navy");
    TX(s, c[0], { x: x + 1.2, y: 1.65, w: cw - 1.4, h: 0.75, fontFace: "Cambria", fontSize: 21, bold: true, color: dk ? C.accent1 : C.text1, valign: "middle" });
    bullets(s, c[1], x + 0.3, 2.65, cw - 0.6, 3.9, 15, dk ? C.background1 : C.text1, 9);
  });
};
R.rowcards = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const cols = [[M + 1.0, 3.1], [4.85, 3.6], [8.6, 4.13]];
  d.head.forEach((h, i) => TX(s, h.toUpperCase(), { x: cols[i][0], y: 1.3, w: cols[i][1], h: 0.3, fontSize: 11, bold: true, charSpacing: 1, color: C.accent4 }));
  d.rows.forEach((r, i) => {
    const y = 1.7 + i * 0.68;
    card(s, M, y, W - 2 * M, 0.6, i % 2 ? C.background1 : C.background2);
    icon(s, M + 0.15, y + 0.04, 0.5, r[3], "navy");
    TX(s, r[0], { x: cols[0][0], y, w: cols[0][1], h: 0.58, fontFace: "Cambria", fontSize: 15, bold: true, color: C.text1, valign: "middle" });
    TX(s, r[1], { x: cols[1][0], y, w: cols[1][1], h: 0.58, fontSize: 14, color: C.text1, valign: "middle" });
    TX(s, r[2], { x: cols[2][0], y, w: cols[2][1], h: 0.58, fontSize: 14, italic: true, color: C.accent6, valign: "middle" });
  });
  if (d.note) TX(s, d.note, { x: M, y: 6.52, w: W - 2 * M, h: 0.35, fontSize: 13, italic: true, color: C.accent6 });
};
R.ladder = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  const n = d.rungs.length, gap = 0.15, bw = (W - 2 * M - gap * (n - 1)) / n, base = 6.75, stepH = 0.46;
  d.rungs.forEach((r, i) => {
    const h = 2.0 + i * stepH, x = M + i * (bw + gap), y = base - h, top = i === n - 1;
    const fill = top ? C.accent1 : (i % 2 ? C.text2 : C.text1);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill } });
    icon(s, x + bw / 2 - 0.38, y - 0.95, 0.76, r[2], top ? "navy" : "gold");
    TX(s, r[0], { x: x + 0.15, y: y + 0.15, w: bw - 0.3, h: 0.75, fontFace: "Cambria", fontSize: 16, bold: true, color: top ? C.text1 : C.accent1 });
    TX(s, r[1], { x: x + 0.15, y: y + 0.9, w: bw - 0.3, h: 0.9, fontSize: 14, color: top ? C.text1 : C.background1 });
  });
};
R.closing = (d) => {
  const s = S("DARK_PLAIN");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: W / 2 - 1.5, y: 0.5, w: 3.0, h: 3.0 / LOGO_AR * 0.88 + 0.18, rectRadius: 0.1, fill: { color: C.background1 }, line: { color: C.accent1, width: 1.5 } });
  s.addImage({ path: LOGO, x: W / 2 - 1.37, y: 0.56, w: 2.74, h: 2.74 / LOGO_AR, altText: "AlgoProfessor logo" });
  TX(s, d.title, { x: 1, y: 2.65, w: W - 2, h: 0.9, align: "center", fontFace: "Cambria", fontSize: 40, bold: true, color: C.background1 });
  TX(s, d.sub, { x: 1, y: 3.55, w: W - 2, h: 0.5, align: "center", fontSize: 18, italic: true, color: C.accent1 });
  const rows = [["FaGithub", d.lines[0]], ["FaEnvelope", "cto@algoprofessor.com"], ["FaGlobe", "www.algoprofessor.com"]];
  rows.forEach(([ic, t], i) => {
    const y = 4.45 + i * 0.6;
    s.addImage({ path: ICON(ic, "g"), x: 3.6, y: y + 0.07, w: 0.34, h: 0.34, altText: ic.replace(/^Fa/, "") + " icon" });
    TX(s, t, { x: 4.1, y, w: 6.5, h: 0.48, fontSize: 17, color: C.background1, valign: "middle" });
  });
  TX(s, D.meta.author, { x: 1, y: 6.45, w: W - 2, h: 0.4, align: "center", fontSize: 14, bold: true, color: C.accent1 });
};
R.sources = (d) => {
  const s = S("CONTENT"); T(s, d.title);
  s.addText(d.items.map((t, i) => ({ text: t, options: { bullet: { type: "number" }, breakLine: i < d.items.length - 1, paraSpaceAfter: 8 } })),
    { x: M, y: 1.5, w: W - 2 * M, h: 5.2, fontSize: 16, color: C.text1, valign: "top", margin: 0, isTextBox: true });
};

let last = null;
D.slides.forEach((d) => {
  const t = d.type === "section" ? d.title : (d.type === "title" ? "Opening" : sec);
  if (t !== last) { pres.addSection({ title: t }); last = t; }
  if (d.type === "section") sec = d.title;
  R[d.type](d);
});

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  // add a fade transition to every slide
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(OUT));
  for (const f of Object.keys(zip.files).filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f))) {
    let x = await zip.file(f).async("string");
    if (!x.includes("<p:transition")) x = x.replace("</p:clrMapOvr>", '</p:clrMapOvr><p:transition spd="med"><p:fade/></p:transition>');
    zip.file(f, x);
  }
  fs.writeFileSync(OUT, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  require("child_process").execSync(`zip -dq "${OUT}" "*/" || true`);
  console.log("ok");
})();
