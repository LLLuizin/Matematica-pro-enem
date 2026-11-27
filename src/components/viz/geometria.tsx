"use client";

import { useState } from "react";
import { br, brMoeda, graus, rad } from "@/lib/utils";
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
/* 15. Ângulos, triângulos e Pitágoras                                 */
/* ------------------------------------------------------------------ */

function TrianguloAngulos() {
  const [A, setA] = useState(55);
  const [B, setB] = useState(65);
  const Be = Math.min(B, 174 - A);
  const C = 180 - A - Be;

  const cx = Math.cos(rad(A)) * (Math.sin(rad(Be)) / Math.sin(rad(C)));
  const cy = Math.sin(rad(A)) * (Math.sin(rad(Be)) / Math.sin(rad(C)));
  const minX = Math.min(0, cx);
  const maxX = Math.max(1, cx);
  const s = Math.min(400 / (maxX - minX), 210 / cy);
  const ox = (520 - (maxX - minX) * s) / 2 - minX * s;
  const oy = 270;
  const P = (x: number, y: number) => ({ x: ox + x * s, y: oy - y * s });
  const pa = P(0, 0);
  const pb = P(1, 0);
  const pc = P(cx, cy);

  const arco = (v: { x: number; y: number }, de: number, ate: number, r = 28) => {
    const a = { x: v.x + r * Math.cos(rad(de)), y: v.y - r * Math.sin(rad(de)) };
    const b = { x: v.x + r * Math.cos(rad(ate)), y: v.y - r * Math.sin(rad(ate)) };
    return `M${a.x},${a.y} A${r},${r} 0 0 0 ${b.x},${b.y}`;
  };
  const dirCA = graus(Math.atan2(-cy, -cx));
  const dirCB = graus(Math.atan2(-cy, 1 - cx));
  const rotuloAng = (v: { x: number; y: number }, meio: number, txt: string, cor: string) => (
    <Rotulo x={v.x + 46 * Math.cos(rad(meio))} y={v.y - 46 * Math.sin(rad(meio)) + 4} ancora="middle" cor={cor} tam={13}>
      {txt}
    </Rotulo>
  );

  const tipoAng = [A, Be, C].some((v) => v === 90) ? "retângulo" : [A, Be, C].some((v) => v > 90) ? "obtusângulo" : "acutângulo";
  const iguais = [A === Be, Be === C, A === C].filter(Boolean).length;
  const tipoLados = iguais === 3 ? "equilátero" : iguais === 1 ? "isósceles" : "escaleno";

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={300} rotulo="Triângulo com os três ângulos internos marcados, que sempre somam 180 graus">
          <polygon points={`${pa.x},${pa.y} ${pb.x},${pb.y} ${pc.x},${pc.y}`} fill={COR.folhaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={arco(pa, 0, A)} fill="none" stroke={COR.tomate} strokeWidth={2.5} />
          <path d={arco(pb, 180 - Be, 180)} fill="none" stroke={COR.caneta} strokeWidth={2.5} />
          <path d={arco(pc, dirCA, dirCB)} fill="none" stroke={COR.mostarda} strokeWidth={2.5} />
          {rotuloAng(pa, A / 2, `${A}°`, COR.tomate)}
          {rotuloAng(pb, 180 - Be / 2, `${Be}°`, COR.caneta)}
          {rotuloAng(pc, (dirCA + dirCB) / 2, `${C}°`, COR.mostarda)}
          <Rotulo x={260} y={26} ancora="middle" tam={15}>{`${A}° + ${Be}° + ${C}° = ${A + Be + C}°`}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Ângulo da esquerda" valor={A} min={15} max={120} onChange={setA} formato={(v) => `${v}°`} />
          <Controle rotulo="Ângulo da direita" valor={Be} min={15} max={Math.min(120, 174 - A)} onChange={setB} formato={(v) => `${v}°`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Ângulo de cima", valor: `${C}°`, grande: true, cor: COR.mostarda },
            { rotulo: "Quanto aos ângulos", valor: tipoAng },
            { rotulo: "Quanto aos lados", valor: tipoLados },
          ]}
        />
      }
    />
  );
}

