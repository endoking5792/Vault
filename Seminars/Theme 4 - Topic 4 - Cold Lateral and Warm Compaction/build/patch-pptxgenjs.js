// pptxgenjs emits one <a:pPr> per text run; only the first run of a paragraph may carry it.
const fs = require("fs");
for (const f of ["node_modules/pptxgenjs/dist/pptxgen.cjs.js", "node_modules/pptxgenjs/dist/pptxgen.es.js"]) {
  let s = fs.readFileSync(f, "utf8");
  const a = "strSlideXml += paragraphPropXml.replace('<a:pPr></a:pPr>', '');";
  if (s.includes(a)) { s = s.replace(a, "if (idx === 0) " + a); fs.writeFileSync(f, s); console.log("patched", f); }
}
