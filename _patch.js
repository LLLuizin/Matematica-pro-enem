// uso: node _patch.js <arquivo.tsx> <patch.js>
// Insere, em ordem, o texto de patch.js (array de strings) logo após cada "<Laboratorio".
const fs = require("fs");
const [, , arq, patchArq] = process.argv;
const ins = require(require("path").resolve(patchArq));
let t = fs.readFileSync(arq, "utf8");
const eol = t.includes("\r\n") ? "\r\n" : "\n";
let i = 0;
let out = "";
let pos = 0;
const marca = "<Laboratorio";
while (true) {
  const k = t.indexOf(marca, pos);
  if (k < 0) break;
  out += t.slice(pos, k + marca.length);
  if (t.slice(k + marca.length, k + marca.length + 40).includes("agora=")) {
    pos = k + marca.length;
    i++;
    continue;
  }
  if (i >= ins.length) throw new Error("faltam inserções: " + i);
  out += eol + ins[i].replace(/\r?\n/g, eol);
  pos = k + marca.length;
  i++;
}
out += t.slice(pos);
if (i !== ins.length) throw new Error("laboratórios: " + i + " inserções: " + ins.length);
fs.writeFileSync(arq, out);
console.log("ok", i);
