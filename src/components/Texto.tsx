import katex from "katex";
import type { ReactNode } from "react";

function renderTex(latex: string, bloco: boolean) {
  return katex.renderToString(latex, { throwOnError: false, displayMode: bloco, strict: "ignore" });
}

export function Tex({ f, bloco = false }: { f: string; bloco?: boolean }) {
  if (bloco) return <div className="overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: renderTex(f, true) }} />;
  return <span className="inline-math" dangerouslySetInnerHTML={{ __html: renderTex(f, false) }} />;
}

function textoComEstilo(s: string, chave: string): ReactNode[] {
  const saida: ReactNode[] = [];
  let i = 0;
  let inicio = 0;
  let n = 0;
  while (i < s.length) {
    const negrito = s.startsWith("**", i);
    const italico = !negrito && s[i] === "*" && i + 1 < s.length && !/\s/.test(s[i + 1]);
    if (!negrito && !italico) { i++; continue; }
    const marcador = negrito ? "**" : "*";
    const fechamento = s.indexOf(marcador, i + marcador.length);
    if (fechamento === -1 || (italico && fechamento === i + 1)) { i += marcador.length; continue; }
    if (i > inicio) saida.push(s.slice(inicio, i));
    const conteudo = s.slice(i + marcador.length, fechamento);
    const k = chave + "-estilo-" + n++;
    saida.push(negrito
      ? <strong key={k}>{textoComEstilo(conteudo, k)}</strong>
      : <em key={k}>{textoComEstilo(conteudo, k)}</em>);
    i = fechamento + marcador.length;
    inicio = i;
  }
  if (inicio < s.length) saida.push(s.slice(inicio));
  return saida;
}

/** Separa fórmulas $...$ do texto, preservando valores monetários R$. */
function inline(s: string, chave: string): ReactNode[] {
  const saida: ReactNode[] = [];
  let textoInicio = 0;
  let busca = 0;
  let n = 0;
  while (busca < s.length) {
    const inicio = s.indexOf("$", busca);
    if (inicio === -1) break;
    if (inicio > 0 && s[inicio - 1] === "R") { busca = inicio + 1; continue; }
    const fim = s.indexOf("$", inicio + 1);
    if (fim === -1 || s.slice(inicio + 1, fim).includes("\n") || fim === inicio + 1) {
      busca = inicio + 1;
      continue;
    }
    if (inicio > textoInicio) saida.push(...textoComEstilo(s.slice(textoInicio, inicio), chave + "-texto-" + n));
    saida.push(<Tex key={chave + "-mat-" + n++} f={s.slice(inicio + 1, fim)} />);
    textoInicio = fim + 1;
    busca = textoInicio;
  }
  if (textoInicio < s.length) saida.push(...textoComEstilo(s.slice(textoInicio), chave + "-final"));
  return saida;
}

type Bloco = { t: "p"; txt: string } | { t: "ul"; itens: string[] } | { t: "f"; tex: string };

function blocos(texto: string): Bloco[] {
  const linhas = texto.trim().split("\n").map((l) => l.trim());
  const out: Bloco[] = [];
  let par: string[] = [];
  let lista: string[] = [];
  const fechaPar = () => { if (par.length) out.push({ t: "p", txt: par.join(" ") }); par = []; };
  const fechaLista = () => { if (lista.length) out.push({ t: "ul", itens: lista }); lista = []; };
  for (const l of linhas) {
    if (l === "") { fechaPar(); fechaLista(); }
    else if (l.startsWith("$$") && l.endsWith("$$") && l.length > 4) {
      fechaPar(); fechaLista(); out.push({ t: "f", tex: l.slice(2, -2) });
    } else if (l.startsWith("- ")) { fechaPar(); lista.push(l.slice(2)); }
    else { fechaLista(); par.push(l); }
  }
  fechaPar(); fechaLista();
  return out;
}

export function Texto({ children, className }: { children: string; className?: string }) {
  return (
    <div className={className ?? "prosa"}>
      {blocos(children).map((b, i) => {
        if (b.t === "p") return <p key={i}>{inline(b.txt, "p" + i)}</p>;
        if (b.t === "f") return <Tex key={i} f={b.tex} bloco />;
        return <ul key={i}>{b.itens.map((it, j) => <li key={j}>{inline(it, "l" + i + "-" + j)}</li>)}</ul>;
      })}
    </div>
  );
}

export function TextoCurto({ children }: { children: string }) {
  return <>{inline(children, "c")}</>;
}
