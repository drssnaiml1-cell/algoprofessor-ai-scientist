// Render Font Awesome 6 icons (react-icons) to PNG in navy, gold and white.
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const fs = require("fs");

const names = JSON.parse(fs.readFileSync(__dirname + "/icons_needed.json", "utf8"));
const COLORS = { n: "#0B1F3A", g: "#C9A227", w: "#FFFFFF" };
fs.mkdirSync(__dirname + "/icons", { recursive: true });

(async () => {
  for (const name of names) {
    for (const [k, c] of Object.entries(COLORS)) {
      const svg = renderToStaticMarkup(React.createElement(fa[name], { color: c, size: 256 }));
      await sharp(Buffer.from(svg)).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png().toFile(`${__dirname}/icons/${name}_${k}.png`);
    }
  }
  console.log("icons:", names.length);
})();
