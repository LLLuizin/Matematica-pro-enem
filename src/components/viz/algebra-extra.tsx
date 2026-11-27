"use client";

import { useId, useState } from "react";
import { br, clamp } from "@/lib/utils";
import { COR, Controle, Curva, Grade, Laboratorio, Leitura, Opcoes, Palco, Ponto, Rotulo, plano } from "./ui";

/* ------------------------------------------------------------------ */
/* Função: ler domínio, imagem e valor num gráfico                     */
/* ------------------------------------------------------------------ */

interface Cena {
  nome: string;
  f: (x: number) => number;
  dom: [number, number];
  xr: [number, number];
  yr: [number, number];
  dx: number;
  dy: number;
  lx: number;
  ly: number;
  passo: number;
  nomeX: string;
  nomeY: string;
  unX: string;
  unY: string;
  imagem: string;
  raiz: string;
  comportamento: string;
}

const CENAS: Record<string, Cena> = {
  taxi: {
    nome: "Corrida de aplicativo",
    f: (x) => 5 + 2.5 * x,
    dom: [0, 10],
    xr: [-1, 11],
    yr: [-5, 35],
    dx: 1,
    dy: 5,
    lx: 2,
    ly: 10,
    passo: 0.5,
    nomeX: "km rodados",
    nomeY: "preço (R$)",
    unX: " km",
    unY: "R$ ",
    imagem: "de R$ 5 a R$ 30",
    raiz: "nenhuma no domínio",
    comportamento: "sempre crescente",
  },
  caixa: {
    nome: "Caixa d’água esvaziando",
    f: (x) => 1000 - 125 * x,
    dom: [0, 8],
    xr: [-1, 9],
    yr: [-100, 1100],
    dx: 1,
    dy: 100,
    lx: 2,
    ly: 200,
    passo: 0.5,
    nomeX: "horas",
    nomeY: "litros",
    unX: " h",
    unY: "",
    imagem: "de 0 a 1000 litros",
    raiz: "em t = 8 h",
    comportamento: "sempre decrescente",
  },
  bola: {
    nome: "Bola lançada para cima",
    f: (x) => -5 * x * x + 20 * x,
    dom: [0, 4],
    xr: [-0.5, 4.5],
    yr: [-3, 24],
    dx: 0.5,
    dy: 2,
    lx: 1,
    ly: 4,
    passo: 0.1,
    nomeX: "segundos",
    nomeY: "altura (m)",
    unX: " s",
    unY: "",
    imagem: "de 0 a 20 m",
    raiz: "em t = 0 s e t = 4 s",
    comportamento: "sobe até 2 s e depois desce",
  },
};

