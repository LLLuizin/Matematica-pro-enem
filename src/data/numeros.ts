import type { Topico } from "./types";
import { q, t } from "./helpers";

export const topicosNumeros: Topico[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "fracoes",
    area: "numeros",
    titulo: "Frações, decimais e as quatro operações",
    resumo: "A base de tudo: o que uma fração realmente representa e como somar, multiplicar e dividir sem decorar regra solta.",
    incidencia: "alta",
    competencias: [1],
    cotidiano: {
      titulo: "A receita que só cabe no copinho",
      texto: t`
A receita pede **3/4 de xícara** de açúcar, mas a única medida limpa que você tem é a de **1/4**. Quantas vezes você enche? Três. Foi uma conta de fração e você fez de cabeça.

Agora imagine que você vai fazer **metade** da receita. Metade de 3/4 dá 3/8 de xícara, e já não existe um copinho pra isso. É nessa hora que saber operar com frações deixa de ser coisa de escola e vira cozinha, obra, remédio e dinheiro.
`,
    },
    secoes: [
      {
        titulo: "O que é uma fração",
        corpo: t`
Uma fração $\frac{a}{b}$ diz: dividi o inteiro em **$b$ partes iguais** e peguei **$a$** delas. O número de baixo (denominador) dá o nome das partes; o de cima (numerador) conta quantas você pegou.

Duas frações podem ser diferentes por fora e iguais por dentro. $\frac{1}{2}$, $\frac{2}{4}$ e $\frac{50}{100}$ são a mesma quantidade. Para chegar numa equivalente, multiplique ou divida em cima **e** embaixo pelo mesmo número. Dividir os dois pelo maior número possível se chama **simplificar**.
`,
        formula: t`\frac{a}{b}=\frac{a\cdot k}{b\cdot k}\qquad (k\neq 0)`,
      },
      {
        titulo: "Somar e subtrair",
        corpo: t`
Só dá pra somar pedaços do **mesmo tamanho**. Se os denominadores são diferentes, primeiro você troca as frações por equivalentes que tenham denominador igual (o MMC dos dois resolve) e depois soma só os numeradores.

Exemplo: $\frac{1}{4}+\frac{2}{5}$. O MMC de 4 e 5 é 20. Fica $\frac{5}{20}+\frac{8}{20}=\frac{13}{20}$. O denominador **não** é somado: ele só diz o tamanho do pedaço.

Se quiser um atalho que sempre funciona, use a fórmula abaixo (ela nem sempre dá a fração já simplificada).
`,
        formula: t`\frac{a}{b}+\frac{c}{d}=\frac{a\cdot d+b\cdot c}{b\cdot d}`,
      },
      {
        titulo: "Multiplicar e dividir",
        corpo: t`
Multiplicar é o mais fácil: **em cima com em cima, embaixo com embaixo**. E tem um significado bom: "de" na linguagem do dia a dia vira vezes. "Metade **de** 3/4" é $\frac{1}{2}\cdot\frac{3}{4}=\frac{3}{8}$.

Dividir é perguntar "quantas vezes cabe". Quantos copinhos de $\frac{1}{4}$ de litro cabem em 2 litros? São $2\div\frac{1}{4}=8$. A regra prática é **conservar a primeira e multiplicar pelo inverso da segunda**.
`,
        formula: t`\frac{a}{b}\div\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}`,
      },
      {
        titulo: "Fração, decimal e porcentagem são a mesma coisa",
        corpo: t`
$\frac{3}{4}$, $0{,}75$ e $75\%$ são três jeitos de escrever a mesma quantidade. Para ir da fração ao decimal, divida o numerador pelo denominador. Para ir ao percentual, multiplique o decimal por 100.

Quando a divisão nunca termina e repete um bloco (como $0{,}333\ldots$), temos uma **dízima periódica**. Dá pra voltar para fração: chame o número de $x$, multiplique por uma potência de 10 que "empurre" o bloco repetido, e subtraia.

Exemplo: $x=0{,}444\ldots$ então $10x=4{,}444\ldots$ e $10x-x=4$, logo $x=\frac{4}{9}$.
`,
      },
    ],
    armadilhas: [
      t`**Somar em cima e embaixo.** $\frac{1}{2}+\frac{1}{3}$ **não** é $\frac{2}{5}$. A conta certa dá $\frac{5}{6}$.`,
      t`**Achar que denominador maior é fração maior.** $\frac{1}{8}$ é menor que $\frac{1}{5}$: quanto mais partes, menores elas são.`,
      t`**Esquecer de inverter na divisão.** Só a segunda fração vira de cabeça pra baixo.`,
      t`**Fração "de" alguma coisa.** Se o enunciado diz "2/5 **do que sobrou**", a base não é mais o total original.`,
    ],
    viz: "fracoes",
    vizLegenda: "As duas primeiras barras são frações. A de baixo coloca uma depois da outra: é isso que acontece quando você soma. Repare que a soma pode passar de 1 inteiro.",
    exercicios: [
      q("facil",
        t`Uma receita de bolo usa $\frac{3}{4}$ de xícara de açúcar. Para fazer **metade** da receita, quantas xícaras de açúcar serão necessárias?`,
        [t`$\frac{3}{2}$`, t`$\frac{3}{4}$`, t`$\frac{3}{8}$`, t`$\frac{1}{4}$`, t`$\frac{1}{8}$`], 2,
        t`Metade de $\frac{3}{4}$ é $\frac{1}{2}\cdot\frac{3}{4}=\frac{3}{8}$.`),
      q("medio",
        t`Um trabalhador gasta $\frac{1}{4}$ do salário com aluguel e $\frac{2}{5}$ com alimentação. Que fração do salário **sobra**?`,
        [t`$\frac{13}{20}$`, t`$\frac{3}{9}$`, t`$\frac{9}{20}$`, t`$\frac{7}{20}$`, t`$\frac{3}{20}$`], 3,
        t`Gasto total: $\frac{1}{4}+\frac{2}{5}=\frac{5}{20}+\frac{8}{20}=\frac{13}{20}$.

Sobra o que falta pra completar o inteiro: $1-\frac{13}{20}=\frac{7}{20}$. A alternativa $\frac{13}{20}$ é a fração **gasta**, e esse é o erro clássico de responder o que não foi perguntado.`),
      q("medio",
        t`Uma garrafa de 2 litros será usada para encher copos de $\frac{1}{4}$ de litro. Quantos copos ficam cheios?`,
        ["6", "8", "4", "10", "16"], 1,
        t`Quantos $\frac{1}{4}$ cabem em 2? $2\div\frac{1}{4}=2\cdot 4=8$ copos. Confira pensando em litros: 4 copos fazem 1 litro, então 2 litros fazem 8.`),
      q("dificil",
        t`A fração geratriz da dízima periódica $0{,}2777\ldots$ é:`,
        [t`$\frac{3}{11}$`, t`$\frac{7}{25}$`, t`$\frac{25}{99}$`, t`$\frac{14}{45}$`, t`$\frac{5}{18}$`], 4,
        t`Seja $x=0{,}2777\ldots$

$10x=2{,}777\ldots$ e $100x=27{,}777\ldots$

Subtraindo: $100x-10x=27{,}777\ldots-2{,}777\ldots=25$, então $90x=25$ e $x=\frac{25}{90}=\frac{5}{18}$.

Teste: $5\div 18=0{,}2777\ldots$ ✓.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "razao-proporcao",
    area: "numeros",
    titulo: "Razão, proporção e regra de três",
    resumo: "Comparar grandezas, montar a proporção certa e saber quando uma coisa cresce junto e quando ela encolhe.",
    incidencia: "alta",
    competencias: [1, 3, 4],
    cotidiano: {
      titulo: "Qual arroz compensa?",
      texto: t`
No mercado, o pacote de **500 g** custa R$ 3,20 e o de **2 kg** custa R$ 11,60. O maior é mais barato? Para saber, você leva os dois para o **mesmo tamanho**: o pacote pequeno custa R$ 6,40 por quilo, o grande R$ 5,80. Compensa o grande.

Isso é razão e proporção: comparar quantidades dividindo uma pela outra. Toda vez que você pensa "se eu duplicar isso, aquilo duplica?", está montando uma regra de três.
`,
    },
    secoes: [
      {
        titulo: "Razão: uma divisão que compara",
        corpo: t`
A **razão** entre $a$ e $b$ é a divisão $\frac{a}{b}$. Ela aparece com nomes diferentes no cotidiano: velocidade (km por hora), consumo (km por litro), densidade demográfica (pessoas por km²), preço por quilo e **escala** de mapa.

A ordem importa. A razão de 3 para 5 é $\frac{3}{5}$, e a de 5 para 3 é $\frac{5}{3}$.
`,
        formula: t`\text{razão entre } a \text{ e } b = \frac{a}{b}`,
      },
      {
        titulo: "Proporção: duas razões iguais",
        corpo: t`
Quando duas razões são iguais, temos uma **proporção**. A propriedade que resolve quase tudo: o produto dos "extremos" é igual ao produto dos "meios", o famoso multiplicar cruzado.

Se $\frac{3}{4}=\frac{x}{20}$, então $4x=3\cdot 20$, logo $x=15$.
`,
        formula: t`\frac{a}{b}=\frac{c}{d}\iff a\cdot d=b\cdot c`,
      },
      {
        titulo: "Regra de três simples: direta e inversa",
        corpo: t`
O truque é descobrir a **relação** entre as duas grandezas antes de montar a conta.

- **Direta:** se uma dobra, a outra dobra. Mais quilômetros, mais combustível. Monta-se a proporção "reta".
- **Inversa:** se uma dobra, a outra cai pela metade. Mais pedreiros, menos dias. Aqui você **inverte** uma das razões (ou multiplica em linha: pedreiros × dias é constante).

Pergunte sempre: "se eu aumentar uma, a outra aumenta ou diminui?". Só depois escreva os números.
`,
      },
      {
        titulo: "Regra de três composta",
        corpo: t`
Quando há três ou mais grandezas. O método seguro:

- Coloque numa tabela as grandezas e destaque a que tem o $x$.
- Compare **cada uma separadamente** com a do $x$ (as outras fixas): direta ou inversa?
- Monte o produto das razões, invertendo as que são inversas.

Exemplo mental: se mais operários e mais horas por dia diminuem o número de dias, ambas são inversas em relação aos dias. Mais muro para construir aumenta os dias, é direta.
`,
      },
    ],
    armadilhas: [
      t`**Misturar unidades.** 2 kg com 500 g, 1 hora com 30 minutos: converta antes de montar a proporção.`,
      t`**Trocar direta por inversa.** "Mais máquinas, menos tempo" é inversa. Quem esquece isso erra metade das questões do tema.`,
      t`**Na composta, comparar duas grandezas ao mesmo tempo.** Compare sempre uma de cada vez com a que tem o $x$.`,
      t`**Escala sem converter.** Em 1:250.000, 1 cm no mapa são 250.000 cm no chão, e só depois você passa para km.`,
    ],
    viz: "proporcao",
    vizLegenda: "Na relação direta o gráfico é uma reta que sai do zero. Na inversa é uma curva, e o produto pedreiros × dias nunca muda.",
    exercicios: [
      q("facil",
        t`Um carro percorre 180 km consumindo 15 litros de combustível. Mantendo o mesmo consumo, quantos litros ele gastará em uma viagem de 420 km?`,
        ["30", "32", "38", "35", "40"], 3,
        t`Grandezas diretamente proporcionais:

$\frac{180}{15}=\frac{420}{x}\Rightarrow 180x=6300\Rightarrow x=35$ litros.

Outro jeito: o carro faz 12 km por litro, e $420\div12=35$.`),
      q("medio",
        t`Cinco máquinas iguais enchem um tanque em 12 horas. Com 8 dessas máquinas, em quanto tempo o mesmo tanque ficará cheio?`,
        ["7 h", "7 h 30 min", "8 h", "19 h 12 min", "9 h"], 1,
        t`Mais máquinas, menos tempo: relação **inversa**. O produto máquinas × horas é constante:

$5\cdot12=8\cdot x\Rightarrow x=\frac{60}{8}=7{,}5$ horas, ou seja, 7 h 30 min.

A alternativa 19 h 12 min vem de tratar como direta ($12\cdot 8\div5$).`),
      q("dificil",
        t`Dez operários, trabalhando 8 horas por dia, constroem 200 m de muro em 15 dias. Em quantos dias 12 operários, trabalhando 5 horas por dia, constroem 100 m de muro do mesmo tipo?`,
        ["6", "8", "10", "12", "15"], 2,
        t`Compare cada grandeza com os **dias**:

- Operários (10 → 12): mais gente, menos dias. **Inversa.**
- Horas por dia (8 → 5): menos horas, mais dias. **Inversa.**
- Muro (200 → 100): menos muro, menos dias. **Direta.**

$x=15\cdot\frac{10}{12}\cdot\frac{8}{5}\cdot\frac{100}{200}=15\cdot\frac{5}{6}\cdot\frac{8}{5}\cdot\frac{1}{2}=15\cdot\frac{2}{3}=10$ dias.`),
      q("medio",
        t`Em um mapa, a escala é 1:250.000. A distância entre duas cidades, medida no mapa, é de 6,4 cm. Qual é a distância real entre elas?`,
        ["1,6 km", "16 km", "160 km", "25 km", "4 km"], 1,
        t`Cada 1 cm do mapa vale 250.000 cm reais.

$6{,}4\cdot250.000=1.600.000$ cm.

Como 1 km = 100.000 cm, são $1.600.000\div100.000=16$ km.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "porcentagem",
    area: "numeros",
    titulo: "Porcentagem",
    resumo: "Descontos, aumentos, variações seguidas e a diferença entre “por cento” e “pontos percentuais”.",
    incidencia: "alta",
    competencias: [1, 3, 5],
    cotidiano: {
      titulo: "A liquidação que não é 40%",
      texto: t`
A loja anuncia: "**20% de desconto** e, no caixa, **mais 20%** com o cupom". Parece 40%, mas não é. Um tênis de R$ 200 vai para R$ 160 no primeiro desconto, e o segundo desconto incide sobre esses R$ 160 (e não sobre os R$ 200). Resultado: R$ 128, ou seja, **36%** de desconto no total.

Entender porcentagem é, no fundo, saber **sobre o quê** a porcentagem está sendo calculada.
`,
    },
    secoes: [
      {
        titulo: "O que é “por cento”",
        corpo: t`
**Por cento** quer dizer "por cada cem". $25\%$ é a mesma coisa que $\frac{25}{100}=0{,}25=\frac{1}{4}$.

Para calcular uma porcentagem de um valor, multiplique pelo decimal. $15\%$ de R$ 80 é $0{,}15\cdot 80=12$. A palavra "de" aqui também é vezes.
`,
        formula: t`p\%\text{ de } V = \frac{p}{100}\cdot V`,
      },
      {
        titulo: "Aumentos e descontos com o fator multiplicador",
        corpo: t`
Esse é o atalho que mais poupa tempo na prova. Em vez de calcular o aumento e depois somar, você multiplica uma vez só.

- **Aumento de 15%:** o valor passa a ser 115% do original, então multiplique por **1,15**.
- **Desconto de 20%:** sobram 80%, então multiplique por **0,80**.

Regra: aumento de $i$ vira $1+i$; desconto de $i$ vira $1-i$ (com $i$ em forma decimal).
`,
        formula: t`V_{final}=V_{inicial}\cdot(1\pm i)`,
      },
      {
        titulo: "Variações sucessivas",
        corpo: t`
Quando acontecem duas ou mais variações seguidas, **multiplique os fatores**. Um aumento de 10% seguido de um desconto de 10% dá $1{,}10\cdot0{,}90=0{,}99$: o preço fica **1% menor**, não igual.

Para descobrir a variação total, tire 1 do fator final e passe para porcentagem. Aqui $0{,}99-1=-0{,}01$, ou seja, $-1\%$.
`,
        formula: t`f_{total}=f_1\cdot f_2\cdots f_n`,
      },
      {
        titulo: "Pontos percentuais e porcentagem de porcentagem",
        corpo: t`
Se uma taxa vai de 8% para 10%, ela subiu **2 pontos percentuais** (a diferença simples entre as duas), mas cresceu **25%** em relação ao que era ($\frac{2}{8}=0{,}25$).

Os dois jeitos de falar estão certos, e o ENEM adora perguntar qual é qual.
`,
      },
    ],
    armadilhas: [
      t`**Somar descontos sucessivos.** 20% + 20% não é 40%. Multiplique os fatores.`,
      t`**Base errada.** "Aumento de 25% e depois desconto de 25%" não volta ao preço inicial, porque o desconto incide sobre um valor maior.`,
      t`**Pontos percentuais × porcentagem.** Pergunte: a diferença é entre duas taxas (pontos) ou a variação relativa de uma delas (%)?`,
      t`**Esquecer o que a questão quer.** Às vezes pedem o preço final; às vezes só o desconto em reais.`,
    ],
    viz: "porcentagem",
    vizLegenda: "Troque para “Aumento + desconto” e use valores iguais (por exemplo 20% e 20%). O preço final nunca volta ao original.",
    exercicios: [
      q("facil",
        t`Uma camisa que custava R$ 120,00 está em promoção com 25% de desconto. Qual é o novo preço?`,
        ["R$ 95,00", "R$ 100,00", "R$ 90,00", "R$ 80,00", "R$ 30,00"], 2,
        t`Fator do desconto: $1-0{,}25=0{,}75$.

$120\cdot0{,}75=90$. A camisa passa a custar **R$ 90,00**. (R$ 30,00 é o valor do desconto, não o preço final.)`),
      q("medio",
        t`O preço de um produto sofreu um aumento de 20% e, logo depois, um desconto de 20%. Em relação ao preço original, o preço final ficou:`,
        ["igual ao original", "4% maior", "2% menor", "4% menor", "20% menor"], 3,
        t`Fatores: aumento $1{,}20$ e desconto $0{,}80$.

$1{,}20\cdot0{,}80=0{,}96$. O preço final é 96% do original, ou seja, **4% menor**.`),
      q("medio",
        t`Em uma cidade, a taxa de desemprego passou de 8% para 10%. Esse aumento corresponde a:`,
        ["2 pontos percentuais e 2%", "2 pontos percentuais e 25%", "25 pontos percentuais e 2%", "25 pontos percentuais e 25%", "20 pontos percentuais e 25%"], 1,
        t`A diferença simples é $10-8=2$ **pontos percentuais**.

Em relação à taxa original: $\frac{2}{8}=0{,}25=25\%$.

Resposta: 2 pontos percentuais, o que equivale a um aumento de 25%.`),
      q("dificil",
        t`Um produto de R$ 500,00 recebeu dois descontos sucessivos: primeiro de 10% e depois de $x\%$. Após os dois, passou a custar R$ 387,00. O valor de $x$ é:`,
        ["9", "10", "12", "13", "14"], 4,
        t`Depois do primeiro desconto: $500\cdot0{,}90=450$.

Agora $450\cdot\left(1-\frac{x}{100}\right)=387$, então $1-\frac{x}{100}=\frac{387}{450}=0{,}86$.

Logo $\frac{x}{100}=0{,}14$ e $x=14$.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "juros",
    area: "numeros",
    titulo: "Juros simples e compostos",
    resumo: "Quanto custa (ou rende) o dinheiro no tempo, e por que juros compostos assustam em dívidas e encantam em investimentos.",
    incidencia: "media",
    competencias: [1, 5],
    cotidiano: {
      titulo: "O celular em 12 vezes “sem juros”",
      texto: t`
O mesmo celular: R$ 2.400 à vista ou 12 parcelas de R$ 230. O parcelado é "só" R$ 360 a mais, mas esse dinheiro está sendo cobrado por ter ficado emprestado. Quanto isso dá por mês? É a **taxa de juros**.

Juros são o aluguel do dinheiro: quem usa o dinheiro dos outros paga, e quem empresta recebe. A questão é como esse aluguel é calculado ao longo do tempo.
`,
    },
    secoes: [
      {
        titulo: "Os quatro personagens",
        corpo: t`
- **Capital ($C$):** o dinheiro que começa a operação.
- **Taxa ($i$):** o percentual cobrado por período (ao mês, ao ano). Use sempre em decimal: 3% vira 0,03.
- **Tempo ($t$):** quantos períodos passaram.
- **Montante ($M$):** o que existe no final, capital mais juros.

Regra de ouro: a unidade do tempo precisa ser a mesma da taxa. Taxa ao mês pede tempo em meses.
`,
      },
      {
        titulo: "Juros simples: sempre sobre o capital",
        corpo: t`
Nos juros simples, a cada período o rendimento é calculado só sobre o **capital inicial**. Por isso o montante cresce em **linha reta**: o mesmo valor é somado todo mês.

R$ 2.000 a 3% ao mês durante 5 meses rendem $2000\cdot0{,}03\cdot5=300$. Montante: R$ 2.300.
`,
        formula: t`J=C\cdot i\cdot t\qquad M=C\,(1+i\,t)`,
      },
      {
        titulo: "Juros compostos: juros sobre juros",
        corpo: t`
Nos compostos, os juros de cada período são incorporados ao capital e **passam a render também**. O montante cresce como uma curva que vai ficando mais íngreme: é uma função exponencial.

R$ 1.000 a 10% ao mês, por 2 meses: no 1º mês viram 1.100; no 2º, 10% de 1.100 (e não de 1.000) são 110, e chega em R$ 1.210.
`,
        formula: t`M=C\,(1+i)^{t}`,
      },
      {
        titulo: "O que o ENEM costuma fazer com isso",
        corpo: t`
As questões raramente pedem conta enorme. Costumam entregar uma aproximação ($1{,}05^3\approx1{,}16$, por exemplo) ou valores de logaritmo, e pedir:

- comparar **à vista × a prazo** e descobrir a taxa embutida;
- decidir qual de duas aplicações rende mais;
- achar o tempo para o capital dobrar (aí entra o logaritmo, no tópico dele).

Em dívidas, descontar um pagamento adiantado é fazer a conta no sentido contrário: dividir por $(1+i)^t$.
`,
      },
    ],
    armadilhas: [
      t`**Taxa e tempo em unidades diferentes.** 2% ao mês durante 1 ano são 12 períodos, não 1.`,
      t`**Multiplicar a taxa por 12 nos compostos.** 1% ao mês compostos **não** são 12% ao ano: dão cerca de 12,68%.`,
      t`**Confundir juros e montante.** Leia se a pergunta é "quanto rendeu" ($J$) ou "quanto há no final" ($M$).`,
      t`**Esquecer a entrada.** Em financiamentos, os juros incidem só sobre o que foi financiado (preço menos entrada).`,
    ],
    viz: "juros",
    vizLegenda: "Aumente o tempo e a taxa. A reta azul é a simples; a curva vermelha é a composta. No começo elas quase se encostam, depois se afastam.",
    exercicios: [
      q("facil",
        t`Um capital de R$ 2.000,00 é aplicado a juros simples, à taxa de 3% ao mês, durante 5 meses. Os juros obtidos são de:`,
        ["R$ 100,00", "R$ 150,00", "R$ 300,00", "R$ 310,00", "R$ 2.300,00"], 2,
        t`$J=C\cdot i\cdot t=2000\cdot0{,}03\cdot5=300$.

Os **juros** são R$ 300,00. R$ 2.300,00 seria o montante.`),
      q("facil",
        t`Qual é o montante de R$ 1.000,00 aplicados a juros compostos, a 10% ao mês, durante 2 meses?`,
        ["R$ 1.200,00", "R$ 1.210,00", "R$ 1.220,00", "R$ 1.100,00", "R$ 1.021,00"], 1,
        t`$M=1000\cdot(1{,}10)^2=1000\cdot1{,}21=1210$.

Os R$ 1.200,00 seriam de juros simples (R$ 100 por mês).`),
      q("medio",
        t`Uma dívida de R$ 800,00 cresce a juros compostos de 5% ao mês. Sabendo que $1{,}05^3=1{,}157625$, o valor devido após 3 meses é:`,
        ["R$ 840,00", "R$ 920,00", "R$ 960,00", "R$ 926,10", "R$ 1.157,63"], 3,
        t`$M=800\cdot1{,}157625=926{,}10$.

R$ 920,00 seria quase o resultado dos juros simples ($800\cdot1{,}15=920$). A diferença de R$ 6,10 é o efeito dos "juros sobre juros".`),
      q("dificil",
        t`Um eletrodoméstico custa R$ 1.000,00 à vista. A loja oferece: entrada de R$ 500,00 e uma parcela única de R$ 550,00 paga um mês depois. A taxa mensal de juros cobrada sobre o valor financiado é:`,
        ["5%", "5,5%", "10%", "11%", "55%"], 2,
        t`O valor financiado é o que ficou devendo: $1000-500=500$.

Um mês depois se paga 550, ou seja, R$ 50 de juros sobre R$ 500: $\frac{50}{500}=0{,}10=10\%$ ao mês.

Quem divide 50 por 1000 (e acha 5%) usou a base errada.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "potencias-notacao",
    area: "numeros",
    titulo: "Potências, raízes e notação científica",
    resumo: "As regras de potência que simplificam contas gigantes e a notação científica para números muito grandes ou muito pequenos.",
    incidencia: "media",
    competencias: [1, 3],
    cotidiano: {
      titulo: "Do vírus à Lua",
      texto: t`
Um vírus mede cerca de 0,0000001 m. A distância da Terra à Lua é de aproximadamente 384.000.000 m. Escrever isso com todos os zeros é um convite ao erro.

A notação científica resolve: o vírus é $1\times10^{-7}$ m e a Lua está a $3{,}84\times10^{8}$ m. Cada vez que o expoente sobe 1, o número fica 10 vezes maior. Compare as duas e você vê, de relance, que a distância até a Lua é cerca de $10^{15}$ vezes o tamanho do vírus.
`,
    },
    secoes: [
      {
        titulo: "Potências e suas propriedades",
        corpo: t`
$a^n$ é $a$ multiplicado por ele mesmo $n$ vezes. As propriedades abaixo evitam fazer a conta no braço:

- Mesma base, multiplicando: **soma os expoentes**.
- Mesma base, dividindo: **subtrai os expoentes**.
- Potência de potência: **multiplica os expoentes**.
- Expoente negativo **inverte** a base, ele não deixa o número negativo.
- Qualquer número (diferente de zero) elevado a 0 vale 1.
`,
        formula: t`a^m\cdot a^n=a^{m+n}\quad \frac{a^m}{a^n}=a^{m-n}\quad (a^m)^n=a^{m\cdot n}\quad a^{-n}=\frac{1}{a^n}`,
      },
      {
        titulo: "Raízes",
        corpo: t`
A raiz é a operação inversa: $\sqrt[n]{a}$ é o número que elevado a $n$ dá $a$. Dá pra escrever como potência fracionária, o que ajuda a aplicar as mesmas propriedades.

Para **simplificar** uma raiz, procure dentro dela um quadrado perfeito (ou um cubo perfeito, se for raiz cúbica) e tire ele pra fora: $\sqrt{72}=\sqrt{36\cdot2}=6\sqrt{2}$.

Só dá pra somar raízes **semelhantes**: $3\sqrt{2}+5\sqrt{2}=8\sqrt{2}$, mas $\sqrt{2}+\sqrt{3}$ não se junta.
`,
        formula: t`\sqrt[n]{a}=a^{\frac{1}{n}}\qquad \sqrt{a}\cdot\sqrt{b}=\sqrt{a\cdot b}`,
      },
      {
        titulo: "Notação científica",
        corpo: t`
Todo número positivo pode ser escrito como um número entre 1 (inclusive) e 10 (exclusive) vezes uma potência de 10.

Para escrever 0,000045: a vírgula precisa andar 5 casas para a direita para ficar entre 1 e 10, então $4{,}5\times10^{-5}$. Para 3.200.000, a vírgula anda 6 casas para a esquerda: $3{,}2\times10^{6}$.

Multiplicando: multiplique os números e **some** os expoentes. Dividindo: divida os números e **subtraia** os expoentes. Se o resultado sair fora do intervalo de 1 a 10, ajuste.
`,
        formula: t`N=m\times10^{e}\qquad 1\le m<10`,
      },
      {
        titulo: "Ordem de grandeza",
        corpo: t`
É a potência de 10 mais próxima do número. Escreva em notação científica $m\times10^{e}$: se $m<\sqrt{10}\approx3{,}16$, a ordem de grandeza é $10^{e}$; se $m\ge3{,}16$, é $10^{e+1}$.

Por isso $2{,}5\times10^{4}$ tem ordem de grandeza $10^4$, e $6\times10^{4}$ tem ordem $10^5$.
`,
      },
    ],
    armadilhas: [
      t`**Sinal e parênteses.** $(-3)^2=9$, mas $-3^2=-9$. O sinal só entra na potência se estiver dentro do parêntese.`,
      t`**Distribuir a potência na soma.** $(a+b)^2\neq a^2+b^2$. O certo é $a^2+2ab+b^2$.`,
      t`**Expoente negativo vira número negativo.** $2^{-3}=\frac{1}{8}$, que é positivo.`,
      t`**Somar expoentes de bases diferentes.** A regra só vale com a **mesma** base.`,
    ],
    viz: "potencias",
    vizLegenda: "A régua anda de 10 em 10 vezes por traço. Mude o expoente e veja o seu número atravessar vírus, formiga, gente, montanha e planeta.",
    exercicios: [
      q("facil",
        t`O valor de $2^{5}\cdot2^{-3}$ é:`,
        [t`$\frac{1}{4}$`, "2", "4", "8", "32"], 2,
        t`Mesma base: somam-se os expoentes. $2^{5+(-3)}=2^{2}=4$.`),
      q("facil",
        t`O número 0,000045 escrito em notação científica é:`,
        [t`$4{,}5\times10^{-4}$`, t`$4{,}5\times10^{-5}$`, t`$45\times10^{-6}$`, t`$4{,}5\times10^{5}$`, t`$0{,}45\times10^{-4}$`], 1,
        t`A vírgula precisa andar 5 casas para a direita para o número ficar $4{,}5$ (entre 1 e 10). Andar para a direita significa expoente **negativo**: $4{,}5\times10^{-5}$.

$45\times10^{-6}$ e $0{,}45\times10^{-4}$ têm o valor certo, mas **não** estão em notação científica, porque a parte numérica não está entre 1 e 10.`),
      q("medio",
        t`Um vírus tem $1{,}2\times10^{-7}$ m de comprimento. Quantos desses vírus, enfileirados, precisam ser colocados para formar 1,2 mm ($1{,}2\times10^{-3}$ m)?`,
        [t`$10^{3}$`, t`$10^{5}$`, t`$10^{4}$`, t`$10^{-4}$`, t`$10^{10}$`], 2,
        t`Divide-se o comprimento total pelo de um vírus:

$\frac{1{,}2\times10^{-3}}{1{,}2\times10^{-7}}=10^{-3-(-7)}=10^{4}$ vírus.`),
      q("dificil",
        t`O valor de $\sqrt{72}+\sqrt{18}-\sqrt{8}$ é:`,
        [t`$7\sqrt{2}$`, t`$\sqrt{82}$`, t`$9\sqrt{2}$`, t`$5\sqrt{2}$`, "7"], 0,
        t`Simplifique cada raiz:

- $\sqrt{72}=\sqrt{36\cdot2}=6\sqrt{2}$
- $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt{2}$
- $\sqrt{8}=\sqrt{4\cdot2}=2\sqrt{2}$

Agora as raízes são semelhantes: $(6+3-2)\sqrt{2}=7\sqrt{2}$.

Não se pode juntar $\sqrt{72}+\sqrt{18}$ como $\sqrt{90}$.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "mmc-mdc",
    area: "numeros",
    titulo: "Múltiplos, divisores, MMC e MDC",
    resumo: "Saber quando dois eventos voltam a coincidir (MMC) e como dividir algo em partes iguais, as maiores possíveis (MDC).",
    incidencia: "media",
    competencias: [1],
    cotidiano: {
      titulo: "Dois ônibus no mesmo ponto",
      texto: t`
A linha 1 passa no seu ponto a cada 6 minutos, e a linha 2, a cada 8. Às 8h os dois passaram juntos. Quando passam juntos de novo? Só quando o tempo é múltiplo de 6 **e** de 8 ao mesmo tempo. O primeiro assim é 24 minutos depois.

Agora o contrário: você tem uma tábua de 120 cm e outra de 90 cm e quer cortá-las em pedaços iguais, sem sobra, os **maiores** possíveis. Cada pedaço terá 30 cm. Os dois problemas parecem parentes, mas pedem ferramentas diferentes.
`,
    },
    secoes: [
      {
        titulo: "Múltiplos, divisores e números primos",
        corpo: t`
**Múltiplos** de 6: 6, 12, 18, 24… (é a tabuada de 6, que nunca acaba). **Divisores** de 12: 1, 2, 3, 4, 6, 12 (os números que dividem 12 sem sobra, e eles são em quantidade limitada).

Um número é **primo** se tem apenas dois divisores: 1 e ele mesmo (2, 3, 5, 7, 11…). O 1 não é primo.

Critérios que economizam tempo: divisível por 2 se termina em par; por 3 se a soma dos algarismos é múltipla de 3; por 5 se termina em 0 ou 5; por 9 se a soma dos algarismos é múltipla de 9.
`,
      },
      {
        titulo: "Fatoração e MMC",
        corpo: t`
**Fatorar** é escrever o número como produto de primos: $60=2^2\cdot3\cdot5$.

O **MMC** (mínimo múltiplo comum) é o menor número positivo que é múltiplo de todos. Pelo método da fatoração: pegue **todos** os primos que aparecem, cada um com o **maior** expoente.

Exemplo: $6=2\cdot3$ e $8=2^3$. MMC $=2^3\cdot3=24$.
`,
      },
      {
        titulo: "MDC",
        corpo: t`
O **MDC** (máximo divisor comum) é o maior número que divide todos ao mesmo tempo. Pela fatoração: só os primos **comuns**, cada um com o **menor** expoente.

Exemplo: $120=2^3\cdot3\cdot5$ e $90=2\cdot3^2\cdot5$. Comuns: 2, 3 e 5 com os menores expoentes: MDC $=2\cdot3\cdot5=30$.

Para dois números, vale esta relação (ótima para conferir):
`,
        formula: t`\text{MMC}(a,b)\cdot\text{MDC}(a,b)=a\cdot b`,
      },
      {
        titulo: "Qual dos dois usar?",
        corpo: t`
- Fala em **"de novo juntos"**, "ao mesmo tempo", "a cada…": é **MMC**.
- Fala em **dividir em grupos iguais**, "maior tamanho possível", "sem sobra": é **MDC**.
- Resto constante: se $N$ dividido por vários números deixa sempre o mesmo resto $r$, então $N=\text{MMC}\cdot k+r$.
`,
      },
    ],
    armadilhas: [
      t`**Trocar MMC por MDC.** Leia a pergunta: encontro no futuro é MMC, pedaços iguais é MDC.`,
      t`**Multiplicar os números em vez de tirar o MMC.** 6 × 8 = 48 até é um múltiplo comum, mas não é o menor.`,
      t`**Esquecer o resto.** Em "deixa resto 5", some o resto ao MMC no final.`,
      t`**Achar que 1 é primo.** Não é.`,
    ],
    viz: "mmc",
    vizLegenda: "Mude os intervalos dos dois ônibus. As linhas pontilhadas amarelas são os horários de encontro e sempre ocorrem de MMC em MMC minutos.",
    exercicios: [
      q("facil",
        t`Dois sinais luminosos piscam, um a cada 12 segundos e o outro a cada 18 segundos. Se piscaram juntos em determinado instante, após quantos segundos voltarão a piscar juntos?`,
        ["6", "36", "30", "72", "216"], 1,
        t`Querem-se os instantes múltiplos de 12 e de 18: o **MMC**.

$12=2^2\cdot3$ e $18=2\cdot3^2$, então MMC $=2^2\cdot3^2=36$ segundos.`),
      q("medio",
        t`Uma sala retangular mede 4,2 m por 3 m e será coberta com lajotas quadradas, todas do mesmo tamanho e inteiras (sem cortes). Qual é o maior lado possível de cada lajota?`,
        ["20 cm", "30 cm", "40 cm", "60 cm", "120 cm"], 3,
        t`Passando para centímetros: 420 cm e 300 cm. O lado precisa dividir os dois e ser o maior possível: **MDC**.

$420=2^2\cdot3\cdot5\cdot7$ e $300=2^2\cdot3\cdot5^2$.

MDC $=2^2\cdot3\cdot5=60$ cm.`),
      q("medio",
        t`Em uma escola há 144 alunos no 1º ano e 180 no 2º ano. Eles serão organizados em equipes com o mesmo número de alunos, sem misturar os anos, com o maior número de alunos possível por equipe. O total de equipes formadas será:`,
        ["9", "36", "18", "4", "12"], 0,
        t`Tamanho da equipe = MDC(144, 180).

$144=2^4\cdot3^2$ e $180=2^2\cdot3^2\cdot5$, então MDC $=2^2\cdot3^2=36$.

Equipes: $\frac{144}{36}+\frac{180}{36}=4+5=9$. (36 é o tamanho de cada equipe, não o total delas.)`),
      q("dificil",
        t`Qual é o menor número natural **maior que 10** que, dividido por 6, por 8 e por 10, deixa sempre resto 5?`,
        ["120", "121", "125", "245", "365"], 2,
        t`Se deixa o mesmo resto 5, então $N-5$ é múltiplo de 6, 8 e 10.

MMC(6, 8, 10): $6=2\cdot3$, $8=2^3$, $10=2\cdot5$, então MMC $=2^3\cdot3\cdot5=120$.

O menor múltiplo positivo é 120, e $N=120+5=125$.

Teste: $125=6\cdot20+5$; $125=8\cdot15+5$; $125=10\cdot12+5$ ✓.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "unidades",
    area: "numeros",
    titulo: "Grandezas e unidades de medida",
    resumo: "Converter comprimento, área, volume, tempo, velocidade e energia sem se perder nos zeros.",
    incidencia: "alta",
    competencias: [3],
    cotidiano: {
      titulo: "A conta de luz e a caixa-d'água",
      texto: t`
Sua caixa-d'água tem 1 m³. Quantos litros cabem? **1.000.** Um metro cúbico parece pouco, mas é o volume de um cubo de 1 metro de lado, e dá pra encher mil garrafas de 1 litro.

Na conta de luz o consumo vem em **kWh**: um chuveiro de 5,5 kW ligado por 1 hora gasta 5,5 kWh. O ENEM adora esse tipo de situação, porque mistura unidade, tempo e multiplicação.
`,
    },
    secoes: [
      {
        titulo: "Comprimento, massa e capacidade: degraus de 10",
        corpo: t`
Na escadinha **km, hm, dam, m, dm, cm, mm**, cada degrau é um fator 10. Descendo (para a unidade menor) **multiplica** por 10; subindo (para a maior) **divide** por 10.

Vale a mesma ideia para massa (kg, g, mg…) e capacidade (kL, L, mL…). 1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 L = 1.000 mL, 1 t = 1.000 kg.
`,
      },
      {
        titulo: "Área e volume: degraus de 100 e de 1.000",
        corpo: t`
Área é "comprimento ao quadrado", então cada degrau vale $10^2=100$. Volume é "comprimento ao cubo", então cada degrau vale $10^3=1000$.

- $1\text{ m}^2=10.000\text{ cm}^2$
- $1\text{ m}^3=1.000\text{ dm}^3$
- Ponte entre volume e capacidade: $1\text{ dm}^3=1\text{ L}$, $1\text{ m}^3=1.000\text{ L}$ e $1\text{ cm}^3=1\text{ mL}$.
- Agricultura: $1\text{ hectare}=10.000\text{ m}^2$.
`,
      },
      {
        titulo: "Tempo e velocidade",
        corpo: t`
1 h = 60 min = 3.600 s. Cuidado com horas "decimais": 1,5 h é 1 h 30 min (e não 1 h 50 min), porque 0,5 h é meia hora.

Para passar de km/h para m/s, **divida por 3,6**; de m/s para km/h, multiplique por 3,6. (Vem de $\frac{1000\text{ m}}{3600\text{ s}}$.) Assim, 72 km/h são 20 m/s.
`,
        formula: t`\text{km/h}\xrightarrow{\;\div 3{,}6\;}\text{m/s}`,
      },
      {
        titulo: "Grandezas compostas: energia, consumo, densidade",
        corpo: t`
Muitas unidades são razões ou produtos de outras. Basta lembrar do que são feitas.

- **Energia elétrica** é potência vezes tempo: kW × h = kWh.
- **Densidade**: massa por volume (g/cm³, kg/m³).
- **Consumo** de um carro: km por litro. **Vazão**: litros por minuto.

Em questões de vazão e gotejamento, calcule primeiro quanto escoa por uma unidade de tempo e depois multiplique pelo tempo total, sempre cuidando das unidades.
`,
        formula: t`E=P\cdot t\qquad \text{(kWh = kW}\times\text{h)}`,
      },
    ],
    armadilhas: [
      t`**Usar ×10 em área e volume.** Em $\text{m}^2\to\text{cm}^2$ é ×10.000, não ×100.`,
      t`**Tratar horas decimais como minutos.** 2,25 h = 2 h 15 min.`,
      t`**Esquecer a unidade da pergunta.** A conta pode estar certa e a resposta em m em vez de km.`,
      t`**Misturar W e kW.** 5.500 W = 5,5 kW antes de multiplicar por horas.`,
    ],
    viz: "unidades",
    vizLegenda: "Escolha uma grandeza e uma unidade. A escadinha mostra o mesmo valor escrito em cada unidade. No volume, também aparece a conversão em litros.",
    exercicios: [
      q("facil",
        t`Uma piscina em forma de bloco retangular mede 8 m de comprimento, 5 m de largura e 1,5 m de profundidade. Quantos litros de água cabem nela, estando totalmente cheia?`,
        ["600", "6.000", "60.000", "600.000", "60"], 2,
        t`Volume: $8\cdot5\cdot1{,}5=60\text{ m}^3$.

Como $1\text{ m}^3=1.000\text{ L}$, são **60.000 litros**.`),
      q("facil",
        t`Um carro viaja a 72 km/h. Sua velocidade, em metros por segundo, é de:`,
        ["7,2", "20", "25", "72", "259,2"], 1,
        t`De km/h para m/s divide-se por 3,6: $72\div3{,}6=20$ m/s.

(259,2 vem de multiplicar por 3,6 em vez de dividir.)`),
      q("medio",
        t`Um chuveiro elétrico de 5.500 W é usado durante 40 minutos por dia, ao longo de 30 dias. O consumo de energia nesse período, em kWh, é:`,
        ["11", "55", "165", "110", "220"], 3,
        t`Potência: $5.500\text{ W}=5{,}5\text{ kW}$.

Tempo total: $40\text{ min}\times30=1.200\text{ min}=20\text{ h}$.

Energia: $5{,}5\cdot20=110\text{ kWh}$.`),
      q("dificil",
        t`Uma torneira com defeito pinga 20 gotas por minuto, e cada gota tem 0,05 mL. Mantida assim durante 30 dias, ela desperdiça, aproximadamente:`,
        ["4,32 L", "43,2 L", "432 L", "14,4 L", "1,44 L"], 1,
        t`Minutos em 30 dias: $30\cdot24\cdot60=43.200$.

Gotas: $20\cdot43.200=864.000$.

Volume: $864.000\cdot0{,}05\text{ mL}=43.200\text{ mL}=43{,}2\text{ L}$.`),
    ],
  },
];
