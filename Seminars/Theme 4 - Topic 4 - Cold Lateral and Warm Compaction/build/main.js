const { build } = require("./engine");
const specs = [...require("./content1"), ...require("./content2"), ...require("./content3"), ...require("./content4")];
// spread MCQ answer positions: rotate options so the correct one lands on a varied letter
const targets = [1, 3, 0, 2, 2, 1, 3, 2, 0, 1];
let qi = 0;
for (const d of specs) if (d.type === "mcq") {
  const t = targets[qi++ % targets.length], n = d.o.length, shift = (t - d.a + n) % n;
  d.o = d.o.map((_, i) => d.o[(i - shift + n) % n]); d.a = t;
}
build(specs, process.argv[2] || "deck.pptx").then((r) => { console.log("slides:", r.count); r.warnings.forEach((w) => console.log(w)); });
