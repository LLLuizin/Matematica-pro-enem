"use client";

import { useEffect, useId, useState, type PointerEvent, type ReactNode } from "react";
import { clamp, cn } from "@/lib/utils";

export const COR = {
  tinta: "#1c2230",
  tomate: "#cf4128",
  caneta: "#234f94",
  folha: "#2b6a4d",
  mostarda: "#b97b00",
  fraco: "#d3c9b0",
  papel: "#fffdf7",
  suave: "#7b8294",
  tomateClaro: "#f6d9d0",
  canetaClaro: "#d6e1f1",
  folhaClaro: "#d3e7dc",
  mostardaClaro: "#f6e3b0",
} as const;

/* ---------- moldura: palco (SVG) + controles + leituras ---------- */

export interface Desafio {
  texto: string;
  /** verdadeiro enquanto a pessoa está na situação pedida; depois de cumprido, fica marcado */
  feito: boolean;
}

export function Laboratorio({
  palco,
  controles,
  leituras,
  agora,
  desafios,
}: {
  palco: ReactNode;
  controles?: ReactNode;
  leituras?: ReactNode;
  /** frase em linguagem simples que descreve, com os números atuais, o que a figura está mostrando */
  agora?: ReactNode;
  /** pequenas missões que a pessoa cumpre mexendo na figura */
  desafios?: Desafio[];
}) {
  const [ganhos, setGanhos] = useState<string[]>([]);
  const novos = (desafios ?? []).filter((d) => d.feito && !ganhos.includes(d.texto));
  useEffect(() => {
    if (novos.length > 0) setGanhos((atuais) => [...atuais, ...novos.map((d) => d.texto)]);
  }, [novos.map((d) => d.texto).join("|")]);
  const [explorou, setExplorou] = useState(false);
  const lista = (desafios ?? []).map((d) => ({ ...d, feito: d.feito || ganhos.includes(d.texto) }));
  const total = lista.filter((d) => d.feito).length;

  return (
    <figure className="folha overflow-hidden" onChangeCapture={() => setExplorou(true)} onPointerUp={() => setExplorou(true)} onKeyUp={() => setExplorou(true)}>
      <div className="grid md:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div className="bg-[#fffdf7] p-2 md:p-4">{palco}</div>
        <div className="flex flex-col gap-4 border-t-[1.5px] border-ink bg-paper-2/60 p-4 md:border-l-[1.5px] md:border-t-0">
          {controles}
          {leituras}
        </div>
      </div>
      <div className="border-t border-rule bg-mostarda-claro/30 px-4 py-3">
        <p className="rotulo mb-1 text-mostarda">Aprenda mexendo</p>
        <p className="text-sm leading-relaxed text-ink-2">
          Antes de mover os controles, tente prever o que vai acontecer. Depois mude um valor por vez e observe como o desenho e os números se transformam.
        </p>
        <p className="mt-2 text-sm font-medium text-folha" aria-live="polite">
          {explorou ? "Você já explorou o simulador. Tente explicar com suas palavras por que o resultado mudou." : "Faça um primeiro teste: mova qualquer controle ou escolha outra opção."}
        </p>
      </div>
      {agora && (
        <div className="border-t-[1.5px] border-ink bg-caneta-claro/40 px-4 py-3">
          <p className="rotulo mb-1 text-caneta">O que está acontecendo</p>
          <div className="text-[1rem] leading-relaxed text-ink" aria-live="polite">
            {agora}
          </div>
        </div>
      )}
      {lista.length > 0 && (
        <div className="border-t border-rule bg-mostarda-claro/30 px-4 py-3">
          <p className="rotulo mb-2 text-mostarda">
            Experimente · {total} de {lista.length}
          </p>
          <ul className="space-y-1.5">
            {lista.map((d) => (
              <li key={d.texto} className="flex items-start gap-2.5 text-[0.95rem] leading-snug">
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid h-5 w-5 shrink-0 place-items-center border text-xs font-bold",
                    d.feito ? "border-folha bg-folha text-white" : "border-ink bg-[#fffdf7]",
                  )}
                >
                  {d.feito ? "✓" : ""}
                </span>
                <span className={d.feito ? "text-ink-2" : ""}>
                  {d.texto}
                  {d.feito && <span className="sr-only"> (feito)</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

export function Palco({
  w,
  h,
  rotulo,
  children,
}: {
  w: number;
  h: number;
  rotulo: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={rotulo} className="block h-auto w-full select-none">
      {children}
    </svg>
  );
}

/* ---------- controles ---------- */

export function Controle({
  rotulo,
  valor,
  min,
  max,
  passo = 1,
  onChange,
  formato,
}: {
  rotulo: string;
  valor: number;
  min: number;
  max: number;
  passo?: number;
  onChange: (v: number) => void;
  formato?: (v: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm">
        <span className="text-ink-2">{rotulo}</span>
        <output className="font-mono text-[0.95rem] font-medium">{formato ? formato(valor) : valor}</output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => onChange(clamp(Number(e.target.value), min, max))}
      />
    </div>
  );
}

export function Opcoes<T extends string>({
  rotulo,
  valor,
  opcoes,
  onChange,
}: {
  rotulo?: string;
  valor: T;
  opcoes: { id: T; nome: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      {rotulo && <p className="mb-1 text-sm text-ink-2">{rotulo}</p>}
      <div role="radiogroup" aria-label={rotulo} className="flex flex-wrap gap-1.5">
        {opcoes.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={valor === o.id}
            onClick={() => onChange(o.id)}
            className={cn(
              "border border-ink px-2.5 py-1 text-sm transition-colors",
              valor === o.id ? "bg-ink text-paper" : "bg-[#fffdf7] hover:bg-mostarda-claro/60",
            )}
          >
            {o.nome}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Botao({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-ink bg-[#fffdf7] px-3 py-1.5 text-sm hover:bg-mostarda-claro/60"
    >
      {children}
    </button>
  );
}

/* ---------- leituras (números calculados) ---------- */

export interface ItemLeitura {
  rotulo: string;
  valor: string;
  cor?: string;
  grande?: boolean;
}

export function Leitura({ itens }: { itens: ItemLeitura[] }) {
  return (
    <dl className="space-y-1.5 border-t border-rule pt-3">
      {itens.map((i) => (
        <div key={i.rotulo} className="flex items-baseline justify-between gap-3">
          <dt className="text-sm text-ink-2">{i.rotulo}</dt>
          <dd
            className={cn("text-right font-mono font-medium", i.grande ? "text-lg" : "text-[0.95rem]")}
            style={{ color: i.cor }}
          >
            {i.valor}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- plano cartesiano ---------- */

export interface Plano {
  W: number;
  H: number;
  m: number;
  xr: [number, number];
  yr: [number, number];
  X: (x: number) => number;
  Y: (y: number) => number;
  /** inversas: da posição na tela para o valor no gráfico */
  ix: (X: number) => number;
  iy: (Y: number) => number;
}

export function plano(
  xr: [number, number],
  yr: [number, number],
  W = 520,
  H = 340,
  m = 36,
): Plano {
  return {
    W,
    H,
    m,
    xr,
    yr,
    X: (x) => m + ((x - xr[0]) / (xr[1] - xr[0])) * (W - 2 * m),
    Y: (y) => H - m - ((y - yr[0]) / (yr[1] - yr[0])) * (H - 2 * m),
    ix: (X) => xr[0] + ((X - m) / (W - 2 * m)) * (xr[1] - xr[0]),
    iy: (Y) => yr[0] + ((H - m - Y) / (H - 2 * m)) * (yr[1] - yr[0]),
  };
}

/**
 * Bolinha que a pessoa pode arrastar com o mouse ou o dedo.
 * `aoMover` recebe a posição já na escala do desenho (as coordenadas do viewBox).
 */
export function Alca({
  cx,
  cy,
  cor = COR.tomate,
  r = 8,
  rotulo,
  aoMover,
}: {
  cx: number;
  cy: number;
  cor?: string;
  r?: number;
  rotulo: string;
  aoMover: (x: number, y: number) => void;
}) {
  const mover = (e: PointerEvent<SVGGElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const svg = e.currentTarget.ownerSVGElement;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const q = pt.matrixTransform(m.inverse());
    aoMover(q.x, q.y);
  };
  return (
    <g
      role="img"
      aria-label={rotulo}
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={mover}
      onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)}
      style={{ cursor: "grab", touchAction: "none" }}
    >
      <circle cx={cx} cy={cy} r={r + 12} fill="transparent" />
      <circle cx={cx} cy={cy} r={r + 4} fill={cor} fillOpacity={0.22} />
      <circle cx={cx} cy={cy} r={r} fill={cor} stroke={COR.tinta} strokeWidth={2} />
    </g>
  );
}

function marcas(a: number, b: number, passo: number): number[] {
  const out: number[] = [];
  const inicio = Math.ceil(a / passo - 1e-9);
  const fim = Math.floor(b / passo + 1e-9);
  for (let i = inicio; i <= fim; i++) out.push(Math.round(i * passo * 1e6) / 1e6);
  return out;
}

const fmt = (n: number) => String(n).replace(".", ",");

export function Grade({
  p,
  dx = 1,
  dy = 1,
  lx,
  ly,
  tituloX,
  tituloY,
}: {
  p: Plano;
  dx?: number;
  dy?: number;
  /** passo dos números escritos nos eixos */
  lx?: number;
  ly?: number;
  tituloX?: string;
  tituloY?: string;
}) {
  const px = lx ?? dx;
  const py = ly ?? dy;
  const xs = marcas(p.xr[0], p.xr[1], dx);
  const ys = marcas(p.yr[0], p.yr[1], dy);
  const eixoX = p.yr[0] <= 0 && p.yr[1] >= 0 ? p.Y(0) : p.Y(p.yr[0]);
  const eixoY = p.xr[0] <= 0 && p.xr[1] >= 0 ? p.X(0) : p.X(p.xr[0]);
  return (
    <g>
      <rect x={p.m} y={p.m} width={p.W - 2 * p.m} height={p.H - 2 * p.m} fill={COR.papel} stroke={COR.fraco} />
      {xs.map((x) => (
        <line key={`gx${x}`} x1={p.X(x)} x2={p.X(x)} y1={p.m} y2={p.H - p.m} stroke="#234f94" strokeOpacity={0.1} />
      ))}
      {ys.map((y) => (
        <line key={`gy${y}`} y1={p.Y(y)} y2={p.Y(y)} x1={p.m} x2={p.W - p.m} stroke="#234f94" strokeOpacity={0.1} />
      ))}
      <line x1={p.m} x2={p.W - p.m} y1={eixoX} y2={eixoX} stroke={COR.tinta} strokeWidth={1.5} />
      <line y1={p.m} y2={p.H - p.m} x1={eixoY} x2={eixoY} stroke={COR.tinta} strokeWidth={1.5} />
      {marcas(p.xr[0], p.xr[1], px).map((x) => (
        <text key={`tx${x}`} x={p.X(x)} y={p.H - p.m + 15} fontSize={11} textAnchor="middle" fill={COR.suave}>
          {fmt(x)}
        </text>
      ))}
      {marcas(p.yr[0], p.yr[1], py).map((y) => (
        <text key={`ty${y}`} x={p.m - 6} y={p.Y(y) + 4} fontSize={11} textAnchor="end" fill={COR.suave}>
          {fmt(y)}
        </text>
      ))}
      {tituloX && (
        <text x={p.W - p.m} y={p.H - 6} fontSize={11.5} textAnchor="end" fill={COR.tinta}>
          {tituloX}
        </text>
      )}
      {tituloY && (
        <text x={p.m} y={p.m - 12} fontSize={11.5} textAnchor="start" fill={COR.tinta}>
          {tituloY}
        </text>
      )}
    </g>
  );
}

export function Curva({
  p,
  f,
  cor = COR.tomate,
  largura = 2.6,
  tracejado,
  de,
  ate,
  n = 260,
}: {
  p: Plano;
  f: (x: number) => number;
  cor?: string;
  largura?: number;
  tracejado?: string;
  de?: number;
  ate?: number;
  n?: number;
}) {
  const a = de ?? p.xr[0];
  const b = ate ?? p.xr[1];
  let d = "";
  let aberto = false;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    if (!isFinite(y)) {
      aberto = false;
      continue;
    }
    const yc = clamp(y, p.yr[0], p.yr[1]);
    d += `${aberto ? "L" : "M"}${p.X(x).toFixed(1)},${p.Y(yc).toFixed(1)} `;
    aberto = true;
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={cor}
      strokeWidth={largura}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={tracejado}
    />
  );
}

export function Ponto({
  p,
  x,
  y,
  cor = COR.tomate,
  r = 6,
  rotulo,
  dx = 10,
  dy = -10,
  ancora = "start",
}: {
  p: Plano;
  x: number;
  y: number;
  cor?: string;
  r?: number;
  rotulo?: string;
  dx?: number;
  dy?: number;
  ancora?: "start" | "middle" | "end";
}) {
  const cx = p.X(x);
  const cy = p.Y(y);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={cor} stroke={COR.tinta} strokeWidth={1.8} />
      {rotulo && (
        <text
          x={cx + dx}
          y={cy + dy}
          fontSize={12.5}
          textAnchor={ancora}
          fill={COR.tinta}
          stroke={COR.papel}
          strokeWidth={3.5}
          paintOrder="stroke"
        >
          {rotulo}
        </text>
      )}
    </g>
  );
}

/** Texto com contorno de papel por trás (legível sobre linhas) */
export function Rotulo({
  x,
  y,
  children,
  ancora = "start",
  cor = COR.tinta,
  tam = 12.5,
}: {
  x: number;
  y: number;
  children: ReactNode;
  ancora?: "start" | "middle" | "end";
  cor?: string;
  tam?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={tam}
      textAnchor={ancora}
      fill={cor}
      stroke={COR.papel}
      strokeWidth={3.5}
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}
