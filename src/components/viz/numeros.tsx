"use client";

import { useState } from "react";
import { br, brMoeda, mdc } from "@/lib/utils";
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

/* ------------------------------------------------------------------ */
/* 1. Frações: barras lado a lado e somadas                            */
/* ------------------------------------------------------------------ */

function Barra({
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
        <rect
          key={k}
          x={x0 + (k * larg) / partes}
          y={y}
          width={larg / partes}
          height={alt}
          fill={k < cheias ? cor : COR.papel}
          stroke={COR.tinta}
          strokeWidth={1.2}
        />
      ))}
    </g>
  );
}

export function VizFracoes() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [c, setC] = useState(2);
  const [d, setD] = useState(6);
  const na = Math.min(a, b);
  const nc = Math.min(c, d);
  const v1 = na / b;
  const v2 = nc / d;
  const num = na * d + nc * b;
  const den = b * d;
  const g = mdc(num, den) || 1;
  const W = 220;
  const x0 = 40;
  const cmp = Math.abs(v1 - v2) < 1e-9 ? "=" : v1 > v2 ? ">" : "<";

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={270} rotulo="Barras que representam duas frações e a soma delas, colocadas uma depois da outra">
          <Rotulo x={x0} y={26} cor={COR.tomate}>
            {na}/{b}
          </Rotulo>
          <Barra x0={x0} y={34} larg={W} alt={30} partes={b} cheias={na} cor={COR.tomate} />
          <Rotulo x={x0} y={98} cor={COR.caneta}>
            {nc}/{d}
          </Rotulo>
          <Barra x0={x0} y={106} larg={W} alt={30} partes={d} cheias={nc} cor={COR.caneta} />

          <Rotulo x={x0} y={170}>soma: uma barra depois da outra</Rotulo>
          <rect x={x0} y={180} width={v1 * W} height={30} fill={COR.tomate} stroke={COR.tinta} strokeWidth={1.2} />
          <rect x={x0 + v1 * W} y={180} width={v2 * W} height={30} fill={COR.caneta} stroke={COR.tinta} strokeWidth={1.2} />
          <line x1={x0 + W} x2={x0 + W} y1={172} y2={226} stroke={COR.tinta} strokeDasharray="4 4" />
          <line x1={x0 + 2 * W} x2={x0 + 2 * W} y1={172} y2={226} stroke={COR.fraco} strokeDasharray="4 4" />
          <Rotulo x={x0 + W} y={242} ancora="middle">1 inteiro</Rotulo>
          <Rotulo x={x0 + 2 * W} y={242} ancora="middle">2 inteiros</Rotulo>
          <Rotulo x={x0} y={242}>0</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Partes pintadas (1ª)" valor={na} min={0} max={b} onChange={setA} />
          <Controle
            rotulo="Partes do inteiro (1ª)"
            valor={b}
            min={1}
            max={12}
            onChange={(v) => {
              setB(v);
              setA((x) => Math.min(x, v));
            }}
          />
          <Controle rotulo="Partes pintadas (2ª)" valor={nc} min={0} max={d} onChange={setC} />
          <Controle
            rotulo="Partes do inteiro (2ª)"
            valor={d}
            min={1}
            max={12}
            onChange={(v) => {
              setD(v);
              setC((x) => Math.min(x, v));
            }}
          />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "1ª em decimal", valor: br(v1, 3), cor: COR.tomate },
            { rotulo: "2ª em decimal", valor: br(v2, 3), cor: COR.caneta },
            { rotulo: "Comparando", valor: `${na}/${b} ${cmp} ${nc}/${d}` },
            { rotulo: "Soma", valor: `${num / g}/${den / g}`, grande: true },
            { rotulo: "Soma em decimal", valor: br(v1 + v2, 3) },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 2. Proporção: grandezas direta e inversamente proporcionais         */
/* ------------------------------------------------------------------ */