function Pitagoras() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const c = Math.sqrt(a * a + b * b);
  const k = Math.min(440 / (a + 2 * b), 290 / (2 * a + b));
  const esq = (520 - (a + 2 * b) * k) / 2;
  const topo = (320 - (2 * a + b) * k) / 2;
  const cx0 = esq + b * k;
  const cy0 = topo + (a + b) * k;
  const Q = { x: cx0 + a * k, y: cy0 };
  const S = { x: cx0, y: cy0 - b * k };
  const Q2 = { x: Q.x + b * k, y: Q.y - a * k };
  const S2 = { x: S.x + b * k, y: S.y - a * k };
  const inteiro = Math.abs(c - Math.round(c)) < 1e-9;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={320} rotulo="Triângulo retângulo com um quadrado desenhado em cada lado, mostrando que a soma das áreas dos quadrados menores é igual à área do maior">
          <rect x={cx0} y={cy0} width={a * k} height={a * k} fill={COR.tomateClaro} stroke={COR.tinta} strokeWidth={1.6} />
          <rect x={cx0 - b * k} y={cy0 - b * k} width={b * k} height={b * k} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.6} />
          <polygon points={`${Q.x},${Q.y} ${S.x},${S.y} ${S2.x},${S2.y} ${Q2.x},${Q2.y}`} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={1.6} />
          <polygon points={`${cx0},${cy0} ${Q.x},${Q.y} ${S.x},${S.y}`} fill={COR.folhaClaro} stroke={COR.tinta} strokeWidth={2.2} />
          <rect x={cx0 + 1} y={cy0 - 13} width={12} height={12} fill="none" stroke={COR.tinta} />
          <Rotulo x={cx0 + (a * k) / 2} y={cy0 + (a * k) / 2 + 5} ancora="middle" tam={15} cor={COR.tomate}>{`${a}² = ${a * a}`}</Rotulo>
          <Rotulo x={cx0 - (b * k) / 2} y={cy0 - (b * k) / 2 + 5} ancora="middle" tam={15} cor={COR.caneta}>{`${b}² = ${b * b}`}</Rotulo>
          <Rotulo x={(Q.x + S.x + Q2.x + S2.x) / 4} y={(Q.y + S.y + Q2.y + S2.y) / 4 + 5} ancora="middle" tam={15} cor={COR.mostarda}>{`c² = ${a * a + b * b}`}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Cateto horizontal" valor={a} min={1} max={12} onChange={setA} />
          <Controle rotulo="Cateto vertical" valor={b} min={1} max={12} onChange={setB} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "a² + b²", valor: `${a * a} + ${b * b} = ${a * a + b * b}` },
            { rotulo: "Hipotenusa c", valor: br(c, 3), grande: true, cor: COR.mostarda },
            { rotulo: "Terno pitagórico?", valor: inteiro ? `sim (${a}, ${b}, ${Math.round(c)})` : "não" },
          ]}
        />
      }
    />
  );
}

