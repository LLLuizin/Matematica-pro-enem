import { COR, Figura, GraficoXY, Rotulo, Seta, Tabela, type Fig } from "./base";

/** Cada lista segue a ordem dos exercícios do tópico; `null` = esse exercício não tem figura. */
export const FIG_ALGEBRA_EXTRA: Record<string, (Fig | null)[]> = {
  "funcao-conceito": [
    // 0 · corrida 5 + 2,5x
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 10]}
        yr={[0, 32]}
        dx={1}
        dy={4}
        tituloX="km"
        tituloY="preço (R$)"
        rotulo="Gráfico do preço da corrida em função da distância"
        legenda="Para achar o preço de 8 km: ande até 8 no eixo horizontal, suba até a reta e leia a altura."
        curvas={[{ f: (x) => 5 + 2.5 * x, cor: COR.tomate }]}
        pontos={[
          { x: 0, y: 5, rotulo: "bandeirada: 5", cor: COR.mostarda, dx: 10, dy: -10 },
          { x: 8, y: 25, oculto: true, rotulo: "R$ 25", cor: COR.caneta, ancora: "end", dx: -10, dy: -10, guias: true },
        ]}
      />
    ),
    // 1 · reservatório
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 10]}
        yr={[0, 1100]}
        dx={1}
        dy={200}
        tituloX="horas"
        tituloY="litros"
        rotulo="Reta descendente do volume do reservatório, de 1000 litros até zero"
        legenda="O reservatório está vazio quando o gráfico encosta no eixo horizontal. Esse ponto é a raiz."
        curvas={[{ f: (x) => 1000 - 125 * x, cor: COR.tomate, de: 0, ate: 8 }]}
        pontos={[
          { x: 0, y: 1000, rotulo: "começa com 1000", cor: COR.caneta, dx: 10, dy: -10 },
          { x: 8, y: 0, oculto: true, rotulo: "vazio: 8 h", cor: COR.mostarda, dx: -4, dy: -14, ancora: "middle" },
        ]}
      />
    ),
    // 2 · imagem da bola
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 4.5]}
        yr={[0, 25]}
        dx={0.5}
        dy={5}
        lx={1}
        tituloX="segundos (domínio)"
        tituloY="altura em m (imagem)"
        rotulo="Trajetória da bola; o tempo vai de 0 a 4 segundos e a altura vai de 0 a 20 metros"
        legenda={r ? "Domínio: o tempo que a bola passa no ar, de 0 a 4 s. Imagem: as alturas por onde ela passa, de 0 a 20 m." : "Domínio é o que entra (tempo). Imagem é o que sai (altura)."}
        curvas={[{ f: (x) => -5 * x * x + 20 * x, cor: COR.tomate, de: 0, ate: 4 }]}
        extra={(p, rr) =>
          rr ? (
            <g>
              <line x1={p.X(0)} x2={p.X(4)} y1={p.Y(0)} y2={p.Y(0)} stroke={COR.caneta} strokeWidth={6} strokeOpacity={0.6} />
              <line x1={p.X(0)} x2={p.X(0)} y1={p.Y(0)} y2={p.Y(20)} stroke={COR.folha} strokeWidth={6} strokeOpacity={0.6} />
              <line x1={p.X(0)} x2={p.X(2)} y1={p.Y(20)} y2={p.Y(20)} stroke={COR.folha} strokeDasharray="4 4" />
            </g>
          ) : null
        }
      />
    ),
    // 3 · composição de funções
    (r) => (
      <Figura w={520} h={226} rotulo="Dois caminhos a partir do número 3: primeiro g depois f, e primeiro f depois g" legenda="Em f(g(3)) começa-se pela função de dentro, g. Em g(f(3)), pela f. A ordem muda o resultado.">
        {[
          { y: 60, a: "g: x²", b: "f: 2x + 1", v1: "9", v2: "19" },
          { y: 150, a: "f: 2x + 1", b: "g: x²", v1: "7", v2: "49" },
        ].map((l, i) => (
          <g key={i}>
            <Rotulo x={34} y={l.y + 5} ancora="middle" tam={17}>3</Rotulo>
            <Seta x1={52} y1={l.y} x2={104} y2={l.y} />
            <rect x={106} y={l.y - 18} width={82} height={36} fill={COR.canetaClaro} stroke={COR.tinta} strokeWidth={1.5} />
            <Rotulo x={147} y={l.y + 5} ancora="middle" tam={13}>{l.a}</Rotulo>
            <Seta x1={190} y1={l.y} x2={226} y2={l.y} />
            <Rotulo x={246} y={l.y + 5} ancora="middle" tam={17} cor={COR.tomate}>{r ? l.v1 : "?"}</Rotulo>
            <Seta x1={266} y1={l.y} x2={304} y2={l.y} />
            <rect x={306} y={l.y - 18} width={92} height={36} fill={COR.mostardaClaro} stroke={COR.tinta} strokeWidth={1.5} />
            <Rotulo x={352} y={l.y + 5} ancora="middle" tam={13}>{l.b}</Rotulo>
            <Seta x1={400} y1={l.y} x2={436} y2={l.y} />
            <Rotulo x={462} y={l.y + 5} ancora="middle" tam={17} cor={COR.tomate}>{r ? l.v2 : "?"}</Rotulo>
          </g>
        ))}
        <Rotulo x={260} y={212} ancora="middle" tam={14} cor={COR.caneta}>{r ? "19 − 49 = −30" : "f(g(3)) − g(f(3)) = ?"}</Rotulo>
      </Figura>
    ),
    // 4 · teste da reta vertical
    (r) => {
      const c1 = { x: 140, y: 110 };
      const c2 = { x: 395, y: 135 };
      const par1: string[] = [];
      for (let y = -2.1; y <= 2.1; y += 0.1) par1.push(`${par1.length ? "L" : "M"}${(c1.x - 55 + 22 * y * y).toFixed(1)},${(c1.y - 38 * y).toFixed(1)}`);
      const par2: string[] = [];
      for (let x = -2.1; x <= 2.1; x += 0.1) par2.push(`${par2.length ? "L" : "M"}${(c2.x + 38 * x).toFixed(1)},${(c2.y - 26 * x * x).toFixed(1)}`);
      const xv1 = c1.x - 55 + 22 * 3;
      const xv2 = c2.x + 38 * 1.3;
      return (
        <Figura w={520} h={226} rotulo="Duas curvas cortadas por uma reta vertical: uma é cruzada em dois pontos e a outra em um ponto" legenda="Passe uma reta vertical pelo gráfico. Se ela cruzar a curva em dois pontos, um mesmo x tem dois y: não é função.">
          <line x1={c1.x - 55} x2={c1.x + 95} y1={c1.y} y2={c1.y} stroke={COR.tinta} />
          <line x1={c1.x - 55} x2={c1.x - 55} y1={c1.y - 95} y2={c1.y + 95} stroke={COR.tinta} />
          <path d={par1.join(" ")} fill="none" stroke={COR.tomate} strokeWidth={2.6} />
          <line x1={xv1} x2={xv1} y1={16} y2={200} stroke={COR.caneta} strokeDasharray="6 5" strokeWidth={1.6} />
          <circle cx={xv1} cy={c1.y - 38 * Math.sqrt(3)} r={5.5} fill={COR.mostarda} stroke={COR.tinta} strokeWidth={1.6} />
          <circle cx={xv1} cy={c1.y + 38 * Math.sqrt(3)} r={5.5} fill={COR.mostarda} stroke={COR.tinta} strokeWidth={1.6} />
          <Rotulo x={c1.x} y={20} ancora="middle" tam={13}>x = y²</Rotulo>
          <line x1={c2.x - 85} x2={c2.x + 85} y1={c2.y} y2={c2.y} stroke={COR.tinta} />
          <line x1={c2.x} x2={c2.x} y1={c2.y - 115} y2={c2.y + 30} stroke={COR.tinta} />
          <path d={par2.join(" ")} fill="none" stroke={COR.tomate} strokeWidth={2.6} />
          <line x1={xv2} x2={xv2} y1={16} y2={200} stroke={COR.caneta} strokeDasharray="6 5" strokeWidth={1.6} />
          <circle cx={xv2} cy={c2.y - 26 * 1.69} r={5.5} fill={COR.folha} stroke={COR.tinta} strokeWidth={1.6} />
          <Rotulo x={c2.x} y={20} ancora="middle" tam={13}>y = x²</Rotulo>
          {r && <Rotulo x={c1.x} y={218} ancora="middle" tam={12.5} cor={COR.tomate}>2 pontos: não é função</Rotulo>}
          {r && <Rotulo x={c2.x} y={218} ancora="middle" tam={12.5} cor={COR.folha}>1 ponto: é função</Rotulo>}
        </Figura>
      );
    },
  ],

  "sistemas-matrizes": [
    // 0 · soma 10, diferença 2
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 12]}
        yr={[-2, 12]}
        dx={2}
        dy={2}
        tituloX="x (o maior)"
        tituloY="y (o menor)"
        rotulo="Duas retas, uma da soma igual a 10 e outra da diferença igual a 2, que se cruzam em um ponto"
        legenda="Cada informação é uma reta. A resposta é o ponto onde as duas retas se encontram."
        curvas={[
          { f: (x) => 10 - x, cor: COR.tomate, rotulo: "x + y = 10", rx: 1.5 },
          { f: (x) => x - 2, cor: COR.caneta, rotulo: "x − y = 2", rx: 10 },
        ]}
        pontos={[{ x: 6, y: 4, oculto: true, rotulo: "x = 6, y = 4", cor: COR.mostarda, dx: 12, dy: -12, guias: true }]}
      />
    ),
    // 1 · padaria
    (r) => (
      <GraficoXY
        r={r}
        xr={[0, 6]}
        yr={[0, 10]}
        dx={1}
        dy={2}
        tituloX="preço do pão (R$)"
        tituloY="preço do suco (R$)"
        rotulo="Duas retas das compras na padaria que se cruzam no preço do pão e do suco"
        legenda="Cada compra é uma reta: todas as combinações de preços que dariam aquele total. Só um par serve para as duas compras."
        curvas={[
          { f: (x) => 9 - 2 * x, cor: COR.tomate, rotulo: "2 pães + 1 suco = 9", rx: 0.9 },
          { f: (x) => (12 - x) / 2, cor: COR.caneta, rotulo: "1 pão + 2 sucos = 12", rx: 4.2 },
        ]}
        pontos={[{ x: 2, y: 5, oculto: true, rotulo: "pão 2, suco 5", cor: COR.mostarda, dx: 12, dy: -12, guias: true }]}
      />
    ),
    // 2 · matrizes: faturamento
    (r) => (
      <Tabela
        cab={["", "Camisetas", "Bonés", "Faturamento"]}
        linhas={[
          ["segunda", "3", "2", r ? "3·20 + 2·15 = 90" : "?"],
          ["terça", "1", "4", r ? "1·20 + 4·15 = 80" : "?"],
          ["preço (R$)", "20", "15", ""],
        ]}
        nota="Cada faturamento é uma linha das quantidades multiplicada pela coluna dos preços."
      />
    ),
    // 3 · sistema possível indeterminado
    (r) => (
      <GraficoXY
        r={r}
        xr={[-1, 5]}
        yr={[-1, 4]}
        dx={1}
        dy={1}
        rotulo="Uma reta fixa, uma reta paralela a ela e, depois de conferir, a reta que coincide com a primeira"
        legenda={r ? "Com k = 12, a segunda equação é a primeira multiplicada por 2: as retas coincidem e há infinitas soluções." : "Se a segunda reta for paralela à primeira, nunca se encontram. Para que valor de k elas ficam uma em cima da outra?"}
        curvas={[
          { f: (x) => (6 - 2 * x) / 3, cor: COR.caneta, rotulo: "2x + 3y = 6", rx: 3.8 },
          { f: (x) => (18 - 4 * x) / 6, cor: COR.fraco, rotulo: "k diferente: paralela", rx: 0.9 },
          { f: (x) => (12 - 4 * x) / 6, cor: COR.tomate, tracejado: "7 6", oculta: true },
        ]}
      />
    ),
    // 4 · determinante e solução única
    () => (
      <GraficoXY
        r
        xr={[-1, 4]}
        yr={[-2, 8]}
        dx={1}
        dy={2}
        rotulo="A reta 3x mais y igual a 5, uma reta paralela a ela e uma reta que a cruza"
        legenda="Com m = 6 a primeira equação fica paralela à segunda (mesma inclinação) e não há solução única. Com qualquer outro m, as retas se cruzam."
        curvas={[
          { f: (x) => 5 - 3 * x, cor: COR.caneta, rotulo: "3x + y = 5", rx: 2.9 },
          { f: (x) => 2 - 3 * x, cor: COR.tomate, rotulo: "m = 6: paralela", rx: 0.2 },
          { f: (x) => (4 - 1 * x) / 2, cor: COR.folha, rotulo: "outro m: cruza", rx: 3.2 },
        ]}
      />
    ),
  ],
};

