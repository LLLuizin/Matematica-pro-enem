import { AnguloReto, Arco, Caixa, COR, Cota, Figura, GraficoXY, Rotulo, Seta, type Fig } from "./base";

const grau = (g: number) => (g * Math.PI) / 180;
const pts = (...p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(" ");

/** Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura. */
export const FIG_GEOMETRIA: Record<string, (Fig | null)[]> = {
  "angulos-triangulos": [
    // 0 · escada na parede
    (r) => (
      <Figura w={520} h={226} rotulo="Escada de 5 metros apoiada em uma parede, com o pé a 3 metros da base da parede" legenda={r ? "Triângulo retângulo 3-4-5: 3² + 4² = 5²." : "A parede, o chão e a escada formam um triângulo retângulo."}>
        <rect x={100} y={20} width={14} height={160} fill={COR.fraco} stroke={COR.tinta} strokeWidth={1.5} />
        <line x1={60} y1={180} x2={420} y2={180} stroke={COR.tinta} strokeWidth={2} />
        <line x1={114} y1={20} x2={234} y2={180} stroke={COR.tomate} strokeWidth={4.5} strokeLinecap="round" />
        <AnguloReto x={114} y={180} u={[1, 0]} v={[0, -1]} />
        <Rotulo x={192} y={92} ancora="start" tam={14} cor={COR.tomate}>escada: 5 m</Rotulo>
        <Cota x1={114} y1={180} x2={234} y2={180} txt="3 m" lado={1} d={14} />
        <Cota x1={114} y1={180} x2={114} y2={20} txt={r ? "4 m" : "altura = ?"} lado={-1} d={24} />
      </Figura>
    ),
    // 1 · ângulos x, 2x, 3x
    (r) => (
      <Figura w={520} h={226} rotulo="Triângulo com ângulos x, 2x e 3x; depois de conferir, 30, 60 e 90 graus" legenda={r ? "x + 2x + 3x = 180° → x = 30°. O maior ângulo é o de 3x = 90°." : "A soma dos ângulos de qualquer triângulo é 180°."}>
        <polygon points={pts([80, 190], [370, 190], [370, 22])} fill={COR.canetaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeWidth={2} />
        <Rotulo x={122} y={184} tam={14} cor={COR.tomate}>{r ? "30°" : "x"}</Rotulo>
        <Rotulo x={340} y={64} ancora="end" tam={14} cor={COR.folha}>{r ? "60°" : "2x"}</Rotulo>
        <Rotulo x={362} y={178} ancora="end" tam={14} cor={COR.caneta}>{r ? "90°" : "3x"}</Rotulo>
        {r && <AnguloReto x={370} y={190} u={[-1, 0]} v={[0, -1]} />}
      </Figura>
    ),
    // 2 · octógono
    (r) => {
      const c = { x: 260, y: 108 };
      const R = 88;
      const v = Array.from({ length: 8 }, (_, i) => [c.x + R * Math.cos(grau(-112.5 + 45 * i)), c.y + R * Math.sin(grau(-112.5 + 45 * i))] as [number, number]);
      return (
        <Figura w={520} h={226} rotulo="Octógono regular dividido em 6 triângulos a partir de um vértice" legenda={r ? "6 triângulos × 180° = 1.080°. Dividindo pelos 8 ângulos iguais: 135° cada." : "De um vértice, as diagonais dividem o octógono em triângulos. Quantos?"}>
          <polygon points={pts(...v)} fill={COR.folhaClaro} fillOpacity={0.5} stroke={COR.tinta} strokeWidth={2} />
          {[2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1={v[0][0]} y1={v[0][1]} x2={v[i][0]} y2={v[i][1]} stroke={COR.tomate} strokeWidth={1.6} />
          ))}
          <Rotulo x={430} y={90} ancora="start" tam={14} cor={COR.tomate}>{r ? "6 triângulos" : "? triângulos"}</Rotulo>
          {r && <Rotulo x={430} y={114} ancora="start" tam={14} cor={COR.caneta}>6 × 180° = 1.080°</Rotulo>}
          {r && <Rotulo x={430} y={138} ancora="start" tam={14} cor={COR.folha}>÷ 8 = 135°</Rotulo>}
        </Figura>
      );
    },
    // 3 · desigualdade triangular
    (r) => {
      const X = (n: number) => 22 + n * 22;
      const cand = [4, 5, 15, 19, 20];
      return (
        <Figura w={520} h={176} rotulo="Reta numérica com os valores possíveis para o terceiro lado: entre 5 e 19" legenda="O terceiro lado precisa ser maior que a diferença dos outros dois (12 − 7) e menor que a soma (12 + 7).">
          <line x1={X(0)} x2={X(22)} y1={104} y2={104} stroke={COR.tinta} strokeWidth={1.6} />
          {[0, 5, 10, 15, 20].map((n) => (
            <g key={n}>
              <line x1={X(n)} x2={X(n)} y1={99} y2={109} stroke={COR.tinta} />
              <text x={X(n)} y={126} fontSize={11} textAnchor="middle" fill={COR.suave}>{n}</text>
            </g>
          ))}
          {r && <line x1={X(5)} x2={X(19)} y1={104} y2={104} stroke={COR.folha} strokeWidth={7} strokeOpacity={0.55} />}
          {cand.map((n) => {
            const ok = n > 5 && n < 19;
            return (
              <g key={n}>
                <circle cx={X(n)} cy={72} r={6} fill={r ? (ok ? COR.folha : COR.tomate) : COR.caneta} stroke={COR.tinta} strokeWidth={1.4} />
                <Rotulo x={X(n)} y={56} ancora="middle" tam={13}>{String(n)}</Rotulo>
              </g>
            );
          })}
          <Rotulo x={260} y={158} ancora="middle" tam={13.5} cor={COR.caneta}>{r ? "só o 15 fica dentro de 5 < x < 19" : "quais valores formam um triângulo com 7 e 12?"}</Rotulo>
        </Figura>
      );
    },
  ],

  "semelhanca-escala": [
    // 0 · sombras
    (r) => {
      const k = 16;
      const g = 190;
      return (
        <Figura w={520} h={226} rotulo="Uma pessoa de 1,8 metro e um poste, com sombras de 1,2 metro e 6 metros no mesmo instante" legenda="Os raios de sol chegam com o mesmo ângulo, então os dois triângulos têm a mesma forma, um maior que o outro.">
          <line x1={20} y1={g} x2={500} y2={g} stroke={COR.tinta} strokeWidth={2} />
          {/* pessoa */}
          <line x1={70} y1={g} x2={70} y2={g - 1.8 * k} stroke={COR.caneta} strokeWidth={4} strokeLinecap="round" />
          <line x1={70} y1={g - 1.8 * k} x2={70 + 1.2 * k} y2={g} stroke={COR.mostarda} strokeDasharray="5 4" strokeWidth={1.6} />
          <Rotulo x={70} y={g - 1.8 * k - 8} ancora="middle" tam={12}>1,8 m</Rotulo>
          <Cota x1={70} y1={g} x2={70 + 1.2 * k} y2={g} txt="1,2 m" lado={1} d={12} />
          {/* poste */}
          <line x1={250} y1={g} x2={250} y2={g - 9 * k} stroke={COR.tomate} strokeWidth={5} strokeLinecap="round" />
          <line x1={250} y1={g - 9 * k} x2={250 + 6 * k} y2={g} stroke={COR.mostarda} strokeDasharray="5 4" strokeWidth={1.6} />
          <Rotulo x={238} y={g - 4.5 * k} ancora="end" tam={14} cor={COR.tomate}>{r ? "9 m" : "altura = ?"}</Rotulo>
          <Cota x1={250} y1={g} x2={250 + 6 * k} y2={g} txt="6 m" lado={1} d={12} />
          <circle cx={440} cy={36} r={16} fill={COR.mostardaClaro} stroke={COR.mostarda} strokeWidth={2} />
        </Figura>
      );
    },
    // 1 · planta 1:200
    (r) => (
      <Figura w={520} h={206} rotulo="Planta de uma casa com uma parede de 4,5 centímetros destacada" legenda="Escala 1:200: cada 1 cm no desenho vale 200 cm na casa de verdade.">
        <rect x={110} y={20} width={300} height={100} fill={COR.papel} stroke={COR.tinta} strokeWidth={2} />
        <line x1={110} y1={120} x2={410} y2={120} stroke={COR.tomate} strokeWidth={6} />
        <Cota x1={110} y1={120} x2={410} y2={120} txt="4,5 cm na planta" lado={1} d={14} />
        <Rotulo x={260} y={190} ancora="middle" tam={14} cor={COR.caneta}>{r ? "4,5 × 200 = 900 cm = 9 m" : "quanto vale na casa de verdade?"}</Rotulo>
      </Figura>
    ),
    // 2 · maquete: volume
    (r) => (
      <Figura w={520} h={236} rotulo="Cubo pequeno de 1 centímetro e cubo grande de 100 centímetros: cada aresta fica 100 vezes maior" legenda="Quando cada aresta multiplica por 100, o volume multiplica por 100 × 100 × 100.">
        <Caixa x0={30} y0={150} a={1} b={1} c={1} k={36} rA="1 cm" />
        <Seta x1={130} y1={120} x2={196} y2={120} />
        <Rotulo x={163} y={108} ancora="middle" tam={13} cor={COR.tomate}>cada aresta ×100</Rotulo>
        <Caixa x0={230} y0={190} a={1} b={1} c={1} k={110} rA="100 cm = 1 m" />
        <Rotulo x={260} y={228} ancora="middle" tam={13.5} cor={COR.caneta}>{r ? "volume × 1.000.000: 2 cm³ → 2 m³" : "e o volume, multiplica por quanto?"}</Rotulo>
      </Figura>
    ),
    // 3 · Tales
    (r) => {
      const xs = [40, 120, 240, 400];
      const topo = (x: number) => 110 - (x - 40) * 0.2;
      const base = (x: number) => 110 + (x - 40) * 0.2;
      return (
        <Figura w={520} h={226} rotulo="Três lotes entre duas ruas que se abrem; as divisas são paralelas e as frentes na Rua A medem 20, 30 e 40 metros" legenda="Retas paralelas cortando duas ruas formam segmentos proporcionais: as frentes de cada lote guardam a mesma proporção nas duas ruas.">
          <line x1={40} y1={110} x2={440} y2={30} stroke={COR.caneta} strokeWidth={3} />
          <line x1={40} y1={110} x2={440} y2={190} stroke={COR.tomate} strokeWidth={3} />
          {xs.map((x) => (
            <line key={x} x1={x} y1={topo(x)} x2={x} y2={base(x)} stroke={COR.tinta} strokeWidth={1.8} />
          ))}
          <Rotulo x={80} y={topo(80) - 12} ancora="middle" tam={12.5} cor={COR.caneta}>20 m</Rotulo>
          <Rotulo x={180} y={topo(180) - 12} ancora="middle" tam={12.5} cor={COR.caneta}>30 m</Rotulo>
          <Rotulo x={320} y={topo(320) - 12} ancora="middle" tam={12.5} cor={COR.caneta}>40 m</Rotulo>
          <Rotulo x={470} y={38} ancora="end" tam={12.5} cor={COR.caneta}>Rua A</Rotulo>
          <Rotulo x={470} y={198} ancora="end" tam={12.5} cor={COR.tomate}>Rua B: 135 m</Rotulo>
          <Rotulo x={180} y={base(180) + 22} ancora="middle" tam={14} cor={COR.tomate}>{r ? "45 m" : "?"}</Rotulo>
        </Figura>
      );
    },
  ],

  "areas-perimetros": [
    // 0 · trapézio
    (r) => {
      const k = 26;
      return (
        <Figura w={520} h={206} rotulo="Trapézio com base maior de 10 centímetros, base menor de 6 e altura de 4" legenda={r ? "Área = (10 + 6) × 4 ÷ 2 = 32 cm²." : "Some as duas bases, multiplique pela altura e divida por 2."}>
          <polygon points={pts([130, 160], [130 + 10 * k, 160], [130 + 8 * k, 160 - 4 * k], [130 + 2 * k, 160 - 4 * k])} fill={COR.mostardaClaro} fillOpacity={0.8} stroke={COR.tinta} strokeWidth={2} />
          <line x1={130 + 2 * k} y1={160 - 4 * k} x2={130 + 2 * k} y2={160} stroke={COR.tinta} strokeDasharray="5 4" />
          <Cota x1={130} y1={160} x2={130 + 10 * k} y2={160} txt="10 cm" lado={1} d={14} />
          <Cota x1={130 + 2 * k} y1={160 - 4 * k} x2={130 + 8 * k} y2={160 - 4 * k} txt="6 cm" lado={-1} d={12} />
          <Cota x1={130 + 2 * k} y1={160} x2={130 + 2 * k} y2={160 - 4 * k} txt="4 cm" lado={-1} d={10} />
          {r && <Rotulo x={130 + 5 * k} y={116} ancora="middle" tam={15} cor={COR.caneta}>32 cm²</Rotulo>}
        </Figura>
      );
    },
    // 1 · sala e porcelanato
    (r) => (
      <Figura w={520} h={226} rotulo="Sala de 5 por 4 metros dividida em 20 quadrados de 1 metro quadrado" legenda={r ? "20 m² + 10% = 22 m². Cada caixa cobre 2 m², então 22 ÷ 2 = 11 caixas." : "Cada quadradinho é 1 m². Conte a área e some a sobra para os cortes."}>
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={150 + (i % 5) * 44} y={16 + Math.floor(i / 5) * 44} width={44} height={44} fill={COR.canetaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeOpacity={0.5} />
        ))}
        <rect x={150} y={16} width={220} height={176} fill="none" stroke={COR.tinta} strokeWidth={2} />
        <Cota x1={150} y1={192} x2={370} y2={192} txt="5 m" lado={1} d={10} />
        <Cota x1={150} y1={192} x2={150} y2={16} txt="4 m" lado={-1} d={12} />
        <Rotulo x={400} y={110} ancora="start" tam={14} cor={COR.caneta}>{r ? "22 m² ÷ 2 = 11" : "caixas = ?"}</Rotulo>
      </Figura>
    ),
    // 2 · losango
    (r) => {
      const c = { x: 220, y: 100 };
      return (
        <Figura w={520} h={206} rotulo="Losango com diagonais de 12 e 16 centímetros que formam quatro triângulos retângulos" legenda={r ? "Catetos 6 e 8 → lado 10. Perímetro = 4 × 10 = 40 cm." : "As diagonais se cruzam no meio e formam triângulos retângulos. O lado do losango é a hipotenusa."}>
          <polygon points={pts([c.x - 128, c.y], [c.x, c.y - 96], [c.x + 128, c.y], [c.x, c.y + 96])} fill={COR.tomateClaro} fillOpacity={0.7} stroke={COR.tinta} strokeWidth={2} />
          <line x1={c.x - 128} y1={c.y} x2={c.x + 128} y2={c.y} stroke={COR.caneta} strokeWidth={1.6} strokeDasharray="6 4" />
          <line x1={c.x} y1={c.y - 96} x2={c.x} y2={c.y + 96} stroke={COR.caneta} strokeWidth={1.6} strokeDasharray="6 4" />
          <AnguloReto x={c.x} y={c.y} u={[1, 0]} v={[0, -1]} t={10} />
          <Rotulo x={c.x + 64} y={c.y + 18} ancora="middle" tam={13} cor={COR.caneta}>16 ÷ 2 = 8</Rotulo>
          <Rotulo x={c.x + 6} y={c.y - 44} ancora="start" tam={13} cor={COR.caneta}>12 ÷ 2 = 6</Rotulo>
          <Rotulo x={c.x + 82} y={c.y - 58} ancora="start" tam={14} cor={COR.tomate}>{r ? "lado 10" : "lado = ?"}</Rotulo>
          <Rotulo x={400} y={110} ancora="start" tam={14} cor={COR.folha}>{r ? "4 × 10 = 40 cm" : "perímetro = ?"}</Rotulo>
        </Figura>
      );
    },
    // 3 · hexágono regular
    (r) => {
      const c = { x: 220, y: 104 };
      const R = 90;
      const v = Array.from({ length: 6 }, (_, i) => [c.x + R * Math.cos(grau(60 * i)), c.y - R * Math.sin(grau(60 * i))] as [number, number]);
      return (
        <Figura w={520} h={216} rotulo="Hexágono regular de lado 4 metros dividido em 6 triângulos equiláteros" legenda="O hexágono regular é feito de 6 triângulos equiláteros iguais, com o lado do hexágono como lado de cada um.">
          <polygon points={pts(...v)} fill={COR.folhaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeWidth={2} />
          {v.map((p, i) => (
            <line key={i} x1={c.x} y1={c.y} x2={p[0]} y2={p[1]} stroke={COR.folha} strokeWidth={1.4} />
          ))}
          <Rotulo x={(v[0][0] + v[1][0]) / 2 + 22} y={(v[0][1] + v[1][1]) / 2 - 2} ancora="start" tam={13}>4 m</Rotulo>
          <Rotulo x={410} y={90} ancora="start" tam={14} cor={COR.caneta}>{r ? "cada triângulo:" : "6 triângulos"}</Rotulo>
          {r && <Rotulo x={410} y={112} ancora="start" tam={14} cor={COR.caneta}>4²√3 ÷ 4 = 4√3</Rotulo>}
          {r && <Rotulo x={410} y={136} ancora="start" tam={14} cor={COR.folha}>6 × 4√3 = 24√3</Rotulo>}
        </Figura>
      );
    },
  ],

  circunferencia: [
    // 0 · roda de bicicleta
    (r) => (
      <Figura w={520} h={196} rotulo="Roda de raio 35 centímetros dando uma volta e o comprimento que ela percorre" legenda="Uma volta completa da roda percorre exatamente o comprimento da sua circunferência.">
        <circle cx={90} cy={96} r={62} fill={COR.canetaClaro} fillOpacity={0.6} stroke={COR.tinta} strokeWidth={2} />
        <line x1={90} y1={96} x2={152} y2={96} stroke={COR.tomate} strokeWidth={2.4} />
        <circle cx={90} cy={96} r={3.5} fill={COR.tinta} />
        <Rotulo x={122} y={88} ancora="middle" tam={12.5} cor={COR.tomate}>35 cm</Rotulo>
        <line x1={160} y1={158} x2={500} y2={158} stroke={COR.tinta} strokeWidth={2} />
        <line x1={160} y1={150} x2={160} y2={166} stroke={COR.tinta} />
        <line x1={400} y1={150} x2={400} y2={166} stroke={COR.tinta} />
        <Seta x1={170} y1={138} x2={390} y2={138} cor={COR.mostarda} />
        <Rotulo x={280} y={128} ancora="middle" tam={13} cor={COR.mostarda}>1 volta = 2π · 35</Rotulo>
        <Rotulo x={280} y={184} ancora="middle" tam={13.5} cor={COR.caneta}>{r ? "219,8 cm por volta → 100 voltas = 219,8 m" : "quanto anda em 1 volta? E em 100?"}</Rotulo>
      </Figura>
    ),
    // 1 · pizza
    (r) => {
      const c = { x: 200, y: 105 };
      const R = 88;
      const P = (g: number) => [c.x + R * Math.cos(grau(g)), c.y - R * Math.sin(grau(g))] as const;
      const a = P(0);
      const b = P(45);
      return (
        <Figura w={520} h={216} rotulo="Pizza de 30 centímetros de diâmetro dividida em 8 fatias iguais, com uma fatia pintada" legenda="Cada fatia é 1/8 do círculo inteiro.">
          <circle cx={c.x} cy={c.y} r={R} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={2} />
          {Array.from({ length: 8 }, (_, i) => {
            const p = P(45 * i);
            return <line key={i} x1={c.x} y1={c.y} x2={p[0]} y2={p[1]} stroke={COR.tinta} strokeOpacity={0.55} />;
          })}
          <path d={`M${c.x},${c.y} L${a[0]},${a[1]} A${R},${R} 0 0 0 ${b[0]},${b[1]} Z`} fill={COR.tomate} fillOpacity={0.8} stroke={COR.tinta} strokeWidth={1.6} />
          <Cota x1={c.x - R} y1={c.y} x2={c.x + R} y2={c.y} txt="30 cm" lado={1} d={R + 8} />
          <Rotulo x={350} y={80} ancora="start" tam={14} cor={COR.caneta}>{r ? "pizza: 3 × 15² = 675 cm²" : "área da pizza: π · r²"}</Rotulo>
          <Rotulo x={350} y={106} ancora="start" tam={14} cor={COR.tomate}>{r ? "fatia: 675 ÷ 8 ≈ 84,4 cm²" : "fatia = pizza ÷ 8"}</Rotulo>
        </Figura>
      );
    },
    // 2 · calçada
    (r) => (
      <Figura w={520} h={226} rotulo="Piscina circular de raio 4 metros cercada por uma calçada de 1 metro de largura" legenda={r ? "A calçada é o círculo grande menos a piscina: 3 · (25 − 16) = 27 m²." : "Para a área só da calçada, tire a piscina de dentro do círculo maior."}>
        <circle cx={200} cy={108} r={100} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={2} />
        <circle cx={200} cy={108} r={80} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={2} />
        <line x1={200} y1={108} x2={280} y2={108} stroke={COR.caneta} strokeWidth={2} />
        <line x1={280} y1={108} x2={300} y2={108} stroke={COR.mostarda} strokeWidth={3} />
        <Rotulo x={240} y={98} ancora="middle" tam={12.5} cor={COR.caneta}>4 m</Rotulo>
        <Rotulo x={290} y={126} ancora="middle" tam={12.5} cor={COR.mostarda}>1 m</Rotulo>
        <Rotulo x={330} y={90} ancora="start" tam={14} cor={COR.mostarda}>calçada</Rotulo>
        <Rotulo x={330} y={114} ancora="start" tam={14} cor={COR.caneta}>piscina</Rotulo>
        {r && <Rotulo x={330} y={150} ancora="start" tam={14} cor={COR.folha}>27 m²</Rotulo>}
      </Figura>
    ),
    // 3 · quadrado com círculo inscrito
    (r) => (
      <Figura w={520} h={226} rotulo="Quadrado de lado 10 centímetros com um círculo inscrito; os cantos de fora do círculo estão pintados" legenda={r ? "Cantos = quadrado − círculo = 100 − 78,5 = 21,5 cm²." : "O círculo encosta nos quatro lados: seu diâmetro é igual ao lado do quadrado."}>
        <rect x={110} y={16} width={190} height={190} fill={COR.tomateClaro} stroke={COR.tinta} strokeWidth={2} />
        <circle cx={205} cy={111} r={95} fill={COR.papel} stroke={COR.tinta} strokeWidth={2} />
        <line x1={205} y1={111} x2={300} y2={111} stroke={COR.caneta} strokeWidth={1.8} strokeDasharray="5 4" />
        <Rotulo x={252} y={102} ancora="middle" tam={12.5} cor={COR.caneta}>5 cm</Rotulo>
        <Cota x1={110} y1={206} x2={300} y2={206} txt="10 cm" lado={1} d={0.1} tam={12.5} />
        {r && <Rotulo x={330} y={110} ancora="start" tam={14} cor={COR.tomate}>cantos: 21,5 cm²</Rotulo>}
      </Figura>
    ),
  ],

  "geometria-espacial": [
    // 0 · cubo
    (r) => (
      <Figura w={520} h={226} rotulo="Cubo com 1,5 metro de aresta" legenda={r ? "Volume = 1,5 × 1,5 × 1,5 = 3,375 m³. Cada m³ tem 1.000 litros: 3.375 L." : "Volume do cubo: aresta × aresta × aresta. Depois converta de m³ para litros."}>
        <Caixa x0={130} y0={176} a={1.5} b={1.5} c={1.5} k={80} rA="1,5 m" rB="1,5 m" rC="1,5 m" />
      </Figura>
    ),
    // 1 · cilindro
    (r) => (
      <Figura w={520} h={226} rotulo="Cilindro de raio 5 centímetros e altura 12 centímetros" legenda={r ? "Área da base: 3 · 5² = 75 cm². Volume = 75 × 12 = 900 cm³." : "Volume do cilindro = área da base × altura."}>
        <path d="M200,34 L200,178 A60,16 0 0 0 320,178 L320,34" fill={COR.canetaClaro} fillOpacity={0.7} stroke={COR.tinta} strokeWidth={2} />
        <ellipse cx={260} cy={34} rx={60} ry={16} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={2} />
        <line x1={260} y1={34} x2={320} y2={34} stroke={COR.tomate} strokeWidth={2} />
        <Rotulo x={290} y={28} ancora="middle" tam={12.5} cor={COR.tomate}>r = 5 cm</Rotulo>
        <Cota x1={200} y1={178} x2={200} y2={34} txt="12 cm" lado={-1} d={14} />
      </Figura>
    ),
    // 2 · cone na casquinha
    (r) => (
      <Figura w={520} h={226} rotulo="Cone de raio 3 e altura 10 dentro de um cilindro de mesmas medidas" legenda={r ? "O cone é 1/3 do cilindro: 270 ÷ 3 = 90 cm³." : "O cone cabe 3 vezes no cilindro de mesma base e mesma altura."}>
        <path d="M218,30 L218,176 A42,13 0 0 0 302,176 L302,30" fill="none" stroke={COR.suave} strokeDasharray="5 5" strokeWidth={1.6} />
        <ellipse cx={260} cy={30} rx={42} ry={13} fill="none" stroke={COR.suave} strokeDasharray="5 5" strokeWidth={1.6} />
        <path d="M218,176 L260,30 L302,176 A42,13 0 0 1 218,176 Z" fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={2} />
        <Cota x1={218} y1={176} x2={218} y2={30} txt="10 cm" lado={-1} d={16} />
        <line x1={260} y1={176} x2={302} y2={176} stroke={COR.tomate} strokeWidth={2} />
        <Rotulo x={282} y={206} ancora="middle" tam={12.5} cor={COR.tomate}>r = 3 cm</Rotulo>
        {r && <Rotulo x={350} y={110} ancora="start" tam={14} cor={COR.caneta}>cilindro: 3·9·10 = 270</Rotulo>}
        {r && <Rotulo x={350} y={134} ancora="start" tam={14} cor={COR.folha}>cone: 270 ÷ 3 = 90 cm³</Rotulo>}
      </Figura>
    ),
    // 3 · esfera derretida em cilindros
    (r) => (
      <Figura w={520} h={226} rotulo="Uma esfera de raio 3 centímetros que será derretida para fazer pequenos cilindros" legenda={r ? "Volume da esfera 36π ÷ volume de cada cilindro 4π = 9 cilindros." : "O volume do chocolate não muda: quanto cabe de cilindros no volume da esfera?"}>
        <circle cx={90} cy={108} r={62} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={2} />
        <ellipse cx={90} cy={108} rx={62} ry={14} fill="none" stroke={COR.tinta} strokeOpacity={0.4} strokeDasharray="4 4" />
        <line x1={90} y1={108} x2={152} y2={108} stroke={COR.tomate} strokeWidth={2} />
        <Rotulo x={122} y={98} ancora="middle" tam={12.5} cor={COR.tomate}>3 cm</Rotulo>
        <Rotulo x={90} y={196} ancora="middle" tam={12.5}>4/3 · π · 3³ = 36π</Rotulo>
        <Seta x1={170} y1={108} x2={226} y2={108} />
        {Array.from({ length: 9 }, (_, i) => {
          const cx = 280 + (i % 3) * 56;
          const cy = 52 + Math.floor(i / 3) * 62;
          return r ? (
            <g key={i}>
              <path d={`M${cx - 16},${cy} L${cx - 16},${cy + 32} A16,5 0 0 0 ${cx + 16},${cy + 32} L${cx + 16},${cy}`} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.4} />
              <ellipse cx={cx} cy={cy} rx={16} ry={5} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={1.4} />
            </g>
          ) : (
            <rect key={i} x={cx - 16} y={cy - 4} width={32} height={40} fill="none" stroke={COR.suave} strokeDasharray="4 4" />
          );
        })}
        <Rotulo x={364} y={206} ancora="middle" tam={12.5}>cada cilindro: π · 1² · 4 = 4π</Rotulo>
      </Figura>
    ),
  ],

  "trigonometria-triangulo": [
    // 0 · rampa 30°
    (r) => {
      const A = { x: 70, y: 190 };
      const B = { x: 70 + 260, y: 190 };
      const C = { x: 330, y: 190 - 150 };
      return (
        <Figura w={520} h={226} rotulo="Rampa de 10 metros que faz 30 graus com o solo" legenda={r ? "sen 30° = altura ÷ 10 → altura = 10 × 1/2 = 5 m." : "A rampa é a hipotenusa. A altura é o cateto oposto ao ângulo de 30°."}>
          <polygon points={pts([A.x, A.y], [B.x, B.y], [C.x, C.y])} fill={COR.canetaClaro} fillOpacity={0.55} stroke={COR.tinta} strokeWidth={2} />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={COR.tomate} strokeWidth={4} strokeLinecap="round" />
          <AnguloReto x={B.x} y={B.y} u={[-1, 0]} v={[0, -1]} />
          <Arco x={A.x} y={A.y} r={44} de={0} ate={30} />
          <Rotulo x={A.x + 52} y={A.y - 8} ancora="start" tam={13} cor={COR.mostarda}>30°</Rotulo>
          <Rotulo x={170} y={110} ancora="end" tam={14} cor={COR.tomate}>rampa: 10 m</Rotulo>
          <Cota x1={B.x} y1={B.y} x2={C.x} y2={C.y} txt={r ? "h = 5 m" : "h = ?"} lado={1} d={14} />
        </Figura>
      );
    },
    // 1 · torre a 45°
    (r) => {
      const A = { x: 110, y: 190 };
      const B = { x: 270, y: 190 };
      const C = { x: 270, y: 30 };
      return (
        <Figura w={520} h={226} rotulo="Observador a 20 metros da base de uma torre, vendo o topo com ângulo de 45 graus" legenda={r ? "Com 45°, o cateto oposto e o adjacente são iguais: a torre tem 20 m." : "Do chão até o topo, a linha de visada forma 45° com o solo."}>
          <line x1={50} y1={190} x2={470} y2={190} stroke={COR.tinta} strokeWidth={2} />
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={COR.tomate} strokeWidth={8} strokeLinecap="round" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={COR.mostarda} strokeDasharray="6 5" strokeWidth={1.8} />
          <circle cx={A.x} cy={A.y - 8} r={6} fill={COR.caneta} stroke={COR.tinta} />
          <AnguloReto x={B.x} y={B.y} u={[-1, 0]} v={[0, -1]} />
          <Arco x={A.x} y={A.y} r={40} de={0} ate={45} />
          <Rotulo x={A.x + 46} y={A.y - 12} ancora="start" tam={13} cor={COR.mostarda}>45°</Rotulo>
          <Cota x1={A.x} y1={A.y} x2={B.x} y2={B.y} txt="20 m" lado={1} d={14} />
          <Rotulo x={286} y={116} ancora="start" tam={14} cor={COR.tomate}>{r ? "torre: 20 m" : "altura = ?"}</Rotulo>
        </Figura>
      );
    },
    // 2 · prédio e observador a 60°
    (r) => {
      const k = 100 / 30;
      const olho = 232;
      const A = { x: 60, y: olho };
      const B = { x: 60 + 30 * k, y: olho };
      const topo = olho - 30 * k * Math.sqrt(3);
      return (
        <Figura w={520} h={250} rotulo="Observador com os olhos a 1,5 metro do chão, a 30 metros de um prédio, vendo o topo com ângulo de 60 graus" legenda={r ? "Parte acima dos olhos: 30 · √3 = 51 m. Somando os 1,5 m dos olhos: 52,5 m." : "A linha de visada começa na altura dos olhos, e não no chão."}>
          <line x1={30} y1={olho + 5} x2={480} y2={olho + 5} stroke={COR.tinta} strokeWidth={2} />
          <rect x={B.x} y={topo} width={50} height={olho + 5 - topo} fill={COR.fraco} fillOpacity={0.8} stroke={COR.tinta} strokeWidth={1.8} />
          <line x1={A.x} y1={A.y} x2={B.x} y2={A.y} stroke={COR.tinta} strokeDasharray="5 4" />
          <line x1={A.x} y1={A.y} x2={B.x} y2={topo} stroke={COR.mostarda} strokeDasharray="6 5" strokeWidth={1.8} />
          <circle cx={A.x} cy={A.y} r={4} fill={COR.caneta} />
          <line x1={A.x} y1={A.y} x2={A.x} y2={A.y + 5} stroke={COR.caneta} strokeWidth={3} />
          <Arco x={A.x} y={A.y} r={40} de={0} ate={60} />
          <Rotulo x={A.x + 46} y={A.y - 16} ancora="start" tam={13} cor={COR.mostarda}>60°</Rotulo>
          <Cota x1={A.x} y1={A.y + 5} x2={B.x} y2={A.y + 5} txt="30 m" lado={1} d={0.1} tam={12.5} />
          <Rotulo x={B.x + 62} y={(olho + topo) / 2} ancora="start" tam={14} cor={COR.tomate}>{r ? "x = 51 m acima dos olhos" : "x = ? acima dos olhos"}</Rotulo>
          <Rotulo x={B.x + 62} y={(olho + topo) / 2 + 22} ancora="start" tam={13} cor={COR.caneta}>olhos a 1,5 m do chão</Rotulo>
        </Figura>
      );
    },
    // 3 · seno = 3/5
    (r) => {
      const A = { x: 90, y: 190 };
      const B = { x: 90 + 4 * 44, y: 190 };
      const C = { x: B.x, y: 190 - 3 * 44 };
      return (
        <Figura w={520} h={226} rotulo="Triângulo retângulo com hipotenusa 5, cateto oposto 3 e cateto adjacente desconhecido" legenda={r ? "Cateto adjacente = 4 (triângulo 3-4-5). tg θ = oposto ÷ adjacente = 3/4." : "sen θ = oposto ÷ hipotenusa = 3/5. Com esses dois lados, dá pra achar o terceiro."}>
          <polygon points={pts([A.x, A.y], [B.x, B.y], [C.x, C.y])} fill={COR.canetaClaro} fillOpacity={0.55} stroke={COR.tinta} strokeWidth={2} />
          <AnguloReto x={B.x} y={B.y} u={[-1, 0]} v={[0, -1]} />
          <Arco x={A.x} y={A.y} r={36} de={0} ate={36.87} />
          <Rotulo x={A.x + 44} y={A.y - 6} ancora="start" tam={14} cor={COR.mostarda}>θ</Rotulo>
          <Rotulo x={196} y={118} ancora="end" tam={14} cor={COR.tomate}>hipotenusa: 5</Rotulo>
          <Cota x1={B.x} y1={B.y} x2={C.x} y2={C.y} txt="oposto: 3" lado={1} d={14} />
          <Cota x1={A.x} y1={A.y} x2={B.x} y2={B.y} txt={r ? "adjacente: 4" : "adjacente: ?"} lado={1} d={14} />
        </Figura>
      );
    },
  ],

  "trigonometria-ciclo": [
    // 0 · 120° em radianos
    (r) => {
      const c = { x: 220, y: 108 };
      const R = 88;
      const P = [c.x + R * Math.cos(grau(120)), c.y - R * Math.sin(grau(120))];
      return (
        <Figura w={520} h={216} rotulo="Círculo com um ângulo de 120 graus marcado a partir do eixo horizontal" legenda="Meia-volta (180°) vale π radianos. 120° é 2/3 de meia-volta.">
          <circle cx={c.x} cy={c.y} r={R} fill="none" stroke={COR.tinta} strokeWidth={1.8} />
          <line x1={c.x - R - 14} y1={c.y} x2={c.x + R + 14} y2={c.y} stroke={COR.tinta} />
          <line x1={c.x} y1={c.y - R - 14} x2={c.x} y2={c.y + R + 14} stroke={COR.tinta} />
          <line x1={c.x} y1={c.y} x2={P[0]} y2={P[1]} stroke={COR.tomate} strokeWidth={2.6} />
          <Arco x={c.x} y={c.y} r={34} de={0} ate={120} />
          <Rotulo x={c.x + 20} y={c.y - 40} ancora="start" tam={14} cor={COR.mostarda}>120°</Rotulo>
          <Rotulo x={c.x + R + 18} y={c.y - 6} ancora="start" tam={12} cor={COR.suave}>0</Rotulo>
          <Rotulo x={c.x - R - 18} y={c.y - 6} ancora="end" tam={12} cor={COR.suave}>180° = π</Rotulo>
          <Rotulo x={380} y={100} ancora="start" tam={14} cor={COR.caneta}>{r ? "120 ÷ 180 · π" : "120° = ? rad"}</Rotulo>
          {r && <Rotulo x={380} y={124} ancora="start" tam={15} cor={COR.folha}>= 2π/3 rad</Rotulo>}
        </Figura>
      );
    },
    // 1 · sen 150°
    (r) => {
      const c = { x: 220, y: 118 };
      const R = 92;
      const P = [c.x + R * Math.cos(grau(150)), c.y - R * Math.sin(grau(150))];
      const Q = [c.x + R * Math.cos(grau(30)), c.y - R * Math.sin(grau(30))];
      return (
        <Figura w={520} h={226} rotulo="Círculo com um raio a 150 graus; a altura da ponta do raio é o seno" legenda={r ? "A altura em 150° é a mesma de 30°: 1/2. O seno é positivo no 2º quadrante." : "O seno de um ângulo é a altura da ponta do raio no círculo (raio = 1)."}>
          <circle cx={c.x} cy={c.y} r={R} fill="none" stroke={COR.tinta} strokeWidth={1.8} />
          <line x1={c.x - R - 14} y1={c.y} x2={c.x + R + 14} y2={c.y} stroke={COR.tinta} />
          <line x1={c.x} y1={c.y - R - 14} x2={c.x} y2={c.y + R + 14} stroke={COR.tinta} />
          <line x1={c.x} y1={c.y} x2={P[0]} y2={P[1]} stroke={COR.tomate} strokeWidth={2.6} />
          <line x1={P[0]} y1={P[1]} x2={P[0]} y2={c.y} stroke={COR.caneta} strokeWidth={3.2} />
          <circle cx={P[0]} cy={P[1]} r={5} fill={COR.tomate} stroke={COR.tinta} />
          <Arco x={c.x} y={c.y} r={30} de={0} ate={150} />
          <Rotulo x={c.x + 12} y={c.y - 34} ancora="start" tam={13} cor={COR.mostarda}>150°</Rotulo>
          {r && <line x1={c.x} y1={c.y} x2={Q[0]} y2={Q[1]} stroke={COR.suave} strokeDasharray="5 4" />}
          {r && <line x1={Q[0]} y1={Q[1]} x2={Q[0]} y2={c.y} stroke={COR.suave} strokeDasharray="5 4" strokeWidth={2} />}
          <Rotulo x={P[0] - 8} y={(P[1] + c.y) / 2} ancora="end" tam={14} cor={COR.caneta}>{r ? "1/2" : "sen = ?"}</Rotulo>
          {r && <Rotulo x={Q[0] + 8} y={(Q[1] + c.y) / 2} ancora="start" tam={12.5} cor={COR.suave}>30°: 1/2</Rotulo>}
        </Figura>
      );
    },
    // 2 · 3 + 2 sen x
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 6.5]}
        yr={[0, 6]}
        dx={1}
        dy={1}
        rotulo="Onda 3 mais 2 seno de x, que oscila entre 1 e 5"
        legenda="O seno oscila entre −1 e 1. O 2 aumenta a altura da onda e o 3 sobe a onda inteira."
        curvas={[{ f: (x) => 3 + 2 * Math.sin(x), cor: COR.tomate }]}
        pontos={[
          { x: Math.PI / 2, y: 5, oculto: true, rotulo: "máximo: 5", cor: COR.mostarda, dx: 12, dy: -8 },
          { x: (3 * Math.PI) / 2, y: 1, oculto: true, rotulo: "mínimo: 1", cor: COR.mostarda, dx: 12, dy: 18 },
        ]}
      />
    ),
    // 3 · maré
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 24]}
        yr={[0, 4.5]}
        dx={3}
        dy={0.5}
        lx={6}
        ly={1}
        tituloX="horas"
        tituloY="altura (m)"
        rotulo="Curva da maré ao longo de 24 horas, repetindo o ciclo a cada 12 horas"
        legenda={r ? "O ciclo completo (do começo até se repetir) dura 12 h, e o ponto mais alto da maré é 2 + 1,5 = 3,5 m." : "Período é o tempo que a curva leva para começar a se repetir."}
        curvas={[{ f: (x) => 2 + 1.5 * Math.sin((Math.PI * x) / 6), cor: COR.tomate }]}
        pontos={[{ x: 3, y: 3.5, oculto: true, rotulo: "máximo: 3,5 m", cor: COR.mostarda, dx: 12, dy: -8 }]}
        extra={(p, rr) =>
          rr ? (
            <g>
              <Seta x1={p.X(0)} y1={p.Y(0.5)} x2={p.X(12)} y2={p.Y(0.5)} cor={COR.caneta} />
              <Rotulo x={p.X(6)} y={p.Y(0.5) - 8} ancora="middle" tam={13} cor={COR.caneta}>período: 12 h</Rotulo>
            </g>
          ) : null
        }
      />
    ),
  ],

  "geometria-analitica": [
    // 0 · distância entre A e B
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 9]}
        yr={[0, 12]}
        dx={1}
        dy={2}
        w={400}
        h={400}
        rotulo="Pontos A e B no plano com um triângulo retângulo cujos catetos medem 6 e 8"
        legenda={r ? "Catetos 6 e 8, hipotenusa √(36 + 64) = 10." : "A distância entre os pontos é a hipotenusa de um triângulo retângulo cujos catetos você lê no gráfico."}
        curvas={[]}
        pontos={[
          { x: 1, y: 2, rotulo: "A (1, 2)", cor: COR.caneta, dx: 8, dy: 18 },
          { x: 7, y: 10, rotulo: "B (7, 10)", cor: COR.caneta, dx: -8, dy: -8, ancora: "end" },
        ]}
        extra={(p, rr) => (
          <g>
            <line x1={p.X(1)} y1={p.Y(2)} x2={p.X(7)} y2={p.Y(2)} stroke={COR.mostarda} strokeDasharray="5 4" strokeWidth={2} />
            <line x1={p.X(7)} y1={p.Y(2)} x2={p.X(7)} y2={p.Y(10)} stroke={COR.mostarda} strokeDasharray="5 4" strokeWidth={2} />
            <line x1={p.X(1)} y1={p.Y(2)} x2={p.X(7)} y2={p.Y(10)} stroke={COR.tomate} strokeWidth={3} />
            <Rotulo x={p.X(4)} y={p.Y(2) + 18} ancora="middle" tam={12.5} cor={COR.mostarda}>6</Rotulo>
            <Rotulo x={p.X(7) + 8} y={p.Y(6)} ancora="start" tam={12.5} cor={COR.mostarda}>8</Rotulo>
            <Rotulo x={p.X(3.6)} y={p.Y(6.6)} ancora="end" tam={13} cor={COR.tomate}>{rr ? "d = 10" : "d = ?"}</Rotulo>
          </g>
        )}
      />
    ),
    // 1 · reta por (0,1) e (2,5)
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 4]}
        yr={[-1, 7]}
        dx={1}
        dy={1}
        rotulo="Dois pontos no plano e a reta que passa por eles"
        legenda={r ? "A reta sobe 4 quando anda 2 para a direita: inclinação 2. Ela corta o eixo vertical em 1: y = 2x + 1." : "Veja onde a reta corta o eixo vertical e o quanto ela sobe quando anda para a direita."}
        curvas={[{ f: (x) => 2 * x + 1, cor: COR.tomate, oculta: true }]}
        pontos={[
          { x: 0, y: 1, rotulo: "(0, 1)", cor: COR.caneta, dx: 10, dy: 18 },
          { x: 2, y: 5, rotulo: "(2, 5)", cor: COR.caneta, dx: 10, dy: 18 },
        ]}
      />
    ),
    // 2 · retas perpendiculares
    (r) => (
      <GraficoXY
        r={r}
        xr={[-3, 5]}
        yr={[-3, 5]}
        dx={1}
        dy={1}
        w={400}
        h={400}
        rotulo="A reta y igual a 3x menos 2 e uma reta perpendicular a ela"
        legenda={r ? "Perpendiculares têm inclinações com produto −1: 3 × (−1/3) = −1." : "Perpendiculares formam um ângulo reto. Veja como a inclinação de uma se relaciona com a da outra."}
        curvas={[
          { f: (x) => 3 * x - 2, cor: COR.caneta, rotulo: "y = 3x − 2", rx: 2.1 },
          { f: (x) => 2 - (x - 1) / 3, cor: COR.tomate, oculta: true, rotulo: "perpendicular", rx: -1.4 },
        ]}
        pontos={[{ x: 1, y: 1, cor: COR.mostarda, r: 4.5 }]}
      />
    ),
    // 3 · circunferência
    (r) => (
      <GraficoXY
        r={r}
        xr={[-4, 8]}
        yr={[-6, 6]}
        dx={1}
        dy={1}
        lx={2}
        ly={2}
        w={400}
        h={400}
        rotulo="Centro em (2, −1), ponto (5, 3) na circunferência e o raio ligando os dois"
        legenda={r ? "Raio = distância do centro ao ponto = √(3² + 4²) = 5. Equação: (x − 2)² + (y + 1)² = 25." : "O raio é a distância do centro até um ponto da circunferência."}
        pontos={[
          { x: 2, y: -1, rotulo: "centro (2, −1)", cor: COR.caneta, dx: -8, dy: 20, ancora: "end" },
          { x: 5, y: 3, rotulo: "(5, 3)", cor: COR.tomate, dx: 10, dy: -8 },
        ]}
        extra={(p, rr) => {
          const raio = Math.abs(p.X(7) - p.X(2));
          return (
            <g>
              <line x1={p.X(2)} y1={p.Y(-1)} x2={p.X(5)} y2={p.Y(3)} stroke={COR.mostarda} strokeWidth={2.4} />
              {rr && <circle cx={p.X(2)} cy={p.Y(-1)} r={raio} fill="none" stroke={COR.tomate} strokeWidth={2.6} />}
              <Rotulo x={p.X(3.5) - 6} y={p.Y(1)} ancora="end" tam={13} cor={COR.mostarda}>{rr ? "r = 5" : "r = ?"}</Rotulo>
            </g>
          );
        }}
      />
    ),
  ],
};
