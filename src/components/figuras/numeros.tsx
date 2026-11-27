import { Barras, Caixa, COR, Cota, Faixa, Figura, GradeQuad, Partes, Rotulo, Seta, Tabela, type Fig } from "./base";

/** Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura. */
export const FIG_NUMEROS: Record<string, (Fig | null)[]> = {
  fracoes: [
    // 0 · receita com 3/4 de xícara
    (r) => (
      <Figura w={520} h={190} rotulo="Barra com 3 de 4 partes pintadas e, abaixo, a metade dessa quantidade" legenda="Para fazer a metade, cada pedaço é cortado ao meio: o inteiro passa a ter 8 partes.">
        <Rotulo x={30} y={26}>A receita usa 3/4 de xícara</Rotulo>
        <Partes x0={30} y={34} larg={240} alt={32} partes={4} cheias={3} cor={COR.tomate} />
        <Rotulo x={30} y={110}>Metade da receita</Rotulo>
        <Partes x0={30} y={118} larg={240} alt={32} partes={8} cheias={3} cor={COR.caneta} />
        <Rotulo x={290} y={141} cor={COR.caneta} tam={15}>{r ? "= 3/8 de xícara" : "= ? de xícara"}</Rotulo>
      </Figura>
    ),
    // 1 · salário: legendas em linhas separadas, fora da barra
    (r) => (
      <Figura
        w={520}
        h={232}
        rotulo="Salário dividido em 20 partes iguais: 5 para aluguel, 8 para alimentação e 7 que sobram"
        legenda="Cada quadradinho vale 1/20 do salário. As descrições ficam abaixo da barra, sem texto sobre as áreas coloridas."
      >
        <Rotulo x={22} y={24} tam={13.5}>O salário inteiro: 20 partes iguais</Rotulo>
        {Array.from({ length: 20 }, (_, i) => (
          <rect
            key={i}
            x={20 + i * 24}
            y={34}
            width={24}
            height={32}
            fill={i < 5 ? COR.tomate : i < 13 ? COR.caneta : COR.folhaClaro}
            stroke={COR.tinta}
            strokeWidth={1}
          />
        ))}
        <rect x={20} y={34} width={480} height={32} fill="none" stroke={COR.tinta} strokeWidth={1.5} />
        <rect x={22} y={82} width={11} height={11} rx={1} fill={COR.tomate} />
        <text x={42} y={92} fontSize={13.5} fill={COR.tinta}>Aluguel: 1/4 = 5/20 (5 partes)</text>
        <rect x={22} y={111} width={11} height={11} rx={1} fill={COR.caneta} />
        <text x={42} y={121} fontSize={13.5} fill={COR.tinta}>Alimentação: 2/5 = 8/20 (8 partes)</text>
        <rect x={22} y={140} width={11} height={11} rx={1} fill={COR.folhaClaro} stroke={COR.folha} />
        <text x={42} y={150} fontSize={13.5} fill={COR.tinta}>Parte que sobra: {r ? "7/20 do salário (7 partes)" : "? (7 partes)"}</text>
        <line x1={20} y1={164} x2={500} y2={164} stroke={COR.fraco} />
        <text x={22} y={184} fontSize={12.5} fill={COR.tinta}>Gastos: 5/20 + 8/20 = 13/20</text>
        <text x={22} y={205} fontSize={12.5} fill={COR.tinta}>Sobra: 20/20 − 13/20 = {r ? "7/20" : "?"}</text>
      </Figura>
    ),
    // 2 · garrafa de 2 L em copos de 1/4
    (r) => (
      <Figura w={520} h={214} rotulo="Duas garrafas de 1 litro, cada uma dividida em 4 copos de um quarto de litro">
        {[0, 1].map((g) => (
          <g key={g}>
            <Rotulo x={120 + g * 200} y={22} ancora="middle">{`garrafa ${g + 1}: 1 litro`}</Rotulo>
            {Array.from({ length: 4 }, (_, k) => (
              <g key={k}>
                <rect x={60 + g * 200} y={32 + k * 36} width={120} height={34} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.4} />
                <Rotulo x={120 + g * 200} y={54 + k * 36} ancora="middle" tam={12}>1/4 L</Rotulo>
              </g>
            ))}
          </g>
        ))}
        <Rotulo x={260} y={204} ancora="middle" tam={14} cor={COR.caneta}>{r ? "4 + 4 = 8 copos" : "quantos copos de 1/4 L cabem em 2 L?"}</Rotulo>
      </Figura>
    ),
    // 3 · dízima (sem figura)
    null,
  ],

  "razao-proporcao": [
    // 0 · carro
    (r) => (
      <Tabela
        cab={["Viagem", "Distância (km)", "Combustível (L)"]}
        linhas={[["1ª", "180", "15"], ["2ª", "420", r ? "35" : "x"]]}
        nota={r ? "Quanto mais km, mais litros: grandezas diretamente proporcionais. 180 ÷ 15 = 420 ÷ x." : "Pergunte primeiro: se a distância aumenta, o combustível aumenta ou diminui?"}
      />
    ),
    // 1 · máquinas
    (r) => (
      <Tabela
        cab={["Situação", "Máquinas", "Tempo (h)"]}
        linhas={[["antes", "5", "12"], ["depois", "8", r ? "7,5" : "x"]]}
        nota={r ? "Mais máquinas, menos tempo: relação inversa. O produto não muda: 5 × 12 = 8 × 7,5 = 60." : "Pergunte primeiro: com mais máquinas, o tanque enche mais rápido ou mais devagar?"}
      />
    ),
    // 2 · operários
    (r) => (
      <Tabela
        cab={["Operários", "Horas por dia", "Muro (m)", "Dias"]}
        linhas={[["10", "8", "200", "15"], ["12", "5", "100", r ? "10" : "x"]]}
        nota={r ? "Cada grandeza contra os dias: operários (inversa), horas por dia (inversa) e muro (direta)." : "Compare uma grandeza de cada vez com os dias: ela faz os dias aumentarem ou diminuírem?"}
      />
    ),
    // 3 · mapa com escala
    (r) => (
      <Figura w={520} h={206} rotulo="Mapa com duas cidades e uma régua que mostra 6,4 centímetros entre elas" legenda="Escala 1:250.000: cada 1 cm no mapa vale 250.000 cm no chão.">
        <rect x={10} y={10} width={500} height={146} fill={COR.folhaClaro} fillOpacity={0.45} stroke={COR.tinta} />
        <line x1={60} y1={96} x2={444} y2={96} stroke={COR.tomate} strokeDasharray="6 5" strokeWidth={2} />
        <circle cx={60} cy={96} r={7} fill={COR.tomate} stroke={COR.tinta} strokeWidth={1.8} />
        <circle cx={444} cy={96} r={7} fill={COR.tomate} stroke={COR.tinta} strokeWidth={1.8} />
        <Rotulo x={60} y={80} ancora="middle">cidade A</Rotulo>
        <Rotulo x={444} y={80} ancora="middle">cidade B</Rotulo>
        <line x1={60} y1={132} x2={444} y2={132} stroke={COR.tinta} strokeWidth={2} />
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1={60 + i * 60} x2={60 + i * 60} y1={126} y2={138} stroke={COR.tinta} strokeWidth={1.4} />
        ))}
        <line x1={444} x2={444} y1={126} y2={138} stroke={COR.tinta} strokeWidth={1.4} />
        <Rotulo x={252} y={124} ancora="middle" cor={COR.caneta}>6,4 cm no mapa</Rotulo>
        <Rotulo x={260} y={190} ancora="middle" tam={14} cor={COR.caneta}>{r ? "6,4 × 250.000 = 1.600.000 cm = 16 km" : "quantos km são na realidade?"}</Rotulo>
      </Figura>
    ),
  ],

  porcentagem: [
    // 0 · camisa com 25% de desconto
    (r) => (
      <Figura w={520} h={150} rotulo="Barra de 120 reais dividida em quatro partes; uma parte é o desconto de 25 por cento" legenda="Cada quarto da barra vale R$ 30. O desconto tira um quarto.">
        <Rotulo x={20} y={30}>Preço original: R$ 120 (100%)</Rotulo>
        <Faixa x0={20} y={42} larg={480} alt={44} total={4} celulas={4} r={r} segs={[{ n: 3, cor: COR.folha, txt: "R$ 90 (75%)", oculto: true }, { n: 1, cor: COR.tomate, txt: "−25%" }]} />
        <Rotulo x={20} y={116} tam={13}>{r ? "sobram 75% de R$ 120 = 0,75 × 120 = R$ 90" : "quanto sobra depois do desconto?"}</Rotulo>
      </Figura>
    ),
    // 1 · aumento de 20% e desconto de 20%
    (r) => (
      <Barras
        r={r}
        max={140}
        rotulo="Barras mostrando o preço em porcentagem: 100, depois 120 e depois o preço final"
        legenda="O desconto de 20% incide sobre os 120%, e não sobre os 100% do começo."
        dados={[
          { rotulo: "original", valor: 100, texto: "100%", cor: COR.fraco },
          { rotulo: "+20%", valor: 120, texto: "120%", cor: COR.tomate, base: 100 },
          { rotulo: "−20% de 120%", valor: 96, texto: "96%", cor: COR.caneta, oculto: true },
        ]}
      />
    ),
    // 2 · desemprego de 8% para 10%
    (r) => (
      <Figura w={520} h={226} rotulo="Duas grades de 100 quadradinhos: 8 pintados antes e 10 pintados depois" legenda={r ? "Subiu 2 pontos percentuais (10 − 8). Em relação aos 8 de antes, esses 2 a mais são 2/8 = 25%." : "Cada quadradinho é 1 pessoa desempregada em cada 100."}>
        <Rotulo x={50} y={22}>Antes: 8%</Rotulo>
        <GradeQuad x0={50} y={32} n={10} pint={8} lado={16} cor={COR.caneta} />
        <Rotulo x={290} y={22}>Depois: 10%</Rotulo>
        <GradeQuad x0={290} y={32} n={10} pint={10} lado={16} cor={COR.tomate} />
      </Figura>
    ),
    // 3 · dois descontos sucessivos
    (r) => (
      <Barras
        r={r}
        max={560}
        rotulo="Barras com o preço de 500 reais, depois de 450 e depois de 387"
        legenda="Primeiro desconto: 10%. O segundo desconto, de x%, incide sobre os R$ 450."
        dados={[
          { rotulo: "preço", valor: 500, texto: "R$ 500", cor: COR.fraco },
          { rotulo: "−10%", valor: 450, texto: "R$ 450", cor: COR.caneta },
          { rotulo: r ? "−14%" : "−x%", valor: 387, texto: "R$ 387", cor: COR.tomate },
        ]}
      />
    ),
  ],

  juros: [
    // 0 · juros simples
    (r) => (
      <Barras
        r={r}
        max={340}
        rotulo="Barras dos juros acumulados mês a mês: sempre sobe o mesmo valor"
        legenda="Juros simples: todo mês são calculados sobre os R$ 2.000 do começo (3% de 2.000 = R$ 60)."
        dados={[1, 2, 3, 4, 5].map((m) => ({ rotulo: `${m}º mês`, valor: 60 * m, texto: `R$ ${60 * m}`, cor: COR.tomate, oculto: m === 5 }))}
      />
    ),
    // 1 · juros compostos, 1.000 a 10% ao mês
    (r) => (
      <Barras
        r={r}
        max={1300}
        rotulo="Barras do montante: 1000, 1100 e 1210 reais; a parte cinza é o que já existia"
        legenda="Juros compostos: a cada mês, os 10% incidem sobre tudo o que já existe (parte cinza)."
        dados={[
          { rotulo: "hoje", valor: 1000, texto: "R$ 1.000", cor: COR.fraco },
          { rotulo: "1º mês", valor: 1100, texto: "R$ 1.100", base: 1000, cor: COR.tomate },
          { rotulo: "2º mês", valor: 1210, texto: "R$ 1.210", base: 1100, cor: COR.tomate, oculto: true },
        ]}
      />
    ),
    // 2 · dívida de 800 a 5% ao mês
    (r) => (
      <Barras
        r={r}
        max={1000}
        rotulo="Barras da dívida mês a mês; a parte cinza é o valor do mês anterior"
        legenda="Todo mês entram 5% sobre a dívida do mês anterior, por isso os degraus crescem um pouquinho a cada vez."
        dados={[
          { rotulo: "hoje", valor: 800, texto: "R$ 800", cor: COR.fraco },
          { rotulo: "1 mês", valor: 840, texto: "R$ 840", base: 800, cor: COR.tomate },
          { rotulo: "2 meses", valor: 882, texto: "R$ 882", base: 840, cor: COR.tomate },
          { rotulo: "3 meses", valor: 926.1, texto: "R$ 926,10", base: 882, cor: COR.tomate, oculto: true },
        ]}
      />
    ),
    // 3 · entrada + parcela única
    (r) => (
      <Figura w={520} h={236} rotulo="Preço de mil reais dividido em entrada e valor financiado; um mês depois paga-se 550 reais" legenda="Os juros incidem só sobre o que foi financiado (R$ 500), e não sobre o preço todo.">
        <Rotulo x={20} y={26}>Hoje: preço à vista R$ 1.000</Rotulo>
        <Faixa x0={20} y={36} larg={400} alt={36} total={10} r={r} segs={[{ n: 5, cor: COR.suave, txt: "entrada R$ 500" }, { n: 5, cor: COR.mostarda, txt: "financiado R$ 500" }]} />
        <Seta x1={320} y1={76} x2={320} y2={108} />
        <Rotulo x={20} y={104}>Um mês depois: paga R$ 550</Rotulo>
        <Faixa x0={20} y={116} larg={400} alt={36} total={10} r={r} segs={[{ n: 5, cor: COR.mostarda, txt: "R$ 500" }, { n: 0.5, cor: COR.tomate, txt: "", oculto: true }]} />
        <Rotulo x={20} y={186} tam={13} cor={COR.tomate}>{r ? "juros = R$ 50 → 50 ÷ 500 = 0,10 = 10% ao mês" : "quanto foram os juros? E quanto isso é de R$ 500?"}</Rotulo>
      </Figura>
    ),
  ],

  "potencias-notacao": [
    null,
    // 1 · vírgula andando
    (r) => {
      const dig = ["0", "0", "0", "0", "0", "4", "5"];
      const x = (i: number) => 80 + i * 50;
      const v = (j: number) => 80 + (j + 0.5) * 50;
      return (
        <Figura w={520} h={176} rotulo="O número 0,000045 com a vírgula andando cinco casas para a direita até ficar 4,5" legenda={r ? "A vírgula andou 5 casas para a direita, então o expoente é −5: 4,5 × 10⁻⁵." : "Quantas casas a vírgula precisa andar para o número ficar entre 1 e 10?"}>
          {dig.map((d, i) => (
            <text key={i} x={x(i)} y={96} fontSize={36} textAnchor="middle" fill={i >= 5 ? COR.caneta : COR.tinta}>{d}</text>
          ))}
          <text x={v(0)} y={96} fontSize={36} textAnchor="middle" fill={COR.tomate}>,</text>
          {r && (
            <>
              {[1, 2, 3, 4, 5].map((j) => (
                <g key={j}>
                  <path d={`M${v(j - 1)},60 Q${(v(j - 1) + v(j)) / 2},30 ${v(j)},60`} fill="none" stroke={COR.tomate} strokeWidth={1.8} />
                  <Rotulo x={(v(j - 1) + v(j)) / 2} y={42} ancora="middle" tam={12} cor={COR.tomate}>{String(j)}</Rotulo>
                </g>
              ))}
              <text x={v(5)} y={96} fontSize={36} textAnchor="middle" fill={COR.folha}>,</text>
              <Rotulo x={260} y={150} ancora="middle" tam={15} cor={COR.folha}>0,000045 = 4,5 × 10⁻⁵</Rotulo>
            </>
          )}
        </Figura>
      );
    },
    null,
    null,
  ],

  "mmc-mdc": [
    // 0 · sinais luminosos de 12 s e 18 s
    (r) => {
      const x = (t: number) => 34 + t * 6.3;
      return (
        <Figura w={520} h={196} rotulo="Linha do tempo com os instantes em que cada sinal pisca, de zero a 72 segundos" legenda="Eles só piscam juntos nos instantes que são múltiplos de 12 e de 18 ao mesmo tempo.">
          <Rotulo x={34} y={30} cor={COR.tomate}>Sinal A: a cada 12 s</Rotulo>
          <Rotulo x={34} y={92} cor={COR.caneta}>Sinal B: a cada 18 s</Rotulo>
          {r && [0, 36, 72].map((t) => <line key={t} x1={x(t)} x2={x(t)} y1={40} y2={140} stroke={COR.mostarda} strokeWidth={2.2} strokeDasharray="5 4" />)}
          <line x1={34} x2={490} y1={56} y2={56} stroke={COR.fraco} strokeWidth={2} />
          <line x1={34} x2={490} y1={118} y2={118} stroke={COR.fraco} strokeWidth={2} />
          {[0, 12, 24, 36, 48, 60, 72].map((t) => <circle key={t} cx={x(t)} cy={56} r={6} fill={COR.tomate} />)}
          {[0, 18, 36, 54, 72].map((t) => <circle key={t} cx={x(t)} cy={118} r={6} fill={COR.caneta} />)}
          <line x1={34} x2={490} y1={156} y2={156} stroke={COR.tinta} strokeWidth={1.5} />
          {[0, 12, 24, 36, 48, 60, 72].map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={152} y2={160} stroke={COR.tinta} />
              <text x={x(t)} y={176} fontSize={11} textAnchor="middle" fill={COR.suave}>{t}</text>
            </g>
          ))}
          {r && <Rotulo x={x(36)} y={190} ancora="middle" cor={COR.mostarda} tam={13}>juntos de novo em 36 s (MMC)</Rotulo>}
        </Figura>
      );
    },
    // 1 · sala 420 × 300 e lajotas
    (r) => {
      const k = 0.72;
      const x0 = 110;
      const y0 = 14;
      const W = 420 * k;
      const H = 300 * k;
      const lado = 60 * k;
      return (
        <Figura w={520} h={268} rotulo="Planta de uma sala retangular de 420 por 300 centímetros, que pode ser coberta com lajotas quadradas" legenda={r ? "O maior lado que divide 420 e 300 é o MDC = 60 cm. Cabem 7 × 5 = 35 lajotas." : "As lajotas quadradas têm de caber inteiras: o lado precisa dividir 420 e 300."}>
          <rect x={x0} y={y0} width={W} height={H} fill={COR.folhaClaro} fillOpacity={0.5} stroke={COR.tinta} strokeWidth={2} />
          {r && (
            <g stroke={COR.folha} strokeWidth={1.2}>
              {Array.from({ length: 6 }, (_, i) => <line key={`v${i}`} x1={x0 + (i + 1) * lado} x2={x0 + (i + 1) * lado} y1={y0} y2={y0 + H} />)}
              {Array.from({ length: 4 }, (_, i) => <line key={`h${i}`} x1={x0} x2={x0 + W} y1={y0 + (i + 1) * lado} y2={y0 + (i + 1) * lado} />)}
            </g>
          )}
          <Cota x1={x0} y1={y0 + H} x2={x0 + W} y2={y0 + H} txt="420 cm" lado={1} d={14} />
          <Cota x1={x0} y1={y0 + H} x2={x0} y2={y0} txt="300 cm" lado={-1} d={14} />
          {r && <Rotulo x={x0 + lado / 2} y={y0 + lado / 2 + 4} ancora="middle" tam={11} cor={COR.folha}>60</Rotulo>}
        </Figura>
      );
    },
    // 2 · equipes de 144 e 180 alunos
    (r) => (
      <Figura w={520} h={196} rotulo="Duas barras: 144 alunos do 1º ano e 180 do 2º ano, repartidos em equipes do mesmo tamanho" legenda={r ? "O maior tamanho de equipe que serve para os dois anos é o MDC(144, 180) = 36." : "As equipes têm o mesmo tamanho nos dois anos, sem misturar as turmas."}>
        <Rotulo x={20} y={30}>1º ano: 144 alunos</Rotulo>
        <Faixa x0={20} y={40} larg={480} alt={40} total={180} r={r} segs={r ? [0, 1, 2, 3].map((i) => ({ n: 36, cor: i % 2 ? COR.caneta : COR.tomate, txt: "36" })) : [{ n: 144, cor: COR.tomate, txt: "144" }]} />
        <Rotulo x={20} y={108}>2º ano: 180 alunos</Rotulo>
        <Faixa x0={20} y={118} larg={480} alt={40} total={180} r={r} segs={r ? [0, 1, 2, 3, 4].map((i) => ({ n: 36, cor: i % 2 ? COR.caneta : COR.tomate, txt: "36" })) : [{ n: 180, cor: COR.caneta, txt: "180" }]} />
        <Rotulo x={20} y={184} tam={13} cor={COR.folha}>{r ? "4 + 5 = 9 equipes de 36 alunos" : "quantas equipes ao todo?"}</Rotulo>
      </Figura>
    ),
    null,
  ],

  unidades: [
    // 0 · piscina
    (r) => (
      <Figura w={520} h={226} rotulo="Desenho de uma piscina em forma de bloco com 8 metros de comprimento, 5 de largura e 1,5 de profundidade" legenda={r ? "Volume = 8 × 5 × 1,5 = 60 m³. Como 1 m³ = 1.000 litros, cabem 60.000 L." : "1 m³ é o volume de um cubo de 1 m de aresta, e nele cabem 1.000 litros."}>
        <Caixa x0={70} y0={164} a={8} b={5} c={1.5} k={32} agua rA="8 m" rB="5 m" rC="1,5 m" />
      </Figura>
    ),
    null,
    null,
    null,
  ],
};
