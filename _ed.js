// uso: node _ed.js <arquivo> <patch.txt>
// patch.txt: blocos  @@@ FIND / @@@ REPL / @@@ END   (cada FIND precisa ocorrer exatamente 1 vez)
const fs = require("fs");
const [, , file, patch] = process.argv;
let src = fs.readFileSync(file, "utf8");
const crlf = src.includes("\r\n");
src = src.replace(/\r\n/g, "\n");
const p = fs.readFileSync(patch, "utf8").replace(/\r\n/g, "\n");
const re = /@@@ FIND\n([\s\S]*?)\n@@@ REPL\n([\s\S]*?)\n@@@ END/g;
let m;
let n = 0;
while ((m = re.exec(p))) {
  const f = m[1];
  const r = m[2];
  const c = src.split(f).length - 1;
  if (c !== 1) {
    console.error("ERRO: trecho aparece " + c + "x (precisa ser 1):\n" + f.slice(0, 160));
    process.exit(1);
  }
  src = src.replace(f, () => r);
  n++;
}
if (crlf) src = src.replace(/\n/g, "\r\n");
fs.writeFileSync(file, src);
console.log("ok: " + n + " trechos aplicados em " + file);
