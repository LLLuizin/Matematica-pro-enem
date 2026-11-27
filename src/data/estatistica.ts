import type { Topico } from "./types";
import { q, t } from "./helpers";

export const topicosEstatistica: Topico[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "graficos-tabelas",
    area: "estatistica",
    titulo: "Gráficos e tabelas: ler sem se deixar enganar",
    resumo: "Barras, linhas, setores e tabelas de dupla entrada. O que olhar primeiro, como calcular variações e por que o eixo pode mentir.",
    incidencia: "alta",
    competencias: [6],
    cotidiano: {
      titulo: "A manchete que assusta",
      texto: t`
Um site de notícias publica: **"Acessos disparam!"**. O gráfico mostra uma barra enorme em junho e uma baixinha em janeiro. Só que o eixo vertical começa em 90 mil, não em zero. O crescimento real foi de uns 13%, e o desenho faz parecer que o tráfego quadruplicou.

Quase toda questão de gráfico no ENEM testa isso: você consegue ler **o que está escrito** e não **o que o desenho sugere**? Quem pega o hábito de olhar título, eixos e unidade antes de olhar a forma já resolve metade da prova.
`,
    },
    secoes: [
      {
        titulo: "Antes de olhar a forma, olhe as legendas",
        corpo: t`
Faça sempre esta checagem, nesta ordem: **título** (do que se trata), **eixos** (o que cada um mede e em que unidade), **escala** (de quanto em quanto sobe, e onde começa) e **fonte/período**.

Cada tipo de gráfico serve a um propósito:

- **Barras:** comparar categorias (quantas pessoas escolheram cada opção).
- **Linhas:** acompanhar uma grandeza no tempo (preço do dólar mês a mês).
- **Setores (pizza):** mostrar a parte de cada categoria no **total**. As fatias somam 100%.
- **Histograma:** barras coladas, uma por faixa de valores (idade de 0 a 10, de 10 a 20...).
- **Tabela de dupla entrada:** cruza duas informações, como "sexo × time preferido".
`,
      },
      {
        titulo: "Frequência absoluta e relativa",
        corpo: t`
A **frequência absoluta** é a contagem pura: 90 pessoas vão de ônibus. A **frequência relativa** é essa contagem dividida pelo total, em fração ou porcentagem: 90 de 200 pessoas, ou 45%.

No gráfico de setores, a fatia ocupa uma parte do círculo de 360° proporcional à frequência relativa. Para achar o ângulo de uma fatia, multiplique a frequência relativa por 360°.
`,
        formula: t`\text{frequência relativa}=\frac{\text{frequência absoluta}}{\text{total}}\qquad \text{ângulo}=\text{freq. relativa}\cdot 360^\circ`,
      },
      {
        titulo: "Variação percentual",
        corpo: t`
Para dizer "subiu quantos por cento", compare a **diferença** com o valor **de partida**, nunca com o de chegada.

Se o preço foi de 80 para 100, a diferença é 20 e a base é 80: $\frac{20}{80}=0{,}25$, ou seja, subiu **25%**. Já a queda de 100 para 80 é $\frac{20}{100}=20\%$. Sobe 25%, cai 20% e você volta ao ponto de partida. Por isso aumentos e quedas de porcentagem **não se anulam**.
`,
        formula: t`\text{variação}=\frac{\text{valor final}-\text{valor inicial}}{\text{valor inicial}}`,
      },
      {
        titulo: "Interpolar e extrapolar",
        corpo: t`
Quando a prova pede um valor que não está no gráfico, ela quer uma **estimativa por tendência**.

- **Interpolar:** estimar um valor **entre** dois pontos conhecidos (a população em 2015, sabendo 2010 e 2020).
- **Extrapolar:** estimar um valor **fora** do intervalo conhecido (a população em 2026). É mais arriscado, porque supõe que a tendência continue igual.

Se o enunciado diz "crescimento linear", a variação por ano é constante: calcule a taxa (diferença dividida pelo tempo) e some quanto precisar.
`,
      },
    ],
    armadilhas: [
      t`**Eixo que não começa no zero.** Em gráfico de barras, a altura deve ser proporcional ao valor. Se o eixo está cortado, a comparação visual exagera diferenças.`,
      t`**Confundir pontos percentuais com porcentagem.** Subir de 10% para 15% é aumento de **5 pontos percentuais**, mas de **50%** em relação ao que era.`,
      t`**Calcular a variação em cima do valor novo.** A base é sempre o valor inicial.`,
      t`**Ler o gráfico errado.** Barras empilhadas, duas escalas (uma de cada lado) e unidade em milhares ou milhões enganam quem corre.`,
    ],
    viz: "graficos",
    vizLegenda: "Troque entre eixo no zero e eixo cortado em 90. Os números das barras são exatamente os mesmos nos dois casos. O que muda é a impressão que o desenho passa.",
    exercicios: [
      q("facil",
        t`O número de visitas mensais a um site passou de 92 mil em janeiro para 104 mil em junho. Qual foi, aproximadamente, o crescimento percentual no período?`,
        ["8%", "12%", "13%", "14%", "104%"], 2,
        t`Diferença: $104-92=12$ mil. Base (valor inicial): 92 mil.

$\frac{12}{92}\approx 0{,}13$, ou seja, cerca de **13%**. Dividir por 104 daria 11,5%, que é o erro de usar o valor final como base.`),
      q("medio",
        t`Uma pesquisa com 200 pessoas perguntou como elas vão ao trabalho: 90 de ônibus, 50 de carro, 30 de bicicleta e 30 a pé. Num gráfico de setores, qual deve ser o ângulo do setor "ônibus"?`,
        [t`$90^\circ$`, t`$144^\circ$`, t`$162^\circ$`, t`$180^\circ$`, t`$45^\circ$`], 2,
        t`Frequência relativa do ônibus: $\frac{90}{200}=0{,}45$.

Ângulo: $0{,}45\cdot 360^\circ=162^\circ$.

Confira: $90+50+30+30=200$ e os quatro ângulos somam $162+90+54+54=360^\circ$.`),
      q("medio",
        t`O preço do botijão de gás era R$ 80 em fevereiro, subiu para R$ 100 em março e, em abril, caiu 20% em relação a março. Comparando abril com fevereiro, o preço:`,
        ["ficou 5% menor.", "ficou igual.", "ficou 5% maior.", "ficou 20% maior.", "ficou 25% menor."], 1,
        t`Em abril: $100-20\%\cdot 100=100-20=80$.

Voltou exatamente para R$ 80. Subiu 25% (20 sobre a base de 80) e caiu 20% (20 sobre a base de 100). As duas porcentagens usam bases diferentes e por isso não se cancelam em número, mesmo que o preço volte ao mesmo lugar.`),
      q("dificil",
        t`A população de uma cidade era de 40 mil habitantes em 2010 e de 52 mil em 2020. Supondo que o crescimento continue **linear**, qual será a população estimada em 2026?`,
        ["56,8 mil", "57,6 mil", "58,4 mil", "59,2 mil", "60,0 mil"], 3,
        t`Crescimento por ano: $\frac{52-40}{2020-2010}=1{,}2$ mil habitantes.

De 2020 a 2026 passam 6 anos, ou seja, mais $6\cdot 1{,}2=7{,}2$ mil.

$52+7{,}2=59{,}2$ mil habitantes.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "media-mediana-moda",
    area: "estatistica",
    titulo: "Média, mediana e moda",
    resumo: "Três jeitos de resumir um conjunto de dados num só número, e quando cada um conta a verdade (ou esconde ela).",
    incidencia: "alta",
    competencias: [6, 7],
    cotidiano: {
      titulo: "O salário médio da firma",
      texto: t`
Numa lojinha, oito funcionários ganham entre R$ 1.500 e R$ 2.500 e o dono se paga R$ 9.000. O anúncio diz: **"salário médio de R$ 2.700"**. Está certo na conta, mas os oito funcionários ganham menos que isso, e o valor típico da loja é bem mais baixo.

A média é puxada por valores muito distantes dos outros. Quando isso acontece, a **mediana** (o valor do meio) descreve melhor o que é típico. Saber qual medida usar, e desconfiar de quem escolhe a que convém, é matemática e é também cidadania.
`,
    },
    secoes: [
      {
        titulo: "Média aritmética",
        corpo: t`
É o valor que cada elemento teria se todos fossem **iguais** e o total continuasse o mesmo. Some tudo e divida pela quantidade.

Notas 6, 8, 7, 9 e 10 somam 40. Divididas por 5, dá média 8.

Um truque que cai bastante: **a média multiplicada pela quantidade é o total**. Se 5 números têm média 12, a soma deles é 60. Assim você consegue "descobrir" um valor que falta.
`,
        formula: t`\bar{x}=\frac{x_1+x_2+\cdots+x_n}{n}`,
      },
      {
        titulo: "Média ponderada",
        corpo: t`
Quando os valores têm **pesos** diferentes (uma prova que vale mais que a outra), cada valor é multiplicado pelo seu peso antes de somar, e a divisão é pela **soma dos pesos**, não pela quantidade de valores.

Prova 1 com peso 2 (nota 7) e prova 2 com peso 3 (nota 9): $\frac{2\cdot 7+3\cdot 9}{2+3}=\frac{41}{5}=8{,}2$.
`,
        formula: t`\bar{x}_p=\frac{p_1x_1+p_2x_2+\cdots+p_nx_n}{p_1+p_2+\cdots+p_n}`,
      },
      {
        titulo: "Mediana",
        corpo: t`
Coloque os dados em **ordem crescente** (esse passo não pode ser pulado). A mediana é o que fica no meio.

- Se a quantidade é **ímpar**, é o elemento central. Em 3, 5, 9, 12, 20 a mediana é 9.
- Se é **par**, é a média dos dois centrais. Em 11, 12, 14, 15, 18, 20 os centrais são 14 e 15, e a mediana é 14,5.

Metade dos dados fica abaixo da mediana e metade fica acima.
`,
      },
      {
        titulo: "Moda",
        corpo: t`
É o valor que **mais se repete**. Serve bem para dados que não são números, como o tamanho de camisa mais vendido ou o sabor de sorvete preferido.

Um conjunto pode ter duas modas (bimodal), mais de duas, ou nenhuma, se nada se repete.
`,
      },
      {
        titulo: "Qual usar?",
        corpo: t`
- **Média:** boa quando os dados são parecidos entre si. Usa todos os valores, por isso sofre com valores extremos.
- **Mediana:** resistente a extremos. Ótima para renda, preço de imóvel e tempo de espera.
- **Moda:** quando interessa o mais comum.

Em dados simétricos as três ficam próximas. Quando a média fica bem acima da mediana, há uns poucos valores muito altos puxando ela para cima.
`,
      },
    ],
    armadilhas: [
      t`**Calcular mediana sem ordenar.** O valor do meio da lista como veio não é a mediana.`,
      t`**Dividir pela quantidade na média ponderada.** O denominador é a soma dos pesos.`,
      t`**Mediana com quantidade par.** Esquecer de tirar a média dos dois centrais.`,
      t`**Achar que a moda é o maior valor.** A moda é o que mais aparece, e pode ser o menor.`,
    ],
    viz: "medidas",
    vizLegenda: "Arraste o salário do chefe (a bolinha amarela). A média sobe junto, mas a mediana e a moda ficam exatamente onde estavam.",
    exercicios: [
      q("facil",
        t`As notas de um aluno em cinco provas foram 6, 8, 7, 9 e 10. Qual é a média dessas notas?`,
        ["7", "7,5", "8", "8,5", "9"], 2,
        t`Soma: $6+8+7+9+10=40$. Divide por 5: $40\div 5=8$.`),
      q("medio",
        t`Em um curso, a prova 1 tem peso 2 e a prova 2 tem peso 3. Ana tirou 7 na prova 1 e 9 na prova 2. Qual é a média final dela?`,
        ["7,8", "8,0", "8,2", "8,4", "8,5"], 2,
        t`Média ponderada:

$\frac{2\cdot 7+3\cdot 9}{2+3}=\frac{14+27}{5}=\frac{41}{5}=8{,}2$.

Se você dividiu por 2 (quantidade de provas) em vez de 5 (soma dos pesos), chegaria a 20,5, que nem faz sentido para uma nota.`),
      q("medio",
        t`Os tempos, em minutos, que seis clientes esperaram na fila de um banco foram 12, 15, 11, 20, 14 e 18. Qual é a mediana desses tempos?`,
        ["14", "14,5", "15", "15,5", "16"], 1,
        t`Ordenando: 11, 12, 14, 15, 18, 20.

São 6 valores, então a mediana é a média dos dois centrais (14 e 15): $\frac{14+15}{2}=14{,}5$.`),
      q("dificil",
        t`A média de cinco números é 12. Ao acrescentar um sexto número a esse conjunto, a média passa a ser 13. Qual é o número acrescentado?`,
        ["13", "15", "16", "18", "20"], 3,
        t`Soma dos cinco primeiros: $5\cdot 12=60$.

Soma dos seis: $6\cdot 13=78$.

O número novo é a diferença: $78-60=18$.`),
      q("dificil",
        t`Em uma empresa, sete funcionários recebem R$ 2.000, R$ 2.000, R$ 2.200, R$ 2.500, R$ 2.800, R$ 3.000 e R$ 18.000. Sobre as medidas dos salários, é correto afirmar que:`,
        ["a média e a mediana são iguais.", "a moda é maior que a mediana.", "a mediana é R$ 2.500 e a média passa de R$ 4.000.", "a média é menor que a mediana.", "a mediana é R$ 2.200."], 2,
        t`Os valores já estão em ordem. Com 7 dados, a mediana é o 4º: **R$ 2.500**.

Soma: $2000+2000+2200+2500+2800+3000+18000=32500$. Média: $\frac{32500}{7}\approx 4643$.

A moda é R$ 2.000, menor que a mediana. O salário de R$ 18.000 puxa a média muito para cima, e por isso a média passa de R$ 4.000 enquanto a mediana continua em R$ 2.500.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "desvio-padrao",
    area: "estatistica",
    titulo: "Variância e desvio padrão",
    resumo: "Dois grupos podem ter a mesma média e serem completamente diferentes. O desvio padrão mede o quanto os dados se espalham.",
    incidencia: "media",
    competencias: [7],
    cotidiano: {
      titulo: "Dois ônibus, mesmo tempo médio",
      texto: t`
Duas linhas de ônibus levam, em média, 40 minutos até o seu trabalho. A linha A quase sempre leva entre 38 e 42. A linha B às vezes leva 25, às vezes 60. A média é a mesma, mas só uma delas deixa você planejar a manhã.

O que diferencia as duas é a **dispersão**: o quanto os valores se afastam da média. A medida mais usada para isso é o desvio padrão, e quanto **menor** ele for, mais regular e previsível é o conjunto.
`,
    },
    secoes: [
      {
        titulo: "Desvio: a distância até a média",
        corpo: t`
Primeiro calcule a média. O **desvio** de cada valor é a diferença entre ele e a média. Alguns desvios são positivos e outros negativos, e se você somar todos eles dá sempre zero. Por isso não dá para usá-los assim, crus.
`,
      },
      {
        titulo: "Variância e desvio padrão",
        corpo: t`
A saída é elevar cada desvio ao **quadrado** (o sinal some), somar tudo e tirar a média. Isso é a **variância**. Como ela fica em unidade ao quadrado (reais², minutos²), tiramos a raiz quadrada e voltamos para a unidade original: esse é o **desvio padrão**.

Exemplo com 2, 4, 4, 4, 5, 5, 7, 9. A média é 5. Os quadrados dos desvios são 9, 1, 1, 1, 0, 0, 4 e 16, que somam 32. Variância: $32\div 8=4$. Desvio padrão: $\sqrt{4}=2$.
`,
        formula: t`\sigma^2=\frac{(x_1-\bar{x})^2+\cdots+(x_n-\bar{x})^2}{n}\qquad \sigma=\sqrt{\sigma^2}`,
      },
      {
        titulo: "Como interpretar",
        corpo: t`
- Desvio padrão **baixo**: dados concentrados perto da média (regular, previsível).
- Desvio padrão **alto**: dados espalhados (irregular).
- Desvio padrão **zero**: todos os valores são iguais.

O ENEM quase sempre pede comparação: "qual das máquinas é mais regular?", "qual turma tem notas mais homogêneas?". Resposta: a de menor desvio padrão.
`,
      },
      {
        titulo: "O que acontece se mexermos em todos os dados",
        corpo: t`
Isso cai com frequência e dá para responder sem calcular nada:

- **Somar** a mesma quantidade a todos os valores desloca o conjunto inteiro. A média muda, o espalhamento não: o desvio padrão **continua igual**.
- **Multiplicar** todos os valores por $k$ estica o conjunto. A média e o desvio padrão são multiplicados por $|k|$, e a variância por $k^2$.
`,
        formula: t`\sigma(ax+b)=|a|\cdot\sigma(x)`,
      },
    ],
    armadilhas: [
      t`**Responder a variância quando pedem o desvio padrão** (ou o contrário). Se a variância deu 4, o desvio padrão é 2.`,
      t`**Esquecer de elevar ao quadrado** e tentar somar os desvios crus, que dá zero.`,
      t`**Concluir que "maior desvio é melhor".** Depende do contexto. Para a precisão de uma máquina, menor é melhor.`,
      t`**Achar que somar uma constante muda o desvio padrão.** Não muda. Só a multiplicação muda.`,
    ],
    viz: "dispersao",
    vizLegenda: "O grupo A fica fixo. Aumente o espalhamento do grupo B: a média continua igual e só o desvio padrão cresce. A faixa colorida marca a média mais ou menos um desvio padrão.",
    exercicios: [
      q("facil",
        t`Dois atletas têm o mesmo tempo médio numa prova. O atleta X tem desvio padrão de 0,2 s e o atleta Y, de 0,8 s. Qual das afirmações é correta?`,
        ["Y é mais regular, pois seu desvio padrão é maior.", "X é mais regular, pois seu desvio padrão é menor.", "Os dois são igualmente regulares, pois as médias são iguais.", "Y é mais rápido que X.", "Não é possível comparar sem os tempos individuais."], 1,
        t`Desvio padrão menor significa tempos mais concentrados em torno da média, ou seja, desempenho mais regular. No caso, o atleta X.

Ter a mesma média não diz nada sobre regularidade. É justamente para isso que existe o desvio padrão.`),
      q("medio",
        t`Qual é o desvio padrão do conjunto 2, 4, 4, 4, 5, 5, 7, 9?`,
        ["1", "2", "4", "5", "8"], 1,
        t`Média: $\frac{2+4+4+4+5+5+7+9}{8}=\frac{40}{8}=5$.

Quadrados dos desvios: $9,\ 1,\ 1,\ 1,\ 0,\ 0,\ 4,\ 16$, que somam 32.

Variância: $\frac{32}{8}=4$. Desvio padrão: $\sqrt{4}=2$.

A alternativa 4 é a variância, o erro de parar uma etapa antes.`),
      q("medio",
        t`Numa empresa, todos os funcionários receberam um aumento fixo de R$ 200 no salário. Em relação aos salários antes do aumento, o que ocorreu com a média e com o desvio padrão dos salários?`,
        ["Os dois aumentaram R$ 200.", "A média aumentou R$ 200 e o desvio padrão não mudou.", "A média não mudou e o desvio padrão aumentou R$ 200.", "Os dois ficaram iguais.", "A média aumentou R$ 200 e o desvio padrão dobrou."], 1,
        t`Somar a mesma quantia a todos desloca o conjunto para a direita, sem alterar as distâncias entre os valores. A média sobe R$ 200, mas o espalhamento é idêntico, então o desvio padrão **não muda**.`),
      q("dificil",
        t`Um conjunto de dados tem desvio padrão igual a 3. Cada valor do conjunto é multiplicado por 2 e, em seguida, somado a 5. O desvio padrão do novo conjunto é:`,
        ["3", "6", "8", "11", "12"], 1,
        t`Somar 5 não altera o desvio padrão. Multiplicar por 2 multiplica por $|2|=2$.

$\sigma_{novo}=2\cdot 3=6$.

(A variância, por sua vez, vai de 9 para 36, porque é multiplicada por $2^2=4$.)`),
      q("dificil",
        t`Considere os conjuntos A = {4, 5, 6} e B = {1, 5, 9}. Ambos têm média 5. Quantas vezes o desvio padrão de B é maior que o de A?`,
        ["2 vezes", "4 vezes", "8 vezes", "16 vezes", "A razão não pode ser calculada"], 1,
        t`Conjunto A: desvios $-1,\ 0,\ 1$. Variância: $\frac{1+0+1}{3}=\frac{2}{3}$.

Conjunto B: desvios $-4,\ 0,\ 4$. Variância: $\frac{16+0+16}{3}=\frac{32}{3}$.

A razão das variâncias é $\frac{32/3}{2/3}=16$. Para o desvio padrão, tira-se a raiz: $\sqrt{16}=4$.

Dá para ver direto: os desvios de B são o quádruplo dos de A, então o desvio padrão também é 4 vezes maior.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "analise-combinatoria",
    area: "estatistica",
    titulo: "Análise combinatória: contar sem listar",
    resumo: "Princípio multiplicativo, permutação, arranjo e combinação. Como saber quando a ordem importa e quando não importa.",
    incidencia: "alta",
    competencias: [7],
    cotidiano: {
      titulo: "A senha do celular",
      texto: t`
Uma senha de 4 dígitos parece pouca coisa, mas são **10.000** possibilidades (0000 até 9999). Se você exigir que os dígitos sejam todos diferentes, cai para **5.040**. Para um app de banco com senha de 6 dígitos, são 1 milhão.

Contar assim, sem escrever uma lista, é o que a análise combinatória faz. Serve para saber quantas combinações de roupa você tem, de quantas formas um time pode ser escalado, quantas placas de carro cabem num estado.
`,
    },
    secoes: [
      {
        titulo: "Princípio multiplicativo",
        corpo: t`
Se uma escolha pode ser feita de $m$ jeitos e, **para cada um deles**, a outra pode ser feita de $n$ jeitos, juntas elas podem ser feitas de $m\cdot n$ jeitos.

Com 3 camisas e 4 bermudas, são $3\cdot 4=12$ conjuntos diferentes. Esse princípio resolve a maioria das questões: quando o enunciado passa por etapas ("primeiro escolho..., depois escolho..."), é multiplicar o número de opções de cada etapa.

Cuidado com restrições. Se uma etapa tem uma regra (o primeiro dígito não pode ser zero), comece **sempre pela etapa restrita**.
`,
        formula: t`\text{total}=n_1\cdot n_2\cdot n_3\cdots n_k`,
      },
      {
        titulo: "Fatorial e permutação",
        corpo: t`
O **fatorial** de $n$ é o produto de todos os inteiros de 1 até $n$: $5!=5\cdot4\cdot3\cdot2\cdot1=120$. Por definição, $0!=1$.

A **permutação** conta as maneiras de **ordenar** $n$ elementos diferentes. Os anagramas da palavra AMOR (4 letras distintas) são $4!=24$.

Se há elementos **repetidos**, divide-se pelo fatorial de cada repetição, porque trocar duas letras iguais não gera outra palavra. Anagramas de ARARA (3 letras A e 2 letras R): $\frac{5!}{3!\cdot2!}=\frac{120}{12}=10$.
`,
        formula: t`P_n=n!\qquad\qquad P_n^{a,b}=\frac{n!}{a!\,b!}`,
      },
      {
        titulo: "Arranjo: a ordem importa",
        corpo: t`
Escolher $p$ elementos entre $n$ e **a ordem faz diferença** (pódio de uma corrida, presidente e vice, senha). Você usa os $p$ primeiros fatores de $n!$:

Dos 8 corredores, as formas de preencher ouro, prata e bronze são $8\cdot7\cdot6=336$.
`,
        formula: t`A_{n,p}=\frac{n!}{(n-p)!}`,
      },
      {
        titulo: "Combinação: a ordem não importa",
        corpo: t`
Escolher $p$ elementos entre $n$ e **só importa quem está no grupo** (comissão, time, mão de cartas). Como cada grupo foi contado $p!$ vezes pelo arranjo (uma para cada ordem possível), dividimos por $p!$.

Comissões de 3 pessoas entre 8: $\frac{8\cdot7\cdot6}{3\cdot2\cdot1}=56$.
`,
        formula: t`C_{n,p}=\frac{n!}{p!\,(n-p)!}`,
      },
      {
        titulo: "Como decidir qual usar",
        corpo: t`
Faça esta pergunta: **se eu trocar a ordem dos escolhidos, vira outra situação?**

- Sim (pódio, senha, fila): **arranjo** ou princípio multiplicativo.
- Não (comissão, time, sorteio de grupo): **combinação**.
- Estou apenas arrumando todos os elementos: **permutação**.

E se o problema tem "ou" (caso 1 ou caso 2), você **soma** os casos. Se tem "e" (etapa 1 e etapa 2), você **multiplica**.
`,
      },
    ],
    armadilhas: [
      t`**Usar arranjo onde era combinação** (ou o contrário). Teste mentalmente: trocar a ordem muda o resultado?`,
      t`**Esquecer a restrição primeiro.** Em "número de 4 algarismos", o primeiro não pode ser zero. Resolva essa posição antes.`,
      t`**Esquecer de dividir pelas repetições** nos anagramas com letras iguais.`,
      t`**Somar quando era para multiplicar.** Etapas sucessivas se multiplicam. Só os casos alternativos se somam.`,
    ],
    viz: "combinatoria",
    vizLegenda: "Escolha n e p e veja a combinação destacada no triângulo de Pascal. O arranjo é sempre a combinação vezes p fatorial, porque cada grupo pode ser ordenado de p! jeitos.",
    exercicios: [
      q("facil",
        t`Uma pessoa tem 3 camisas e 4 bermudas diferentes. De quantas maneiras distintas ela pode se vestir usando uma camisa e uma bermuda?`,
        ["7", "9", "12", "14", "24"], 2,
        t`Cada uma das 3 camisas combina com as 4 bermudas: $3\cdot4=12$.

Somar (7) é o erro de tratar as duas escolhas como alternativas, quando na verdade são etapas que se acumulam.`),
      q("medio",
        t`Quantos anagramas (permutações das letras, com ou sem sentido) tem a palavra AMOR?`,
        ["12", "16", "24", "48", "120"], 2,
        t`São 4 letras diferentes: $4!=4\cdot3\cdot2\cdot1=24$.`),
      q("medio",
        t`Uma comissão de 3 pessoas será escolhida entre 8 candidatos, sem cargos definidos. De quantas maneiras ela pode ser formada?`,
        ["24", "56", "112", "336", "512"], 1,
        t`Sem cargos, a ordem não importa. Combinação:

$C_{8,3}=\frac{8\cdot7\cdot6}{3\cdot2\cdot1}=\frac{336}{6}=56$.

A alternativa 336 é o arranjo, que conta cada grupo 6 vezes, uma para cada ordem possível das 3 pessoas.`),
      q("dificil",
        t`Quantas senhas de 4 algarismos distintos podem ser formadas com os dígitos de 0 a 9, sabendo que o primeiro algarismo não pode ser zero?`,
        ["5.040", "4.536", "4.500", "9.000", "3.024"], 1,
        t`Comece pela posição restrita.

- 1º algarismo: 9 opções (qualquer um, menos o zero).
- 2º: 9 opções (sobram 9 dos 10, já que um foi usado, e agora o zero pode entrar).
- 3º: 8 opções.
- 4º: 7 opções.

$9\cdot9\cdot8\cdot7=4536$.

O valor 5.040 ($10\cdot9\cdot8\cdot7$) é o total sem a restrição.`),
      q("dificil",
        t`Quantos anagramas distintos tem a palavra ARARA?`,
        ["120", "60", "20", "10", "30"], 3,
        t`São 5 letras, com 3 letras A e 2 letras R repetidas.

$\frac{5!}{3!\cdot2!}=\frac{120}{6\cdot2}=10$.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "probabilidade",
    area: "estatistica",
    titulo: "Probabilidade",
    resumo: "A chance de um evento acontecer: casos favoráveis sobre casos possíveis, e como combinar eventos com “e”, “ou” e “dado que”.",
    incidencia: "alta",
    competencias: [7],
    cotidiano: {
      titulo: "Levo o guarda-chuva?",
      texto: t`
A previsão diz **30% de chance de chuva**. Isso não quer dizer que vai chover 30% do dia, e sim que, em dias com condições parecidas com as de hoje, choveu em cerca de 3 a cada 10.

Probabilidade é esse número entre 0 (impossível) e 1 (certo) que organiza a incerteza. Está em seguro de carro, em exame médico, em jogo de azar e em qualquer decisão em que você não sabe o resultado, mas sabe as chances.
`,
    },
    secoes: [
      {
        titulo: "Espaço amostral e evento",
        corpo: t`
O **espaço amostral** é o conjunto de todos os resultados possíveis. No lançamento de um dado, são 6 faces. Um **evento** é a parte do espaço amostral em que você está interessado, como "sair um múltiplo de 3" (faces 3 e 6).

Quando todos os resultados têm a mesma chance, a probabilidade é a razão entre casos favoráveis e casos possíveis. Aqui, $\frac{2}{6}=\frac{1}{3}$.
`,
        formula: t`P(A)=\frac{\text{casos favoráveis}}{\text{casos possíveis}}\qquad 0\le P(A)\le 1`,
      },
      {
        titulo: "Evento complementar: pelo menos um",
        corpo: t`
A probabilidade de **não** acontecer é o que falta para chegar a 1. Isso é o salva-vidas das questões com "pelo menos um": calcular direto exige somar vários casos, mas o contrário ("nenhum") costuma ser um só.

Se há 30% de chance de chuva em cada um de dois dias (independentes), a chance de **nenhuma** chuva é $0{,}7\cdot0{,}7=0{,}49$. Portanto, a chance de chover pelo menos em um dia é $1-0{,}49=51\%$.
`,
        formula: t`P(\text{não }A)=1-P(A)`,
      },
      {
        titulo: "“Ou”: somar (e tirar o que contou duas vezes)",
        corpo: t`
Para a chance de acontecer $A$ **ou** $B$, some as duas e subtraia a parte em comum, que foi contada em duplicidade. Quando os eventos não podem ocorrer juntos (mutuamente exclusivos), não há parte em comum e é só somar.
`,
        formula: t`P(A\cup B)=P(A)+P(B)-P(A\cap B)`,
      },
      {
        titulo: "“E”: multiplicar",
        corpo: t`
Se dois eventos são **independentes** (um não influencia o outro), a chance de ocorrerem **juntos** é o produto das chances. Dois lançamentos de moeda dão cara nos dois com $\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$.

Quando o primeiro resultado **muda** as condições do segundo (tirar bolas de uma urna **sem devolver**), os eventos são dependentes. A conta continua sendo produto, mas o segundo fator já considera o que sobrou. Numa urna com 5 bolas vermelhas e 3 azuis, a chance de tirar duas vermelhas seguidas é $\frac{5}{8}\cdot\frac{4}{7}=\frac{5}{14}$.
`,
        formula: t`P(A\cap B)=P(A)\cdot P(B)\quad(\text{independentes})`,
      },
      {
        titulo: "Probabilidade condicional",
        corpo: t`
É a chance de $A$ acontecer **sabendo que $B$ já aconteceu**. O espaço amostral encolhe: agora só interessam os casos em que $B$ ocorreu.

Numa turma, 24 alunos gostam de matemática e, desses, 10 também gostam de física. Se você escolhe ao acaso um aluno que gosta de matemática, a chance de ele gostar de física é $\frac{10}{24}=\frac{5}{12}$, e não $\frac{10}{40}$. O universo agora são os 24.
`,
        formula: t`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`,
      },
      {
        titulo: "Probabilidade e frequência",
        corpo: t`
Se você joga uma moeda 10 vezes, pode vir 7 caras. Se joga mil vezes, a proporção de caras chega muito perto de 50%. É a chamada **lei dos grandes números**: quanto mais repetições, mais a frequência observada se aproxima da probabilidade teórica. A figura acima deixa você ver isso acontecer.
`,
      },
    ],
    armadilhas: [
      t`**Achar que o passado muda a chance.** Depois de 5 caras seguidas a moeda ainda dá cara com 50% de chance no próximo lançamento.`,
      t`**Esquecer de atualizar os casos** nas retiradas sem reposição. O total diminui a cada tirada.`,
      t`**Somar quando era "e".** "Duas caras seguidas" se multiplica. "Cara ou coroa", casos alternativos, se soma.`,
      t`**Confundir $P(A\mid B)$ com $P(B\mid A)$.** São perguntas diferentes, com universos diferentes.`,
    ],
    viz: "probabilidade",
    vizLegenda: "Lance o dado ou a moeda algumas vezes e depois milhares. Com poucos lançamentos as barras ficam bagunçadas. Com muitos, elas se aproximam da linha tracejada, que é a probabilidade teórica.",
    exercicios: [
      q("facil",
        t`Lançando-se um dado comum de 6 faces, qual é a probabilidade de sair um número múltiplo de 3?`,
        [t`$\frac{1}{6}$`, t`$\frac{1}{3}$`, t`$\frac{1}{2}$`, t`$\frac{2}{3}$`, t`$\frac{5}{6}$`], 1,
        t`Casos favoráveis: faces 3 e 6, ou seja, 2. Casos possíveis: 6.

$P=\frac{2}{6}=\frac{1}{3}$.`),
      q("medio",
        t`Uma urna tem 5 bolas vermelhas e 3 azuis. Retiram-se duas bolas, uma após a outra, **sem reposição**. Qual é a probabilidade de as duas serem vermelhas?`,
        [t`$\frac{25}{64}$`, t`$\frac{5}{14}$`, t`$\frac{1}{2}$`, t`$\frac{3}{8}$`, t`$\frac{5}{16}$`], 1,
        t`Primeira vermelha: $\frac{5}{8}$.

Como não devolveu, sobram 7 bolas, sendo 4 vermelhas. Segunda vermelha: $\frac{4}{7}$.

$P=\frac{5}{8}\cdot\frac{4}{7}=\frac{20}{56}=\frac{5}{14}$.

A alternativa $\frac{25}{64}$ é o que daria **com** reposição.`),
      q("medio",
        t`A probabilidade de chover em cada um de dois dias seguidos é de 30%, e os dias são independentes. Qual é a probabilidade de chover em pelo menos um dos dois dias?`,
        ["9%", "30%", "51%", "60%", "49%"], 2,
        t`Use o complementar. Chance de **não** chover em um dia: 70%.

Nenhum dos dois dias: $0{,}7\cdot0{,}7=0{,}49$.

Pelo menos um dia: $1-0{,}49=0{,}51$, ou **51%**. A resposta 60% vem de somar 30% + 30%, ignorando que os dois dias podem ter chuva ao mesmo tempo.`),
      q("dificil",
        t`Em uma turma de 40 alunos, 24 gostam de matemática, 18 gostam de física e 10 gostam das duas disciplinas. Um aluno que gosta de matemática é sorteado ao acaso. Qual é a probabilidade de ele também gostar de física?`,
        [t`$\frac{18}{40}$`, t`$\frac{5}{9}$`, t`$\frac{5}{12}$`, t`$\frac{1}{4}$`, t`$\frac{3}{5}$`], 2,
        t`Como já se sabe que o aluno gosta de matemática, o universo é formado só pelos 24 que gostam. Desses, 10 também gostam de física.

$P=\frac{10}{24}=\frac{5}{12}$.

A alternativa $\frac{1}{4}$ ($\frac{10}{40}$) usaria a turma toda como universo, sem considerar a informação dada.`),
      q("dificil",
        t`Uma moeda honesta é lançada 3 vezes. Qual é a probabilidade de sair cara **pelo menos 2 vezes**?`,
        [t`$\frac{1}{8}$`, t`$\frac{3}{8}$`, t`$\frac{1}{2}$`, t`$\frac{5}{8}$`, t`$\frac{3}{4}$`], 2,
        t`Total de sequências: $2^3=8$.

Favoráveis:

- exatamente 2 caras: $C_{3,2}=3$ sequências (a coroa pode ficar no 1º, no 2º ou no 3º lançamento);
- exatamente 3 caras: 1 sequência.

Total de favoráveis: $3+1=4$. $P=\frac{4}{8}=\frac{1}{2}$.`),
    ],
  },
];
