import type { ReactNode } from "react";
import { COR, Curva, Grade, Palco, Ponto, Rotulo, plano, type Plano } from "@/components/viz/ui";
import { br } from "@/lib/utils";

export { COR, Rotulo };

/**
 * Uma figura de exercício é uma função: recebe `r` (a pessoa já conferiu a resposta?)
 * e devolve o desenho. Antes de conferir, o que o exercício pede aparece como "?".
 */
export type Fig = (r: boolean) => ReactNode;

/* ------------------------------------------------------------------ */
/* Molduras                                                            */
/* ------------------------------------------------------------------ */

export function Figura({
  w,
  h,
  rotulo,
  legenda,
  children,
}: {
  w: number;
  h: number;
  rotulo: string;
  legenda?: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="folha-suave mx-auto max-w-[36rem] overflow-hidden">
      <div className="bg-[#fffdf7] p-2">
        <Palco w={w} h={h} rotulo={rotulo}>
          {children}
        </Palco>
      </div>
      {legenda && (
        <figcaption className="border-t border-rule px-3 py-1.5 text-[0.85rem] leading-snug text-ink-2">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}

export function Tabela({
  cab,
  linhas,
  nota,
}: {
  cab: string[];
  linhas: ReactNode[][];
  nota?: ReactNode;
}) {
  return (
    <figure className="folha-suave mx-auto max-w-[36rem] overflow-hidden bg-[#fffdf7]">
      <table className="w-full border-collapse text-center text-[0.95rem]">
        <thead>
          <tr>
            {cab.map((c, i) => (
              <th
                key={i}
                className="border-b border-rule bg-paper-2/70 px-3 py-2 font-mono text-[0.7rem] font-normal uppercase tracking-wider text-ink-2"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l, i) => (
            <tr key={i}>
              {l.map((c, j) => (
                <td key={j} className="border-b border-rule/60 px-3 py-2 font-mono">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {nota && <figcaption className="px-3 py-2 text-[0.85rem] leading-snug text-ink-2">{nota}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Setas e cotas (medidas)                                             */
/* ------------------------------------------------------------------ */

export function Seta({
  x1,
  y1,
  x2,
  y2,
  cor = COR.tinta,
  largura = 1.8,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cor?: string;
  largura?: number;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const s = 8;
  const pa = `${x2 - s * Math.cos(a - 0.45)},${y2 - s * Math.sin(a - 0.45)}`;
  const pb = `${x2 - s * Math.cos(a + 0.45)},${y2 - s * Math.sin(a + 0.45)}`;
  return (
    <g stroke={cor} strokeWidth={largura} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={`M${pa} L${x2},${y2} L${pb}`} />
    </g>
  );
}

/** Linha de medida paralela ao segmento (x1,y1)-(x2,y2), deslocada `d` pixels para um dos lados. */
export function Cota({
  x1,
  y1,
  x2,
  y2,
  txt,
  cor = COR.tinta,
  lado = 1,
  d = 14,
  tam = 12.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  txt: ReactNode;
  cor?: string;
  lado?: 1 | -1;
  d?: number;
  tam?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const nx = (-dy / L) * lado;
  const ny = (dx / L) * lado;
  const a = { x: x1 + nx * d, y: y1 + ny * d };
  const b = { x: x2 + nx * d, y: y2 + ny * d };
  const mx = (a.x + b.x) / 2 + nx * 11;
  const my = (a.y + b.y) / 2 + ny * 11 + 4;
  return (
    <g>
      <g stroke={cor} strokeWidth={1.3} strokeLinecap="round">
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        <line x1={a.x - nx * 5} y1={a.y - ny * 5} x2={a.x + nx * 5} y2={a.y + ny * 5} />
        <line x1={b.x - nx * 5} y1={b.y - ny * 5} x2={b.x + nx * 5} y2={b.y + ny * 5} />
      </g>
      <Rotulo x={mx} y={my} ancora="middle" cor={cor} tam={tam}>
        {txt}
      </Rotulo>
    </g>
  );
}

/** Quadradinho que marca o ângulo reto no vértice (x,y). `u` e `v` são as direções dos dois lados. */
export function AnguloReto({
  x,
  y,
  u,
  v,
  t = 12,
}: {
  x: number;
  y: number;
  u: [number, number];
  v: [number, number];
  t?: number;
}) {
  const lu = Math.hypot(u[0], u[1]) || 1;
  const lv = Math.hypot(v[0], v[1]) || 1;
  const a = { x: x + (u[0] / lu) * t, y: y + (u[1] / lu) * t };
  const b = { x: x + (v[0] / lv) * t, y: y + (v[1] / lv) * t };
  const c = { x: a.x + (b.x - x), y: a.y + (b.y - y) };
  return <path d={`M${a.x},${a.y} L${c.x},${c.y} L${b.x},${b.y}`} fill="none" stroke={COR.tinta} strokeWidth={1.3} />;
}

/** Arco de ângulo em (x,y), de `de` até `ate` (graus, sentido anti-horário, y para cima). */
export function Arco({
  x,
  y,
  r,
  de,
  ate,
  cor = COR.mostarda,
  largura = 2.4,
}: {
  x: number;
  y: number;
  r: number;
  de: number;
  ate: number;
  cor?: string;
  largura?: number;
}) {
  const rad = (g: number) => (g * Math.PI) / 180;
  const a = { x: x + r * Math.cos(rad(de)), y: y - r * Math.sin(rad(de)) };
  const b = { x: x + r * Math.cos(rad(ate)), y: y - r * Math.sin(rad(ate)) };
  const grande = Math.abs(ate - de) > 180 ? 1 : 0;
  return <path d={`M${a.x},${a.y} A${r},${r} 0 ${grande} 0 ${b.x},${b.y}`} fill="none" stroke={cor} strokeWidth={largura} />;
}

/* ------------------------------------------------------------------ */
/* Barras                                                              */
/* ------------------------------------------------------------------ */

export interface BarraDef {
  /** nome embaixo da barra (use \n para quebrar a linha) */
  rotulo: string;
  valor: number;
  /** texto em cima da barra (padrão: o valor) */
  texto?: string;
  /** parte de baixo, em cinza (o que já existia antes do aumento) */
  base?: number;
  cor?: string;
  /** só aparece depois de conferir a resposta */
  oculto?: boolean;
}

export function Barras({
  dados,
  r,
  max,
  w = 520,
  h = 260,
  rotulo,
  legenda,
}: {
  dados: BarraDef[];
  r: boolean;
  max?: number;
  w?: number;
  h?: number;
  rotulo: string;
  legenda?: ReactNode;
}) {
  const x0 = 24;
  const x1 = w - 24;
  const yTopo = 36;
  const yBase = h - 52;
  const alt = yBase - yTopo;
  const mx = max ?? Math.max(...dados.map((d) => d.valor)) * 1.05;
  const slot = (x1 - x0) / dados.length;
  const larg = Math.min(slot * 0.62, 84);
  return (
    <Figura w={w} h={h} rotulo={rotulo} legenda={legenda}>
      <line x1={x0} x2={x1} y1={yBase} y2={yBase} stroke={COR.tinta} strokeWidth={1.6} />
      {dados.map((d, i) => {
        const cx = x0 + slot * (i + 0.5);
        const escondida = d.oculto && !r;
        const hh = (d.valor / mx) * alt;
        const hb = ((d.base ?? 0) / mx) * alt;
        return (
          <g key={i}>
            {escondida ? (
              <rect x={cx - larg / 2} y={yBase - hh} width={larg} height={hh} fill="none" stroke={COR.suave} strokeDasharray="5 4" strokeWidth={1.5} />
            ) : (
              <>
                <rect x={cx - larg / 2} y={yBase - hh} width={larg} height={hh} fill={d.cor ?? COR.caneta} fillOpacity={0.85} stroke={COR.tinta} strokeWidth={1.3} />
                {hb > 0 && <rect x={cx - larg / 2} y={yBase - hb} width={larg} height={hb} fill={COR.fraco} stroke={COR.tinta} strokeWidth={1.3} />}
              </>
            )}
            <Rotulo x={cx} y={yBase - hh - 7} ancora="middle" tam={12}>
              {escondida ? "?" : (d.texto ?? br(d.valor))}
            </Rotulo>
            {d.rotulo.split("\n").map((linha, k) => (
              <text key={k} x={cx} y={yBase + 17 + k * 13} fontSize={11.5} textAnchor="middle" fill={COR.tinta}>
                {linha}
              </text>
            ))}
          </g>
        );
      })}
    </Figura>
  );
}

/* ------------------------------------------------------------------ */
/* Faixas (uma barra repartida em pedaços)                             */
/* ------------------------------------------------------------------ */

export interface Seg {
  /** tamanho do pedaço (na mesma unidade de `total`) */
  n: number;
  cor: string;
  txt: string;
  oculto?: boolean;
  /** texto mostrado no lugar do "?" enquanto o pedaço está escondido */
  dica?: string;
  /** escreve o texto acima da barra (para pedaços pequenos) */
  fora?: boolean;
}

export function Faixa({
  x0,
  y,
  larg,
  alt,
  total,
  segs,
  r,
  celulas,
}: {
  x0: number;
  y: number;
  larg: number;
  alt: number;
  total: number;
  segs: Seg[];
  r: boolean;
  celulas?: number;
}) {
  let acc = 0;
  return (
    <g>
      {segs.map((s, i) => {
        const xi = x0 + (acc / total) * larg;
        const wi = (s.n / total) * larg;
        acc += s.n;
        const escondido = s.oculto && !r;
        return (
          <g key={i}>
            <rect
              x={xi}
              y={y}
              width={wi}
              height={alt}
              fill={escondido ? COR.papel : s.cor}
              fillOpacity={escondido ? 1 : 0.85}
              stroke={COR.tinta}
              strokeWidth={1.4}
              strokeDasharray={escondido ? "5 4" : undefined}
            />
            <Rotulo x={xi + wi / 2} y={s.fora ? y - 7 : y + alt / 2 + 4} ancora="middle" tam={12} cor={escondido ? COR.tinta : s.fora ? COR.tinta : "#fff"}>
              {escondido ? "?" : s.txt}
            </Rotulo>
          </g>
        );
      })}
      {celulas &&
        Array.from({ length: celulas - 1 }, (_, i) => (
          <line key={i} x1={x0 + ((i + 1) * larg) / celulas} x2={x0 + ((i + 1) * larg) / celulas} y1={y} y2={y + alt} stroke={COR.tinta} strokeOpacity={0.35} />
        ))}
    </g>
  );
}

/** Barra dividida em partes iguais, com algumas pintadas (para frações). */
export function Partes({
  x0,
  y,
  larg,
  alt,
  partes,
  cheias,
  cor,
}: {
  x0: number;
  y: number;
  larg: number;
  alt: number;
  partes: number;
  cheias: number;
  cor: string;
}) {
  return (
    <g>
      {Array.from({ length: partes }, (_, k) => (
        <rect key={k} x={x0 + (k * larg) / partes} y={y} width={larg / partes} height={alt} fill={k < cheias ? cor : COR.papel} fillOpacity={k < cheias ? 0.85 : 1} stroke={COR.tinta} strokeWidth={1.3} />
      ))}
    </g>
  );
}

/** Grade n×n de quadradinhos, com os primeiros `pint` pintados (de cima para baixo, da esquerda para a direita). */
export function GradeQuad({
  x0,
  y,
  n,
  pint,
  lado,
  cor,
}: {
  x0: number;
  y: number;
  n: number;
  pint: number;
  lado: number;
  cor: string;
}) {
  return (
    <g>
      {Array.from({ length: n * n }, (_, k) => (
        <rect key={k} x={x0 + (k % n) * lado} y={y + Math.floor(k / n) * lado} width={lado} height={lado} fill={k < pint ? cor : COR.papel} fillOpacity={k < pint ? 0.9 : 1} stroke={COR.tinta} strokeOpacity={0.5} strokeWidth={0.8} />
      ))}
      <rect x={x0} y={y} width={n * lado} height={n * lado} fill="none" stroke={COR.tinta} strokeWidth={1.5} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Gráfico XY (retas, parábolas, pontos)                               */
/* ------------------------------------------------------------------ */

export interface CurvaDef {
  f: (x: number) => number;
  cor?: string;
  de?: number;
  ate?: number;
  tracejado?: string;
  /** nome da curva, escrito perto de x = rx */
  rotulo?: string;
  rx?: number;
  /** só aparece depois de conferir */
  oculta?: boolean;
}

export interface PtDef {
  x: number;
  y: number;
  rotulo?: string;
  cor?: string;
  r?: number;
  oculto?: boolean;
  dx?: number;
  dy?: number;
  ancora?: "start" | "middle" | "end";
  /** linhas pontilhadas até os eixos */
  guias?: boolean;
}

export function GraficoXY({
  xr,
  yr,
  dx = 1,
  dy = 1,
  lx,
  ly,
  tituloX,
  tituloY,
  curvas = [],
  pontos = [],
  r,
  w = 520,
  h = 320,
  m = 40,
  rotulo,
  legenda,
  extra,
}: {
  xr: [number, number];
  yr: [number, number];
  dx?: number;
  dy?: number;
  lx?: number;
  ly?: number;
  tituloX?: string;
  tituloY?: string;
  curvas?: CurvaDef[];
  pontos?: PtDef[];
  r: boolean;
  w?: number;
  h?: number;
  m?: number;
  rotulo: string;
  legenda?: ReactNode;
  extra?: (p: Plano, r: boolean) => ReactNode;
}) {
  const p = plano(xr, yr, w, h, m);
  return (
    <Figura w={w} h={h} rotulo={rotulo} legenda={legenda}>
      <Grade p={p} dx={dx} dy={dy} lx={lx} ly={ly} tituloX={tituloX} tituloY={tituloY} />
      {curvas
        .filter((c) => !(c.oculta && !r))
        .map((c, i) => (
          <g key={i}>
            <Curva p={p} f={c.f} cor={c.cor} de={c.de} ate={c.ate} tracejado={c.tracejado} />
            {c.rotulo && c.rx !== undefined && (
              <Rotulo x={p.X(c.rx)} y={p.Y(c.f(c.rx)) - 9} ancora="middle" cor={c.cor} tam={12}>
                {c.rotulo}
              </Rotulo>
            )}
          </g>
        ))}
      {extra?.(p, r)}
      {pontos
        .filter((q) => !(q.oculto && !r))
        .map((q, i) => (
          <g key={i}>
            {q.guias && (
              <g stroke={COR.tinta} strokeDasharray="4 4" strokeWidth={1.2}>
                <line x1={p.X(q.x)} x2={p.X(q.x)} y1={p.Y(0)} y2={p.Y(q.y)} />
                <line x1={p.X(0)} x2={p.X(q.x)} y1={p.Y(q.y)} y2={p.Y(q.y)} />
              </g>
            )}
            <Ponto p={p} x={q.x} y={q.y} cor={q.cor} r={q.r ?? 5.5} rotulo={q.rotulo} dx={q.dx} dy={q.dy} ancora={q.ancora} />
          </g>
        ))}
    </Figura>
  );
}

/* ------------------------------------------------------------------ */
/* Caixa em perspectiva (paralelepípedo)                               */
/* ------------------------------------------------------------------ */

export function Caixa({
  x0,
  y0,
  a,
  b,
  c,
  k,
  rA,
  rB,
  rC,
  cor = COR.canetaClaro,
  agua,
}: {
  x0: number;
  y0: number;
  /** largura, profundidade e altura */
  a: number;
  b: number;
  c: number;
  /** pixels por unidade */
  k: number;
  rA?: ReactNode;
  rB?: ReactNode;
  rC?: ReactNode;
  cor?: string;
  /** desenha a caixa cheia de água */
  agua?: boolean;
}) {
  const A = a * k;
  const C = c * k;
  const dx = b * k * 0.5;
  const dy = -b * k * 0.36;
  const pts = (...p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <g strokeLinejoin="round">
      <polygon points={pts([x0, y0], [x0 + A, y0], [x0 + A, y0 - C], [x0, y0 - C])} fill={agua ? "#bcd6ee" : cor} stroke={COR.tinta} strokeWidth={1.8} />
      <polygon points={pts([x0, y0 - C], [x0 + A, y0 - C], [x0 + A + dx, y0 - C + dy], [x0 + dx, y0 - C + dy])} fill={COR.folhaClaro} stroke={COR.tinta} strokeWidth={1.8} />
      <polygon points={pts([x0 + A, y0], [x0 + A + dx, y0 + dy], [x0 + A + dx, y0 - C + dy], [x0 + A, y0 - C])} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={1.8} />
      {rA && <Cota x1={x0} y1={y0} x2={x0 + A} y2={y0} txt={rA} lado={1} d={12} />}
      {rC && <Cota x1={x0} y1={y0} x2={x0} y2={y0 - C} txt={rC} lado={-1} d={12} />}
      {rB && <Cota x1={x0 + A} y1={y0} x2={x0 + A + dx} y2={y0 + dy} txt={rB} lado={1} d={12} />}
    </g>
  );
}