export function VizTriangulos() {
  const [modo, setModo] = useState<"ang" | "pit">("ang");
  return (
    <div className="space-y-3">
      <Opcoes
        valor={modo}
        onChange={setModo}
        opcoes={[
          { id: "ang", nome: "Soma dos ângulos" },
          { id: "pit", nome: "Teorema de Pitágoras" },
        ]}
      />
      {modo === "ang" ? <TrianguloAngulos /> : <Pitagoras />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 16. Semelhança: a sombra e a árvore                                 */
/* ------------------------------------------------------------------ */

export function VizSemelhanca() {
  const [hp, setHp] = useState(1.7);
  const [sp, setSp] = useState(2);
  const [st, setSt] = useState(9);
  const ht = (hp * st) / sp;
  const mundoW = st + 3 + sp + 2;
  const k = Math.min(470 / mundoW, 215 / Math.max(ht, hp));
  const chao = 262;
  const x0 = 24 + k;
  const arv = { b: x0, topo: chao - ht * k, ponta: x0 + st * k };
  const pes = { b: x0 + (st + 3) * k, topo: chao - hp * k, ponta: x0 + (st + 3 + sp) * k };

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={300} rotulo="Uma árvore e uma pessoa com suas sombras no chão, formando dois triângulos semelhantes">
          <line x1={10} x2={510} y1={chao} y2={chao} stroke={COR.tinta} strokeWidth={2} />
          <polygon points={`${arv.b},${chao} ${arv.ponta},${chao} ${arv.b},${arv.topo}`} fill={COR.folhaClaro} fillOpacity={0.7} stroke={COR.folha} strokeWidth={1.6} />
          <polygon points={`${pes.b},${chao} ${pes.ponta},${chao} ${pes.b},${pes.topo}`} fill={COR.tomateClaro} fillOpacity={0.8} stroke={COR.tomate} strokeWidth={1.6} />
          <rect x={arv.b - Math.max(2, k * 0.25)} y={arv.topo} width={Math.max(4, k * 0.5)} height={ht * k} fill="#8a6a45" />
          <circle cx={arv.b} cy={arv.topo} r={Math.max(6, k * 1.3)} fill={COR.folha} fillOpacity={0.8} />
          <line x1={pes.b} x2={pes.b} y1={chao} y2={pes.topo} stroke={COR.tinta} strokeWidth={Math.max(2.5, k * 0.18)} strokeLinecap="round" />
          <circle cx={pes.b} cy={pes.topo - Math.max(3, k * 0.12)} r={Math.max(3, k * 0.18)} fill={COR.tinta} />
          <Rotulo x={arv.b + 6} y={arv.topo + (chao - arv.topo) / 2} tam={12.5} cor={COR.folha}>{`${br(ht, 1)} m`}</Rotulo>
          <Rotulo x={(arv.b + arv.ponta) / 2} y={chao + 20} ancora="middle" tam={12.5} cor={COR.folha}>{`sombra ${br(st, 1)} m`}</Rotulo>
          <Rotulo x={pes.b + 8} y={pes.topo + (chao - pes.topo) / 2} tam={12.5} cor={COR.tomate}>{`${br(hp, 2)} m`}</Rotulo>
          <Rotulo x={(pes.b + pes.ponta) / 2} y={chao + 20} ancora="middle" tam={12.5} cor={COR.tomate}>{`sombra ${br(sp, 1)} m`}</Rotulo>
          <circle cx={486} cy={36} r={16} fill={COR.mostardaClaro} stroke={COR.mostarda} strokeWidth={2} />
          <Rotulo x={470} y={74} ancora="end" tam={11} cor={COR.suave}>raios de sol paralelos</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Altura da pessoa" valor={hp} min={1.4} max={2} passo={0.05} onChange={setHp} formato={(v) => `${br(v, 2)} m`} />
          <Controle rotulo="Sombra da pessoa" valor={sp} min={1} max={3} passo={0.1} onChange={setSp} formato={(v) => `${br(v, 1)} m`} />
          <Controle rotulo="Sombra da árvore" valor={st} min={2} max={15} passo={0.5} onChange={setSt} formato={(v) => `${br(v, 1)} m`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Razão altura ÷ sombra", valor: br(hp / sp, 3), cor: COR.tomate },
            { rotulo: "Razão da árvore", valor: br(ht / st, 3), cor: COR.folha },
            { rotulo: "Altura da árvore", valor: `${br(ht, 2)} m`, grande: true },
            { rotulo: "Conta", valor: `${br(hp, 2)} × ${br(st, 1)} ÷ ${br(sp, 1)}` },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 17. Áreas e perímetros                                              */
/* ------------------------------------------------------------------ */

type Forma = "ret" | "tri" | "tra";

export function VizAreas() {
  const [forma, setForma] = useState<Forma>("ret");
  const [B, setBig] = useState(8);
  const [bm, setBm] = useState(4);
  const [h, setH] = useState(5);
  const menor = Math.min(bm, B);
  const k = Math.min(440 / 12, 250 / 10);
  const larg = B * k;
  const x0 = (520 - larg) / 2;
  const y0 = 292;

  let pts: [number, number][] = [];
  let area = 0;
  let per = 0;
  if (forma === "ret") {
    pts = [[0, 0], [B, 0], [B, h], [0, h]];
    area = B * h;
    per = 2 * (B + h);
  } else if (forma === "tri") {
    pts = [[0, 0], [B, 0], [B / 2, h]];
    area = (B * h) / 2;
    per = B + 2 * Math.sqrt(h * h + (B / 2) ** 2);
  } else {
    const d = (B - menor) / 2;
    pts = [[0, 0], [B, 0], [B - d, h], [d, h]];
    area = ((B + menor) * h) / 2;
    per = B + menor + 2 * Math.sqrt(h * h + d * d);
  }
  const tela = pts.map(([x, y]) => `${x0 + x * k},${y0 - y * k}`).join(" ");

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={320} rotulo="Figura plana desenhada sobre uma malha de quadradinhos de 1 metro quadrado">
          <defs>
            <clipPath id="recorte-area">
              <polygon points={tela} />
            </clipPath>
          </defs>
          <polygon points={tela} fill={COR.folhaClaro} fillOpacity={0.55} />
          <g clipPath="url(#recorte-area)">
            {Array.from({ length: B + 1 }, (_, i) => (
              <line key={`v${i}`} x1={x0 + i * k} x2={x0 + i * k} y1={y0 - h * k - 2} y2={y0} stroke={COR.folha} strokeOpacity={0.45} />
            ))}
            {Array.from({ length: Math.ceil(h) + 1 }, (_, i) => (
              <line key={`h${i}`} x1={x0} x2={x0 + larg} y1={y0 - i * k} y2={y0 - i * k} stroke={COR.folha} strokeOpacity={0.45} />
            ))}
          </g>
          <polygon points={tela} fill="none" stroke={COR.tinta} strokeWidth={2.4} strokeLinejoin="round" />
          {forma !== "ret" && (
            <>
              <line x1={x0 + (forma === "tri" ? B / 2 : (B - menor) / 2) * k} x2={x0 + (forma === "tri" ? B / 2 : (B - menor) / 2) * k} y1={y0} y2={y0 - h * k} stroke={COR.tomate} strokeDasharray="5 4" strokeWidth={2} />
            </>
          )}
          <Rotulo x={x0 + larg / 2} y={y0 + 20} ancora="middle" tam={13}>{`base ${B} m`}</Rotulo>
          <Rotulo x={x0 - 8} y={y0 - (h * k) / 2} ancora="end" tam={13} cor={COR.tomate}>{`altura ${h} m`}</Rotulo>
          {forma === "tra" && (
            <Rotulo x={x0 + larg / 2} y={y0 - h * k - 8} ancora="middle" tam={13}>{`base menor ${menor} m`}</Rotulo>
          )}
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Figura"
            valor={forma}
            onChange={setForma}
            opcoes={[
              { id: "ret", nome: "Retângulo" },
              { id: "tri", nome: "Triângulo" },
              { id: "tra", nome: "Trapézio" },
            ]}
          />
          <Controle rotulo="Base (maior)" valor={B} min={2} max={12} onChange={setBig} formato={(v) => `${v} m`} />
          {forma === "tra" && <Controle rotulo="Base menor" valor={menor} min={1} max={B} onChange={setBm} formato={(v) => `${v} m`} />}
          <Controle rotulo="Altura" valor={h} min={1} max={10} onChange={setH} formato={(v) => `${v} m`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Área", valor: `${br(area, 2)} m²`, grande: true, cor: COR.folha },
            { rotulo: "Perímetro", valor: `${br(per, 2)} m` },
            { rotulo: "Piso a R$ 45/m²", valor: brMoeda(area * 45) },
            { rotulo: "Fórmula", valor: forma === "ret" ? "b × h" : forma === "tri" ? "b × h ÷ 2" : "(B + b) × h ÷ 2" },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 18. Circunferência e círculo: a pizza                               */
/* ------------------------------------------------------------------ */

export function VizCirculo() {
  const [r, setR] = useState(6);
  const [ang, setAng] = useState(90);
  const k = 14;
  const R = r * k;
  const c = { x: 260, y: 170 };
  const pt = (t: number) => ({ x: c.x + R * Math.cos(rad(t)), y: c.y - R * Math.sin(rad(t)) });
  const p0 = pt(0);
  const p1 = pt(ang);
  const cheio = ang >= 360;
  const setor = cheio
    ? ""
    : `M${c.x},${c.y} L${p0.x},${p0.y} A${R},${R} 0 ${ang > 180 ? 1 : 0} 0 ${p1.x},${p1.y} Z`;
  const comp = 2 * Math.PI * r;
  const areaC = Math.PI * r * r;
  const frac = ang / 360;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Círculo com um setor destacado, como uma fatia de pizza">
          <circle cx={c.x} cy={c.y} r={R} fill={COR.papel} stroke={COR.tinta} strokeWidth={2.2} />
          {cheio ? <circle cx={c.x} cy={c.y} r={R} fill={COR.tomate} fillOpacity={0.35} /> : <path d={setor} fill={COR.tomate} fillOpacity={0.4} stroke={COR.tomate} strokeWidth={2} />}
          {!cheio && <path d={`M${p0.x},${p0.y} A${R},${R} 0 ${ang > 180 ? 1 : 0} 0 ${p1.x},${p1.y}`} fill="none" stroke={COR.tomate} strokeWidth={5} />}
          <line x1={c.x} y1={c.y} x2={p0.x} y2={p0.y} stroke={COR.tinta} strokeWidth={1.8} />
          <circle cx={c.x} cy={c.y} r={4} fill={COR.tinta} />
          <Rotulo x={c.x + R / 2} y={c.y + 18} ancora="middle" tam={13}>{`r = ${r}`}</Rotulo>
          {!cheio && ang > 8 && (
            <Rotulo x={c.x + 34 * Math.cos(rad(ang / 2))} y={c.y - 34 * Math.sin(rad(ang / 2)) + 4} ancora="middle" tam={13} cor={COR.tomate}>{`${ang}°`}</Rotulo>
          )}
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Raio" valor={r} min={1} max={10} onChange={setR} formato={(v) => `${v} cm`} />
          <Controle rotulo="Ângulo da fatia" valor={ang} min={0} max={360} passo={5} onChange={setAng} formato={(v) => `${v}°`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Comprimento 2πr", valor: `${br(comp, 2)} cm` },
            { rotulo: "Área πr²", valor: `${br(areaC, 2)} cm²` },
            { rotulo: "Fatia do círculo", valor: `${br(frac * 100, 1)}%` },
            { rotulo: "Arco da fatia", valor: `${br(frac * comp, 2)} cm`, cor: COR.tomate },
            { rotulo: "Área da fatia", valor: `${br(frac * areaC, 2)} cm²`, cor: COR.tomate, grande: true },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 19. Geometria espacial: volumes                                     */
/* ------------------------------------------------------------------ */

type Solido = "caixa" | "cilindro" | "cone" | "esfera" | "piramide";

const NOMES_S: Record<Solido, string[]> = {
  caixa: ["Comprimento", "Largura", "Altura"],
  cilindro: ["Raio da base", "Altura"],
  cone: ["Raio da base", "Altura"],
  esfera: ["Raio"],
  piramide: ["Lado da base", "Altura"],
};

export function VizSolidos() {
  const [s, setS] = useState<Solido>("cilindro");
  const [v1, setV1] = useState(4);
  const [v2, setV2] = useState(6);
  const [v3, setV3] = useState(3);
  const k = 16;
  const cx = 260;
  const chao = 275;

  let V = 0;
  let At = 0;
  let desenho: React.ReactNode = null;

  if (s === "caixa") {
    const a = v1 * k;
    const h = v2 * k;
    const d = v3 * k * 0.5;
    const x0 = 120;
    V = v1 * v2 * v3;
    At = 2 * (v1 * v3 + v1 * v2 + v3 * v2);
    desenho = (
      <g stroke={COR.tinta} strokeWidth={1.8} strokeLinejoin="round">
        <polygon points={`${x0},${chao} ${x0 + a},${chao} ${x0 + a},${chao - h} ${x0},${chao - h}`} fill={COR.canetaClaro} />
        <polygon points={`${x0},${chao - h} ${x0 + a},${chao - h} ${x0 + a + d},${chao - h - d} ${x0 + d},${chao - h - d}`} fill={COR.folhaClaro} />
        <polygon points={`${x0 + a},${chao} ${x0 + a + d},${chao - d} ${x0 + a + d},${chao - h - d} ${x0 + a},${chao - h}`} fill={COR.mostardaClaro} />
      </g>
    );
  } else if (s === "cilindro") {
    const r = v1 * k;
    const h = v2 * k;
    const ry = r * 0.3;
    V = Math.PI * v1 * v1 * v2;
    At = 2 * Math.PI * v1 * (v1 + v2);
    desenho = (
      <g stroke={COR.tinta} strokeWidth={1.8}>
        <path d={`M${cx - r},${chao - h} L${cx - r},${chao} A${r},${ry} 0 0 0 ${cx + r},${chao} L${cx + r},${chao - h} Z`} fill={COR.canetaClaro} />
        <ellipse cx={cx} cy={chao - h} rx={r} ry={ry} fill={COR.folhaClaro} />
        <line x1={cx} y1={chao - h} x2={cx + r} y2={chao - h} stroke={COR.tomate} strokeWidth={2} />
      </g>
    );
  } else if (s === "cone") {
    const r = v1 * k;
    const h = v2 * k;
    const ry = r * 0.3;
    const g = Math.sqrt(v1 * v1 + v2 * v2);
    V = (Math.PI * v1 * v1 * v2) / 3;
    At = Math.PI * v1 * (v1 + g);
    desenho = (
      <g stroke={COR.tinta} strokeWidth={1.8}>
        <path d={`M${cx - r},${chao} L${cx},${chao - h} L${cx + r},${chao} A${r},${ry} 0 0 1 ${cx - r},${chao} Z`} fill={COR.mostardaClaro} />
        <ellipse cx={cx} cy={chao} rx={r} ry={ry} fill="none" strokeDasharray="5 4" />
        <line x1={cx} y1={chao} x2={cx} y2={chao - h} stroke={COR.tomate} strokeDasharray="5 4" strokeWidth={2} />
      </g>
    );
  } else if (s === "esfera") {
    const r = v1 * k;
    V = (4 / 3) * Math.PI * v1 ** 3;
    At = 4 * Math.PI * v1 * v1;
    desenho = (
      <g stroke={COR.tinta} strokeWidth={1.8}>
        <circle cx={cx} cy={170} r={r} fill={COR.tomateClaro} />
        <ellipse cx={cx} cy={170} rx={r} ry={r * 0.28} fill="none" strokeDasharray="5 4" />
        <line x1={cx} y1={170} x2={cx + r} y2={170} stroke={COR.tomate} strokeWidth={2} />
      </g>
    );
  } else {
    const l = v1 * k;
    const h = v2 * k;
    const by = chao - 14;
    const L = { x: cx - l * 0.75, y: by };
    const Rr = { x: cx + l * 0.75, y: by };
    const F = { x: cx, y: by + l * 0.3 };
    const T = { x: cx, y: by - l * 0.3 };
    const A = { x: cx, y: by - h };
    V = (v1 * v1 * v2) / 3;
    const ap = Math.sqrt(v2 * v2 + (v1 / 2) ** 2);
    At = v1 * v1 + 2 * v1 * ap;
    const pts = (...p: { x: number; y: number }[]) => p.map((q) => `${q.x},${q.y}`).join(" ");
    desenho = (
      <g stroke={COR.tinta} strokeWidth={1.8} strokeLinejoin="round">
        <polygon points={pts(L, T, Rr, F)} fill={COR.folhaClaro} />
        <polygon points={pts(L, F, A)} fill={COR.canetaClaro} />
        <polygon points={pts(F, Rr, A)} fill={COR.mostardaClaro} />
        <line x1={T.x} y1={T.y} x2={A.x} y2={A.y} strokeDasharray="5 4" />
      </g>
    );
  }

  const nomes = NOMES_S[s];

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Desenho de um sólido geométrico cujas medidas mudam com os controles">
          {desenho}
        </Palco>
      }
      controles={
        <>
          <Opcoes
            rotulo="Sólido"
            valor={s}
            onChange={setS}
            opcoes={[
              { id: "caixa", nome: "Caixa" },
              { id: "cilindro", nome: "Cilindro" },
              { id: "cone", nome: "Cone" },
              { id: "esfera", nome: "Esfera" },
              { id: "piramide", nome: "Pirâmide" },
            ]}
          />
          <Controle rotulo={nomes[0]} valor={v1} min={1} max={10} onChange={setV1} formato={(v) => `${v} m`} />
          {nomes[1] && <Controle rotulo={nomes[1]} valor={v2} min={1} max={10} onChange={setV2} formato={(v) => `${v} m`} />}
          {nomes[2] && <Controle rotulo={nomes[2]} valor={v3} min={1} max={10} onChange={setV3} formato={(v) => `${v} m`} />}
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Volume", valor: `${br(V, 2)} m³`, grande: true, cor: COR.tomate },
            { rotulo: "Cabem (em litros)", valor: `${br(V * 1000, 0)} L` },
            { rotulo: "Superfície total", valor: `${br(At, 2)} m²` },
            {
              rotulo: "Fórmula do volume",
              valor: { caixa: "a·b·h", cilindro: "πr²h", cone: "πr²h ÷ 3", esfera: "4πr³ ÷ 3", piramide: "área da base·h ÷ 3" }[s],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 20. Trigonometria no triângulo retângulo: a rampa                   */
/* ------------------------------------------------------------------ */

export function VizTrigTriangulo() {
  const [t, setT] = useState(30);
  const [L, setL] = useState(8);
  const hip = 270;
  const A = { x: 70, y: 292 };
  const B = { x: A.x + hip * Math.cos(rad(t)), y: A.y };
  const C = { x: B.x, y: A.y - hip * Math.sin(rad(t)) };
  const op = L * Math.sin(rad(t));
  const ad = L * Math.cos(rad(t));
  const notavel = t === 30 ? "30°: sen = 1/2" : t === 45 ? "45°: sen = cos = √2/2" : t === 60 ? "60°: sen = √3/2" : "não é um ângulo notável";
  const arcoR = 44;

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={330} rotulo="Triângulo retângulo formado por uma rampa, com o ângulo de subida e os catetos nomeados">
          <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={COR.folhaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeWidth={2.4} strokeLinejoin="round" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={COR.tomate} strokeWidth={4} strokeLinecap="round" />
          <rect x={B.x - 14} y={B.y - 14} width={14} height={14} fill="none" stroke={COR.tinta} />
          <path d={`M${A.x + arcoR},${A.y} A${arcoR},${arcoR} 0 0 0 ${A.x + arcoR * Math.cos(rad(t))},${A.y - arcoR * Math.sin(rad(t))}`} fill="none" stroke={COR.mostarda} strokeWidth={2.5} />
          <Rotulo x={A.x + arcoR + 12} y={A.y - 8} cor={COR.mostarda} tam={14}>{`${t}°`}</Rotulo>
          <Rotulo x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2 - 10} ancora="end" cor={COR.tomate}>{`hipotenusa ${br(L, 1)} m`}</Rotulo>
          <Rotulo x={C.x + 10} y={(B.y + C.y) / 2} cor={COR.caneta}>{`oposto ${br(op, 2)} m`}</Rotulo>
          <Rotulo x={(A.x + B.x) / 2} y={A.y + 22} ancora="middle" cor={COR.folha}>{`adjacente ${br(ad, 2)} m`}</Rotulo>
        </Palco>
      }
      controles={
        <>
          <Controle rotulo="Ângulo de subida" valor={t} min={5} max={85} onChange={setT} formato={(v) => `${v}°`} />
          <Controle rotulo="Comprimento da rampa" valor={L} min={1} max={12} passo={0.5} onChange={setL} formato={(v) => `${br(v, 1)} m`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "sen = oposto ÷ hip.", valor: br(Math.sin(rad(t)), 4), cor: COR.caneta },
            { rotulo: "cos = adjacente ÷ hip.", valor: br(Math.cos(rad(t)), 4), cor: COR.folha },
            { rotulo: "tg = oposto ÷ adj.", valor: br(Math.tan(rad(t)), 4) },
            { rotulo: "Altura que a rampa sobe", valor: `${br(op, 2)} m`, grande: true },
            { rotulo: "Ângulo notável?", valor: notavel },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 21. Trigonometria na circunferência: seno e cosseno como ondas      */
/* ------------------------------------------------------------------ */

export function VizTrigCiclo() {
  const [t, setT] = useState(50);
  const [qual, setQual] = useState<"sen" | "cos">("sen");
  const R = 88;
  const c = { x: 118, y: 150 };
  const P = { x: c.x + R * Math.cos(rad(t)), y: c.y - R * Math.sin(rad(t)) };
  const gx0 = 262;
  const gw = 318;
  const gx = (g: number) => gx0 + (g / 360) * gw;
  const f = (g: number) => (qual === "sen" ? Math.sin(rad(g)) : Math.cos(rad(g)));
  let onda = "";
  for (let g = 0; g <= 360; g += 3) onda += `${g === 0 ? "M" : "L"}${gx(g).toFixed(1)},${(c.y - R * f(g)).toFixed(1)} `;
  const valor = f(t);
  const quadrante = t === 0 || t === 360 ? "eixo" : t % 90 === 0 ? "eixo" : t < 90 ? "1º" : t < 180 ? "2º" : t < 270 ? "3º" : "4º";
  const cor = qual === "sen" ? COR.tomate : COR.caneta;
  const tg = Math.abs(Math.cos(rad(t))) < 1e-9 ? "não existe" : br(Math.tan(rad(t)), 3);

  return (
    <Laboratorio
      palco={
        <Palco w={600} h={300} rotulo="Círculo trigonométrico ao lado do gráfico da onda de seno ou cosseno, com o mesmo ângulo marcado nos dois">
          <circle cx={c.x} cy={c.y} r={R} fill={COR.papel} stroke={COR.tinta} strokeWidth={1.8} />
          <line x1={c.x - R - 12} x2={c.x + R + 12} y1={c.y} y2={c.y} stroke={COR.tinta} />
          <line x1={c.x} x2={c.x} y1={c.y - R - 12} y2={c.y + R + 12} stroke={COR.tinta} />
          <path d={`M${c.x + 26},${c.y} A26,26 0 ${t > 180 ? 1 : 0} 0 ${c.x + 26 * Math.cos(rad(t))},${c.y - 26 * Math.sin(rad(t))}`} fill="none" stroke={COR.mostarda} strokeWidth={2.2} />
          <line x1={c.x} y1={c.y} x2={P.x} y2={P.y} stroke={COR.tinta} strokeWidth={2} />
          <line x1={P.x} y1={P.y} x2={P.x} y2={c.y} stroke={COR.tomate} strokeWidth={3} />
          <line x1={c.x} y1={c.y} x2={P.x} y2={c.y} stroke={COR.caneta} strokeWidth={3} />
          <circle cx={P.x} cy={P.y} r={6} fill={COR.mostarda} stroke={COR.tinta} strokeWidth={1.8} />
          <text x={c.x + R + 4} y={c.y + 14} fontSize={10.5} fill={COR.suave}>0°</text>
          <text x={c.x - 6} y={c.y - R - 16} fontSize={10.5} fill={COR.suave}>90°</text>

          <line x1={gx0} x2={gx0 + gw + 8} y1={c.y} y2={c.y} stroke={COR.tinta} />
          <line x1={gx0} x2={gx0} y1={c.y - R - 12} y2={c.y + R + 12} stroke={COR.tinta} />
          {[0, 90, 180, 270, 360].map((g) => (
            <g key={g}>
              <line x1={gx(g)} x2={gx(g)} y1={c.y - 4} y2={c.y + 4} stroke={COR.tinta} />
              <text x={gx(g)} y={c.y + R + 28} fontSize={10.5} textAnchor="middle" fill={COR.suave}>{g}°</text>
              <line x1={gx(g)} x2={gx(g)} y1={c.y - R} y2={c.y + R} stroke="#234f94" strokeOpacity={0.1} />
            </g>
          ))}
          {[-1, 1].map((v) => (
            <text key={v} x={gx0 - 8} y={c.y - v * R + 4} fontSize={10.5} textAnchor="end" fill={COR.suave}>{v}</text>
          ))}
          <path d={onda} fill="none" stroke={cor} strokeWidth={2.6} strokeLinejoin="round" />
          {qual === "sen" && <line x1={P.x} x2={gx(t)} y1={P.y} y2={P.y} stroke={COR.tinta} strokeDasharray="4 4" />}
          {qual === "cos" && <line x1={gx(t)} x2={gx(t)} y1={c.y} y2={c.y - R * valor} stroke={COR.tinta} strokeDasharray="4 4" />}
          <circle cx={gx(t)} cy={c.y - R * valor} r={6} fill={COR.mostarda} stroke={COR.tinta} strokeWidth={1.8} />
        </Palco>
      }
      controles={
        <>
          <Opcoes rotulo="Onda" valor={qual} onChange={setQual} opcoes={[{ id: "sen", nome: "Seno" }, { id: "cos", nome: "Cosseno" }]} />
          <Controle rotulo="Ângulo" valor={t} min={0} max={360} onChange={setT} formato={(v) => `${v}°`} />
        </>
      }
      leituras={
        <Leitura
          itens={[
            { rotulo: "Em radianos", valor: `${br(rad(t), 3)} rad` },
            { rotulo: "Quadrante", valor: quadrante },
            { rotulo: "sen (altura do ponto)", valor: br(Math.sin(rad(t)), 3), cor: COR.tomate, grande: qual === "sen" },
            { rotulo: "cos (posição lateral)", valor: br(Math.cos(rad(t)), 3), cor: COR.caneta, grande: qual === "cos" },
            { rotulo: "tg", valor: tg },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* 22. Geometria analítica: reta e circunferência                      */
/* ------------------------------------------------------------------ */

function ReaPlano({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const p = plano([-10, 10], [-6, 6], 520, 340, 36);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const vertical = dx === 0;
  const m = vertical ? 0 : dy / dx;
  const n = vertical ? 0 : y1 - m * x1;
  let la = -10;
  let lb = 10;
  if (!vertical && m !== 0) {
    const u = (-6 - n) / m;
    const v = (6 - n) / m;
    la = Math.max(-10, Math.min(u, v));
    lb = Math.min(10, Math.max(u, v));
  }
  return (
    <>
      <Grade p={p} dx={1} dy={1} lx={2} ly={2} />
      {vertical ? (
        <line x1={p.X(x1)} x2={p.X(x1)} y1={p.Y(-6)} y2={p.Y(6)} stroke={COR.caneta} strokeWidth={2.4} />
      ) : (
        <line x1={p.X(la)} y1={p.Y(m * la + n)} x2={p.X(lb)} y2={p.Y(m * lb + n)} stroke={COR.caneta} strokeWidth={2.4} />
      )}
      <line x1={p.X(x1)} y1={p.Y(y1)} x2={p.X(x2)} y2={p.Y(y2)} stroke={COR.tomate} strokeWidth={4.5} strokeLinecap="round" />
      <Ponto p={p} x={x1} y={y1} cor={COR.tomate} rotulo={`A(${x1}, ${y1})`} dx={9} dy={-9} />
      <Ponto p={p} x={x2} y={y2} cor={COR.tomate} rotulo={`B(${x2}, ${y2})`} dx={9} dy={-9} />
      <Ponto p={p} x={(x1 + x2) / 2} y={(y1 + y2) / 2} cor={COR.mostarda} r={5} rotulo="M" dx={8} dy={16} />
    </>
  );
}

export function VizAnalitica() {
  const [modo, setModo] = useState<"reta" | "circ">("reta");
  const [x1, setX1] = useState(-4);
  const [y1, setY1] = useState(-2);
  const [x2, setX2] = useState(3);
  const [y2, setY2] = useState(3);
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [r, setR] = useState(3);
  const p = plano([-10, 10], [-6, 6], 520, 340, 36);

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const vertical = dx === 0;
  const m = vertical ? NaN : dy / dx;
  const n = vertical ? NaN : y1 - m * x1;
  const sinal = (v: number) => (v >= 0 ? `+ ${br(v, 2)}` : `− ${br(-v, 2)}`);
  const eq = vertical ? `x = ${x1}` : `y = ${br(m, 2)}x ${sinal(n)}`;
  const upx = p.X(1) - p.X(0);

  return (
    <Laboratorio
      palco={
        <Palco w={520} h={340} rotulo="Plano cartesiano com uma reta que passa por dois pontos ou uma circunferência com centro e raio ajustáveis">
          {modo === "reta" ? (
            <ReaPlano x1={x1} y1={y1} x2={x2} y2={y2} />
          ) : (
            <>
              <Grade p={p} dx={1} dy={1} lx={2} ly={2} />
              <circle cx={p.X(a)} cy={p.Y(b)} r={r * upx} fill={COR.folhaClaro} fillOpacity={0.45} stroke={COR.folha} strokeWidth={2.6} />
              <line x1={p.X(a)} y1={p.Y(b)} x2={p.X(a + r)} y2={p.Y(b)} stroke={COR.tomate} strokeWidth={2.4} />
              <Ponto p={p} x={a} y={b} cor={COR.tomate} rotulo={`C(${a}, ${b})`} dx={9} dy={-9} />
              <Rotulo x={p.X(a + r / 2)} y={p.Y(b) + 17} ancora="middle" cor={COR.tomate}>{`r = ${r}`}</Rotulo>
            </>
          )}
        </Palco>
      }
      controles={
        <>
          <Opcoes rotulo="Mostrar" valor={modo} onChange={setModo} opcoes={[{ id: "reta", nome: "Reta por 2 pontos" }, { id: "circ", nome: "Circunferência" }]} />
          {modo === "reta" ? (
            <>
              <Controle rotulo="A: x" valor={x1} min={-9} max={9} onChange={setX1} />
              <Controle rotulo="A: y" valor={y1} min={-5} max={5} onChange={setY1} />
              <Controle rotulo="B: x" valor={x2} min={-9} max={9} onChange={setX2} />
              <Controle rotulo="B: y" valor={y2} min={-5} max={5} onChange={setY2} />
            </>
          ) : (
            <>
              <Controle rotulo="Centro: a" valor={a} min={-6} max={6} onChange={setA} />
              <Controle rotulo="Centro: b" valor={b} min={-3} max={3} onChange={setB} />
              <Controle rotulo="Raio" valor={r} min={1} max={5} onChange={setR} />
            </>
          )}
        </>
      }
      leituras={
        modo === "reta" ? (
          <Leitura
            itens={[
              { rotulo: "Distância AB", valor: br(dist, 3), grande: true, cor: COR.tomate },
              { rotulo: "Ponto médio M", valor: `(${br((x1 + x2) / 2, 1)} ; ${br((y1 + y2) / 2, 1)})`, cor: COR.mostarda },
              { rotulo: "Coef. angular m", valor: vertical ? "não existe" : br(m, 3) },
              { rotulo: "Equação da reta", valor: eq },
            ]}
          />
        ) : (
          <Leitura
            itens={[
              { rotulo: "Equação reduzida", valor: `(x ${a >= 0 ? "−" : "+"} ${Math.abs(a)})² + (y ${b >= 0 ? "−" : "+"} ${Math.abs(b)})² = ${r * r}`, grande: false },
              { rotulo: "Centro", valor: `(${a} ; ${b})` },
              { rotulo: "Raio", valor: String(r) },
              { rotulo: "Área do círculo", valor: br(Math.PI * r * r, 2) },
            ]}
          />
        )
      }
    />
  );
}
