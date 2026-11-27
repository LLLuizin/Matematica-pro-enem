import { Barras, COR, Cota, Figura, GraficoXY, Rotulo, Seta, Tabela, type Fig } from "./base";

/** Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura. */
export const FIG_ALGEBRA: Record<string, (Fig | null)[]> = {
  "equacoes-1grau": [
    // 0 · locadora: 40 fixos + 15 por hora = 130
    (r) => (
      <Figura w={520} h={150} rotulo="Barra de 130 reais: 40 de taxa fixa e o resto pago por hora" legenda="O que sobra depois da taxa fixa é o que se paga pelas horas. Cada hora custa R$ 15.">
        <Rotulo x={20} y={28}>O cliente pagou R$ 130 no total</Rotulo>
        <g>
          <rect x={20} y={40} width={(40 / 130) * 480} height={42} fill={COR.suave} fillOpacity={0.85} stroke={COR.tinta} strokeWidth={1.4} />
          <Rotulo x={20 + ((40 / 130) * 480) / 2} y={66} ancora="middle" tam={12} cor="#fff">taxa R$ 40</Rotulo>
          {r ? (
            Array.from({ length: 6 }, (_, i) => {
              const w = (15 / 130) * 480;
              const x = 20 + (40 / 130) * 480 + i * w;
              return (
                <g key={i}>
                  <rect x={x} y={40} width={w} height={42} fill={i % 2 ? COR.caneta : COR.tomate} fillOpacity={0.85} stroke={COR.tinta} strokeWidth={1.4} />
                  <Rotulo x={x + w / 2} y={66} ancora="middle" tam={12} cor="#fff">15</Rotulo>
                </g>
              );
            })
          ) : (
            <g>
              <rect x={20 + (40 / 130) * 480} y={40} width={(90 / 130) * 480} height={42} fill={COR.papel} stroke={COR.tinta} strokeWidth={1.4} strokeDasharray="5 4" />
              <Rotulo x={20 + (40 / 130) * 480 + ((90 / 130) * 480) / 2} y={66} ancora="middle" tam={13}>? horas × R$ 15</Rotulo>
            </g>
          )}
        </g>
        <Rotulo x={20} y={116} tam={13} cor={COR.caneta}>{r ? "130 − 40 = 90 → 90 ÷ 15 = 6 horas" : "primeiro tire a taxa fixa, depois divida por 15"}</Rotulo>
      </Figura>
    ),
    // 1 · carros e motos
    (r) => (
      <Tabela
        cab={["", "Carro", "Moto", "Total"]}
        linhas={[
          ["veículos", r ? "20" : "c", r ? "10" : "m", "30"],
          ["rodas em cada um", "4", "2", ""],
          ["rodas", r ? "80" : "4c", r ? "20" : "2m", "100"],
        ]}
        nota={r ? "20 + 10 = 30 veículos e 80 + 20 = 100 rodas: fecha nos dois totais." : "Duas informações, duas equações: uma para os veículos e outra para as rodas."}
      />
    ),
    // 2 · idades
    (r) => (
      <Tabela
        cab={["", "Hoje", "Daqui a 12 anos"]}
        linhas={[
          ["filho", r ? "12" : "x", r ? "24" : "x + 12"],
          ["pai", r ? "36" : "3x", r ? "48" : "3x + 12"],
        ]}
        nota={r ? "Daqui a 12 anos: 48 é o dobro de 24 ✓." : "Daqui a 12 anos, soma-se 12 nas duas idades. Nessa época o pai terá o dobro da idade do filho."}
      />
    ),
    // 3 · lucro da fábrica
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 500]}
        yr={[0, 10000]}
        dx={100}
        dy={2000}
        tituloX="unidades por mês"
        tituloY="R$"
        rotulo="Gráfico com a reta do custo e a reta da receita, que se cruzam em 375 unidades"
        legenda="Enquanto a reta da receita está abaixo da do custo, há prejuízo. O lucro só começa depois do cruzamento."
        curvas={[
          { f: (x) => 3000 + 12 * x, cor: COR.tomate, rotulo: "custo", rx: 450 },
          { f: (x) => 20 * x, cor: COR.caneta, rotulo: "receita", rx: 430 },
        ]}
        pontos={[{ x: 375, y: 7500, oculto: true, rotulo: "lucro zero: 375", cor: COR.mostarda, ancora: "end", dx: -10, dy: -10, guias: true }]}
      />
    ),
  ],

  "equacao-2grau": [
    // 0 · x² − 5x + 6 = 0
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 6]}
        yr={[-2, 8]}
        dx={1}
        dy={2}
        rotulo="Parábola de x ao quadrado menos 5x mais 6, que corta o eixo horizontal em dois pontos"
        legenda="As raízes são os pontos onde a parábola encosta no eixo horizontal (onde y vale 0)."
        curvas={[{ f: (x) => x * x - 5 * x + 6, cor: COR.tomate }]}
        pontos={[
          { x: 2, y: 0, oculto: true, rotulo: "2", cor: COR.mostarda, dy: 20, dx: 0, ancora: "middle" },
          { x: 3, y: 0, oculto: true, rotulo: "3", cor: COR.mostarda, dy: 20, dx: 0, ancora: "middle" },
        ]}
      />
    ),
    // 1 · terreno
    (r) => (
      <Figura w={520} h={206} rotulo="Terreno retangular de largura x e comprimento x mais 3, com 40 metros quadrados de área" legenda={r ? "5 × 8 = 40 ✓. A outra raiz (−8) daria largura negativa e é descartada." : "Largura x, comprimento 3 m maior. A área, largura vezes comprimento, é 40."}>
        <rect x={110} y={20} width={300} height={130} fill={COR.folhaClaro} fillOpacity={0.55} stroke={COR.tinta} strokeWidth={2} />
        <Rotulo x={260} y={92} ancora="middle" tam={16} cor={COR.folha}>área = 40 m²</Rotulo>
        <Cota x1={110} y1={150} x2={410} y2={150} txt={r ? "8 m  (x + 3)" : "x + 3"} lado={1} d={14} />
        <Cota x1={110} y1={150} x2={110} y2={20} txt={r ? "5 m" : "x"} lado={-1} d={14} />
      </Figura>
    ),
    // 2 · raiz dupla
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 7]}
        yr={[-2, 10]}
        dx={1}
        dy={2}
        rotulo="Três parábolas com o mesmo formato: uma corta o eixo em dois pontos, uma só encosta e uma fica acima"
        legenda="Com k pequeno a parábola corta o eixo duas vezes; com k grande ela nem chega lá. Raiz dupla é o caso em que ela só encosta."
        curvas={[
          { f: (x) => x * x - 6 * x + 5, cor: COR.fraco, rotulo: "k menor", rx: 0.3 },
          { f: (x) => x * x - 6 * x + 12, cor: COR.fraco, rotulo: "k maior", rx: 6.4 },
          { f: (x) => x * x - 6 * x + 9, cor: COR.tomate, oculta: true, rotulo: "só encosta", rx: 3 },
        ]}
        pontos={[{ x: 3, y: 0, oculto: true, rotulo: "raiz dupla", cor: COR.mostarda, dy: 20, dx: 0, ancora: "middle" }]}
      />
    ),
    // 3 · dois quadrados
    (r) => {
      const a = 90;
      const b = 108;
      return (
        <Figura w={520} h={196} rotulo="Dois quadrados: um de lado n e outro de lado n mais 1; as áreas somam 61" legenda={r ? "25 + 36 = 61. O maior lado é 6." : "A área de cada quadrado é o lado ao quadrado. Juntas, elas somam 61."}>
          <rect x={50} y={150 - a} width={a} height={a} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.8} />
          <rect x={250} y={150 - b} width={b} height={b} fill={COR.tomateClaro} stroke={COR.tinta} strokeWidth={1.8} />
          <Rotulo x={50 + a / 2} y={150 - a / 2 + 5} ancora="middle" tam={15}>{r ? "5² = 25" : "n²"}</Rotulo>
          <Rotulo x={250 + b / 2} y={150 - b / 2 + 5} ancora="middle" tam={15}>{r ? "6² = 36" : "(n + 1)²"}</Rotulo>
          <Cota x1={50} y1={150} x2={50 + a} y2={150} txt={r ? "5" : "n"} lado={1} d={12} />
          <Cota x1={250} y1={150} x2={250 + b} y2={150} txt={r ? "6" : "n + 1"} lado={1} d={12} />
          <Rotulo x={420} y={100} tam={16} cor={COR.caneta}>soma = 61</Rotulo>
        </Figura>
      );
    },
  ],

  "funcao-afim": [
    // 0 · corrida 6 + 2,5·km
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 14]}
        yr={[0, 40]}
        dx={2}
        dy={5}
        tituloX="km rodados"
        tituloY="preço (R$)"
        rotulo="Reta do preço da corrida: começa em 6 reais e sobe 2,50 a cada quilômetro"
        legenda="A reta nasce em R$ 6 (taxa fixa) e sobe R$ 2,50 a cada km."
        curvas={[{ f: (x) => 2.5 * x + 6, cor: COR.tomate }]}
        pontos={[
          { x: 0, y: 6, rotulo: "taxa fixa: 6", cor: COR.mostarda, dx: 10, dy: -10 },
          { x: 12, y: 36, oculto: true, rotulo: "12 km", cor: COR.caneta, ancora: "end", dx: -10, dy: -10, guias: true },
        ]}
      />
    ),
    // 1 · reta por (1,5) e (3,11)
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 5]}
        yr={[-1, 13]}
        dx={1}
        dy={2}
        rotulo="Dois pontos marcados no plano e a reta que passa por eles"
        legenda={r ? "Ao andar 2 para a direita, a reta sobe 6: inclinação 6 ÷ 2 = 3. Ao voltar até x = 0, ela está em y = 2." : "Dois pontos definem uma única reta. Dá pra ver o quanto ela sobe ao andar para a direita?"}
        curvas={[{ f: (x) => 3 * x + 2, cor: COR.tomate, oculta: true }]}
        pontos={[
          { x: 1, y: 5, rotulo: "(1, 5)", cor: COR.caneta, dx: 10, dy: 18 },
          { x: 3, y: 11, rotulo: "(3, 11)", cor: COR.caneta, dx: 10, dy: 18 },
        ]}
      />
    ),
    // 2 · dois planos
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 300]}
        yr={[0, 100]}
        dx={50}
        dy={20}
        tituloX="minutos"
        tituloY="R$"
        rotulo="Duas retas de custo dos planos A e B que se cruzam em 200 minutos"
        legenda="O plano B começa mais barato, mas sobe mais rápido. No cruzamento os dois custam o mesmo."
        curvas={[
          { f: (x) => 50 + 0.1 * x, cor: COR.tomate, rotulo: "plano A", rx: 270 },
          { f: (x) => 20 + 0.25 * x, cor: COR.caneta, rotulo: "plano B", rx: 150 },
        ]}
        pontos={[{ x: 200, y: 70, oculto: true, rotulo: "200 min", cor: COR.mostarda, ancora: "end", dx: -10, dy: -10, guias: true }]}
      />
    ),
    // 3 · carro que desvaloriza
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 10]}
        yr={[0, 70]}
        dx={1}
        dy={10}
        tituloX="anos"
        tituloY="valor (mil R$)"
        rotulo="Reta descendente do valor do carro: 60 mil hoje e 42 mil daqui a 3 anos"
        legenda="O valor cai sempre o mesmo tanto por ano: de 60 para 42 em 3 anos são 18 mil, ou seja, 6 mil por ano."
        curvas={[{ f: (x) => 60 - 6 * x, cor: COR.tomate }]}
        pontos={[
          { x: 0, y: 60, rotulo: "hoje: 60", cor: COR.caneta, dx: 10, dy: -10 },
          { x: 3, y: 42, rotulo: "3 anos: 42", cor: COR.caneta, dx: 10, dy: -10 },
          { x: 6, y: 24, oculto: true, rotulo: "24 mil", cor: COR.mostarda, dx: 10, dy: -10, guias: true },
        ]}
      />
    ),
  ],

  "funcao-quadratica": [
    // 0 · vértice de x² − 6x + 5
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 7]}
        yr={[-5, 10]}
        dx={1}
        dy={5}
        rotulo="Parábola voltada para cima, com raízes em 1 e 5; o ponto mais baixo fica no meio delas"
        legenda="O vértice fica exatamente no meio entre as raízes (1 e 5), e por isso x = 3."
        curvas={[{ f: (x) => x * x - 6 * x + 5, cor: COR.tomate }]}
        pontos={[
          { x: 1, y: 0, cor: COR.suave, r: 4.5 },
          { x: 5, y: 0, cor: COR.suave, r: 4.5 },
          { x: 3, y: -4, oculto: true, rotulo: "vértice (3, −4)", cor: COR.mostarda, dx: 0, dy: 22, ancora: "middle" },
        ]}
      />
    ),
    // 1 · bola
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 4.5]}
        yr={[0, 25]}
        dx={0.5}
        dy={5}
        lx={1}
        tituloX="segundos"
        tituloY="altura (m)"
        rotulo="Trajetória da bola: sobe até o ponto mais alto e volta ao chão"
        legenda="A bola sai do chão, sobe, para por um instante lá em cima e cai. O ponto mais alto fica no meio do trajeto."
        curvas={[{ f: (x) => -5 * x * x + 20 * x, cor: COR.tomate }]}
        pontos={[{ x: 2, y: 20, oculto: true, rotulo: "topo: 20 m em 2 s", cor: COR.mostarda, dx: 12, dy: -6, guias: true }]}
      />
    ),
    // 2 · lucro
    (r) => (
      <GraficoXY
        r={r}
        xr={[5, 35]}
        yr={[-100, 120]}
        dx={5}
        dy={20}
        ly={40}
        tituloX="centenas de unidades"
        tituloY="lucro (mil R$)"
        rotulo="Parábola do lucro, positiva entre 10 e 30 centenas de unidades"
        legenda="O lucro é zero em 10 e em 30 e positivo no meio. O topo fica exatamente no meio dessas duas raízes."
        curvas={[{ f: (x) => -x * x + 40 * x - 300, cor: COR.tomate }]}
        pontos={[
          { x: 10, y: 0, cor: COR.suave, r: 4.5 },
          { x: 30, y: 0, cor: COR.suave, r: 4.5 },
          { x: 20, y: 100, oculto: true, rotulo: "máximo: 100", cor: COR.mostarda, dx: 0, dy: -12, ancora: "middle" },
        ]}
      />
    ),
    // 3 · cercado com muro
    (r) => (
      <Figura w={520} h={226} rotulo="Cercado retangular encostado em um muro: duas laterais de tamanho x e um lado paralelo ao muro de tamanho y" legenda={r ? "x = 25 e y = 100 − 2·25 = 50. Área = 25 × 50 = 1.250 m²." : "Só três lados precisam de cerca: 2x + y = 100. A área é x · y."}>
        <line x1={100} y1={34} x2={420} y2={34} stroke={COR.tinta} strokeWidth={6} />
        {Array.from({ length: 17 }, (_, i) => (
          <line key={i} x1={104 + i * 19} y1={30} x2={96 + i * 19} y2={20} stroke={COR.tinta} strokeWidth={1.4} />
        ))}
        <Rotulo x={260} y={16} ancora="middle" tam={12}>muro (não gasta cerca)</Rotulo>
        <rect x={130} y={34} width={260} height={130} fill={COR.folhaClaro} fillOpacity={0.55} stroke="none" />
        <path d="M130,34 L130,164 L390,164 L390,34" fill="none" stroke={COR.tomate} strokeWidth={3.2} strokeLinejoin="round" />
        <Rotulo x={260} y={104} ancora="middle" tam={15} cor={COR.folha}>{r ? "área = 1.250 m²" : "área = ?"}</Rotulo>
        <Cota x1={130} y1={164} x2={130} y2={34} txt={r ? "25 m" : "x"} lado={-1} d={14} />
        <Cota x1={390} y1={164} x2={390} y2={34} txt={r ? "25 m" : "x"} lado={1} d={14} />
        <Cota x1={130} y1={164} x2={390} y2={164} txt={r ? "50 m" : "y = 100 − 2x"} lado={1} d={14} />
      </Figura>
    ),
  ],

  "funcao-exponencial": [
    // 0 · 2^(x+1) = 32
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 6]}
        yr={[0, 40]}
        dx={1}
        dy={8}
        rotulo="Curva de 2 elevado a x mais 1, cruzando a linha horizontal do valor 32"
        legenda="Queremos o x em que a curva chega à altura 32."
        curvas={[
          { f: (x) => Math.pow(2, x + 1), cor: COR.tomate },
          { f: () => 32, cor: COR.suave, tracejado: "6 5" },
        ]}
        pontos={[{ x: 4, y: 32, oculto: true, rotulo: "x = 4", cor: COR.mostarda, ancora: "end", dx: -10, dy: -10, guias: true }]}
      />
    ),
    // 1 · bactérias
    (r) => (
      <Barras
        r={r}
        max={36000}
        w={560}
        rotulo="Barras da população de bactérias hora a hora, dobrando a cada hora"
        legenda="Toda hora o total dobra: cada barra é o dobro da anterior."
        dados={[0, 1, 2, 3, 4, 5, 6].map((h) => ({
          rotulo: `${h} h`,
          valor: 500 * 2 ** h,
          texto: String(500 * 2 ** h).replace(/\B(?=(\d{3})+(?!\d))/g, "."),
          cor: COR.tomate,
          oculto: h === 6,
        }))}
      />
    ),
    // 2 · meia-vida
    (r) => (
      <Barras
        r={r}
        max={92}
        rotulo="Barras da massa da amostra: 80, 40, 20 e a massa final depois de 24 anos"
        legenda="A cada 8 anos (uma meia-vida) a massa cai pela metade."
        dados={[
          { rotulo: "hoje", valor: 80, texto: "80 g", cor: COR.caneta },
          { rotulo: "8 anos", valor: 40, texto: "40 g", cor: COR.caneta },
          { rotulo: "16 anos", valor: 20, texto: "20 g", cor: COR.caneta },
          { rotulo: "24 anos", valor: 10, texto: "10 g", cor: COR.caneta, oculto: true },
        ]}
      />
    ),
    // 3 · população +10% ao ano
    (r) => (
      <Barras
        r={r}
        max={140000}
        rotulo="Barras da população: 100 mil hoje, 110 mil em um ano e a população daqui a 2 anos; a parte cinza é o que já existia"
        legenda="Todo ano são 10% sobre a população do ano anterior, que já cresceu."
        dados={[
          { rotulo: "hoje", valor: 100000, texto: "100.000", cor: COR.fraco },
          { rotulo: "1 ano", valor: 110000, texto: "110.000", base: 100000, cor: COR.tomate },
          { rotulo: "2 anos", valor: 121000, texto: "121.000", base: 110000, cor: COR.tomate, oculto: true },
        ]}
      />
    ),
  ],

  logaritmo: [
    // 0 · log2 32
    (r) => {
      const v = [1, 2, 4, 8, 16, 32];
      return (
        <Figura w={520} h={150} rotulo="Cadeia de caixas que começa em 1 e dobra até chegar em 32" legenda="O logaritmo conta quantas vezes se multiplica pela base até chegar no número.">
          {v.map((n, i) => (
            <g key={i}>
              <rect x={14 + i * 84} y={40} width={56} height={40} fill={i === 5 ? COR.mostardaClaro : COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.5} />
              <Rotulo x={42 + i * 84} y={66} ancora="middle" tam={15}>{String(n)}</Rotulo>
              {i < 5 && <Seta x1={72 + i * 84} y1={60} x2={96 + i * 84} y2={60} />}
              {i < 5 && <Rotulo x={84 + i * 84} y={52} ancora="middle" tam={11} cor={COR.tomate}>×2</Rotulo>}
            </g>
          ))}
          <Rotulo x={260} y={122} ancora="middle" tam={14} cor={COR.caneta}>{r ? "5 vezes ×2  →  log₂ 32 = 5" : "quantas vezes ×2 até chegar em 32?"}</Rotulo>
        </Figura>
      );
    },
    null,
    // 2 · capital dobra com 10% ao ano
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 10]}
        yr={[0, 2.6]}
        dx={1}
        dy={0.5}
        tituloX="anos"
        tituloY="capital (× o valor inicial)"
        rotulo="Curva do capital crescendo 10 por cento ao ano e a linha do dobro do valor inicial"
        legenda="O capital começa em 1 e cresce 10% ao ano. Queremos o ano em que a curva encontra a altura 2."
        curvas={[
          { f: (x) => Math.pow(1.1, x), cor: COR.tomate },
          { f: () => 2, cor: COR.suave, tracejado: "6 5" },
        ]}
        pontos={[{ x: 7.5, y: 2, oculto: true, rotulo: "≈ 7,5 anos", cor: COR.mostarda, ancora: "end", dx: -10, dy: -10, guias: true }]}
      />
    ),
    // 3 · terremotos
    (r) => (
      <Barras
        r={r}
        max={120}
        rotulo="Barras da amplitude da onda para magnitudes 5, 6 e 7: cada ponto a mais multiplica por 10"
        legenda="Cada ponto de magnitude multiplica a amplitude por 10. Do 5 para o 7 são dois pontos."
        dados={[
          { rotulo: "magnitude 5", valor: 1, texto: "1 (referência)", cor: COR.caneta },
          { rotulo: "magnitude 6", valor: 10, texto: "10 ×", cor: COR.caneta },
          { rotulo: "magnitude 7", valor: 100, texto: "100 ×", cor: COR.tomate, oculto: true },
        ]}
      />
    ),
  ],

  progressoes: [
    // 0 · PA 7, 10, 13...
    (r) => (
      <Barras
        r={r}
        max={24}
        rotulo="Barras dos primeiros termos da PA: 7, 10, 13, 16 e 19, subindo de 3 em 3"
        legenda={r ? "Do 1º ao 20º termo são 19 passos de 3: 7 + 19 × 3 = 64." : "Cada termo é o anterior mais 3. Quantos passos de 3 existem do 1º ao 20º termo?"}
        dados={[1, 2, 3, 4, 5].map((n) => ({ rotulo: `${n}º`, valor: 7 + 3 * (n - 1), cor: COR.caneta }))}
      />
    ),
    // 1 · soma de 1 a 100 (truque do Gauss)
    (r) => (
      <Figura w={520} h={206} rotulo="Pares de números das pontas de 1 a 100, todos somando 101" legenda={r ? "50 pares de soma 101: 50 × 101 = 5.050." : "Juntando o primeiro com o último, o segundo com o penúltimo… todos os pares dão a mesma soma."}>
        {[
          ["1", "100"],
          ["2", "99"],
          ["3", "98"],
          ["…", "…"],
          ["50", "51"],
        ].map(([a, b], i) => (
          <g key={i}>
            <Rotulo x={150} y={34 + i * 34} ancora="end" tam={15}>{a}</Rotulo>
            <Rotulo x={176} y={34 + i * 34} ancora="middle" tam={15}>+</Rotulo>
            <Rotulo x={200} y={34 + i * 34} ancora="start" tam={15}>{b}</Rotulo>
            <Rotulo x={290} y={34 + i * 34} ancora="start" tam={15} cor={COR.tomate}>{a === "…" ? "…" : "= 101"}</Rotulo>
          </g>
        ))}
        {r && <Rotulo x={400} y={110} ancora="start" tam={14} cor={COR.folha}>50 pares</Rotulo>}
        {r && <Rotulo x={400} y={132} ancora="start" tam={14} cor={COR.folha}>50 × 101</Rotulo>}
      </Figura>
    ),
    // 2 · poupança
    (r) => (
      <Barras
        r={r}
        max={300}
        w={560}
        rotulo="Barras dos depósitos mês a mês, de 50 reais até 270 reais, subindo de 20 em 20"
        legenda={r ? "Total = (50 + 270) × 12 ÷ 2 = R$ 1.920." : "Cada mês deposita-se R$ 20 a mais. O total é a soma de todas as barras."}
        dados={Array.from({ length: 12 }, (_, i) => ({ rotulo: String(i + 1), valor: 50 + 20 * i, texto: String(50 + 20 * i), cor: COR.folha }))}
      />
    ),
    // 3 · bactérias triplicando
    (r) => (
      <Barras
        r={r}
        max={820}
        rotulo="Barras do número de bactérias por dia: 3, 9, 27, 81, 243 e o do sexto dia"
        legenda="Cada dia a quantidade é multiplicada por 3."
        dados={[1, 2, 3, 4, 5, 6].map((d) => ({ rotulo: `dia ${d}`, valor: 3 ** d, cor: COR.tomate, oculto: d === 6 }))}
      />
    ),
  ],
};
