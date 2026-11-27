"use client";

import { useState } from "react";
import { br, fatorial } from "@/lib/utils";
import { COR, Botao, Controle, Grade, Laboratorio, Leitura, Opcoes, Palco, Rotulo, plano } from "./ui";

/* ------------------------------------------------------------------ */
/* 23. Gráficos e tabelas: o eixo que engana                           */
/* ------------------------------------------------------------------ */

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
const VISITAS = [92, 95, 97, 98, 101, 104];

export function VizGraficos() {
  const [corte, setCorte] = useState<"zero" | "cortado">("cortado");
  const [i, setI] = useState(5);
  const piso = corte === "zero" ? 0 : 90;
  const p = plano([0.5, 6.5], [piso, 108], 520, 330, 44);
  const larg = (p.X(1) - p.X(0)) * 0.6;
  const cresc = i > 0 ? ((VISITAS[i] - VISITAS[i - 1]) / VISITAS[i - 1]) * 100 : 0;
  const total = ((VISITAS[5] - VISITAS[0]) / VISITAS[0]) * 100;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={330} rotulo="Gráfico de barras com as visitas mensais de um site, que pode começar do zero ou de um valor cortado">
          <Grade p={p} dx={1} dy={corte === "zero" ? 20 : 2} lx={1} ly={corte === "zero" ? 20 : 2} tituloY="visitas (mil)" />
          {VISITAS.map((v, k) => (
            <g key={k}>
              <rect x={p.X(k + 1) - larg / 2} y={p.Y(v)} width={larg} height={p.Y(piso) - p.Y(v)} fill={k === i ? COR.tomate : COR.caneta} fillOpacity={k === i ? 0.95 : 0.75} stroke={COR.tinta} strokeWidth={1.3} />
              <text x={p.X(k + 1)} y={p.Y(v) - 6} fontSize={11.5} textAnchor="middle" fill={COR.tinta}>{v}</text>
              <text x={p.X(k + 1)} y={p.Y(piso) + 30} fontSize={11.5} textAnchor="middle" fill={COR.suave}>{MESES[k]}</text>
            </g>
          ))}
          {corte === "cortado" && <Rotulo x={p.X(0.6)} y={p.Y(piso) - 8} tam={11} cor={COR.tomate}>eixo começa em 90</Rotulo>}
        </Palco>
      }
      controles={
        <>
          <Opcoes rotulo="Onde o eixo vertical começa" valor={corte} onChange={setCorte} opcoes={[{ id: "zero", nome: "No zero" }, { id: "cortado", nome: "Em 90 (cortado)" }]} />
          <Controle rotulo="Mês em destaque" valor={i} min={0} max={5} onChange={setI} formato={(v) => MESES[v]} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Visitas no mês", valor: `${VISITAS[i]} mil`, cor: COR.tomate },
            { rotulo: "Variação sobre o mês anterior", valor: i === 0 ? "-" : `${br(cresc, 1)}%`, grande: true },
            { rotulo: "Crescimento de jan a jun", valor: `${br(total, 1)}%` },
            { rotulo: "Impressão visual", valor: corte === "zero" ? "crescimento discreto" : "parece explodir" },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 24. Média, mediana e moda: o salário do chefe                       */
/* ------------------------------------------------------------------ */

export function VizMedidas() {
  const [chefe, setChefe] = useState(9000);
  const base = [1500, 1600, 1800, 1800, 1900, 2000, 2200, 2500];
  const dados = [...base, chefe].sort((a, b) => a - b);
  const media = dados.reduce((s, v) => s + v, 0) / dados.length;
  const mediana = dados[Math.floor(dados.length / 2)];
  const moda = 1800;
  const maxV = 20000;
  const x0 = 34;
  const larg = 452;
  const px = (v: number) => x0 + (v / maxV) * larg;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={260} rotulo="Reta numérica com os salários de nove pessoas e as marcas de média, mediana e moda">
          <line x1={x0} x2={x0 + larg} y1={140} y2={140} stroke={COR.tinta} strokeWidth={1.8} />
          {[0, 5000, 10000, 15000, 20000].map((v) => (
            <g key={v}>
              <line x1={px(v)} x2={px(v)} y1={134} y2={146} stroke={COR.tinta} />
              <text x={px(v)} y={164} fontSize={11} textAnchor="middle" fill={COR.suave}>{v === 0 ? "0" : `${v / 1000} mil`}</text>
            </g>
          ))}
          {dados.map((v, k) => {
            const empilhado = dados.slice(0, k).filter((u) => Math.abs(px(u) - px(v)) < 8).length;
            return <circle key={k} cx={px(v)} cy={124 - empilhado * 13} r={5.5} fill={v === chefe && k === dados.lastIndexOf(chefe) ? COR.mostarda : COR.caneta} stroke={COR.tinta} strokeWidth={1.3} />;
          })}
          <line x1={px(media)} x2={px(media)} y1={52} y2={140} stroke={COR.tomate} strokeWidth={2.4} />
          <Rotulo x={px(media)} y={44} ancora="middle" cor={COR.tomate}>{`média ${br(media, 0)}`}</Rotulo>
          <line x1={px(mediana)} x2={px(mediana)} y1={186} y2={142} stroke={COR.folha} strokeWidth={2.4} />
          <Rotulo x={px(mediana)} y={204} ancora="middle" cor={COR.folha}>{`mediana ${mediana}`}</Rotulo>
          <line x1={px(moda)} x2={px(moda)} y1={222} y2={142} stroke={COR.mostarda} strokeWidth={2} strokeDasharray="4 3" />
          <Rotulo x={px(moda)} y={240} ancora="middle" cor={COR.mostarda}>{`moda ${moda}`}</Rotulo>
        </Palco>
      }
      controles={
        <Controle rotulo="Salário do chefe (a bolinha amarela)" valor={chefe} min={2500} max={20000} passo={500} onChange={setChefe} formato={(v) => `R$ ${br(v, 0)}`} />
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Média", valor: `R$ ${br(media, 0)}`, cor: COR.tomate, grande: true },
            { rotulo: "Mediana", valor: `R$ ${br(mediana, 0)}`, cor: COR.folha },
            { rotulo: "Moda", valor: `R$ ${br(moda, 0)}`, cor: COR.mostarda },
            { rotulo: "Quem mudou?", valor: "só a média" },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 25. Medidas de dispersão: dois times com a mesma média              */
/* ------------------------------------------------------------------ */

const DESVIOS = [-3, -2, -1, -1, 0, 1, 1, 2, 3];

function estat(v: number[]) {
  const m = v.reduce((s, x) => s + x, 0) / v.length;
  const variancia = v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length;
  return { m, variancia, dp: Math.sqrt(variancia) };
}

export function VizDispersao() {
  const [k, setK] = useState(2.5);
  const A = DESVIOS.map((d) => 7 + d * 0.5);
  const B = DESVIOS.map((d) => 7 + d * k);
  const ea = estat(A);
  const eb = estat(B);
  const x0 = 40;
  const larg = 440;
  const px = (v: number) => x0 + ((v - 0) / 14) * larg;
  const linha = (dados: number[], y: number, cor: string, nome: string, e: { m: number; dp: number }) => (
    <g>
      <Rotulo x={x0} y={y - 34} cor={cor}>{nome}</Rotulo>
      <line x1={x0} x2={x0 + larg} y1={y} y2={y} stroke={COR.fraco} strokeWidth={2} />
      <rect x={px(e.m - e.dp)} y={y - 18} width={px(e.m + e.dp) - px(e.m - e.dp)} height={36} fill={cor} fillOpacity={0.14} />
      {dados.map((v, i) => (
        <circle key={i} cx={px(v)} cy={y - (dados.slice(0, i).filter((u) => Math.abs(px(u) - px(v)) < 9).length) * 11} r={5} fill={cor} stroke={COR.tinta} strokeWidth={1.2} />
      ))}
      <line x1={px(e.m)} x2={px(e.m)} y1={y - 28} y2={y + 22} stroke={COR.tinta} strokeWidth={2} />
    </g>
  );

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={270} rotulo="Duas retas numéricas com as notas de dois grupos que têm a mesma média mas espalhamentos diferentes">
          {linha(A, 90, COR.caneta, "Grupo A (notas concentradas)", ea)}
          {linha(B, 200, COR.tomate, "Grupo B (notas espalhadas)", eb)}
          {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => (
            <text key={v} x={px(v)} y={262} fontSize={11} textAnchor="middle" fill={COR.suave}>{v}</text>
          ))}
        </Palco>
      }
      controles={<Controle rotulo="Quanto o grupo B se espalha" valor={k} min={0.5} max={3} passo={0.25} onChange={setK} formato={(v) => br(v, 2)} />}
      leituras={
        <Leitura
          itens={[
            { rotulo: "Média de A e de B", valor: br(ea.m, 2) },
            { rotulo: "Desvio padrão de A", valor: br(ea.dp, 2), cor: COR.caneta },
            { rotulo: "Desvio padrão de B", valor: br(eb.dp, 2), cor: COR.tomate, grande: true },
            { rotulo: "Variância de B", valor: br(eb.variancia, 2) },
            { rotulo: "Grupo mais regular", valor: ea.dp < eb.dp ? "A" : ea.dp > eb.dp ? "B" : "empate" },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 26. Análise combinatória: triângulo de Pascal                       */
/* ------------------------------------------------------------------ */

export function VizCombinatoria() {
  const [n, setN] = useState(6);
  const [pp, setP] = useState(2);
  const p = Math.min(pp, n);
  const comb = fatorial(n) / (fatorial(p) * fatorial(n - p));
  const arr = fatorial(n) / fatorial(n - p);
  const linhas = 9;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={330} rotulo="Triângulo de Pascal com a combinação escolhida destacada">
          {Array.from({ length: linhas + 1 }, (_, r) =>
            Array.from({ length: r + 1 }, (_, c) => {
              const v = fatorial(r) / (fatorial(c) * fatorial(r - c));
              const x = 260 + (c - r / 2) * 46;
              const y = 30 + r * 31;
              const ativo = r === n && c === p;
              const linhaN = r === n;
              return (
                <g key={`${r}-${c}`}>
                  <rect x={x - 20} y={y - 14} width={40} height={25} fill={ativo ? COR.tomate : linhaN ? COR.mostardaClaro : "none"} stroke={ativo ? COR.tinta : "none"} strokeWidth={1.6} />
                  <text x={x} y={y + 4} fontSize={13} textAnchor="middle" fill={ativo ? "#fff" : COR.tinta}>{v}</text>
                </g>
              );
            }),
          )}
          <Rotulo x={14} y={30 + n * 31 + 4} tam={11} cor={COR.mostarda}>{`n = ${n}`}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Total de elementos (n)" valor={n} min={1} max={9} onChange={(v) => { setN(v); }} />
          <Controle rotulo="Quantos você escolhe (p)" valor={p} min={0} max={n} onChange={setP} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: `Combinação C(${n},${p})`, valor: br(comb, 0), grande: true, cor: COR.tomate },
            { rotulo: `Arranjo A(${n},${p})`, valor: br(arr, 0) },
            { rotulo: `Permutação ${n}!`, valor: br(fatorial(n), 0) },
            { rotulo: "Relação", valor: `A = C × ${p}!` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 27. Probabilidade: a frequência chega perto da teoria               */
/* ------------------------------------------------------------------ */

export function VizProbabilidade() {
  const [exp, setExp] = useState<"moeda" | "dado">("dado");
  const [cont, setCont] = useState<number[]>(Array(6).fill(0));
  const faces = exp === "dado" ? 6 : 2;
  const nomes = exp === "dado" ? ["1", "2", "3", "4", "5", "6"] : ["cara", "coroa"];
  const c = cont.slice(0, faces);
  const total = c.reduce((s, v) => s + v, 0);
  const teor = 1 / faces;
  const p = plano([0.5, faces + 0.5], [0, 0.5], 520, 300, 44);
  const larg = (p.X(1) - p.X(0)) * 0.6;

  const lancar = (q: number) =>
    setCont((atual) => {
      const novo = [...atual];
      for (let i = 0; i < q; i++) novo[Math.floor(Math.random() * faces)]++;
      return novo;
    });

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={300} rotulo="Barras com a frequência de cada resultado, comparadas com a probabilidade teórica">
          <Grade p={p} dx={1} dy={0.1} lx={1} ly={0.1} tituloY="frequência" />
          {c.map((v, i) => {
            const f = total ? v / total : 0;
            return (
              <g key={i}>
                <rect x={p.X(i + 1) - larg / 2} y={p.Y(Math.min(f, 0.5))} width={larg} height={p.Y(0) - p.Y(Math.min(f, 0.5))} fill={COR.caneta} fillOpacity={0.8} stroke={COR.tinta} strokeWidth={1.2} />
                <text x={p.X(i + 1)} y={p.Y(0) + 28} fontSize={12} textAnchor="middle" fill={COR.tinta}>{nomes[i]}</text>
              </g>
            );
          })}
          <line x1={p.X(0.5)} x2={p.X(faces + 0.5)} y1={p.Y(teor)} y2={p.Y(teor)} stroke={COR.tomate} strokeWidth={2.2} strokeDasharray="6 4" />
          <Rotulo x={p.X(faces + 0.5) - 4} y={p.Y(teor) - 8} ancora="end" cor={COR.tomate}>{`teoria: ${br(teor * 100, 1)}%`}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Opcoes rotulo="Experimento" valor={exp} onChange={(v) => { setExp(v); setCont(Array(6).fill(0)); }} opcoes={[{ id: "dado", nome: "Dado" }, { id: "moeda", nome: "Moeda" }]} />
          <div className="flex flex-wrap gap-1.5">
            <Botao onClick={() => lancar(1)}>+1</Botao>
            <Botao onClick={() => lancar(10)}>+10</Botao>
            <Botao onClick={() => lancar(100)}>+100</Botao>
            <Botao onClick={() => lancar(1000)}>+1000</Botao>
            <Botao onClick={() => setCont(Array(6).fill(0))}>Zerar</Botao>
          </div>
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Lançamentos", valor: String(total), grande: true },
            { rotulo: `Frequência de “${nomes[0]}”`, valor: total ? `${br((c[0] / total) * 100, 1)}%` : "-", cor: COR.caneta },
            { rotulo: "Probabilidade teórica", valor: `${br(teor * 100, 1)}%`, cor: COR.tomate },
            { rotulo: "Diferença", valor: total ? `${br(Math.abs(c[0] / total - teor) * 100, 1)} pontos` : "-" },
          ]}
        />
      }
    />
  );
}
