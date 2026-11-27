import type { Topico } from "./types";
import { q, t } from "./helpers";

export const topicosGeometria: Topico[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "angulos-triangulos",
    area: "geometria",
    titulo: "Ângulos, triângulos, polígonos e Pitágoras",
    resumo: "A soma dos ângulos, a relação entre os lados de um triângulo retângulo e como usar isso em escadas, telhados e diagonais.",
    incidencia: "alta",
    competencias: [2],
    cotidiano: {
      titulo: "A escada encostada na parede",
      texto: t`
Uma escada de 5 m está apoiada numa parede, com o pé a 3 m da base. Até que altura ela chega? Sem medir nada: parede, chão e escada formam um triângulo retângulo com hipotenusa 5 e um cateto 3. O outro cateto tem que ser 4.

Pedreiro faz isso todo dia: para conferir se um canto está em "esquadro", marca 3 m numa parede, 4 m na outra e confere se a diagonal dá 5 m.
`,
    },
    secoes: [
      {
        titulo: "Ângulos e retas paralelas",
        corpo: t`
Alguns pares de ângulos sempre têm relação fixa:

- **Complementares** somam 90°; **suplementares** somam 180°.
- **Opostos pelo vértice** (quando duas retas se cruzam) são iguais.
- Duas retas **paralelas** cortadas por uma transversal formam ângulos **correspondentes** iguais e **alternos** iguais; os "do mesmo lado" somam 180°.

Em figura com paralelas, procure o ângulo que você sabe e vá "passando" o valor pelos pares de iguais.
`,
      },
      {
        titulo: "Triângulos",
        corpo: t`
A soma dos ângulos internos é sempre 180°. O **ângulo externo** é igual à soma dos dois internos não vizinhos a ele.

Classificação pelos lados: **equilátero** (3 iguais), **isósceles** (2 iguais, e os ângulos opostos a eles também) e **escaleno** (todos diferentes). Pelos ângulos: acutângulo, retângulo (um de 90°) e obtusângulo (um maior que 90°).

**Condição de existência:** cada lado precisa ser **menor** que a soma dos outros dois (e maior que a diferença).
`,
        formula: t`\hat A+\hat B+\hat C=180^\circ\qquad |b-c|<a<b+c`,
      },
      {
        titulo: "Teorema de Pitágoras",
        corpo: t`
Em todo triângulo **retângulo**, o quadrado da hipotenusa (o lado oposto ao ângulo reto, sempre o maior) é a soma dos quadrados dos catetos.

Ternos que aparecem muito: (3, 4, 5), (5, 12, 13), (8, 15, 17) e seus múltiplos. Na **diagonal de um quadrado** de lado $\ell$: $d=\ell\sqrt{2}$. Na altura de um triângulo equilátero de lado $\ell$: $h=\frac{\ell\sqrt{3}}{2}$.
`,
        formula: t`a^2=b^2+c^2`,
      },
      {
        titulo: "Polígonos",
        corpo: t`
Para um polígono de $n$ lados: a soma dos ângulos internos é $(n-2)\cdot180^\circ$ (porque ele pode ser cortado em $n-2$ triângulos). Se for **regular**, divida por $n$ para ter cada ângulo.

A soma dos ângulos **externos** de qualquer polígono convexo é sempre 360°. O número de diagonais é $\frac{n(n-3)}{2}$.
`,
        formula: t`S_i=(n-2)\cdot180^\circ\qquad d=\frac{n(n-3)}{2}`,
      },
    ],
    armadilhas: [
      t`**Aplicar Pitágoras em triângulo que não é retângulo.** A relação só vale com ângulo de 90°.`,
      t`**Somar os catetos em vez dos quadrados.** $a^2=b^2+c^2$, e não $a=b+c$.`,
      t`**Esquecer a condição de existência.** Três números nem sempre formam um triângulo.`,
      t`**Confundir interno com externo** nos polígonos.`,
    ],
    viz: "triangulos",
    vizLegenda: "Na aba dos ângulos, mexa nos dois e veja o terceiro se ajustar sozinho. Na de Pitágoras, as áreas dos dois quadrados menores sempre somam a do maior.",
    exercicios: [
      q("facil",
        t`Uma escada de 5 m de comprimento está apoiada em uma parede vertical, com o pé a 3 m da base da parede. A altura que a escada atinge na parede é:`,
        ["2 m", "3 m", "4 m", "5 m", "8 m"], 2,
        t`Hipotenusa 5, cateto 3: $h^2=5^2-3^2=25-9=16$, então $h=4$ m.`),
      q("facil",
        t`Os ângulos internos de um triângulo medem $x$, $2x$ e $3x$. O maior deles mede:`,
        ["90°", "60°", "120°", "30°", "100°"], 0,
        t`$x+2x+3x=180^\circ\Rightarrow6x=180^\circ\Rightarrow x=30^\circ$.

Os ângulos são 30°, 60° e 90°. O maior é **90°** (é um triângulo retângulo).`),
      q("medio",
        t`A soma dos ângulos internos de um octógono (8 lados) e a medida de cada ângulo interno do octógono **regular** são, respectivamente:`,
        ["720° e 120°", "900° e 128,6°", "1.080° e 135°", "1.080° e 45°", "1.440° e 144°"], 2,
        t`Soma: $(8-2)\cdot180^\circ=1.080^\circ$.

Cada ângulo: $1.080^\circ\div8=135^\circ$.

(45° é o ângulo externo: $360^\circ\div8$.)`),
      q("dificil",
        t`Dois lados de um triângulo medem 7 cm e 12 cm. Qual dos valores abaixo pode ser a medida do terceiro lado, em cm?`,
        ["4", "5", "19", "20", "15"], 4,
        t`Condição de existência: $12-7<x<12+7$, ou seja, $5<x<19$.

- 4, 5: não passam do limite inferior (com 5 o triângulo "achata").
- 19, 20: não ficam abaixo de 19.
- **15** ✓.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "semelhanca-escala",
    area: "geometria",
    titulo: "Semelhança, Tales e escala",
    resumo: "Figuras de mesma forma e tamanhos diferentes: sombras, maquetes, mapas e como a área e o volume reagem à ampliação.",
    incidencia: "alta",
    competencias: [2, 3],
    cotidiano: {
      titulo: "Medir um prédio com uma sombra",
      texto: t`
Você quer saber a altura de um prédio sem subir nele. Num fim de tarde, você (1,70 m) projeta uma sombra de 2 m e o prédio projeta uma sombra de 40 m. Como o Sol está na mesma inclinação para os dois, os triângulos que se formam têm o **mesmo formato**.

A altura do prédio está para a sua assim como 40 está para 2. Conta: $\frac{1{,}70\cdot40}{2}=34$ m. Sem trena, sem escada.
`,
    },
    secoes: [
      {
        titulo: "Figuras semelhantes",
        corpo: t`
Duas figuras são **semelhantes** quando têm a mesma forma: ângulos correspondentes iguais e lados correspondentes **proporcionais**. A razão entre os lados é a **razão de semelhança** $k$.

Para triângulos, basta uma destas condições: dois ângulos iguais (AA), ou três lados proporcionais. Escreva sempre os lados na **ordem de correspondência** para não trocar o par errado.
`,
        formula: t`\frac{a}{a'}=\frac{b}{b'}=\frac{c}{c'}=k`,
      },
      {
        titulo: "O que acontece com área e volume",
        corpo: t`
Se uma figura é ampliada com razão $k$:

- comprimentos (lados, perímetros, alturas) multiplicam por $k$;
- **áreas** multiplicam por $k^2$;
- **volumes** multiplicam por $k^3$.

Por isso uma pizza com o dobro do diâmetro tem **4 vezes** a área, e um tanque com o dobro de todas as medidas tem **8 vezes** o volume.
`,
        formula: t`\frac{A}{A'}=k^{2}\qquad \frac{V}{V'}=k^{3}`,
      },
      {
        titulo: "Teorema de Tales",
        corpo: t`
Se **retas paralelas** cortam duas transversais, os segmentos formados nelas são proporcionais. É o caso de terrenos com divisas laterais paralelas que dão pra ruas diferentes.

Cuidado para comparar segmentos **correspondentes**: o do meio com o do meio, não o do meio com o da ponta.
`,
        formula: t`\frac{AB}{BC}=\frac{DE}{EF}`,
      },
      {
        titulo: "Escala",
        corpo: t`
**Escala** é a razão entre uma medida no desenho e a medida real, **na mesma unidade**.

Em $1:50$, cada 1 cm do desenho vale 50 cm no real. Para converter: multiplique a medida do desenho pelo denominador e depois passe para a unidade que quiser (m, km). No contrário, divida.
`,
        formula: t`E=\frac{\text{desenho}}{\text{real}}`,
      },
    ],
    armadilhas: [
      t`**Usar $k$ onde era $k^2$ (ou $k^3$).** Se o enunciado fala de área ou capacidade, eleve.`,
      t`**Escala e unidades.** 1:200 não significa "1 cm = 200 m": são 200 cm, ou seja, 2 m.`,
      t`**Casar lados que não correspondem** em semelhança e em Tales.`,
      t`**Pensar que todos os retângulos são semelhantes.** Só são se os lados forem proporcionais.`,
    ],
    viz: "semelhanca",
    vizLegenda: "As duas razões altura ÷ sombra ficam iguais, porque os triângulos são semelhantes. É isso que permite achar a altura da árvore.",
    exercicios: [
      q("facil",
        t`No mesmo instante em que uma pessoa de 1,8 m projeta uma sombra de 1,2 m, um poste projeta uma sombra de 6 m. A altura do poste é:`,
        ["7,2 m", "9 m", "10,8 m", "12 m", "15 m"], 1,
        t`Triângulos semelhantes: $\frac{h}{6}=\frac{1{,}8}{1{,}2}=1{,}5$.

$h=6\cdot1{,}5=9$ m.`),
      q("medio",
        t`A planta de uma casa foi desenhada na escala 1:200. Uma parede mede 4,5 cm na planta. Seu comprimento real é de:`,
        ["0,9 m", "90 m", "22,5 m", "9 m", "900 m"], 3,
        t`$4{,}5\cdot200=900$ cm $=9$ m.`),
      q("medio",
        t`O reservatório de uma maquete construída na escala 1:100 tem 2 cm³ de volume. O volume do reservatório real é de:`,
        ["0,2 m³", "2 m³", "20 m³", "200 m³", "20.000 m³"], 1,
        t`Razão de semelhança linear: $k=100$. Para volume, $k^3=10^6$.

$2\cdot10^6\text{ cm}^3=2\text{ m}^3$ (porque $1\text{ m}^3=10^6\text{ cm}^3$).

Quem multiplica só por 100 chega a 200 cm³ e erra.`),
      q("dificil",
        t`Três lotes têm frentes para a Rua A medindo 20 m, 30 m e 40 m, e as divisas laterais são retas paralelas que chegam à Rua B. Se a frente total dos três lotes na Rua B mede 135 m, a frente do lote do meio na Rua B mede:`,
        ["40,5 m", "50 m", "60 m", "67,5 m", "45 m"], 4,
        t`Tales: as frentes são proporcionais nas duas ruas. O lote do meio é $\frac{30}{90}=\frac{1}{3}$ do total na Rua A, e mantém essa fração na Rua B.

$\frac{1}{3}\cdot135=45$ m.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "areas-perimetros",
    area: "geometria",
    titulo: "Áreas e perímetros de figuras planas",
    resumo: "Quanto de piso, tinta ou cerca comprar: as fórmulas das figuras mais comuns e como cortar figuras complicadas em partes fáceis.",
    incidencia: "alta",
    competencias: [2, 3],
    cotidiano: {
      titulo: "Piso novo na sala",
      texto: t`
Sala de 5 m × 4 m. Cada caixa de porcelanato cobre 2 m². Quantas caixas? Área $=20$ m², então 10 caixas... **se não houver perda**. Na prática se compra 10% a mais pra cortes e quebra: 22 m², ou 11 caixas.

Perímetro é o que se usa pra rodapé e cerca. Área é o que se usa pra piso, tinta e grama. Saber qual das duas a pergunta quer evita metade dos erros.
`,
    },
    secoes: [
      {
        titulo: "Perímetro e área: não são a mesma coisa",
        corpo: t`
**Perímetro** é o comprimento do contorno (soma dos lados), medido em m, cm. **Área** é a superfície que a figura cobre, medida em m², cm².

Duas figuras podem ter o mesmo perímetro e áreas bem diferentes, e vice-versa.
`,
      },
      {
        titulo: "Quadriláteros",
        corpo: t`
- **Retângulo:** base × altura. **Quadrado:** lado².
- **Paralelogramo:** base × altura (a altura é perpendicular à base, **não** é o lado inclinado).
- **Losango:** produto das diagonais dividido por 2.
- **Trapézio:** média das bases vezes a altura.
`,
        formula: t`A_{ret}=b\cdot h\quad A_{los}=\frac{D\cdot d}{2}\quad A_{trap}=\frac{(B+b)\cdot h}{2}`,
      },
      {
        titulo: "Triângulos",
        corpo: t`
A área é metade de base vezes altura. Também dá pra usar dois lados e o ângulo entre eles: $\frac{1}{2}\,a\,b\,\text{sen}\,\theta$, que é como a trigonometria entra nas áreas.

Para o triângulo **equilátero** de lado $\ell$: $A=\frac{\ell^2\sqrt{3}}{4}$. Um **hexágono regular** é feito de 6 triângulos equiláteros, então sua área é $6\cdot\frac{\ell^2\sqrt{3}}{4}$.
`,
        formula: t`A_{tri}=\frac{b\cdot h}{2}\qquad A_{eq}=\frac{\ell^{2}\sqrt{3}}{4}`,
      },
      {
        titulo: "Figuras compostas",
        corpo: t`
Quando a figura é estranha (em L, em U, com buraco), divida em partes conhecidas e **some**, ou complete até uma figura conhecida e **subtraia** a parte que sobra.

Em problemas de compra, converta área em quantidades: nº de peças $=\frac{\text{área a cobrir}}{\text{área de uma peça}}$, arredondando **para cima**.
`,
      },
    ],
    armadilhas: [
      t`**Usar o lado inclinado como altura.** A altura é sempre perpendicular à base.`,
      t`**Esquecer o ÷2** no triângulo, no losango e no trapézio.`,
      t`**Arredondar para baixo** em compras. Se dá 10,2 caixas, são 11.`,
      t`**Misturar unidades.** 50 cm × 2 m: converta antes de multiplicar.`,
    ],
    viz: "areas",
    vizLegenda: "Os quadradinhos são 1 m². Troque de figura e veja como o triângulo cobre exatamente metade do retângulo de mesma base e altura.",
    exercicios: [
      q("facil",
        t`Um trapézio tem bases medindo 10 cm e 6 cm, e altura de 4 cm. Sua área é de:`,
        ["24 cm²", "40 cm²", "64 cm²", "32 cm²", "16 cm²"], 3,
        t`$A=\frac{(10+6)\cdot4}{2}=\frac{64}{2}=32$ cm².`),
      q("medio",
        t`Uma sala retangular de 5 m por 4 m será revestida com porcelanato vendido em caixas que cobrem 2 m² cada. Para cobrir a sala com 10% de sobra para cortes, o número mínimo de caixas é:`,
        ["10", "11", "12", "20", "22"], 1,
        t`Área: $5\cdot4=20$ m². Com 10% a mais: $20\cdot1{,}10=22$ m².

Caixas: $22\div2=11$.`),
      q("medio",
        t`Um losango tem diagonais de 12 cm e 16 cm. O perímetro desse losango é de:`,
        ["28 cm", "40 cm", "56 cm", "96 cm", "20 cm"], 1,
        t`As diagonais se cruzam no meio, formando triângulos retângulos de catetos 6 e 8.

Lado: $\sqrt{6^2+8^2}=\sqrt{100}=10$ cm.

Perímetro: $4\cdot10=40$ cm. (96 cm² é a área.)`),
      q("dificil",
        t`Um canteiro tem o formato de um hexágono regular de lado 4 m. Sua área é de:`,
        [t`$16\sqrt{3}\text{ m}^2$`, t`$48\sqrt{3}\text{ m}^2$`, t`$96\text{ m}^2$`, t`$12\sqrt{3}\text{ m}^2$`, t`$24\sqrt{3}\text{ m}^2$`], 4,
        t`O hexágono regular se divide em 6 triângulos equiláteros de lado 4.

Cada um: $\frac{4^2\sqrt{3}}{4}=4\sqrt{3}$.

Total: $6\cdot4\sqrt{3}=24\sqrt{3}\text{ m}^2$.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "circunferencia",
    area: "geometria",
    titulo: "Circunferência e círculo",
    resumo: "Comprimento, área, arcos e setores: roda de bicicleta, pizza, pista de corrida e calçada em volta da piscina.",
    incidencia: "media",
    competencias: [2, 3],
    cotidiano: {
      titulo: "Quantas voltas até o mercado?",
      texto: t`
Uma roda de bicicleta com 35 cm de raio dá uma volta completa a cada $2\pi\cdot35\approx220$ cm. Se o mercado fica a 1 km, a roda precisa girar mais ou menos 455 vezes.

O ENEM gosta desse tipo de situação: o velocímetro, o odômetro e a pista de corrida são todos comprimentos de circunferência disfarçados.
`,
    },
    secoes: [
      {
        titulo: "Comprimento e área",
        corpo: t`
A **circunferência** é a linha; o **círculo** é a região dentro dela. O raio $r$ é a distância do centro à borda, e o diâmetro é $d=2r$.

O número $\pi\approx3{,}14$ é a razão entre o comprimento e o diâmetro, em qualquer círculo. **Use o valor de $\pi$ que o enunciado mandar**: muitas provas mandam usar 3.
`,
        formula: t`C=2\pi r\qquad A=\pi r^{2}`,
      },
      {
        titulo: "Arco e setor",
        corpo: t`
Uma "fatia" de pizza é um **setor**; a borda dela é um **arco**. Como o ângulo central $\theta$ é uma parte dos 360° do círculo, o arco e o setor ocupam essa mesma parte do comprimento e da área.

Setor de 90° é $\frac{90}{360}=\frac{1}{4}$ do círculo. É uma regra de três disfarçada.
`,
        formula: t`\ell=\frac{\theta}{360^\circ}\cdot2\pi r\qquad A_{set}=\frac{\theta}{360^\circ}\cdot\pi r^{2}`,
      },
      {
        titulo: "Voltas de uma roda",
        corpo: t`
Distância percorrida $=$ número de voltas $\times$ comprimento da circunferência da roda. É assim que se descobre quantas voltas a roda deu, ou qual o diâmetro dela.

Em engrenagens e polias ligadas por correia, **o comprimento de arco percorrido é o mesmo** nas duas.
`,
      },
      {
        titulo: "Coroa circular e figuras compostas",
        corpo: t`
Uma **coroa circular** (um anel) é um círculo grande sem o círculo pequeno do meio: $A=\pi(R^2-r^2)$. É a conta da calçada ao redor de uma piscina redonda.

Para um círculo **inscrito** num quadrado de lado $\ell$, o raio é $\frac{\ell}{2}$. A área "que sobra" nos cantos é a do quadrado menos a do círculo.
`,
        formula: t`A_{coroa}=\pi\,(R^{2}-r^{2})`,
      },
    ],
    armadilhas: [
      t`**Usar o diâmetro no lugar do raio** (ou o contrário), principalmente na área.`,
      t`**Esquecer de seguir o valor de $\pi$** do enunciado. Se manda usar 3, use 3.`,
      t`**Confundir comprimento com área.** $2\pi r$ é uma linha; $\pi r^2$ é uma superfície.`,
      t`**Esquecer da unidade ao final** (cm, m, cm²).`,
    ],
    viz: "circulo",
    vizLegenda: "Arraste o ângulo: a fatia cresce junto com o arco, e a fração do círculo mostra a proporção exata.",
    exercicios: [
      q("facil",
        t`Uma roda de bicicleta tem raio de 35 cm. Adotando $\pi=3{,}14$, a distância percorrida por ela em 100 voltas completas é:`,
        ["109,9 m", "70 m", "219,8 m", "2.198 m", "21,98 m"], 2,
        t`Uma volta: $2\cdot3{,}14\cdot35=219{,}8$ cm.

Cem voltas: $21.980$ cm $=219{,}8$ m.`),
      q("medio",
        t`Uma pizza de 30 cm de diâmetro é dividida em 8 fatias iguais. Adotando $\pi=3$, a área de cada fatia é, aproximadamente:`,
        ["84,4 cm²", "112,5 cm²", "168,8 cm²", "675 cm²", "42,2 cm²"], 0,
        t`Raio: 15 cm. Área da pizza: $3\cdot15^2=675$ cm².

Cada fatia: $675\div8\approx84{,}4$ cm². (675 é a pizza inteira.)`),
      q("medio",
        t`Uma piscina circular com 4 m de raio é cercada por uma calçada de 1 m de largura. Adotando $\pi=3$, a área apenas da calçada é de:`,
        ["18 m²", "27 m²", "54 m²", "81 m²", "75 m²"], 1,
        t`O raio externo é $4+1=5$ m.

$A=\pi(5^2-4^2)=3\cdot(25-16)=3\cdot9=27$ m².

Quem esquece de subtrair a área da piscina e calcula só o círculo de raio 5 chega em $3\cdot25=75$ m².`),
      q("dificil",
        t`Um quadrado de lado 10 cm tem um círculo inscrito (tocando os quatro lados). Adotando $\pi=3{,}14$, a área da região interna ao quadrado e externa ao círculo é de:`,
        ["78,5 cm²", "43 cm²", "36 cm²", "21,5 cm²", "14,3 cm²"], 3,
        t`Raio do círculo: 5 cm. Área do círculo: $3{,}14\cdot25=78{,}5$ cm².

Área do quadrado: 100 cm².

Região pedida: $100-78{,}5=21{,}5$ cm².`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "geometria-espacial",
    area: "geometria",
    titulo: "Geometria espacial: volumes e superfícies",
    resumo: "Prismas, cilindros, pirâmides, cones e esferas: quanto cabe dentro, quanto de material gasta e a ponte entre m³ e litros.",
    incidencia: "alta",
    competencias: [2, 3],
    cotidiano: {
      titulo: "A caixa-d’água da casa",
      texto: t`
Uma caixa-d’água cúbica de 1,5 m de aresta guarda quantos litros? O volume é $1{,}5^3=3{,}375$ m³. Como 1 m³ é 1.000 litros, cabem **3.375 litros**, o bastante para abastecer uma casa por alguns dias.

Latas, copos, tubos, bolas e sorvetes de casquinha são sólidos geométricos. Quem entende a conta consegue comparar qual embalagem "vale mais" sem depender do rótulo.
`,
    },
    secoes: [
      {
        titulo: "Prismas e cilindros: base × altura",
        corpo: t`
Todo sólido que mantém a **mesma base** de cima a baixo (caixa, tubo, prisma triangular) tem volume igual à **área da base vezes a altura**.

Para a caixa (paralelepípedo): $a\cdot b\cdot c$. Para o cilindro, a base é um círculo.
`,
        formula: t`V=A_{base}\cdot h\qquad V_{cil}=\pi r^{2}h`,
      },
      {
        titulo: "Pirâmides e cones: um terço",
        corpo: t`
Quando o sólido **afunila** até uma ponta (pirâmide, cone), o volume é **um terço** do prisma/cilindro de mesma base e altura. Três cones de sorvete cheios enchem exatamente um copo cilíndrico de mesma base e altura.

A **geratriz** do cone (o "lado inclinado") liga a borda da base ao vértice e vem de Pitágoras: $g^2=r^2+h^2$. Ela é usada na área lateral.
`,
        formula: t`V_{pir}=\frac{A_{base}\cdot h}{3}\qquad V_{cone}=\frac{\pi r^{2}h}{3}`,
      },
      {
        titulo: "Esfera",
        corpo: t`
Como é redonda por todos os lados, só precisa do raio. O volume cresce com o **cubo** do raio, e a superfície, com o **quadrado**. Uma bola com o dobro do raio tem 8 vezes o volume e 4 vezes a superfície.
`,
        formula: t`V=\frac{4}{3}\pi r^{3}\qquad A=4\pi r^{2}`,
      },
      {
        titulo: "Áreas, capacidades e troca de recipiente",
        corpo: t`
- **Área de superfície** é a soma das áreas de todas as faces (planificar ajuda). É o que importa para pintar, forrar ou embalar.
- **Capacidade:** $1\text{ m}^3=1.000\text{ L}$; $1\text{ dm}^3=1\text{ L}$; $1\text{ cm}^3=1\text{ mL}$.
- **Troca de recipiente:** se a água (ou chocolate derretido) só muda de forma, o **volume é o mesmo**. Iguale os volumes e resolva.
`,
      },
    ],
    armadilhas: [
      t`**Esquecer o $\frac{1}{3}$** em cone e pirâmide.`,
      t`**Usar o diâmetro como raio.** Principal fonte de erro em cilindro e esfera.`,
      t`**Confundir altura com geratriz** no cone.`,
      t`**Esquecer a conversão para litros.** O volume em m³ precisa ser multiplicado por 1.000.`,
    ],
    viz: "solidos",
    vizLegenda: "Escolha o sólido e mude as medidas. A leitura mostra o volume e a capacidade em litros (se as medidas forem em metros).",
    exercicios: [
      q("facil",
        t`Uma caixa-d'água em forma de cubo tem 1,5 m de aresta. Sua capacidade, em litros, é de:`,
        ["2.250", "3.375", "4.500", "337,5", "33.750"], 1,
        t`$V=1{,}5^3=3{,}375\text{ m}^3=3.375\text{ L}$.`),
      q("facil",
        t`Um cilindro tem raio da base de 5 cm e altura de 12 cm. Adotando $\pi=3$, seu volume é:`,
        ["300 cm³", "450 cm³", "900 cm³", "1.800 cm³", "3.600 cm³"], 2,
        t`$V=\pi r^2h=3\cdot25\cdot12=900$ cm³.`),
      q("medio",
        t`Uma casquinha de sorvete tem o formato de um cone com raio da base de 3 cm e altura de 10 cm. Adotando $\pi=3$, o volume de sorvete que enche a casquinha até a borda é:`,
        ["30 cm³", "45 cm³", "180 cm³", "270 cm³", "90 cm³"], 4,
        t`$V=\frac{\pi r^2h}{3}=\frac{3\cdot9\cdot10}{3}=90$ cm³.

(270 cm³ seria o do cilindro correspondente, sem o ⅓.)`),
      q("dificil",
        t`Uma esfera maciça de chocolate, com 3 cm de raio, será derretida para fazer pequenos cilindros maciços de 1 cm de raio e 4 cm de altura, sem desperdício. O número de cilindros que podem ser feitos é:`,
        ["3", "6", "12", "9", "27"], 3,
        t`Volume da esfera: $\frac{4}{3}\pi\cdot3^3=\frac{4}{3}\pi\cdot27=36\pi$.

Volume de cada cilindro: $\pi\cdot1^2\cdot4=4\pi$.

Quantidade: $\frac{36\pi}{4\pi}=9$ cilindros. (O $\pi$ se cancela, então não precisa saber o valor.)`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "trigonometria-triangulo",
    area: "geometria",
    titulo: "Trigonometria no triângulo retângulo",
    resumo: "Seno, cosseno e tangente para achar alturas e distâncias que não dá pra medir direto: rampas, torres, escadas.",
    incidencia: "media",
    competencias: [2, 3],
    cotidiano: {
      titulo: "A rampa de acessibilidade",
      texto: t`
Uma entrada tem 1 m de desnível e a lei exige rampa suave, com inclinação pequena. Qual deve ser o comprimento da rampa? Se ela formar 5° com o chão, o comprimento é $\frac{1}{\text{sen }5^\circ}\approx11{,}5$ m. Sem trigonometria seria tentativa e erro.

Topógrafos, engenheiros e até quem coloca uma antena no telhado usam a mesma ideia: com **um lado e um ângulo** você descobre todo o resto do triângulo retângulo.
`,
    },
    secoes: [
      {
        titulo: "As três razões",
        corpo: t`
No triângulo retângulo, olhe para um ângulo agudo $\theta$. Os lados têm nomes **em relação a ele**:

- **cateto oposto**: o que fica de frente para $\theta$;
- **cateto adjacente**: o que encosta em $\theta$ (sem ser a hipotenusa);
- **hipotenusa**: o maior, oposto ao ângulo reto.

Um jeito de decorar: **SOH-CAH-TOA** (Seno = Oposto/Hipotenusa, Cosseno = Adjacente/Hipotenusa, Tangente = Oposto/Adjacente).
`,
        formula: t`\text{sen}\,\theta=\frac{\text{oposto}}{\text{hip.}}\quad \cos\theta=\frac{\text{adjacente}}{\text{hip.}}\quad \text{tg}\,\theta=\frac{\text{oposto}}{\text{adjacente}}`,
      },
      {
        titulo: "Ângulos notáveis",
        corpo: t`
Três ângulos aparecem tanto que vale decorar os valores. Se a prova não der a tabela, essas são as contas que se esperam de você.

Observe o padrão: o seno de 30° é igual ao cosseno de 60°, porque ângulos complementares trocam seno e cosseno.
`,
        formula: t`\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ\\ \hline \text{sen} & \tfrac12 & \tfrac{\sqrt2}{2} & \tfrac{\sqrt3}{2}\\ \cos & \tfrac{\sqrt3}{2} & \tfrac{\sqrt2}{2} & \tfrac12\\ \text{tg} & \tfrac{\sqrt3}{3} & 1 & \sqrt3\end{array}`,
      },
      {
        titulo: "Problemas de altura e distância",
        corpo: t`
Passo a passo que quase sempre funciona:

- **Desenhe** o triângulo retângulo e marque o ângulo dado.
- Marque o que você **tem** (um lado) e o que **quer** (outro lado).
- Escolha a razão que usa esses dois lados (oposto e hipotenusa → seno; oposto e adjacente → tangente).
- Resolva a equação.

O **ângulo de elevação** é medido a partir da horizontal, olhando para cima. Se a pessoa que observa tem olhos a 1,5 m do chão, some essa altura no final.
`,
      },
      {
        titulo: "Relações que economizam tempo",
        corpo: t`
Dois fatos úteis: $\text{tg}\,\theta=\frac{\text{sen}\,\theta}{\cos\theta}$, e a **relação fundamental** (que vem de Pitágoras). Se você conhece o seno de um ângulo agudo, acha o cosseno sem precisar do ângulo.
`,
        formula: t`\text{sen}^{2}\theta+\cos^{2}\theta=1`,
      },
    ],
    armadilhas: [
      t`**Trocar oposto com adjacente.** Eles dependem do ângulo escolhido; ao mudar de ângulo, os nomes trocam.`,
      t`**Esquecer a altura do observador** em questões de ângulo de visada.`,
      t`**Aplicar em triângulo sem ângulo reto.** Para isso existem lei dos senos e dos cossenos (menos comum no ENEM).`,
      t`**Usar valor decimal de $\sqrt{3}$ ou $\sqrt{2}$ sem o enunciado dar.**`,
    ],
    viz: "trigTriangulo",
    vizLegenda: "A rampa fica do mesmo tamanho na figura, mas os números mudam. Repare que o seno só depende do ângulo: a razão não muda se você aumentar a rampa.",
    exercicios: [
      q("facil",
        t`Uma rampa de 10 m de comprimento forma um ângulo de 30° com o solo. A altura que ela alcança em relação ao solo é de:`,
        ["5 m", t`$5\sqrt{2}$ m`, t`$5\sqrt{3}$ m`, "10 m", "20 m"], 0,
        t`Altura é o cateto oposto, e o comprimento é a hipotenusa: $\text{sen}\,30^\circ=\frac{h}{10}$.

$h=10\cdot\frac{1}{2}=5$ m.`),
      q("medio",
        t`De um ponto a 20 m da base de uma torre, o ângulo de elevação do topo é de 45°. Desprezando a altura do observador, a altura da torre é de:`,
        ["10 m", t`$10\sqrt{2}$ m`, "20 m", t`$20\sqrt{2}$ m`, "40 m"], 2,
        t`Cateto adjacente = 20 m; queremos o oposto: $\text{tg}\,45^\circ=\frac{h}{20}$.

Como $\text{tg}\,45^\circ=1$, $h=20$ m.`),
      q("medio",
        t`Um observador, com os olhos a 1,5 m do chão, está a 30 m de um prédio e vê o topo sob um ângulo de elevação de 60°. Adotando $\sqrt{3}=1{,}7$, a altura do prédio é de:`,
        ["31,5 m", "51 m", "61,5 m", "52,5 m", "26,5 m"], 3,
        t`A parte acima dos olhos: $\text{tg}\,60^\circ=\frac{x}{30}\Rightarrow x=30\sqrt{3}=30\cdot1{,}7=51$ m.

Somando a altura dos olhos: $51+1{,}5=52{,}5$ m. (51 m esquece o observador.)`),
      q("dificil",
        t`Se $\theta$ é um ângulo agudo e $\text{sen}\,\theta=\frac{3}{5}$, então $\text{tg}\,\theta$ vale:`,
        [t`$\frac{4}{3}$`, t`$\frac{5}{3}$`, t`$\frac{3}{5}$`, t`$\frac{4}{5}$`, t`$\frac{3}{4}$`], 4,
        t`Pela relação fundamental: $\cos^2\theta=1-\frac{9}{25}=\frac{16}{25}$, então $\cos\theta=\frac{4}{5}$ (agudo, positivo).

$\text{tg}\,\theta=\frac{\text{sen}\,\theta}{\cos\theta}=\frac{3/5}{4/5}=\frac{3}{4}$.

Outro jeito: um triângulo 3-4-5, em que oposto = 3 e adjacente = 4.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "trigonometria-ciclo",
    area: "geometria",
    titulo: "Circunferência trigonométrica e funções periódicas",
    resumo: "Radianos, seno e cosseno de qualquer ângulo e as ondas que descrevem marés, roda-gigante e corrente elétrica.",
    incidencia: "baixa",
    competencias: [4, 5],
    cotidiano: {
      titulo: "A roda-gigante e a maré",
      texto: t`
Na roda-gigante, a altura da sua cadeira sobe, atinge o topo, desce, chega ao ponto mais baixo e repete. Se você traçar um gráfico altura × tempo, ele vai desenhar uma onda. A maré do mar, a temperatura ao longo do dia e a corrente da tomada fazem a mesma coisa.

Esses fenômenos **repetitivos** são descritos por seno e cosseno, e o ENEM costuma pedir só duas coisas: o **máximo/mínimo** e o **período** da onda.
`,
    },
    secoes: [
      {
        titulo: "Radianos: outra forma de medir ângulos",
        corpo: t`
Meia volta tem 180° ou $\pi$ radianos. Volta completa: 360° ou $2\pi$ rad. Para converter, use regra de três com essa correspondência.

Ângulos comuns: $30^\circ=\frac{\pi}{6}$, $45^\circ=\frac{\pi}{4}$, $60^\circ=\frac{\pi}{3}$, $90^\circ=\frac{\pi}{2}$, $120^\circ=\frac{2\pi}{3}$.

Além disso, o comprimento de um arco é simplesmente $\ell=r\cdot\theta$ (com $\theta$ em radianos), o que simplifica muita conta.
`,
        formula: t`\theta_{rad}=\frac{\theta^\circ\cdot\pi}{180}\qquad \ell=r\cdot\theta_{rad}`,
      },
      {
        titulo: "A circunferência trigonométrica",
        corpo: t`
É um círculo de raio 1 centrado na origem. Para um ângulo $\theta$ medido a partir do eixo horizontal, o ponto na circunferência tem coordenadas $(\cos\theta,\ \text{sen}\,\theta)$. O **cosseno é o eixo x** e o **seno é o eixo y**.

Sinais por quadrante: no 1º, tudo positivo; no 2º, só o seno; no 3º, só a tangente; no 4º, só o cosseno.

Para reduzir ao 1º quadrante: $\text{sen}(180^\circ-x)=\text{sen}\,x$ e $\cos(180^\circ-x)=-\cos x$. Assim, $\text{sen}\,150^\circ=\text{sen}\,30^\circ=\frac{1}{2}$.
`,
      },
      {
        titulo: "As funções seno e cosseno",
        corpo: t`
Ao "desenrolar" o círculo, saem as ondas. Ambas são **periódicas** (repetem a cada $2\pi$) e têm **imagem** $[-1,\,1]$: nunca passam de 1 nem ficam abaixo de $-1$.

Na forma $f(x)=A+B\,\text{sen}(Cx+D)$:

- $A$ é o "nível médio" (a onda sobe e desce em torno dele);
- $|B|$ é a **amplitude**; o máximo é $A+|B|$ e o mínimo, $A-|B|$;
- o **período** é $\frac{2\pi}{|C|}$.
`,
        formula: t`T=\frac{2\pi}{|C|}\qquad y_{max}=A+|B|\qquad y_{min}=A-|B|`,
      },
      {
        titulo: "Problemas de fenômenos periódicos",
        corpo: t`
Identifique o que cada número da função significa no problema. Na maré $h(t)=2+1{,}5\,\text{sen}\left(\frac{\pi t}{6}\right)$, $2$ m é o nível médio, $1{,}5$ m é a variação para cima e para baixo, e o período é $\frac{2\pi}{\pi/6}=12$ h.

Para saber o valor num instante, só substitua $t$ e lembre dos ângulos notáveis.
`,
      },
    ],
    armadilhas: [
      t`**Calculadora no modo errado.** $\text{sen}\,30$ dá 0,5 em graus e −0,988 em radianos.`,
      t`**Período errado.** É $\frac{2\pi}{|C|}$: dividir por $C$, e não multiplicar.`,
      t`**Esquecer o nível $A$** no máximo e no mínimo.`,
      t`**Sinais nos quadrantes.** Faça o esboço do círculo antes de decidir o sinal.`,
    ],
    viz: "trigCiclo",
    vizLegenda: "O ponto no círculo e o ponto na onda têm o mesmo ângulo. A altura do ponto no círculo é o seno; a distância horizontal ao centro é o cosseno.",
    exercicios: [
      q("facil",
        t`O ângulo de 120° equivale, em radianos, a:`,
        [t`$\frac{\pi}{3}$`, t`$\frac{2\pi}{3}$`, t`$\frac{3\pi}{4}$`, t`$\frac{5\pi}{6}$`, t`$\frac{4\pi}{3}$`], 1,
        t`$\frac{120\cdot\pi}{180}=\frac{2\pi}{3}$.`),
      q("medio",
        t`O valor de $\text{sen}\,150^\circ$ é:`,
        [t`$\frac{\sqrt{3}}{2}$`, t`$-\frac{1}{2}$`, t`$-\frac{\sqrt{3}}{2}$`, t`$\frac{1}{2}$`, "1"], 3,
        t`150° está no 2º quadrante (seno positivo) e $180^\circ-150^\circ=30^\circ$.

$\text{sen}\,150^\circ=\text{sen}\,30^\circ=\frac{1}{2}$.`),
      q("medio",
        t`Os valores máximo e mínimo da função $f(x)=3+2\,\text{sen}(x)$ são, respectivamente:`,
        ["2 e −2", "3 e 1", "5 e 1", "5 e −1", "6 e 0"], 2,
        t`O seno varia de −1 a 1.

Máximo: $3+2\cdot1=5$. Mínimo: $3+2\cdot(-1)=1$.`),
      q("dificil",
        t`A altura da maré em um porto, em metros, é dada por $h(t)=2+1{,}5\,\text{sen}\!\left(\frac{\pi t}{6}\right)$, com $t$ em horas. O período da maré e a altura máxima são, respectivamente:`,
        ["6 h e 3,5 m", "6 h e 2 m", "12 h e 2 m", "12 h e 1,5 m", "12 h e 3,5 m"], 4,
        t`Período: $\frac{2\pi}{\pi/6}=12$ h.

Altura máxima: $2+1{,}5=3{,}5$ m.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "geometria-analitica",
    area: "geometria",
    titulo: "Geometria analítica: ponto, reta e circunferência",
    resumo: "A geometria no plano cartesiano: distância entre pontos, equação da reta, retas paralelas e perpendiculares e a equação do círculo.",
    incidencia: "media",
    competencias: [2, 5],
    cotidiano: {
      titulo: "O mapa do drone",
      texto: t`
Um drone sai do ponto (1, 2) e vai até (7, 10) em linha reta, em um mapa em que cada unidade é 100 m. Qual a distância percorrida? O deslocamento é 6 na horizontal e 8 na vertical, e a diagonal é a hipotenusa: 10 unidades, ou 1 km.

Com um sistema de coordenadas, qualquer problema de posição vira conta: distância, ponto de encontro de duas rotas, se uma torre cobre ou não uma casa. É a fusão da álgebra com a geometria.
`,
    },
    secoes: [
      {
        titulo: "Distância e ponto médio",
        corpo: t`
A distância entre dois pontos é Pitágoras com o deslocamento horizontal e o vertical. O **ponto médio** é a média das coordenadas (o centro do segmento).
`,
        formula: t`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\qquad M=\left(\frac{x_1+x_2}{2},\,\frac{y_1+y_2}{2}\right)`,
      },
      {
        titulo: "Equação da reta",
        corpo: t`
O **coeficiente angular** $m$ mede a inclinação: quanto $y$ muda para cada 1 de $x$. Com um ponto $(x_0,y_0)$ e $m$, a reta é:

Ela pode ser reescrita como $y=mx+n$ (forma reduzida, em que $n$ é onde corta o eixo $y$) ou como $ax+by+c=0$ (forma geral). Retas verticais têm equação $x=k$ e não têm coeficiente angular.
`,
        formula: t`m=\frac{y_2-y_1}{x_2-x_1}\qquad y-y_0=m\,(x-x_0)`,
      },
      {
        titulo: "Paralelas, perpendiculares e interseção",
        corpo: t`
- **Paralelas:** mesmo coeficiente angular, $m_1=m_2$.
- **Perpendiculares:** $m_1\cdot m_2=-1$ (um é o **inverso trocado de sinal** do outro). Se $m=3$, a perpendicular tem $m=-\frac{1}{3}$.
- **Interseção** de duas retas: resolva o sistema formado pelas duas equações.
`,
        formula: t`r\parallel s\iff m_r=m_s\qquad r\perp s\iff m_r\cdot m_s=-1`,
      },
      {
        titulo: "Circunferência e distância de ponto a reta",
        corpo: t`
Uma circunferência é o conjunto dos pontos a uma distância fixa $r$ de um centro $(a,b)$. Por Pitágoras, isso dá a equação reduzida. Um ponto está **dentro** se a distância ao centro é menor que $r$, **sobre** se igual, **fora** se maior.

A distância de um ponto $P(x_0,y_0)$ a uma reta $ax+by+c=0$ é uma fórmula que aparece de vez em quando (ex.: ver se a reta é tangente ao círculo).
`,
        formula: t`(x-a)^2+(y-b)^2=r^2\qquad d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}`,
      },
    ],
    armadilhas: [
      t`**Sinal na equação do círculo.** Centro $(2,-1)$ vira $(x-2)^2+(y+1)^2$, e não $(x+2)^2\ldots$`,
      t`**Perpendicular só trocando sinal** (ou só invertendo). Precisa dos dois: inverte **e** troca o sinal.`,
      t`**Esquecer de elevar o raio ao quadrado** do lado direito.`,
      t`**Trocar a ordem em $m$.** Use $y_2-y_1$ em cima e $x_2-x_1$ embaixo, na mesma ordem.`,
    ],
    viz: "analitica",
    vizLegenda: "Troque entre reta e circunferência. Na reta, o ponto amarelo é o ponto médio. Na circunferência, a equação reduzida se atualiza com o centro e o raio.",
    exercicios: [
      q("facil",
        t`No plano cartesiano, a distância entre os pontos $A(1,\,2)$ e $B(7,\,10)$ é:`,
        ["8", "10", "12", "14", t`$\sqrt{10}$`], 1,
        t`$d=\sqrt{(7-1)^2+(10-2)^2}=\sqrt{36+64}=\sqrt{100}=10$.`),
      q("medio",
        t`A reta que passa pelos pontos $(0,\,1)$ e $(2,\,5)$ tem equação:`,
        [t`$y=\frac{x}{2}+1$`, t`$y=2x+5$`, t`$y=x+1$`, t`$y=5x+1$`, t`$y=2x+1$`], 4,
        t`$m=\frac{5-1}{2-0}=2$. O ponto $(0,1)$ diz que a reta corta o eixo $y$ em 1, então $n=1$.

$y=2x+1$. Teste em $(2,5)$: $2\cdot2+1=5$ ✓.`),
      q("medio",
        t`A reta $r$ tem equação $y=3x-2$. O coeficiente angular de qualquer reta perpendicular a $r$ é:`,
        ["3", "−3", t`$\frac{1}{3}$`, t`$-\frac{1}{3}$`, "2"], 3,
        t`Perpendiculares: $m_1\cdot m_2=-1$. Com $m_1=3$: $m_2=-\frac{1}{3}$.

(−3 só troca o sinal; $\frac{1}{3}$ só inverte. Precisa dos dois.)`),
      q("dificil",
        t`Uma circunferência tem centro em $(2,\,-1)$ e passa pelo ponto $(5,\,3)$. Sua equação é:`,
        [t`$(x+2)^2+(y-1)^2=25$`, t`$(x-2)^2+(y+1)^2=5$`, t`$(x-2)^2+(y+1)^2=25$`, t`$(x-2)^2+(y-1)^2=25$`, t`$(x-5)^2+(y-3)^2=25$`], 2,
        t`O raio é a distância do centro ao ponto: $r^2=(5-2)^2+(3-(-1))^2=9+16=25$.

Equação: $(x-2)^2+(y+1)^2=25$. Note que $y-(-1)=y+1$.`),
    ],
  },
];
