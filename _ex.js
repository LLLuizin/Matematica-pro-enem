const fs = require("fs");
const file = process.argv[2];
const t = fs.readFileSync(file, "utf8");
const parts = t.split('slug: "');
let out = "";
for (const p of parts.slice(1)) {
  const slug = p.slice(0, p.indexOf('"'));
  const i = p.indexOf("exercicios: [");
  const vizI = p.indexOf("viz: ");
  out += "=== " + slug + "\n" + p.slice(vizI, vizI + 300).split("\n")[0] + "\n" + p.slice(i) + "\n";
}
fs.writeFileSync(process.argv[3], out);
console.log(out.length);
