"use client";

import { useState } from "react";
import { br, brMoeda } from "@/lib/utils";
import {
  COR,
  Controle,
  Curva,
  Grade,
  Laboratorio,
  Leitura,
  Opcoes,
  Palco,
  Ponto,
  Rotulo,
  plano,
} from "./ui";

function bonito(max: number): number {
  if (max <= 0) return 1;
  const e = Math.pow(10, Math.floor(Math.log10(max)));
  const m = max / e;
  const q = m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10;
  return q * e;
}

/* ------------------------------------------------------------------ */
/* 8. Equação do 1º grau: a balança                                    */
/* ------------------------------------------------------------------ */

export function VizBalanca() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(5);
  const [c, setC] = useState(21);
  const [x, setX] = useState(3);

  const esq = a * x + b;
  const dif = esq - c;
  const solucao = (c - b) / a;
  const equilibrado = Math.abs(dif) < 0.001;
  const quase = Math.abs(dif) < a * 0.06;
  const ang = Math.max(-13, Math.min(13, dif * 1.1));
  const rad = (ang * Math.PI) / 180;
  const px = 260;
  const py = 96;
  const L = 150;
  const le = { x: px - L * Math.cos(rad), y: py + L * Math.sin(rad) };
  const ld = { x: px + L * Math.cos(rad), y: py - L * Math.sin(rad) };
  const queda = 74;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={290} rotulo="Balança de dois pratos: de um lado a expressão com x, do outro lado o número">
          <path d={`M${px - 40},262 L${px + 40},262 L${px + 6},${py} L${px - 6},${py} Z`} fill={COR.papel} stroke={COR.tinta} strokeWidth={2} />
          <line x1={le.x} y1={le.y} x2={ld.x} y2={ld.y} stroke={COR.tinta} strokeWidth={5} strokeLinecap="round" />
          <circle cx={px} cy={py} r={8} fill={COR.mostarda} stroke={COR.tinta} strokeWidth={2} />
          {[
            { p: le, cor: COR.tomate },
            { p: ld, cor: COR.caneta },
          ].map((s, i) => (
            <g key={i}>
              <line x1={s.p.x} y1={s.p.y} x2={s.p.x - 52} y2={s.p.y + queda} stroke={COR.tinta} />
              <line x1={s.p.x} y1={s.p.y} x2={s.p.x + 52} y2={s.p.y + queda} stroke={COR.tinta} />
              <path d={`M${s.p.x - 62},${s.p.y + queda} h124 q-6,22 -62,22 q-56,0 -62,-22 z`} fill={s.cor} fillOpacity={0.22} stroke={COR.tinta} strokeWidth={1.8} />
            </g>
          ))}
          {Array.from({ length: a }, (_, k) => (
            <g key={k}>
              <rect x={le.x - 54 + k * 22} y={le.y + queda - 22} width={20} height={20} fill={COR.tomate} stroke={COR.tinta} strokeWidth={1.4} />
              <text x={le.x - 44 + k * 22} y={le.y + queda - 8} fontSize={12} textAnchor="middle" fill="#fff">x</text>
            </g>
          ))}
          <Rotulo x={le.x} y={le.y + queda + 42} ancora="middle" cor={COR.tomate} tam={13}>{`${a}x + ${b} = ${br(esq, 2)}`}</Rotulo>
          <Rotulo x={ld.x} y={ld.y + queda + 42} ancora="middle" cor={COR.caneta} tam={13}>{`${c}`}</Rotulo>
          <Rotulo x={px} y={26} ancora="middle" tam={15} cor={equilibrado ? COR.folha : COR.tinta}>
            {equilibrado ? "Equilibrou! x é a solução." : quase ? "Quase lá…" : esq > c ? "Lado esquerdo pesa mais: diminua x" : "Lado direito pesa mais: aumente x"}
          </Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Quantos x (a)" valor={a} min={1} max={5} onChange={setA} />
          <Controle rotulo="Peso solto no mesmo prato (b)" valor={b} min={0} max={15} onChange={setB} />
          <Controle rotulo="Peso do outro prato (c)" valor={c} min={5} max={60} onChange={setC} />
          <Controle rotulo="Seu palpite para x" valor={x} min={0} max={20} passo={0.5} onChange={setX} formato={(v) => br(v, 1)} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Prato esquerdo", valor: br(esq, 2), cor: COR.tomate },
            { rotulo: "Prato direito", valor: String(c), cor: COR.caneta },
            { rotulo: "Solução exata", valor: `x = ${br(solucao, 3)}`, grande: true },
            { rotulo: "Conta", valor: `(${c} − ${b}) ÷ ${a}` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 9. Equação do 2º grau: delta e raízes                               */
/* ------------------------------------------------------------------ */

export function VizBhaskara() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const p = plano([-8, 8], [-12, 12], 520, 340, 36);
  const delta = b * b - 4 * a * c;
  const zero = a === 0;
  const f = (x: number) => a * x * x + b * x + c;
  const xv = zero ? 0 : -b / (2 * a);
  const yv = f(xv);
  const r1 = !zero && delta >= 0 ? (-b - Math.sqrt(delta)) / (2 * a) : NaN;
  const r2 = !zero && delta >= 0 ? (-b + Math.sqrt(delta)) / (2 * a) : NaN;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Gráfico da parábola y = ax² + bx + c com as raízes marcadas onde ela cruza o eixo x">
          <Grade p={p} dx={1} dy={2} lx={2} ly={4} />
          <Curva p={p} f={f} cor={COR.tomate} />
          {!zero && Math.abs(xv) < 8 && Math.abs(yv) < 12 && <Ponto p={p} x={xv} y={yv} cor={COR.mostarda} r={5} rotulo="vértice" dx={10} dy={zero ? 0 : yv >= 0 ? -10 : 18} />}
          {delta >= 0 && !zero && (
            <>
              <Ponto p={p} x={r1} y={0} cor={COR.folha} rotulo={br(r1, 2)} dy={-12} dx={0} ancora="middle" />
              {delta > 0 && <Ponto p={p} x={r2} y={0} cor={COR.folha} rotulo={br(r2, 2)} dy={-12} dx={0} ancora="middle" />}
            </>
          )}
          {zero && <Rotulo x={260} y={60} ancora="middle" cor={COR.tomate} tam={14}>Com a = 0 vira reta: não é do 2º grau</Rotulo>}
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="a (abre pra cima ou pra baixo)" valor={a} min={-3} max={3} passo={0.5} onChange={setA} formato={(v) => br(v, 1)} />
          <Controle rotulo="b" valor={b} min={-8} max={8} onChange={setB} />
          <Controle rotulo="c (onde corta o eixo y)" valor={c} min={-8} max={8} onChange={setC} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Δ = b² − 4ac", valor: zero ? "-" : br(delta, 2), grande: true, cor: delta > 0 ? COR.folha : delta === 0 ? COR.mostarda : COR.tomate },
            { rotulo: "Quantas raízes reais", valor: zero ? "-" : delta > 0 ? "duas" : delta === 0 ? "uma (dupla)" : "nenhuma" },
            { rotulo: "Raízes", valor: zero || delta < 0 ? "-" : delta === 0 ? br(r1, 2) : `${br(r1, 2)} e ${br(r2, 2)}` },
            { rotulo: "Vértice", valor: zero ? "-" : `(${br(xv, 2)} ; ${br(yv, 2)})` },
            { rotulo: "Concavidade", valor: zero ? "-" : a > 0 ? "para cima" : "para baixo" },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 10. Função afim: corrida de táxi                                    */
/* ------------------------------------------------------------------ */

export function VizAfim() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(8);
  const [km, setKm] = useState(8);
  const p = plano([0, 20], [0, 140], 520, 340, 40);
  const f = (x: number) => a * x + b;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Reta que mostra o preço de uma corrida de táxi em função dos quilômetros rodados">
          <Grade p={p} dx={2} dy={20} lx={4} ly={20} tituloX="km rodados" tituloY="preço (R$)" />
          <Curva p={p} f={f} cor={COR.caneta} />
          <Ponto p={p} x={0} y={b} cor={COR.mostarda} r={5} rotulo={`bandeirada R$ ${b}`} dx={10} dy={-10} />
          <line x1={p.X(km)} x2={p.X(km)} y1={p.Y(0)} y2={p.Y(f(km))} stroke={COR.tinta} strokeDasharray="4 4" />
          <line x1={p.X(0)} x2={p.X(km)} y1={p.Y(f(km))} y2={p.Y(f(km))} stroke={COR.tinta} strokeDasharray="4 4" />
          <Ponto p={p} x={km} y={f(km)} cor={COR.tomate} rotulo={brMoeda(f(km))} dx={-10} dy={-12} ancora="end" />
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Preço por km (a)" valor={a} min={0} max={6} passo={0.5} onChange={setA} formato={(v) => brMoeda(v)} />
          <Controle rotulo="Bandeirada (b)" valor={b} min={0} max={20} onChange={setB} formato={brMoeda} />
          <Controle rotulo="Distância" valor={km} min={0} max={20} passo={0.5} onChange={setKm} formato={(v) => `${br(v, 1)} km`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "f(x) = ax + b", valor: `${br(a, 1)}x + ${b}` },
            { rotulo: "Preço da corrida", valor: brMoeda(f(km)), grande: true, cor: COR.tomate },
            { rotulo: "Cada km a mais custa", valor: brMoeda(a) },
            { rotulo: "Com R$ 50, vai até", valor: a === 0 ? "-" : `${br(Math.max(0, (50 - b) / a), 1)} km` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 11. Função quadrática: lançamento de uma bola                       */
/* ------------------------------------------------------------------ */

export function VizQuadratica() {
  const [v0, setV0] = useState(20);
  const [h0, setH0] = useState(2);
  const [t, setT] = useState(1.5);
  const p = plano([0, 7], [0, 70], 520, 340, 40);
  const h = (s: number) => h0 + v0 * s - 5 * s * s;
  const tVoo = (v0 + Math.sqrt(v0 * v0 + 20 * h0)) / 10;
  const tTopo = v0 / 10;
  const hMax = h(tTopo);
  const tt = Math.min(t, tVoo);

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Trajetória parabólica de uma bola lançada para cima, mostrando altura em função do tempo">
          <Grade p={p} dx={1} dy={10} lx={1} ly={10} tituloX="tempo (s)" tituloY="altura (m)" />
          <Curva p={p} f={h} de={0} ate={tVoo} cor={COR.tomate} />
          <line x1={p.X(tTopo)} x2={p.X(tTopo)} y1={p.Y(0)} y2={p.Y(hMax)} stroke={COR.mostarda} strokeDasharray="4 4" />
          <Ponto p={p} x={tTopo} y={hMax} cor={COR.mostarda} r={5} rotulo={`topo: ${br(hMax, 1)} m`} dx={12} dy={-6} />
          <Ponto p={p} x={tVoo} y={0} cor={COR.folha} r={5} rotulo="chão" dx={0} dy={-12} ancora="middle" />
          <Ponto p={p} x={tt} y={Math.max(0, h(tt))} cor={COR.caneta} r={8} />
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Velocidade do lançamento" valor={v0} min={5} max={30} onChange={setV0} formato={(v) => `${v} m/s`} />
          <Controle rotulo="Altura de onde sai" valor={h0} min={0} max={20} onChange={setH0} formato={(v) => `${v} m`} />
          <Controle rotulo="Instante" valor={t} min={0} max={7} passo={0.1} onChange={setT} formato={(v) => `${br(v, 1)} s`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Altura agora", valor: `${br(Math.max(0, h(tt)), 2)} m`, cor: COR.caneta },
            { rotulo: "Altura máxima (yv)", valor: `${br(hMax, 2)} m`, grande: true, cor: COR.mostarda },
            { rotulo: "Chega no topo em (xv)", valor: `${br(tTopo, 2)} s` },
            { rotulo: "Cai no chão em", valor: `${br(tVoo, 2)} s` },
            { rotulo: "Função", valor: `h = −5t² + ${v0}t + ${h0}` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 12. Função exponencial: crescimento e decaimento                    */
/* ------------------------------------------------------------------ */

export function VizExponencial() {
  const [c0, setC0] = useState(20);
  const [b, setB] = useState(1.4);
  const [t, setT] = useState(5);
  const f = (x: number) => c0 * Math.pow(b, x);
  const topo = bonito(Math.max(f(0), f(10)) * 1.05);
  const p = plano([0, 10], [0, topo], 520, 340, 46);
  const tempo = b > 1 ? Math.log(2) / Math.log(b) : b < 1 ? Math.log(0.5) / Math.log(b) : NaN;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Curva exponencial da população ao longo do tempo, que sobe ou desce conforme o fator">
          <Grade p={p} dx={1} dy={topo / 5} lx={1} ly={topo / 5} tituloX="tempo (horas)" tituloY="população" />
          <Curva p={p} f={f} cor={b >= 1 ? COR.tomate : COR.caneta} />
          <line x1={p.X(t)} x2={p.X(t)} y1={p.Y(0)} y2={p.Y(f(t))} stroke={COR.tinta} strokeDasharray="4 4" />
          <Ponto p={p} x={t} y={f(t)} cor={COR.mostarda} rotulo={br(f(t), 1)} dx={-10} dy={-12} ancora="end" />
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Quantidade inicial" valor={c0} min={10} max={100} passo={10} onChange={setC0} />
          <Controle rotulo="Fator por hora (base)" valor={b} min={0.5} max={1.6} passo={0.05} onChange={setB} formato={(v) => br(v, 2)} />
          <Controle rotulo="Tempo" valor={t} min={0} max={10} passo={0.5} onChange={setT} formato={(v) => `${br(v, 1)} h`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Função", valor: `y = ${c0}·${br(b, 2)}ˣ` },
            { rotulo: "Quantidade no tempo", valor: br(f(t), 2), grande: true, cor: COR.mostarda },
            { rotulo: "Variação por hora", valor: `${b >= 1 ? "+" : ""}${br((b - 1) * 100, 1)}%` },
            { rotulo: b >= 1 ? "Dobra a cada" : "Cai pela metade a cada", valor: isNaN(tempo) ? "-" : `${br(tempo, 2)} h` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 13. Logaritmo: a função inversa da exponencial                      */
/* ------------------------------------------------------------------ */

export function VizLogaritmo() {
  const [base, setBase] = useState(2);
  const [y, setY] = useState(3);
  const p = plano([-2, 10], [-3.2, 4], 520, 340, 36);
  const x = Math.pow(base, y);
  const dentro = (px: number, py: number) => px >= -2 && px <= 10 && py >= -3.2 && py <= 4;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Gráficos da exponencial e do logaritmo, simétricos em relação à reta y igual a x">
          <Grade p={p} dx={1} dy={1} lx={2} ly={1} />
          <Curva p={p} f={(t) => t} cor={COR.fraco} tracejado="6 5" largura={1.6} />
          <Curva p={p} f={(t) => Math.pow(base, t)} cor={COR.tomate} />
          <Curva p={p} f={(t) => Math.log(t) / Math.log(base)} de={0.0005} cor={COR.caneta} />
          <Rotulo x={p.X(-1.9)} y={p.Y(3.3)} cor={COR.tomate}>{`${base}ˣ`}</Rotulo>
          <Rotulo x={p.X(8.2)} y={p.Y(2.6)} cor={COR.caneta}>{`log base ${base}`}</Rotulo>
          {dentro(y, x) && <Ponto p={p} x={y} y={x} cor={COR.tomate} r={5} rotulo={`(${br(y, 1)} ; ${br(x, 2)})`} dx={8} dy={-8} />}
          {dentro(x, y) && <Ponto p={p} x={x} y={y} cor={COR.caneta} r={5} rotulo={`(${br(x, 2)} ; ${br(y, 1)})`} dx={8} dy={16} />}
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Base" valor={base} min={2} max={10} onChange={setBase} />
          <Controle rotulo="Expoente y" valor={y} min={-2} max={3} passo={0.1} onChange={setY} formato={(v) => br(v, 1)} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Potência", valor: `${base}^${br(y, 1)} = ${br(x, 3)}`, cor: COR.tomate },
            { rotulo: "Logaritmo", valor: `log${base}(${br(x, 3)}) = ${br(y, 1)}`, cor: COR.caneta, grande: true },
            { rotulo: "Em palavras", valor: `${base} elevado a ${br(y, 1)} dá ${br(x, 2)}` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 14. Progressões aritmética e geométrica                             */
/* ------------------------------------------------------------------ */

export function VizProgressoes() {
  const [tipo, setTipo] = useState<"pa" | "pg">("pa");
  const [a1, setA1] = useState(3);
  const [rPa, setRPa] = useState(2);
  const [rPg, setRPg] = useState(2);
  const [n, setN] = useState(8);

  const r = tipo === "pa" ? rPa : rPg;
  const termo = (k: number) => (tipo === "pa" ? a1 + (k - 1) * r : a1 * Math.pow(r, k - 1));
  const termos = Array.from({ length: n }, (_, k) => termo(k + 1));
  const soma = termos.reduce((s, v) => s + v, 0);
  const max = Math.max(0, ...termos);
  const min = Math.min(0, ...termos);
  const folga = (max - min) * 0.12 || 1;
  const topo = max + folga;
  const base = min < 0 ? min - folga : 0;
  const p = plano([0.5, n + 0.5], [base, topo], 520, 340, 44);
  const passoY = bonito((topo - base) / 5);

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Gráfico de barras com os termos da progressão, um por posição">
          <Grade p={p} dx={1} dy={passoY} lx={n > 8 ? 2 : 1} ly={passoY} tituloX="posição do termo" />
          {termos.map((v, k) => {
            const larg = (p.X(1) - p.X(0)) * 0.62;
            const y0 = p.Y(0);
            const y1 = p.Y(v);
            return (
              <g key={k}>
                <rect x={p.X(k + 1) - larg / 2} y={Math.min(y0, y1)} width={larg} height={Math.abs(y1 - y0)} fill={tipo === "pa" ? COR.caneta : COR.tomate} fillOpacity={0.85} stroke={COR.tinta} strokeWidth={1.2} />
                {n <= 10 && (
                  <text x={p.X(k + 1)} y={(v >= 0 ? Math.min(y0, y1) - 5 : Math.max(y0, y1) + 13)} fontSize={10.5} textAnchor="middle" fill={COR.tinta}>
                    {br(v, 1)}
                  </text>
                )}
              </g>
            );
          })}
        </Palco>
      }
      controles={
        <>
          <Opcoes rotulo="Tipo" valor={tipo} onChange={setTipo} opcoes={[{ id: "pa", nome: "PA (soma a razão)" }, { id: "pg", nome: "PG (multiplica)" }]} />
          <Controle rotulo="Primeiro termo" valor={a1} min={1} max={10} onChange={setA1} />
          {tipo === "pa" ? (
            <Controle rotulo="Razão (r)" valor={rPa} min={-3} max={5} onChange={setRPa} />
          ) : (
            <Controle rotulo="Razão (q)" valor={rPg} min={0.5} max={3} passo={0.5} onChange={setRPg} formato={(v) => br(v, 1)} />
          )}
          <Controle rotulo="Quantos termos" valor={n} min={2} max={12} onChange={setN} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: `Último termo (a${n})`, valor: br(termo(n), 2), cor: tipo === "pa" ? COR.caneta : COR.tomate, grande: true },
            { rotulo: "Soma dos termos", valor: br(soma, 2) },
            { rotulo: "Fórmula do termo", valor: tipo === "pa" ? `${a1} + (n−1)·${rPa}` : `${a1}·${br(rPg, 1)}^(n−1)` },
          ]}
        />
      }
    />
  );
}