export function VizFuncoes() {
  const [id, setId] = useState<"taxi" | "caixa" | "bola">("taxi");
  const c = CENAS[id];
  const [xv, setXv] = useState(4);
  const x = clamp(xv, c.dom[0], c.dom[1]);
  const y = c.f(x);
  const p = plano(c.xr, c.yr, 520, 340, 44);

  const trocar = (novo: "taxi" | "caixa" | "bola") => {
    setId(novo);
    const d = CENAS[novo].dom;
    setXv(d[0] + (d[1] - d[0]) * 0.4);
  };

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo={`Gráfico da função: ${c.nome}. A curva é desenhada só no domínio, e um ponto mostra o valor lido no gráfico.`}>
          <Grade p={p} dx={c.dx} dy={c.dy} lx={c.lx} ly={c.ly} tituloX={c.nomeX} tituloY={c.nomeY} />
          <Curva p={p} f={c.f} de={c.dom[0]} ate={c.dom[1]} cor={COR.caneta} />
          <circle cx={p.X(c.dom[0])} cy={p.Y(c.f(c.dom[0]))} r={4.5} fill={COR.papel} stroke={COR.caneta} strokeWidth={2} />
          <circle cx={p.X(c.dom[1])} cy={p.Y(c.f(c.dom[1]))} r={4.5} fill={COR.papel} stroke={COR.caneta} strokeWidth={2} />
          <line x1={p.X(x)} x2={p.X(x)} y1={p.Y(0)} y2={p.Y(y)} stroke={COR.tomate} strokeDasharray="4 3" strokeWidth={1.6} />
          <line x1={p.X(0)} x2={p.X(x)} y1={p.Y(y)} y2={p.Y(y)} stroke={COR.tomate} strokeDasharray="4 3" strokeWidth={1.6} />
          <Ponto p={p} x={x} y={y} rotulo={`f(${br(x, 1)}) = ${br(y, 1)}`} dx={10} dy={-12} />
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Situação"
            valor={id}
            onChange={trocar}
            opcoes={[
              { id: "taxi", nome: "Corrida" },
              { id: "caixa", nome: "Caixa d’água" },
              { id: "bola", nome: "Bola" },
            ]}
          />
          <Controle rotulo={`x (${c.nomeX})`} valor={x} min={c.dom[0]} max={c.dom[1]} passo={c.passo} onChange={setXv} formato={(v) => `${br(v, 1)}${c.unX}`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "f(x) no ponto", valor: `${c.unY}${br(y, 1)}`, cor: COR.tomate, grande: true },
            { rotulo: "Domínio", valor: `${br(c.dom[0], 0)} a ${br(c.dom[1], 0)}${c.unX}` },
            { rotulo: "Imagem", valor: c.imagem },
            { rotulo: "Raiz (f = 0)", valor: c.raiz },
            { rotulo: "Comportamento", valor: c.comportamento },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Sistema linear 2×2: duas retas se encontrando                       */
/* ------------------------------------------------------------------ */

const LIM = 12;

function sinal(n: number, primeiro = false) {
  const abs = Math.abs(n);
  const num = abs === 1 ? "" : String(abs);
  if (primeiro) return `${n < 0 ? "−" : ""}${num}`;
  return `${n < 0 ? "−" : "+"} ${num}`;
}

function equacao(a: number, b: number, c: number) {
  const partes: string[] = [];
  if (a !== 0) partes.push(`${sinal(a, true)}x`);
  if (b !== 0) partes.push(a === 0 ? `${sinal(b, true)}y` : `${sinal(b)}y`);
  if (partes.length === 0) partes.push("0");
  return `${partes.join(" ")} = ${c < 0 ? "−" : ""}${Math.abs(c)}`;
}

export function VizSistemas() {
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(1);
  const [c1, setC1] = useState(9);
  const [a2, setA2] = useState(1);
  const [b2, setB2] = useState(2);
  const [c2, setC2] = useState(12);
  const clip = useId();

  const p = plano([-LIM, LIM], [-LIM, LIM], 520, 420, 36);
  const D = a1 * b2 - a2 * b1;
  const unica = Math.abs(D) > 1e-9;
  const x = unica ? (c1 * b2 - c2 * b1) / D : NaN;
  const y = unica ? (a1 * c2 - a2 * c1) / D : NaN;

  const degenerada1 = a1 === 0 && b1 === 0;
  const degenerada2 = a2 === 0 && b2 === 0;
  const coincide = !unica && !degenerada1 && !degenerada2 && a1 * c2 - a2 * c1 === 0 && b1 * c2 - b2 * c1 === 0;
  let classe = "sistema impossível";
  if (unica) classe = "possível e determinado";
  else if (coincide) classe = "possível e indeterminado";

  const reta = (a: number, b: number, c: number, cor: string) => {
    if (a === 0 && b === 0) return null;
    let x1: number, y1: number, x2: number, y2: number;
    if (b !== 0) {
      x1 = -LIM;
      x2 = LIM;
      y1 = (c - a * x1) / b;
      y2 = (c - a * x2) / b;
    } else {
      x1 = x2 = c / a;
      y1 = -LIM;
      y2 = LIM;
    }
    return <line x1={p.X(x1)} y1={p.Y(y1)} x2={p.X(x2)} y2={p.Y(y2)} stroke={cor} strokeWidth={2.6} strokeLinecap="round" clipPath={`url(#${clip})`} />;
  };

  const dentro = unica && Math.abs(x) <= LIM && Math.abs(y) <= LIM;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={420} rotulo="Plano cartesiano com duas retas, uma para cada equação do sistema, e o ponto em que elas se cruzam">
          <defs>
            <clipPath id={clip}>
              <rect x={p.m} y={p.m} width={p.W - 2 * p.m} height={p.H - 2 * p.m} />
            </clipPath>
          </defs>
          <Grade p={p} dx={2} dy={2} lx={4} ly={4} />
          {reta(a1, b1, c1, COR.caneta)}
          {reta(a2, b2, c2, COR.tomate)}
          {dentro && <Ponto p={p} x={x} y={y} cor={COR.mostarda} rotulo={`(${br(x, 2)} ; ${br(y, 2)})`} dx={12} dy={-12} />}
          <Rotulo x={p.m + 8} y={p.m + 18} cor={COR.caneta}>{equacao(a1, b1, c1)}</Rotulo>
          <Rotulo x={p.m + 8} y={p.m + 36} cor={COR.tomate}>{equacao(a2, b2, c2)}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Exemplos prontos"
            valor={"" as string}
            onChange={(v) => {
              const [A1, B1, C1, A2, B2, C2] = v.split(",").map(Number);
              setA1(A1); setB1(B1); setC1(C1); setA2(A2); setB2(B2); setC2(C2);
            }}
            opcoes={[
              { id: "2,1,9,1,2,12", nome: "Padaria" },
              { id: "2,3,6,4,6,12", nome: "Mesma reta" },
              { id: "2,3,6,4,6,5", nome: "Paralelas" },
            ]}
          />
          <Controle rotulo="a₁ (azul)" valor={a1} min={-5} max={5} onChange={setA1} />
          <Controle rotulo="b₁ (azul)" valor={b1} min={-5} max={5} onChange={setB1} />
          <Controle rotulo="c₁ (azul)" valor={c1} min={-20} max={20} onChange={setC1} />
          <Controle rotulo="a₂ (vermelha)" valor={a2} min={-5} max={5} onChange={setA2} />
          <Controle rotulo="b₂ (vermelha)" valor={b2} min={-5} max={5} onChange={setB2} />
          <Controle rotulo="c₂ (vermelha)" valor={c2} min={-20} max={20} onChange={setC2} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Determinante D", valor: br(D, 0), grande: true },
            { rotulo: "x", valor: unica ? br(x, 2) : "-", cor: COR.mostarda },
            { rotulo: "y", valor: unica ? br(y, 2) : "-", cor: COR.mostarda },
            { rotulo: "Classificação", valor: classe },
          ]}
        />
      }
    />
  );
}
