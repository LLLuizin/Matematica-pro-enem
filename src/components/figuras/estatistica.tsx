import type { ReactNode } from "react";
import { Barras, COR, Figura, GraficoXY, Rotulo, Tabela, type Fig } from "./base";

const grau = (g: number) => (g * Math.PI) / 180;

/** Reta numérica horizontal: devolve a função de conversão e o desenho do eixo. */
function reta(x0: number, x1: number, y: number, de: number, ate: number, passo: number) {
  const X = (n: number) => x0 + ((n - de) / (ate - de)) * (x1 - x0);
  const marcas: number[] = [];
  for (let n = de; n <= ate + 1e-9; n += passo) marcas.push(n);
  const eixo: ReactNode = (
    <g>
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={COR.tinta} strokeWidth={1.6} />
      {marcas.map((n) => (
        <g key={n}>
          <line x1={X(n)} x2={X(n)} y1={y - 4} y2={y + 4} stroke={COR.tinta} />
          <text x={X(n)} y={y + 18} fontSize={11} textAnchor="middle" fill={COR.suave}>{String(n).replace(".", ",")}</text>
        </g>
      ))}
    </g>
  );
  return { X, eixo };
}

function setor(cx: number, cy: number, R: number, a0: number, a1: number) {
  const p0 = [cx + R * Math.cos(grau(a0)), cy + R * Math.sin(grau(a0))];
  const p1 = [cx + R * Math.cos(grau(a1)), cy + R * Math.sin(grau(a1))];
  const grande = a1 - a0 > 180 ? 1 : 0;
  return `M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 ${grande} 1 ${p1[0]},${p1[1]} Z`;
}

/** Caixinhas em sequência, como as casas de uma senha: cada uma mostra quantas opções existem. */
function Casas({ casas, r, total, w = 520 }: { casas: { rot: string; n: string }[]; r: boolean; total: string; w?: number }) {
  const larg = 86;
  const gap = 18;
  const x0 = (w - (casas.length * larg + (casas.length - 1) * gap)) / 2;
  return (
    <g>
      {casas.map((c, i) => {
        const x = x0 + i * (larg + gap);
        return (
          <g key={i}>
            <rect x={x} y={44} width={larg} height={54} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.6} />
            <Rotulo x={x + larg / 2} y={36} ancora="middle" tam={12}>{c.rot}</Rotulo>
            <Rotulo x={x + larg / 2} y={80} ancora="middle" tam={20} cor={COR.tomate}>{r ? c.n : "?"}</Rotulo>
            {i < casas.length - 1 && <Rotulo x={x + larg + gap / 2} y={78} ancora="middle" tam={16}>×</Rotulo>}
          </g>
        );
      })}
      <Rotulo x={w / 2} y={146} ancora="middle" tam={15} cor={COR.folha}>{r ? total : "quantas possibilidades no total?"}</Rotulo>
    </g>
  );
}

/** Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura. */
export const FIG_ESTATISTICA: Record<string, (Fig | null)[]> = {
  "graficos-tabelas": [
    // 0 · visitas ao site
    (r) => (
      <Barras
        r={r}
        max={120}
        rotulo="Barras do número de visitas: 92 mil em janeiro e 104 mil em junho, com a parte cinza mostrando o que já existia"
        legenda={r ? "Aumento de 12 mil sobre a base de 92 mil: 12 ÷ 92 ≈ 0,13, ou seja, 13%." : "A porcentagem de crescimento é sempre calculada sobre o valor do começo (a parte cinza)."}
        dados={[
          { rotulo: "janeiro", valor: 92, texto: "92 mil", cor: COR.fraco },
          { rotulo: "junho", valor: 104, texto: "104 mil", base: 92, cor: COR.tomate },
        ]}
      />
    ),
    // 1 · gráfico de setores
    (r) => {
      const dados = [
        { n: 90, nome: "ônibus", cor: COR.tomate },
        { n: 50, nome: "carro", cor: COR.caneta },
        { n: 30, nome: "bicicleta", cor: COR.folha },
        { n: 30, nome: "a pé", cor: COR.mostarda },
      ];
      let acc = -90;
      return (
        <Figura w={520} h={226} rotulo="Gráfico de setores de 200 pessoas: 90 de ônibus, 50 de carro, 30 de bicicleta e 30 a pé" legenda={r ? "Ônibus: 90/200 = 0,45 de 360° = 162°." : "O ângulo de cada setor é a fração das pessoas vezes 360°."}>
          {dados.map((d, i) => {
            const a0 = acc;
            const ang = (d.n / 200) * 360;
            acc += ang;
            const m = a0 + ang / 2;
            return (
              <g key={i}>
                <path d={setor(190, 112, 92, a0, a0 + ang)} fill={d.cor} fillOpacity={0.85} stroke={COR.papel} strokeWidth={2} />
                <Rotulo x={190 + 58 * Math.cos(grau(m))} y={112 + 58 * Math.sin(grau(m)) + 4} ancora="middle" tam={13} cor="#fff">{String(d.n)}</Rotulo>
                <rect x={330} y={50 + i * 30} width={16} height={16} fill={d.cor} fillOpacity={0.85} stroke={COR.tinta} />
                <Rotulo x={354} y={63 + i * 30} tam={13}>{d.nome + (i === 0 ? (r ? ": 162°" : ": ?°") : "")}</Rotulo>
              </g>
            );
          })}
        </Figura>
      );
    },
    // 2 · botijão de gás
    (r) => (
      <Barras
        r={r}
        max={130}
        rotulo="Barras do preço do gás em fevereiro, março e abril"
        legenda="Subiu 20 reais sobre a base de 80 (25%) e depois caiu 20 reais sobre a base de 100 (20%): bases diferentes."
        dados={[
          { rotulo: "fevereiro", valor: 80, texto: "R$ 80", cor: COR.caneta },
          { rotulo: "março", valor: 100, texto: "R$ 100", base: 80, cor: COR.tomate },
          { rotulo: "abril (−20%)", valor: 80, texto: "R$ 80", cor: COR.folha, oculto: true },
        ]}
      />
    ),
    // 3 · população linear
    (r) => (
      <GraficoXY
        r={r}
        xr={[2008, 2028]}
        yr={[36, 64]}
        dx={2}
        dy={4}
        lx={4}
        tituloX="ano"
        tituloY="habitantes (mil)"
        rotulo="Reta do crescimento da população: 40 mil em 2010 e 52 mil em 2020, continuando até 2026"
        legenda={r ? "A reta sobe 12 mil a cada 10 anos (1,2 mil por ano). Em 2026: 52 + 6 × 1,2 = 59,2 mil." : "Crescimento linear: a população sobe o mesmo tanto a cada ano, formando uma reta."}
        curvas={[{ f: (x) => 40 + 1.2 * (x - 2010), cor: COR.tomate }]}
        pontos={[
          { x: 2010, y: 40, rotulo: "40", cor: COR.caneta, dx: 8, dy: -10 },
          { x: 2020, y: 52, rotulo: "52", cor: COR.caneta, dx: 8, dy: -10 },
          { x: 2026, y: 59.2, oculto: true, rotulo: "59,2", cor: COR.mostarda, dx: -8, dy: -10, ancora: "end" },
        ]}
      />
    ),
  ],

  "media-mediana-moda": [
    // 0 · média das notas
    (r) => (
      <Barras
        r={r}
        max={11}
        rotulo="Barras das notas de cinco provas: 6, 8, 7, 9 e 10"
        legenda={r ? "Soma = 40; dividindo por 5 provas, a média é 8. É a altura que todas as barras teriam se fossem iguais." : "A média é o valor que todas as notas teriam se fossem iguais, mantendo a mesma soma."}
        dados={[6, 8, 7, 9, 10].map((n, i) => ({ rotulo: `prova ${i + 1}`, valor: n, cor: COR.caneta }))}
      />
    ),
    // 1 · média ponderada
    (r) => (
      <Tabela
        cab={["", "Nota", "Peso", "Nota × peso"]}
        linhas={[
          ["prova 1", "7", "2", "14"],
          ["prova 2", "9", "3", "27"],
          ["total", "", "5", "41"],
          ["média", "", "", r ? "41 ÷ 5 = 8,2" : "?"],
        ]}
        nota="Na média ponderada, divide-se pela soma dos pesos (5), e não pela quantidade de provas."
      />
    ),
    // 2 · mediana de 6 tempos
    (r) => {
      const orig = [12, 15, 11, 20, 14, 18];
      const ord = [11, 12, 14, 15, 18, 20];
      const caixa = (v: number, i: number, y: number, destaque: boolean) => (
        <g key={`${y}-${i}`}>
          <rect x={90 + i * 56} y={y} width={48} height={40} fill={destaque ? COR.mostardaClaro : COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.5} />
          <Rotulo x={114 + i * 56} y={y + 26} ancora="middle" tam={15}>{String(v)}</Rotulo>
        </g>
      );
      return (
        <Figura w={520} h={216} rotulo="Seis tempos de espera, primeiro na ordem original e depois em ordem crescente com os dois do meio destacados" legenda="Para a mediana, primeiro coloque os valores em ordem. Com quantidade par, a mediana é a média dos dois do meio.">
          <Rotulo x={90} y={26} tam={13}>como foram anotados</Rotulo>
          {orig.map((v, i) => caixa(v, i, 34, false))}
          {r ? (
            <g>
              <Rotulo x={90} y={106} tam={13}>em ordem crescente</Rotulo>
              {ord.map((v, i) => caixa(v, i, 114, i === 2 || i === 3))}
              <Rotulo x={260} y={190} ancora="middle" tam={15} cor={COR.folha}>mediana = (14 + 15) ÷ 2 = 14,5</Rotulo>
            </g>
          ) : (
            <Rotulo x={260} y={150} ancora="middle" tam={14} cor={COR.caneta}>qual é o valor do meio?</Rotulo>
          )}
        </Figura>
      );
    },
    // 3 · média de 5 vira média de 6
    (r) => (
      <Tabela
        cab={["", "Quantidade", "Média", "Soma"]}
        linhas={[
          ["antes", "5", "12", "5 × 12 = 60"],
          ["depois", "6", "13", "6 × 13 = 78"],
          ["número novo", "", "", r ? "78 − 60 = 18" : "?"],
        ]}
        nota="O número que entrou é a diferença entre as duas somas."
      />
    ),
    // 4 · salários com valor extremo
    (r) => (
      <Barras
        r={r}
        max={20}
        w={560}
        rotulo="Barras dos sete salários, com um salário de 18 mil muito acima dos outros"
        legenda={r ? "Mediana (4º valor) = R$ 2.500. Média ≈ R$ 4.643. O salário de 18 mil puxa a média para cima e não mexe na mediana." : "Um valor muito maior que os outros pesa na média, mas a mediana continua no meio."}
        dados={[2, 2, 2.2, 2.5, 2.8, 3, 18].map((s, i) => ({ rotulo: `${i + 1}º`, valor: s, texto: `${String(s).replace(".", ",")} mil`, cor: i === 3 && r ? COR.folha : i === 6 ? COR.tomate : COR.caneta }))}
      />
    ),
  ],

  "desvio-padrao": [
    // 0 · dois atletas
    (r) => {
      const { X, eixo } = reta(40, 480, 176, 9, 11, 0.5);
      const xs = [9.8, 9.9, 10, 10.1, 10.2, 10.0, 9.95];
      const ys = [9.2, 9.6, 10, 10.4, 10.8, 9.4, 10.6];
      return (
        <Figura w={520} h={206} rotulo="Dois conjuntos de tempos com a mesma média: os do atleta X ficam juntos e os do atleta Y ficam espalhados" legenda={r ? "Mesma média, mas os tempos de X ficam mais juntos: X é mais regular (desvio padrão menor)." : "Mesma média (linha pontilhada). Compare o quanto os pontos se afastam dela."}>
          {eixo}
          <line x1={X(10)} x2={X(10)} y1={22} y2={176} stroke={COR.mostarda} strokeDasharray="5 5" strokeWidth={1.8} />
          <Rotulo x={X(10) + 6} y={22} tam={12} cor={COR.mostarda}>média</Rotulo>
          <Rotulo x={44} y={60} tam={13} cor={COR.caneta}>atleta X (σ = 0,2 s)</Rotulo>
          {xs.map((v, i) => <circle key={i} cx={X(v)} cy={74} r={6} fill={COR.caneta} fillOpacity={0.85} stroke={COR.tinta} />)}
          <Rotulo x={44} y={118} tam={13} cor={COR.tomate}>atleta Y (σ = 0,8 s)</Rotulo>
          {ys.map((v, i) => <circle key={i} cx={X(v)} cy={132} r={6} fill={COR.tomate} fillOpacity={0.85} stroke={COR.tinta} />)}
        </Figura>
      );
    },
    // 1 · desvios do conjunto 2,4,4,4,5,5,7,9
    (r) => {
      const v = [2, 4, 4, 4, 5, 5, 7, 9];
      const base = 176;
      const k = 15;
      const x = (i: number) => 74 + i * 52;
      return (
        <Figura w={520} h={226} rotulo="Barras dos oito valores e a linha da média igual a 5, com o quanto cada valor se afasta dela" legenda={r ? "Desvios ao quadrado: 9, 1, 1, 1, 0, 0, 4, 16 → soma 32. Variância 32 ÷ 8 = 4. Desvio padrão = √4 = 2." : "O desvio padrão mede o quanto, em geral, os valores se afastam da média (linha pontilhada)."}>
          <line x1={40} x2={490} y1={base} y2={base} stroke={COR.tinta} strokeWidth={1.6} />
          {v.map((n, i) => (
            <g key={i}>
              <rect x={x(i) - 16} y={base - n * k} width={32} height={n * k} fill={COR.caneta} fillOpacity={0.35} stroke={COR.tinta} />
              <line x1={x(i)} x2={x(i)} y1={base - n * k} y2={base - 5 * k} stroke={COR.tomate} strokeWidth={2.6} />
              <Rotulo x={x(i)} y={base + 17} ancora="middle" tam={12}>{String(n)}</Rotulo>
              {r && <Rotulo x={x(i)} y={Math.min(base - n * k, base - 5 * k) - 8} ancora="middle" tam={11.5} cor={COR.tomate}>{String((n - 5) ** 2)}</Rotulo>}
            </g>
          ))}
          <line x1={40} x2={490} y1={base - 5 * k} y2={base - 5 * k} stroke={COR.mostarda} strokeDasharray="6 5" strokeWidth={1.8} />
          <Rotulo x={486} y={base - 5 * k - 6} ancora="end" tam={12} cor={COR.mostarda}>média = 5</Rotulo>
        </Figura>
      );
    },
    // 2 · aumento fixo de R$ 200
    (r) => {
      const { X, eixo } = reta(40, 480, 176, 1800, 3000, 200);
      const antes = [1800, 2000, 2100, 2300, 2500];
      return (
        <Figura w={520} h={206} rotulo="Cinco salários antes do aumento e os mesmos salários depois de somar 200 a cada um" legenda={r ? "Todos os pontos andam 200 para a direita: a média anda 200, mas as distâncias entre eles não mudam." : "O que acontece com a posição do grupo e com o espalhamento?"}>
          {eixo}
          <Rotulo x={44} y={52} tam={13} cor={COR.caneta}>antes</Rotulo>
          {antes.map((v, i) => <circle key={i} cx={X(v)} cy={68} r={6} fill={COR.caneta} fillOpacity={0.85} stroke={COR.tinta} />)}
          <Rotulo x={44} y={112} tam={13} cor={COR.tomate}>depois (+ R$ 200)</Rotulo>
          {antes.map((v, i) => <circle key={i} cx={X(v + (r ? 200 : 0))} cy={128} r={6} fill={COR.tomate} fillOpacity={r ? 0.85 : 0.2} stroke={COR.tinta} strokeDasharray={r ? undefined : "3 3"} />)}
          {r && <Rotulo x={260} y={150} ancora="middle" tam={13} cor={COR.folha}>mesmo espalhamento: desvio padrão igual</Rotulo>}
        </Figura>
      );
    },
    // 3 · ×2 e +5
    (r) => {
      const { X, eixo } = reta(40, 480, 192, -10, 30, 5);
      const base = [-3, -1, 0, 1, 3];
      return (
        <Figura w={520} h={222} rotulo="Pontos com desvio padrão 3, depois com os valores dobrados e depois somados a 5" legenda={r ? "Dobrar afasta os pontos: desvio padrão 3 × 2 = 6. Somar 5 só desloca tudo, sem alterar o espalhamento." : "Multiplicar espalha os valores. Somar só desloca todos para o lado."}>
          {eixo}
          <Rotulo x={44} y={34} tam={12.5} cor={COR.caneta}>original (σ = 3)</Rotulo>
          {base.map((b, i) => <circle key={i} cx={X(8 + b)} cy={46} r={5.5} fill={COR.caneta} fillOpacity={0.85} stroke={COR.tinta} />)}
          <Rotulo x={44} y={90} tam={12.5} cor={COR.tomate}>× 2</Rotulo>
          {base.map((b, i) => <circle key={i} cx={X(8 + (r ? 2 * b : b))} cy={102} r={5.5} fill={COR.tomate} fillOpacity={r ? 0.85 : 0.2} stroke={COR.tinta} />)}
          <Rotulo x={44} y={146} tam={12.5} cor={COR.folha}>× 2 e depois + 5</Rotulo>
          {base.map((b, i) => <circle key={i} cx={X(8 + (r ? 2 * b + 5 : b))} cy={158} r={5.5} fill={COR.folha} fillOpacity={r ? 0.85 : 0.2} stroke={COR.tinta} />)}
          {r && <Rotulo x={478} y={106} ancora="end" tam={13} cor={COR.tomate}>σ = 6</Rotulo>}
          {r && <Rotulo x={478} y={162} ancora="end" tam={13} cor={COR.folha}>σ = 6</Rotulo>}
        </Figura>
      );
    },
    // 4 · conjuntos A e B
    (r) => {
      const { X, eixo } = reta(40, 480, 170, 0, 10, 1);
      return (
        <Figura w={520} h={200} rotulo="Conjuntos A, com 4, 5 e 6, e B, com 1, 5 e 9, na reta numérica; ambos com média 5" legenda={r ? "Os afastamentos de B (4 para cada lado) são 4 vezes os de A (1 para cada lado): o desvio padrão de B é 4 vezes o de A." : "Mesma média 5. Compare o quanto cada grupo se afasta dela."}>
          {eixo}
          <line x1={X(5)} x2={X(5)} y1={20} y2={170} stroke={COR.mostarda} strokeDasharray="5 5" strokeWidth={1.8} />
          <Rotulo x={44} y={52} tam={13} cor={COR.caneta}>A</Rotulo>
          {[4, 5, 6].map((v) => <circle key={v} cx={X(v)} cy={66} r={6.5} fill={COR.caneta} fillOpacity={0.85} stroke={COR.tinta} />)}
          <Rotulo x={44} y={112} tam={13} cor={COR.tomate}>B</Rotulo>
          {[1, 5, 9].map((v) => <circle key={v} cx={X(v)} cy={126} r={6.5} fill={COR.tomate} fillOpacity={0.85} stroke={COR.tinta} />)}
          {r && <Rotulo x={X(6) + 14} y={70} ancora="start" tam={12.5} cor={COR.caneta}>±1</Rotulo>}
          {r && <Rotulo x={X(9) + 14} y={130} ancora="start" tam={12.5} cor={COR.tomate}>±4</Rotulo>}
        </Figura>
      );
    },
  ],

  "analise-combinatoria": [
    // 0 · camisas e bermudas
    (r) => (
      <Tabela
        cab={["", "bermuda 1", "bermuda 2", "bermuda 3", "bermuda 4"]}
        linhas={[1, 2, 3].map((c) => [`camisa ${c}`, ...[1, 2, 3, 4].map((b) => `C${c} + B${b}`)])}
        nota={r ? "3 linhas × 4 colunas = 12 combinações." : "Cada camisa pode combinar com cada bermuda. Conte as combinações da tabela."}
      />
    ),
    // 1 · anagramas de AMOR
    (r) => (
      <Figura w={520} h={176} rotulo="Quatro casas para as letras de AMOR: 4 opções na primeira, 3 na segunda, 2 na terceira e 1 na quarta" legenda="A cada letra colocada, sobra uma opção a menos para a casa seguinte.">
        <Casas
          r={r}
          casas={[
            { rot: "1ª letra", n: "4" },
            { rot: "2ª letra", n: "3" },
            { rot: "3ª letra", n: "2" },
            { rot: "4ª letra", n: "1" },
          ]}
          total="4 × 3 × 2 × 1 = 24"
        />
      </Figura>
    ),
    // 2 · comissão
    (r) => (
      <Figura w={520} h={216} rotulo="Oito candidatos, três deles escolhidos para a comissão" legenda={r ? "Sem cargos, o grupo {A, B, C} é o mesmo em qualquer ordem. Os 336 jeitos de ordenar 3 pessoas contam cada grupo 6 vezes: 336 ÷ 6 = 56." : "A ordem em que as pessoas são escolhidas não muda a comissão."}>
        {Array.from({ length: 8 }, (_, i) => {
          const escolhido = i === 1 || i === 4 || i === 6;
          return (
            <g key={i}>
              <circle cx={64 + i * 56} cy={70} r={20} fill={escolhido ? COR.mostardaClaro : COR.canetaClaro} stroke={COR.tinta} strokeWidth={escolhido ? 2.6 : 1.4} />
              <Rotulo x={64 + i * 56} y={75} ancora="middle" tam={14}>{String(i + 1)}</Rotulo>
            </g>
          );
        })}
        <Rotulo x={260} y={132} ancora="middle" tam={13.5} cor={COR.mostarda}>comissão com as pessoas 2, 5 e 7 (destacadas)</Rotulo>
        <Rotulo x={260} y={176} ancora="middle" tam={15} cor={COR.folha}>{r ? "C(8,3) = 8·7·6 ÷ 3·2·1 = 56" : "quantas comissões diferentes?"}</Rotulo>
      </Figura>
    ),
    // 3 · senhas sem zero na frente
    (r) => (
      <Figura w={520} h={176} rotulo="Quatro casas da senha: 9 opções na primeira, 9 na segunda, 8 na terceira e 7 na quarta" legenda={r ? "Primeira casa: 1 a 9 (9 opções). Segunda: sobram 9 (o zero já pode entrar). Depois 8 e 7." : "Comece pela casa com restrição: a primeira não pode ser zero."}>
        <Casas
          r={r}
          casas={[
            { rot: "1ª (sem zero)", n: "9" },
            { rot: "2ª", n: "9" },
            { rot: "3ª", n: "8" },
            { rot: "4ª", n: "7" },
          ]}
          total="9 × 9 × 8 × 7 = 4.536"
        />
      </Figura>
    ),
    // 4 · anagramas de ARARA
    (r) => (
      <Figura w={520} h={186} rotulo="As cinco letras de ARARA, com três A e dois R repetidos" legenda={r ? "Se as letras fossem todas diferentes seriam 5! = 120. Como 3 A e 2 R trocam de lugar sem mudar a palavra, divide-se por 3! · 2!." : "Trocar os A de lugar entre si não gera uma palavra nova. O mesmo vale para os R."}>
        {["A", "R", "A", "R", "A"].map((l, i) => (
          <g key={i}>
            <rect x={110 + i * 62} y={40} width={50} height={58} fill={l === "A" ? COR.tomateClaro : COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.6} />
            <Rotulo x={135 + i * 62} y={78} ancora="middle" tam={24} cor={l === "A" ? COR.tomate : COR.caneta}>{l}</Rotulo>
          </g>
        ))}
        <Rotulo x={260} y={150} ancora="middle" tam={15} cor={COR.folha}>{r ? "5! ÷ (3! · 2!) = 120 ÷ 12 = 10" : "quantas palavras diferentes?"}</Rotulo>
      </Figura>
    ),
  ],

  probabilidade: [
    // 0 · dado: múltiplos de 3
    (r) => (
      <Figura w={520} h={176} rotulo="As seis faces de um dado; as faces 3 e 6 são os múltiplos de 3" legenda={r ? "2 casos favoráveis em 6 possíveis: 2/6 = 1/3." : "Conte as faces que servem (múltiplos de 3) e as faces possíveis."}>
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const ok = n % 3 === 0;
          return (
            <g key={n}>
              <rect x={60 + (n - 1) * 70} y={44} width={54} height={54} rx={7} fill={ok && r ? COR.folhaClaro : COR.papel} stroke={ok && r ? COR.folha : COR.tinta} strokeWidth={ok && r ? 3 : 1.6} />
              <Rotulo x={87 + (n - 1) * 70} y={80} ancora="middle" tam={22}>{String(n)}</Rotulo>
            </g>
          );
        })}
        <Rotulo x={260} y={142} ancora="middle" tam={15} cor={COR.folha}>{r ? "P = 2/6 = 1/3" : "P = favoráveis ÷ possíveis"}</Rotulo>
      </Figura>
    ),
    // 1 · urna sem reposição
    (r) => {
      const bola = (cx: number, cy: number, cor: string, k: string | number) => <circle key={k} cx={cx} cy={cy} r={13} fill={cor} stroke={COR.tinta} strokeWidth={1.4} />;
      const linha = (y: number, verm: number, azul: number) => (
        <g>
          {Array.from({ length: verm }, (_, i) => bola(150 + i * 32, y, COR.tomate, `v${i}`))}
          {Array.from({ length: azul }, (_, i) => bola(150 + (verm + i) * 32, y, COR.caneta, `a${i}`))}
        </g>
      );
      return (
        <Figura w={520} h={206} rotulo="Urna antes da primeira retirada, com 5 bolas vermelhas e 3 azuis, e depois, com 4 vermelhas e 3 azuis" legenda="Sem reposição, a urna muda: depois de tirar uma vermelha, restam 7 bolas, 4 delas vermelhas.">
          <Rotulo x={20} y={44} tam={12.5}>1ª retirada</Rotulo>
          {linha(40, 5, 3)}
          <Rotulo x={420} y={45} tam={15} cor={COR.tomate}>{r ? "5/8" : "?"}</Rotulo>
          <Rotulo x={20} y={104} tam={12.5}>2ª retirada</Rotulo>
          {linha(100, 4, 3)}
          <Rotulo x={420} y={105} tam={15} cor={COR.tomate}>{r ? "4/7" : "?"}</Rotulo>
          <Rotulo x={260} y={168} ancora="middle" tam={15} cor={COR.folha}>{r ? "5/8 × 4/7 = 20/56 = 5/14" : "multiplique as chances das duas retiradas"}</Rotulo>
        </Figura>
      );
    },
    // 2 · chuva em pelo menos um dia (modelo de área)
    (r) => (
      <Figura w={520} h={226} rotulo="Quadrado dividido em partes: a parte em que não chove nos dois dias ocupa 49 por cento" legenda={r ? "Nenhum dia de chuva: 0,7 × 0,7 = 0,49. O resto do quadrado é pelo menos um dia de chuva: 1 − 0,49 = 0,51." : "O quadrado é todas as possibilidades. Veja quanto sobra depois de tirar a parte em que não chove nunca."}>
        <rect x={120} y={16} width={190} height={190} fill={COR.tomateClaro} stroke={COR.tinta} strokeWidth={2} />
        <rect x={120} y={16 + 190 * 0.3} width={190 * 0.7} height={190 * 0.7} fill={COR.fraco} stroke={COR.tinta} strokeWidth={1.6} />
        <Rotulo x={120 + 190 * 0.35} y={16 + 190 * 0.3 + 190 * 0.35 + 5} ancora="middle" tam={13}>{r ? "sem chuva: 49%" : "sem chuva nos 2 dias"}</Rotulo>
        <Rotulo x={120 + 190 * 0.85} y={16 + 90} ancora="middle" tam={12} cor={COR.tomate}>{r ? "chove" : ""}</Rotulo>
        <Rotulo x={120 + 190 * 0.35} y={16 + 190 * 0.15 + 5} ancora="middle" tam={12} cor={COR.tomate}>{r ? "chove" : ""}</Rotulo>
        <Rotulo x={120 + 190 * 0.35} y={212 + 14} ancora="middle" tam={12} cor={COR.suave}>dia 1: 70% sem chuva</Rotulo>
        <Rotulo x={330} y={110} ancora="start" tam={14} cor={COR.tomate}>{r ? "pelo menos um dia: 51%" : "pelo menos um dia: ?"}</Rotulo>
      </Figura>
    ),
    // 3 · diagrama de Venn
    (r) => (
      <Figura w={520} h={226} rotulo="Diagrama com 14 alunos só de matemática, 10 de matemática e física, 8 só de física e 8 de nenhuma" legenda={r ? "Sabendo que o aluno gosta de matemática, só contam os 24 do círculo da esquerda. Desses, 10 também gostam de física: 10/24 = 5/12." : "Quem gosta de matemática: 14 + 10 = 24 alunos. Quem gosta das duas: 10."}>
        <rect x={50} y={14} width={420} height={190} fill="none" stroke={COR.tinta} strokeWidth={1.6} />
        <circle cx={205} cy={106} r={72} fill={COR.tomate} fillOpacity={r ? 0.3 : 0.18} stroke={COR.tinta} strokeWidth={r ? 3 : 1.6} />
        <circle cx={315} cy={106} r={72} fill={COR.caneta} fillOpacity={0.18} stroke={COR.tinta} strokeWidth={1.6} />
        <Rotulo x={160} y={112} ancora="middle" tam={18}>14</Rotulo>
        <Rotulo x={260} y={112} ancora="middle" tam={18} cor={COR.folha}>10</Rotulo>
        <Rotulo x={360} y={112} ancora="middle" tam={18}>8</Rotulo>
        <Rotulo x={78} y={192} tam={14}>nenhuma: 8</Rotulo>
        <Rotulo x={150} y={42} ancora="middle" tam={13} cor={COR.tomate}>matemática</Rotulo>
        <Rotulo x={370} y={42} ancora="middle" tam={13} cor={COR.caneta}>física</Rotulo>
      </Figura>
    ),
    // 4 · moeda três vezes
    (r) => {
      const seq = ["CCC", "CCK", "CKC", "KCC", "CKK", "KCK", "KKC", "KKK"];
      return (
        <Figura w={520} h={226} rotulo="As oito sequências possíveis de três lançamentos de moeda; as com pelo menos duas caras estão destacadas" legenda={r ? "4 sequências têm pelo menos 2 caras, em 8 possíveis: 4/8 = 1/2. (C = cara, K = coroa)" : "Liste todas as sequências possíveis de 3 lançamentos. (C = cara, K = coroa)"}>
          {seq.map((s, i) => {
            const ok = s.split("").filter((c) => c === "C").length >= 2;
            const x = 70 + (i % 4) * 98;
            const y = 40 + Math.floor(i / 4) * 70;
            return (
              <g key={s}>
                <rect x={x} y={y} width={78} height={46} rx={6} fill={r && ok ? COR.folhaClaro : COR.papel} stroke={r && ok ? COR.folha : COR.tinta} strokeWidth={r && ok ? 3 : 1.6} />
                <Rotulo x={x + 39} y={y + 30} ancora="middle" tam={18}>{s}</Rotulo>
              </g>
            );
          })}
          <Rotulo x={260} y={196} ancora="middle" tam={15} cor={COR.folha}>{r ? "P = 4/8 = 1/2" : "quantas têm pelo menos 2 caras?"}</Rotulo>
        </Figura>
      );
    },
  ],
};