export function VizProporcao() {
  const [modo, setModo] = useState<"direta" | "inversa">("direta");
  const [kmL, setKmL] = useState(12);
  const [dist, setDist] = useState(150);
  const [pedreiros, setPedreiros] = useState(6);
  const [trabalho, setTrabalho] = useState(60);

  const pd = plano([0, 300], [0, 40], 520, 330, 40);
  const pi = plano([0, 20], [0, 60], 520, 330, 40);
  const litros = dist / kmL;
  const dias = trabalho / pedreiros;

  return (
    <Laboratorio
      palco={
        modo === "direta" ? (
          <Palco w={520} h={330} rotulo="Gráfico de uma reta: quanto maior a distância, mais litros de combustível">
            <Grade p={pd} dx={50} dy={5} lx={50} ly={10} tituloX="distância (km)" tituloY="combustível (L)" />
            <Curva p={pd} f={(x) => x / kmL} cor={COR.tomate} />
            <line x1={pd.X(dist)} x2={pd.X(dist)} y1={pd.Y(0)} y2={pd.Y(litros)} stroke={COR.tinta} strokeDasharray="4 4" />
            <line x1={pd.X(0)} x2={pd.X(dist)} y1={pd.Y(litros)} y2={pd.Y(litros)} stroke={COR.tinta} strokeDasharray="4 4" />
            <Ponto p={pd} x={dist} y={litros} rotulo={`${br(litros, 1)} L`} dx={-10} dy={-12} ancora="end" />
          </Palco>
        ) : (
          <Palco w={520} h={330} rotulo="Gráfico de uma curva descendente: quanto mais pedreiros, menos dias de obra">
            <Grade p={pi} dx={2} dy={10} lx={2} ly={10} tituloX="pedreiros" tituloY="dias de obra" />
            <Curva p={pi} f={(x) => trabalho / x} de={0.4} cor={COR.caneta} />
            <line x1={pi.X(pedreiros)} x2={pi.X(pedreiros)} y1={pi.Y(0)} y2={pi.Y(dias)} stroke={COR.tinta} strokeDasharray="4 4" />
            <line x1={pi.X(0)} x2={pi.X(pedreiros)} y1={pi.Y(dias)} y2={pi.Y(dias)} stroke={COR.tinta} strokeDasharray="4 4" />
            <Ponto p={pi} x={pedreiros} y={dias} cor={COR.caneta} rotulo={`${br(dias, 1)} dias`} dx={12} dy={-10} />
          </Palco>
        )
      }
      controles={
        <>
          <Opcoes
            rotulo="Tipo de relação"
            valor={modo}
            onChange={setModo}
            opcoes={[
              { id: "direta", nome: "Direta (carro)" },
              { id: "inversa", nome: "Inversa (obra)" },
            ]}
          />
          {modo === "direta" ? (
            <>
              <Controle rotulo="Consumo do carro" valor={kmL} min={6} max={20} onChange={setKmL} formato={(v) => `${v} km/L`} />
              <Controle rotulo="Distância da viagem" valor={dist} min={10} max={300} passo={10} onChange={setDist} formato={(v) => `${v} km`} />
            </>
          ) : (
            <>
              <Controle rotulo="Trabalho total" valor={trabalho} min={20} max={60} passo={5} onChange={setTrabalho} formato={(v) => `${v} pedreiro·dia`} />
              <Controle rotulo="Pedreiros na obra" valor={pedreiros} min={1} max={20} onChange={setPedreiros} />
            </>
          )}
        </>
      }
      leituras={
        modo === "direta" ? (
          <Leitura
            itens={[
              { rotulo: "Combustível gasto", valor: `${br(litros, 2)} L`, grande: true, cor: COR.tomate },
              { rotulo: "Razão km ÷ L", valor: br(dist / litros, 2) },
              { rotulo: "Se dobrar a distância", valor: `${br(litros * 2, 2)} L` },
            ]}
          />
        ) : (
          <Leitura
            itens={[
              { rotulo: "Dias de obra", valor: br(dias, 2), grande: true, cor: COR.caneta },
              { rotulo: "Pedreiros × dias", valor: br(pedreiros * dias, 1) },
              { rotulo: "Se dobrar a equipe", valor: `${br(dias / 2, 2)} dias` },
            ]}
          />
        )
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 3. Porcentagem: descontos e aumentos sucessivos                     */
/* ------------------------------------------------------------------ */

export function VizPorcentagem() {
  const [modo, setModo] = useState<"dd" | "ad">("dd");
  const [preco, setPreco] = useState(200);
  const [p1, setP1] = useState(20);
  const [p2, setP2] = useState(20);

  const f1 = modo === "dd" ? 1 - p1 / 100 : 1 + p1 / 100;
  const f2 = 1 - p2 / 100;
  const v1 = preco * f1;
  const v2 = v1 * f2;
  const escala = 360 / Math.max(1, f1);
  const x0 = 70;
  const total = (f1 * f2 - 1) * 100;

  const barras = [
    { nome: "Preço original", v: preco, f: 1, cor: COR.fraco },
    { nome: modo === "dd" ? `Após ${p1}% de desconto` : `Após ${p1}% de aumento`, v: v1, f: f1, cor: modo === "dd" ? COR.folha : COR.tomate },
    { nome: `Após mais ${p2}% de desconto`, v: v2, f: f1 * f2, cor: COR.caneta },
  ];

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={250} rotulo="Três barras mostrando o preço original e depois de cada alteração percentual">
          {barras.map((b, i) => (
            <g key={b.nome}>
              <Rotulo x={x0} y={34 + i * 74}>{b.nome}</Rotulo>
              <rect x={x0} y={42 + i * 74} width={b.f * escala} height={28} fill={b.cor} stroke={COR.tinta} strokeWidth={1.4} />
              <Rotulo x={x0 + b.f * escala + 8} y={62 + i * 74}>{brMoeda(b.v)}</Rotulo>
            </g>
          ))}
          <line x1={x0 + escala} x2={x0 + escala} y1={36} y2={232} stroke={COR.tinta} strokeDasharray="4 4" strokeOpacity={0.6} />
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Situação"
            valor={modo}
            onChange={setModo}
            opcoes={[
              { id: "dd", nome: "Desconto + desconto" },
              { id: "ad", nome: "Aumento + desconto" },
            ]}
          />
          <Controle rotulo="Preço original" valor={preco} min={50} max={500} passo={10} onChange={setPreco} formato={brMoeda} />
          <Controle rotulo={modo === "dd" ? "1º desconto" : "Aumento"} valor={p1} min={0} max={60} passo={5} onChange={setP1} formato={(v) => `${v}%`} />
          <Controle rotulo="Desconto seguinte" valor={p2} min={0} max={60} passo={5} onChange={setP2} formato={(v) => `${v}%`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Preço final", valor: brMoeda(v2), grande: true, cor: COR.caneta },
            { rotulo: "Variação real", valor: `${total > 0 ? "+" : ""}${br(total, 2)}%` },
            { rotulo: "Se somasse as taxas", valor: `${modo === "dd" ? "−" : p1 - p2 >= 0 ? "+" : ""}${br(modo === "dd" ? p1 + p2 : p1 - p2, 2)}%` },
            { rotulo: "Fator multiplicador", valor: br(f1 * f2, 4) },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 4. Juros simples x compostos                                        */
/* ------------------------------------------------------------------ */

function bonito(max: number): number {
  const e = Math.pow(10, Math.floor(Math.log10(max)));
  const m = max / e;
  const q = m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10;
  return q * e;
}

export function VizJuros() {
  const [capital, setCapital] = useState(2000);
  const [taxa, setTaxa] = useState(3);
  const [meses, setMeses] = useState(24);

  const i = taxa / 100;
  const simples = (t: number) => capital * (1 + i * t);
  const composto = (t: number) => capital * Math.pow(1 + i, t);
  const topo = bonito(Math.max(simples(meses), composto(meses)) * 1.03);
  const p = plano([0, meses], [0, topo], 520, 340, 46);
  const dx = meses <= 12 ? 1 : meses <= 24 ? 2 : 4;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Dois gráficos de montante ao longo dos meses: reta para juros simples e curva para juros compostos">
          <Grade p={p} dx={dx} dy={topo / 5} lx={dx * (meses > 12 ? 1 : 2)} ly={topo / 5} tituloX="meses" tituloY="montante (R$)" />
          <Curva p={p} f={simples} cor={COR.caneta} />
          <Curva p={p} f={composto} cor={COR.tomate} />
          <Ponto p={p} x={meses} y={simples(meses)} cor={COR.caneta} r={5} />
          <Ponto p={p} x={meses} y={composto(meses)} cor={COR.tomate} r={5} />
          <Rotulo x={p.X(meses) - 10} y={p.Y(composto(meses)) - 10} ancora="end" cor={COR.tomate}>compostos</Rotulo>
          <Rotulo x={p.X(meses) - 10} y={p.Y(simples(meses)) + 20} ancora="end" cor={COR.caneta}>simples</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Capital aplicado" valor={capital} min={500} max={10000} passo={500} onChange={setCapital} formato={brMoeda} />
          <Controle rotulo="Taxa ao mês" valor={taxa} min={1} max={10} passo={0.5} onChange={setTaxa} formato={(v) => `${br(v, 1)}%`} />
          <Controle rotulo="Tempo" valor={meses} min={1} max={36} onChange={setMeses} formato={(v) => `${v} meses`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Montante simples", valor: brMoeda(simples(meses)), cor: COR.caneta },
            { rotulo: "Montante composto", valor: brMoeda(composto(meses)), cor: COR.tomate, grande: true },
            { rotulo: "Diferença", valor: brMoeda(composto(meses) - simples(meses)) },
            { rotulo: "Juros simples ganhos", valor: brMoeda(simples(meses) - capital) },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 5. Potências e notação científica: régua em escala de potências     */
/* ------------------------------------------------------------------ */

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).split("").map((c) => SUP[c] ?? c).join("");

const REFERENCIAS: { nome: string; log: number; nivel: number }[] = [
  { nome: "vírus", log: -7, nivel: 0 },
  { nome: "bactéria", log: Math.log10(2e-6), nivel: 1 },
  { nome: "fio de cabelo", log: Math.log10(8e-5), nivel: 2 },
  { nome: "formiga", log: Math.log10(5e-3), nivel: 0 },
  { nome: "pessoa", log: Math.log10(1.7), nivel: 1 },
  { nome: "Monte Everest", log: Math.log10(8.8e3), nivel: 2 },
  { nome: "diâmetro da Terra", log: Math.log10(1.27e7), nivel: 0 },
  { nome: "Terra–Lua", log: Math.log10(3.84e8), nivel: 1 },
];

export function VizPotencias() {
  const [m, setM] = useState(1.5);
  const [e, setE] = useState(-3);
  const valor = m * Math.pow(10, e);
  const casas = Math.max(0, 1 - e);
  const extenso = valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const x0 = 24;
  const larg = 472;
  const pos = (lg: number) => x0 + ((lg + 8) / 17) * larg;
  const lg = Math.log10(valor);

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={300} rotulo="Régua em escala de potências de dez, com exemplos de tamanhos e o seu número marcado">
          <Rotulo x={260} y={34} ancora="middle" tam={20} cor={COR.tomate}>
            {br(m, 1)} × 10{sup(e)}
          </Rotulo>
          <line x1={x0} x2={x0 + larg} y1={160} y2={160} stroke={COR.tinta} strokeWidth={1.8} />
          {Array.from({ length: 18 }, (_, k) => k - 8).map((x) => (
            <g key={x}>
              <line x1={pos(x)} x2={pos(x)} y1={154} y2={166} stroke={COR.tinta} />
              {x % 2 === 0 && (
                <text x={pos(x)} y={182} fontSize={10.5} textAnchor="middle" fill={COR.suave}>
                  10{sup(x)}
                </text>
              )}
            </g>
          ))}
          {REFERENCIAS.map((r) => {
            const y = 214 + r.nivel * 24;
            return (
              <g key={r.nome}>
                <line x1={pos(r.log)} x2={pos(r.log)} y1={160} y2={y - 12} stroke={COR.fraco} />
                <circle cx={pos(r.log)} cy={160} r={3} fill={COR.tinta} />
                <Rotulo x={pos(r.log)} y={y} ancora="middle" tam={11}>{r.nome}</Rotulo>
              </g>
            );
          })}
          <path d={`M${pos(lg)},158 l-8,-18 l16,0 z`} fill={COR.tomate} stroke={COR.tinta} strokeWidth={1.5} />
          <line x1={pos(lg)} x2={pos(lg)} y1={140} y2={52} stroke={COR.tomate} strokeDasharray="4 4" />
          <Rotulo x={260} y={266} ancora="middle" cor={COR.suave} tam={11}>
            se o número fosse um comprimento em metros
          </Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Número entre 1 e 10" valor={m} min={1} max={9.9} passo={0.1} onChange={setM} formato={(v) => br(v, 1)} />
          <Controle rotulo="Expoente de 10" valor={e} min={-8} max={8} onChange={setE} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Notação científica", valor: `${br(m, 1)}×10${sup(e)}`, grande: true, cor: COR.tomate },
            { rotulo: "Por extenso", valor: extenso },
            { rotulo: "A vírgula andou", valor: e === 0 ? "nenhuma casa" : `${Math.abs(e)} casas p/ ${e > 0 ? "direita" : "esquerda"}` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 6. MMC e MDC: dois ônibus que se encontram                          */
/* ------------------------------------------------------------------ */

function divisores(n: number): number[] {
  const r: number[] = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i);
  return r;
}

export function VizMMC() {
  const [a, setA] = useState(6);
  const [b, setB] = useState(8);
  const g = mdc(a, b);
  const mmc = (a * b) / g;
  const T = 120;
  const x0 = 28;
  const larg = 464;
  const px = (t: number) => x0 + (t / T) * larg;
  const lin = (passo: number) => Array.from({ length: Math.floor(T / passo) + 1 }, (_, k) => k * passo);
  const encontros = lin(mmc).filter((t) => t > 0);
  const raio = Math.min(a, b) < 4 ? 2.4 : 3.6;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={250} rotulo="Linha do tempo de duas horas com as saídas de dois ônibus e os horários em que eles saem juntos">
          <Rotulo x={x0} y={34} cor={COR.tomate}>Ônibus A: a cada {a} min</Rotulo>
          <Rotulo x={x0} y={114} cor={COR.caneta}>Ônibus B: a cada {b} min</Rotulo>
          {encontros.map((t) => (
            <g key={t}>
              <line x1={px(t)} x2={px(t)} y1={48} y2={150} stroke={COR.mostarda} strokeWidth={2.2} strokeDasharray="5 4" />
              <Rotulo x={px(t)} y={166} ancora="middle" cor={COR.mostarda} tam={11.5}>{t}</Rotulo>
            </g>
          ))}
          <line x1={x0} x2={x0 + larg} y1={66} y2={66} stroke={COR.fraco} strokeWidth={2} />
          <line x1={x0} x2={x0 + larg} y1={130} y2={130} stroke={COR.fraco} strokeWidth={2} />
          {lin(a).map((t) => (
            <circle key={`a${t}`} cx={px(t)} cy={66} r={raio} fill={COR.tomate} />
          ))}
          {lin(b).map((t) => (
            <circle key={`b${t}`} cx={px(t)} cy={130} r={raio} fill={COR.caneta} />
          ))}
          <line x1={x0} x2={x0 + larg} y1={206} y2={206} stroke={COR.tinta} strokeWidth={1.5} />
          {lin(10).map((t) => (
            <g key={`t${t}`}>
              <line x1={px(t)} x2={px(t)} y1={202} y2={210} stroke={COR.tinta} />
              {t % 20 === 0 && (
                <text x={px(t)} y={226} fontSize={11} textAnchor="middle" fill={COR.suave}>{t}</text>
              )}
            </g>
          ))}
          <Rotulo x={x0 + larg} y={244} ancora="end" tam={11}>minutos depois das 8h</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Ônibus A passa a cada" valor={a} min={2} max={30} onChange={setA} formato={(v) => `${v} min`} />
          <Controle rotulo="Ônibus B passa a cada" valor={b} min={2} max={30} onChange={setB} formato={(v) => `${v} min`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "MMC (se encontram a cada)", valor: `${mmc} min`, grande: true, cor: COR.mostarda },
            { rotulo: "MDC", valor: String(g) },
            { rotulo: "Encontros em 2 horas", valor: String(encontros.length) },
            { rotulo: `Divisores de ${a}`, valor: divisores(a).join(", ") },
            { rotulo: `Divisores de ${b}`, valor: divisores(b).join(", ") },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 7. Unidades de medida: a escadinha                                  */
/* ------------------------------------------------------------------ */

type Cat = "comp" | "area" | "vol";

const CATS: Record<Cat, { nome: string; unid: string[]; fator: number; base: number; exemplo: string }> = {
  comp: { nome: "Comprimento", unid: ["km", "hm", "dam", "m", "dm", "cm", "mm"], fator: 10, base: 3, exemplo: "cada degrau é ×10 ou ÷10" },
  area: { nome: "Área", unid: ["km²", "hm²", "dam²", "m²", "dm²", "cm²", "mm²"], fator: 100, base: 3, exemplo: "cada degrau é ×100 ou ÷100" },
  vol: { nome: "Volume", unid: ["km³", "hm³", "dam³", "m³", "dm³", "cm³", "mm³"], fator: 1000, base: 3, exemplo: "cada degrau é ×1000 ou ÷1000" },
};

function grande(n: number): string {
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e8 || a < 1e-4) {
    const e = Math.floor(Math.log10(a));
    return `${br(n / Math.pow(10, e), 1)}e${e}`;
  }
  return br(n, 5);
}

export function VizUnidades() {
  const [cat, setCat] = useState<Cat>("comp");
  const [sel, setSel] = useState(3);
  const [valor, setValor] = useState(2.5);
  const c = CATS[cat];
  const em = (j: number) => valor * Math.pow(c.fator, j - sel);
  const litros = cat === "vol" ? valor * Math.pow(1000, 4 - sel) : null;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={230} rotulo="Escadinha de unidades de medida com o valor convertido em cada degrau">
          <Rotulo x={260} y={26} ancora="middle" cor={COR.suave} tam={12}>{c.exemplo}</Rotulo>
          {c.unid.map((u, j) => {
            const x = 12 + j * 72;
            const ativo = j === sel;
            return (
              <g key={u}>
                <rect x={x} y={52 + j * 4} width={64} height={86} fill={ativo ? COR.tomateClaro : COR.papel} stroke={COR.tinta} strokeWidth={ativo ? 2.2 : 1.2} />
                <text x={x + 32} y={74 + j * 4} fontSize={14} fontWeight={500} textAnchor="middle" fill={COR.tinta}>{u}</text>
                <text x={x + 32} y={108 + j * 4} fontSize={10} textAnchor="middle" fill={ativo ? COR.tomate : COR.tinta}>{grande(em(j))}</text>
                {j < 6 && (
                  <text x={x + 68} y={168} fontSize={9.5} textAnchor="middle" fill={COR.suave}>×{c.fator}</text>
                )}
              </g>
            );
          })}
          <line x1={20} x2={500} y1={180} y2={180} stroke={COR.tinta} />
          <path d="M488,175 l12,5 l-12,5" fill="none" stroke={COR.tinta} />
          <Rotulo x={20} y={204} tam={11.5}>unidades maiores</Rotulo>
          <Rotulo x={500} y={204} ancora="end" tam={11.5}>unidades menores (o número cresce)</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Grandeza"
            valor={cat}
            onChange={(v) => {
              setCat(v);
              setSel(CATS[v].base);
            }}
            opcoes={(Object.keys(CATS) as Cat[]).map((k) => ({ id: k, nome: CATS[k].nome }))}
          />
          <Opcoes rotulo="Unidade do seu valor" valor={String(sel)} onChange={(v) => setSel(Number(v))} opcoes={c.unid.map((u, j) => ({ id: String(j), nome: u }))} />
          <Controle rotulo="Valor" valor={valor} min={0.5} max={100} passo={0.5} onChange={setValor} formato={(v) => br(v, 1)} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Você escolheu", valor: `${br(valor, 1)} ${c.unid[sel]}`, grande: true, cor: COR.tomate },
            { rotulo: "Na unidade-padrão", valor: `${grande(em(c.base))} ${c.unid[c.base]}` },
            ...(litros !== null ? [{ rotulo: "Em litros", valor: `${grande(litros)} L` }] : []),
          ]}
        />
      }
    />
  );
}
