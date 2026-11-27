import type { Topico } from "./types";
import { q, t } from "./helpers";

export const topicosAlgebra: Topico[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "equacoes-1grau",
    area: "algebra",
    titulo: "Equações, sistemas e inequações do 1º grau",
    resumo: "Traduzir um problema em palavras para uma equação e resolver desfazendo as operações, uma por uma.",
    incidencia: "alta",
    competencias: [5],
    cotidiano: {
      titulo: "O plano de celular",
      texto: t`
Seu plano cobra R$ 30 fixos por mês mais R$ 0,50 por minuto de ligação. A fatura veio R$ 80. Quantos minutos você usou?

Em português: "30 mais 0,50 vezes os minutos é igual a 80". Em matemática: $30+0{,}5x=80$. Resolver é perguntar "que número, no lugar de $x$, deixa essa igualdade verdadeira?". A resposta (100 minutos) sai desfazendo as operações de trás pra frente.
`,
    },
    secoes: [
      {
        titulo: "A equação é uma balança",
        corpo: t`
Uma equação é uma balança em equilíbrio. O que você faz de um lado, precisa fazer do outro. Para isolar o $x$, **desfaça** as operações na ordem inversa: primeiro o que foi somado ou subtraído, depois o que multiplica ou divide.

$2x+5=21 \Rightarrow 2x=16 \Rightarrow x=8$.

Teste sempre colocando a resposta de volta: $2\cdot8+5=21$ ✓.
`,
        formula: t`ax+b=c\;\Rightarrow\;x=\frac{c-b}{a}\qquad(a\neq0)`,
      },
      {
        titulo: "Do texto para a equação",
        corpo: t`
O difícil quase nunca é a conta, é a tradução. Alguns dicionários úteis:

- "o dobro de $x$" é $2x$; "a metade" é $\frac{x}{2}$; "a terça parte" é $\frac{x}{3}$.
- "5 a mais que $x$" é $x+5$; "5 a menos" é $x-5$ (cuidado: "5 menos que" também).
- "A é o triplo de B" é $A=3B$ (o triplo fica do lado de quem é maior).
- "Daqui a 12 anos" soma 12 em todas as idades envolvidas.

Escolha o $x$ como aquilo que a pergunta quer, e escreva o que cada frase diz.
`,
      },
      {
        titulo: "Sistemas com duas incógnitas",
        corpo: t`
Quando há duas incógnitas, precisa de duas equações. Dois métodos:

- **Substituição:** isole uma incógnita numa equação e substitua na outra.
- **Adição:** multiplique as equações para que uma incógnita tenha coeficientes opostos e some, eliminando-a.

Exemplo: ingressos de adulto (R$ 20) e criança (R$ 10); 10 pessoas pagaram R$ 140. Com $a+c=10$ e $20a+10c=140$: de $a=10-c$, entra na outra e dá $200-20c+10c=140$, então $c=6$ e $a=4$.
`,
      },
      {
        titulo: "Inequações",
        corpo: t`
A conta é a mesma, com **uma regra especial**: se você multiplicar ou dividir os dois lados por um número **negativo**, o sinal da desigualdade **inverte**.

$-2x+3>11 \Rightarrow -2x>8 \Rightarrow x<-4$ (o ">" virou "<").

Questões de lucro, custo mínimo e "a partir de quantas unidades" são inequações disfarçadas. Resolva e depois escolha o menor (ou maior) número **inteiro** que serve.
`,
      },
    ],
    armadilhas: [
      t`**Não inverter o sinal** ao dividir por número negativo numa inequação.`,
      t`**Esquecer de distribuir.** $3(x+2)$ é $3x+6$, e não $3x+2$.`,
      t`**Usar o valor de $x$ como resposta final.** Releia a pergunta: ela pode querer o dobro de $x$ ou a idade do pai, e não do filho.`,
      t`**Em "o menor inteiro que…", parar em $x>375$.** Se $x$ tem que ser maior que 375, o menor inteiro é 376.`,
    ],
    viz: "balanca",
    vizLegenda: "Ajuste o seu palpite para x até a balança equilibrar. A solução exata aparece à direita, mas tente chegar nela antes.",
    exercicios: [
      q("facil",
        t`Uma locadora cobra uma taxa fixa de R$ 40,00 mais R$ 15,00 por hora de uso. Se um cliente pagou R$ 130,00, por quantas horas ele utilizou o equipamento?`,
        ["5", "6", "7", "8", "9"], 1,
        t`$40+15x=130\Rightarrow15x=90\Rightarrow x=6$ horas.`),
      q("medio",
        t`Em um estacionamento há carros (4 rodas) e motos (2 rodas), num total de 30 veículos e 100 rodas. Quantas motos há no estacionamento?`,
        ["5", "8", "10", "12", "20"], 2,
        t`Seja $c$ o número de carros e $m$ o de motos:

$c+m=30$ e $4c+2m=100$.

De $c=30-m$: $4(30-m)+2m=100\Rightarrow120-2m=100\Rightarrow m=10$.

Teste: 20 carros e 10 motos dão $80+20=100$ rodas ✓.`),
      q("medio",
        t`Hoje, a idade de um pai é o triplo da idade do filho. Daqui a 12 anos, a idade do pai será o dobro da idade do filho. A idade atual do filho é:`,
        ["6 anos", "8 anos", "10 anos", "12 anos", "15 anos"], 3,
        t`Filho hoje: $x$. Pai hoje: $3x$. Daqui a 12 anos: $x+12$ e $3x+12$.

$3x+12=2(x+12)\Rightarrow3x+12=2x+24\Rightarrow x=12$.

O filho tem 12 anos e o pai, 36. Daqui a 12 anos: 24 e 48 ✓.`),
      q("dificil",
        t`Uma pequena fábrica tem custo fixo de R$ 3.000,00 por mês e custo de R$ 12,00 por unidade produzida. Cada unidade é vendida por R$ 20,00. Qual é o menor número inteiro de unidades que ela precisa vender por mês para ter lucro?`,
        ["375", "376", "250", "150", "400"], 1,
        t`Lucro positivo quando receita > custo:

$20x>3000+12x\Rightarrow8x>3000\Rightarrow x>375$.

Com 375 unidades o lucro é exatamente zero (não é lucro). O menor inteiro maior que 375 é **376**.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "equacao-2grau",
    area: "algebra",
    titulo: "Equação do 2º grau",
    resumo: "Bhaskara, soma e produto, e o que o discriminante (delta) conta sobre as raízes antes mesmo de calculá-las.",
    incidencia: "alta",
    competencias: [5],
    cotidiano: {
      titulo: "O terreno com área certa",
      texto: t`
Um terreno retangular tem 40 m² de área e o comprimento é 3 m maior que a largura. Chamando a largura de $x$, o comprimento é $x+3$, e a área é $x\cdot(x+3)=40$. Isso vira $x^2+3x-40=0$: uma equação do 2º grau.

Ela costuma ter **duas** respostas, mas num problema real uma delas pode não fazer sentido. Aqui, uma raiz é 5 e a outra é −8. Largura negativa não existe, então o terreno tem 5 m de largura.
`,
    },
    secoes: [
      {
        titulo: "A forma geral e os casos incompletos",
        corpo: t`
Toda equação do 2º grau cabe em $ax^2+bx+c=0$, com $a\neq0$. Antes de usar fórmula, veja se dá um atalho:

- **Sem o termo $b$:** $x^2-9=0\Rightarrow x=\pm3$.
- **Sem o termo $c$:** $x^2-5x=0\Rightarrow x(x-5)=0\Rightarrow x=0$ ou $x=5$.

Um produto é zero quando algum dos fatores é zero. Essa ideia resolve muita coisa rápido.
`,
        formula: t`ax^2+bx+c=0\qquad(a\neq0)`,
      },
      {
        titulo: "Fórmula de Bhaskara e o delta",
        corpo: t`
Para o caso geral, calcule primeiro o **discriminante** $\Delta$ e depois as raízes. O valor de $\Delta$ já adianta o que vai acontecer:

- $\Delta>0$: **duas** raízes reais diferentes.
- $\Delta=0$: **uma** raiz real (dupla).
- $\Delta<0$: **nenhuma** raiz real (a parábola não encosta no eixo $x$).
`,
        formula: t`\Delta=b^2-4ac\qquad x=\frac{-b\pm\sqrt{\Delta}}{2a}`,
      },
      {
        titulo: "Soma e produto: o atalho de prova",
        corpo: t`
Sem calcular as raízes, você sabe quanto elas **somam** e quanto **multiplicam**. Isso é ouro quando a pergunta é sobre a soma, o produto ou quando as raízes são números inteiros que dá pra "adivinhar".

Em $x^2-5x+6=0$: soma $=5$, produto $=6$. Quais dois números somam 5 e multiplicam 6? O 2 e o 3.
`,
        formula: t`x_1+x_2=-\frac{b}{a}\qquad x_1\cdot x_2=\frac{c}{a}`,
      },
      {
        titulo: "Escolha a raiz que faz sentido",
        corpo: t`
Em problemas de contexto, **teste as raízes** no enunciado. Comprimento, idade, quantidade de objetos e tempo não podem ser negativos, e quantidade de pessoas precisa ser inteira.

Outra pergunta clássica: "para que valor de $k$ a equação tem raiz dupla?". É só impor $\Delta=0$ e resolver para $k$.
`,
      },
    ],
    armadilhas: [
      t`**Sinal do $b$.** Se $b=-6$, então $-b=+6$. Muita gente copia o sinal errado.`,
      t`**Dividir só um termo por $2a$.** O $2a$ divide **tudo** em cima.`,
      t`**Esquecer de descartar a raiz absurda** (negativa ou fracionária) quando o contexto exige.`,
      t`**Achar que $\Delta<0$ é erro.** É uma resposta válida: não há raízes reais.`,
    ],
    viz: "bhaskara",
    vizLegenda: "Mexa em a, b e c e olhe o valor de delta. Quando ele passa de positivo para zero, as duas raízes se juntam em uma só e depois a parábola sai do eixo.",
    exercicios: [
      q("facil",
        t`As raízes da equação $x^2-5x+6=0$ são:`,
        ["−2 e −3", "1 e 6", "2 e 3", "−1 e −6", "5 e 6"], 2,
        t`Soma das raízes $=5$ e produto $=6$. Os números 2 e 3 servem: $2+3=5$ e $2\cdot3=6$.

Por Bhaskara: $\Delta=25-24=1$ e $x=\frac{5\pm1}{2}$, ou seja, 3 e 2.`),
      q("medio",
        t`Um terreno retangular tem 40 m² de área, e seu comprimento é 3 m maior que a largura. A largura desse terreno, em metros, é:`,
        ["4", "5", "6", "8", "10"], 1,
        t`$x(x+3)=40\Rightarrow x^2+3x-40=0$.

$\Delta=9+160=169$, então $x=\frac{-3\pm13}{2}$, que dá $x=5$ ou $x=-8$.

Largura não pode ser negativa: **5 m** (e o comprimento é 8 m, produto 40 ✓).`),
      q("medio",
        t`Para que valor de $k$ a equação $x^2-6x+k=0$ possui uma única raiz real (raiz dupla)?`,
        ["3", "6", "8", "9", "36"], 3,
        t`Raiz dupla exige $\Delta=0$:

$\Delta=(-6)^2-4\cdot1\cdot k=36-4k=0\Rightarrow k=9$.

Conferindo: $x^2-6x+9=(x-3)^2$, com raiz dupla $x=3$.`),
      q("dificil",
        t`A soma dos quadrados de dois números inteiros positivos e consecutivos é 61. O maior desses números é:`,
        ["4", "5", "7", "30", "6"], 4,
        t`Sejam $n$ e $n+1$: $n^2+(n+1)^2=61$.

$2n^2+2n+1=61\Rightarrow n^2+n-30=0$.

$\Delta=1+120=121$, então $n=\frac{-1\pm11}{2}$, que dá $n=5$ (a outra raiz, −6, é negativa e descartada).

Os números são 5 e 6 ($25+36=61$ ✓). O **maior** é 6. A alternativa 5 é o valor de $n$, e não o que se pediu.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "funcao-afim",
    area: "algebra",
    titulo: "Funções e função afim (1º grau)",
    resumo: "O que é uma função, como ler e montar uma reta, e por que quase todo problema de “taxa fixa mais variável” é uma função afim.",
    incidencia: "alta",
    competencias: [4, 5],
    cotidiano: {
      titulo: "O aplicativo de transporte",
      texto: t`
Toda corrida começa com uma **taxa fixa** de R$ 6 e depois cobra R$ 2,50 **por quilômetro**. Não importa se você anda 1 km ou 20: a regra é a mesma, e o preço depende só da distância.

Isso é uma função: para cada distância existe **um único** preço. E como o preço sobe sempre o mesmo valor a cada km, o gráfico é uma reta. Função afim é exatamente isso, uma taxa fixa mais uma taxa de variação constante.
`,
    },
    secoes: [
      {
        titulo: "O que é uma função",
        corpo: t`
Uma função é uma regra que, para cada valor de entrada $x$, devolve **um único** valor de saída $y=f(x)$. O conjunto das entradas possíveis é o **domínio**; o conjunto das saídas, a **imagem**.

Nos gráficos, a regra visual é: se você traçar uma reta vertical em qualquer lugar, ela só pode cruzar o gráfico **uma vez**.
`,
      },
      {
        titulo: "A função afim",
        corpo: t`
$f(x)=ax+b$ tem como gráfico uma **reta**, e cada letra tem um papel:

- **$a$ (coeficiente angular):** quanto $y$ muda para cada unidade a mais em $x$. É a "taxa". Se $a>0$ a função **cresce**, se $a<0$ **decresce**.
- **$b$ (coeficiente linear):** o valor de $y$ quando $x=0$, ou seja, onde a reta corta o eixo vertical. É o valor "inicial" (a taxa fixa).

Quando $b=0$ a função é **linear**, e as grandezas são diretamente proporcionais.
`,
        formula: t`f(x)=ax+b\qquad \text{raiz: } x=-\frac{b}{a}`,
      },
      {
        titulo: "Montando a função a partir de dados",
        corpo: t`
Com dois pontos $(x_1,y_1)$ e $(x_2,y_2)$ você descobre o coeficiente angular e depois o linear:

- $a=\frac{y_2-y_1}{x_2-x_1}$ (variação de $y$ dividida pela variação de $x$);
- substitua um dos pontos em $y=ax+b$ para achar $b$.

Em problemas de texto, $a$ é a palavra "por" (por km, por mês, por unidade) e $b$ é o que existe desde o começo.
`,
      },
      {
        titulo: "Comparando duas funções",
        corpo: t`
Dois planos, duas locadoras, dois salários: o ponto onde as retas **se cruzam** é onde os valores são iguais. Iguale as funções e resolva.

Antes desse ponto uma é melhor; depois dele, a outra. O ENEM gosta de perguntar "a partir de quantas unidades compensa trocar de plano".
`,
      },
    ],
    armadilhas: [
      t`**Trocar $a$ com $b$.** A taxa fixa é $b$; a que se multiplica por $x$ é $a$.`,
      t`**Ler o gráfico sem olhar a escala.** Os quadradinhos nem sempre valem 1.`,
      t`**Ignorar o domínio real.** Não existe 2,5 carros nem tempo negativo.`,
      t`**Inverter o cálculo de $a$.** É variação de $y$ sobre variação de $x$, nunca o contrário.`,
    ],
    viz: "afim",
    vizLegenda: "O ponto amarelo é a taxa fixa (b). Quanto maior o preço por km (a), mais inclinada fica a reta.",
    exercicios: [
      q("facil",
        t`Uma corrida de aplicativo custa R$ 6,00 de taxa fixa mais R$ 2,50 por quilômetro rodado. O preço de uma corrida de 12 km é:`,
        ["R$ 30,00", "R$ 36,00", "R$ 42,00", "R$ 33,00", "R$ 38,50"], 1,
        t`$f(x)=2{,}5x+6$.

$f(12)=2{,}5\cdot12+6=30+6=36$. (R$ 30,00 esquece a taxa fixa.)`),
      q("medio",
        t`O gráfico de uma função afim passa pelos pontos $(1,\,5)$ e $(3,\,11)$. A lei dessa função é:`,
        [t`$f(x)=2x+3$`, t`$f(x)=3x+5$`, t`$f(x)=3x+2$`, t`$f(x)=5x$`, t`$f(x)=6x-1$`], 2,
        t`Coeficiente angular: $a=\frac{11-5}{3-1}=3$.

Usando o ponto $(1,5)$: $5=3\cdot1+b\Rightarrow b=2$.

Logo $f(x)=3x+2$. Teste em $(3,11)$: $3\cdot3+2=11$ ✓.`),
      q("medio",
        t`O plano A de telefonia cobra R$ 50,00 fixos mais R$ 0,10 por minuto. O plano B cobra R$ 20,00 fixos mais R$ 0,25 por minuto. Para quantos minutos de uso os dois planos custam exatamente o mesmo?`,
        ["100", "150", "180", "250", "200"], 4,
        t`Igualando: $50+0{,}10x=20+0{,}25x$.

$30=0{,}15x\Rightarrow x=200$ minutos.

Em 200 minutos ambos custam R$ 70,00. Abaixo disso o plano B é mais barato; acima, o plano A.`),
      q("dificil",
        t`O valor de um carro diminui linearmente com o tempo: hoje vale R$ 60.000,00 e, daqui a 3 anos, valerá R$ 42.000,00. Em quantos anos, a partir de hoje, o carro valerá R$ 24.000,00?`,
        ["5", "6", "7", "8", "9"], 1,
        t`Perda em 3 anos: $60.000-42.000=18.000$, ou seja, R$ 6.000 por ano ($a=-6000$).

$V(t)=60.000-6.000t$. Para $V=24.000$: $6.000t=36.000\Rightarrow t=6$ anos.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "funcao-quadratica",
    area: "algebra",
    titulo: "Função quadrática (2º grau)",
    resumo: "A parábola, o vértice e os problemas de máximo e mínimo: lucro, altura de lançamento, área máxima.",
    incidencia: "alta",
    competencias: [4, 5],
    cotidiano: {
      titulo: "O chute pra cima",
      texto: t`
Você chuta uma bola pra cima. Ela sobe rápido, vai desacelerando, para por um instante no ponto mais alto e volta a descer. A altura em cada momento segue uma regra do tipo $h(t)=-5t^2+20t$, e o gráfico dessa regra é uma **parábola**.

O ponto mais alto é o **vértice**. Muita questão do ENEM, seja de bola, de lucro de uma loja ou de área de um cercado, é, no fundo, perguntar "qual o vértice dessa parábola?".
`,
    },
    secoes: [
      {
        titulo: "A parábola e suas partes",
        corpo: t`
A função $f(x)=ax^2+bx+c$ tem gráfico em forma de "U":

- $a>0$: concavidade **para cima**, e o vértice é o ponto **mínimo**.
- $a<0$: concavidade **para baixo**, e o vértice é o ponto **máximo**.
- $c$ é onde a parábola corta o eixo $y$ (é o valor de $f(0)$).
- As **raízes** (se existirem) são onde ela corta o eixo $x$: resolva $ax^2+bx+c=0$.
`,
        formula: t`f(x)=ax^2+bx+c`,
      },
      {
        titulo: "O vértice",
        corpo: t`
O vértice fica exatamente no **meio** entre as raízes (quando elas existem). As fórmulas:

- $x_v$ diz **quando** (ou **onde**) acontece o máximo/mínimo.
- $y_v$ diz **quanto** vale o máximo/mínimo.

Um atalho: calcule $x_v=-\frac{b}{2a}$ e **substitua na função** para achar $y_v$. Costuma ser mais seguro do que lembrar a outra fórmula.
`,
        formula: t`x_v=-\frac{b}{2a}\qquad y_v=-\frac{\Delta}{4a}`,
      },
      {
        titulo: "Problemas de máximo e mínimo",
        corpo: t`
O roteiro que funciona:

- Escolha a variável (por exemplo, o preço, ou um lado do terreno).
- Escreva a grandeza que quer otimizar (lucro, área) **em função só dessa variável**.
- Isso vira uma parábola. Se ela abre pra baixo, o vértice é o máximo.
- Responda o que foi perguntado: o valor de $x_v$ (onde) ou de $y_v$ (quanto).

Lucro $=$ receita $-$ custo, e receita $=$ preço $\times$ quantidade.
`,
      },
      {
        titulo: "Forma fatorada e sinal",
        corpo: t`
Se você conhece as raízes $x_1$ e $x_2$, a função pode ser escrita como $f(x)=a(x-x_1)(x-x_2)$.

Para saber **onde a função é positiva ou negativa**, imagine a parábola: entre as raízes ela tem o sinal contrário ao de $a$, e fora delas tem o mesmo sinal de $a$. É a base para resolver inequações do 2º grau.
`,
        formula: t`f(x)=a\,(x-x_1)(x-x_2)`,
      },
    ],
    armadilhas: [
      t`**Dar $x_v$ quando pediram o máximo** (ou o contrário). Releia: "quando?" é $x_v$, "quanto?" é $y_v$.`,
      t`**Esquecer o sinal de $a$** e achar que é mínimo quando abre pra baixo.`,
      t`**Esquecer o contexto.** Se o vértice cai num $x$ que não é permitido (negativo, fora de um intervalo), o máximo muda de lugar.`,
      t`**Trocar $c$ por uma raiz.** $c$ é onde corta o eixo $y$.`,
    ],
    viz: "quadratica",
    vizLegenda: "A bolinha azul é a bola no instante escolhido. O ponto amarelo é o vértice: o topo da trajetória, no meio entre a saída e a chegada ao chão.",
    exercicios: [
      q("facil",
        t`O vértice da parábola que representa $f(x)=x^2-6x+5$ é o ponto:`,
        [t`$(3,\,-4)$`, t`$(-3,\,4)$`, t`$(6,\,5)$`, t`$(3,\,5)$`, t`$(-3,\,-4)$`], 0,
        t`$x_v=-\frac{b}{2a}=-\frac{-6}{2}=3$.

$y_v=f(3)=9-18+5=-4$.

Vértice: $(3,\,-4)$. Como $a>0$, é o ponto mínimo.`),
      q("medio",
        t`A altura (em metros) de uma bola lançada para cima é dada por $h(t)=-5t^2+20t$, com $t$ em segundos. A altura máxima atingida é:`,
        ["10 m", "15 m", "20 m", "40 m", "80 m"], 2,
        t`Instante do topo: $t_v=-\frac{20}{2\cdot(-5)}=2$ s.

Altura nesse instante: $h(2)=-5\cdot4+20\cdot2=-20+40=20$ m.`),
      q("medio",
        t`O lucro de uma fábrica, em milhares de reais, é dado por $L(x)=-x^2+40x-300$, em que $x$ é a quantidade produzida (em centenas de unidades). O lucro é máximo quando:`,
        ["x = 10 e lucro 0", "x = 20 e lucro 300", "x = 20 e lucro 100", "x = 40 e lucro −300", "x = 30 e lucro 0"], 2,
        t`$x_v=-\frac{40}{2\cdot(-1)}=20$.

$L(20)=-400+800-300=100$.

O máximo ocorre em $x=20$, com lucro de 100 mil reais. (Com $x=10$ o lucro é zero, pois 10 é uma das raízes.)`),
      q("dificil",
        t`Um fazendeiro dispõe de 100 m de cerca para fechar um cercado retangular. Um dos lados será o muro de uma construção, e portanto não precisa de cerca. Qual é a maior área possível do cercado?`,
        ["625 m²", "1.000 m²", "1.500 m²", "1.250 m²", "2.500 m²"], 3,
        t`Sejam $x$ cada um dos dois lados perpendiculares ao muro e $y$ o lado paralelo a ele: $2x+y=100$, então $y=100-2x$.

Área: $A(x)=x(100-2x)=-2x^2+100x$.

Parábola para baixo, máximo em $x_v=-\frac{100}{2\cdot(-2)}=25$.

$A(25)=25\cdot50=1.250$ m².`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "funcao-exponencial",
    area: "algebra",
    titulo: "Função exponencial",
    resumo: "Crescimento que acelera (bactérias, dívidas) e decaimento que desacelera (meia-vida), e como igualar bases para resolver.",
    incidencia: "media",
    competencias: [4, 5],
    cotidiano: {
      titulo: "O boato que dobra a cada hora",
      texto: t`
Uma pessoa conta um boato pra 2, que contam pra mais 2 cada uma, e assim por diante. Em poucas rodadas a cidade inteira sabe. É assim que se espalham vírus, dívidas com juros compostos e vídeos virais: a cada período, o total é **multiplicado** pelo mesmo fator.

O contrário também existe: um remédio no sangue perde metade do efeito a cada 6 horas. A quantidade desaparece rápido no começo e devagar no fim, mas nunca chega a zero de verdade.
`,
    },
    secoes: [
      {
        titulo: "A função exponencial",
        corpo: t`
$f(x)=a^x$, com $a>0$ e $a\neq1$. A variável está no **expoente**. Duas famílias:

- $a>1$: **crescimento**. Quanto maior $x$, muito maior $y$.
- $0<a<1$: **decaimento**. Quanto maior $x$, mais perto de zero.

Em ambos os casos o gráfico passa por $(0,1)$ (porque $a^0=1$), é sempre **positivo** e não encosta no eixo $x$.
`,
        formula: t`f(x)=a^{x}\qquad a>0,\;a\neq1`,
      },
      {
        titulo: "O modelo de crescimento e decaimento",
        corpo: t`
Em situações reais: $N(t)=N_0\cdot b^{t}$. $N_0$ é a quantidade inicial e $b$ é o **fator por período**.

- Cresce 10% ao período? O fator é $b=1{,}10$ (e não 10).
- Dobra a cada hora? $b=2$.
- Meia-vida $T$ (tempo para cair à metade): $N(t)=N_0\cdot\left(\frac{1}{2}\right)^{t/T}$.

Em meia-vida, conte **quantas metades** couberam no tempo: se $t=24$ e $T=8$, são 3 metades, e a massa fica dividida por $2^3=8$.
`,
        formula: t`N(t)=N_0\cdot b^{t}\qquad N(t)=N_0\left(\tfrac{1}{2}\right)^{t/T}`,
      },
      {
        titulo: "Equações exponenciais: igualar as bases",
        corpo: t`
Se aparecem potências nos dois lados, escreva ambos com a **mesma base**. Daí, as bases iguais "somem" e os expoentes são iguais.

$2^{x+1}=32$: como $32=2^5$, então $x+1=5$ e $x=4$.

$9^x=27$: $9=3^2$ e $27=3^3$, então $3^{2x}=3^3$, logo $2x=3$ e $x=\frac{3}{2}$.
`,
        formula: t`a^{m}=a^{n}\;\Rightarrow\;m=n`,
      },
      {
        titulo: "Quando as bases não combinam",
        corpo: t`
Se não dá pra igualar as bases ($2^x=10$, por exemplo), a saída é o **logaritmo**, assunto do próximo tópico. Na prova, é comum o enunciado fornecer os valores aproximados dos logaritmos que você vai precisar.
`,
      },
    ],
    armadilhas: [
      t`**Fator errado.** Crescimento de 20% é $b=1{,}20$; queda de 20% é $b=0{,}80$.`,
      t`**Confundir exponencial com potência.** $x^2$ cresce devagar; $2^x$ explode.`,
      t`**Esquecer de contar os períodos** em meia-vida: divida o tempo total pela meia-vida.`,
      t`**Resolver só uma parte da igualdade.** Depois de igualar as bases, ainda falta resolver a equação dos expoentes.`,
    ],
    viz: "exponencial",
    vizLegenda: "Com base maior que 1 a curva sobe cada vez mais rápido. Abaixo de 1 ela desce e se achata. Em 1 não muda nada.",
    exercicios: [
      q("facil",
        t`A solução da equação $2^{x+1}=32$ é:`,
        ["4", "5", "3", "16", "31"], 0,
        t`$32=2^5$, então $2^{x+1}=2^5\Rightarrow x+1=5\Rightarrow x=4$.`),
      q("facil",
        t`Uma cultura de bactérias tem inicialmente 500 indivíduos, e a população dobra a cada hora. Após 6 horas, o número de bactérias será:`,
        ["3.000", "6.000", "16.000", "32.000", "64.000"], 3,
        t`$N(6)=500\cdot2^6=500\cdot64=32.000$.

(3.000 e 6.000 vêm de tratar como crescimento linear.)`),
      q("medio",
        t`Uma substância radioativa tem meia-vida de 8 anos. Partindo de uma amostra de 80 g, a massa que restará após 24 anos é de:`,
        ["40 g", "20 g", "10 g", "5 g", "30 g"], 2,
        t`$\frac{24}{8}=3$ meias-vidas: a massa é dividida por 2 três vezes.

$80\to40\to20\to10$ g. Pela fórmula: $80\cdot\left(\frac{1}{2}\right)^3=10$.`),
      q("dificil",
        t`A população de uma cidade é de 100.000 habitantes e cresce 10% ao ano. Mantido esse ritmo, a população daqui a 2 anos será:`,
        ["120.000", "122.000", "110.000", "130.000", "121.000"], 4,
        t`Fator anual: $1{,}10$.

$P(2)=100.000\cdot1{,}10^2=100.000\cdot1{,}21=121.000$.

120.000 seria o crescimento linear (10 mil por ano). O de verdade é maior porque o segundo ano cresce 10% sobre uma base já aumentada.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "logaritmo",
    area: "algebra",
    titulo: "Logaritmo",
    resumo: "A pergunta “a que expoente?”, as propriedades que transformam produto em soma e as aplicações em tempo, escalas e pH.",
    incidencia: "baixa",
    competencias: [5],
    cotidiano: {
      titulo: "Por que um terremoto 7 é tão pior que um 5?",
      texto: t`
Na escala Richter, a diferença entre magnitude 5 e magnitude 7 parece pequena (só dois pontos). Na realidade, a onda sísmica do 7 é **100 vezes** maior. A escala é feita com logaritmo: cada ponto a mais significa **10 vezes** mais.

O logaritmo existe para lidar com números que variam em escalas gigantescas (terremotos, som, acidez da água) e para responder "quanto tempo leva?" quando algo cresce exponencialmente.
`,
    },
    secoes: [
      {
        titulo: "O que é um logaritmo",
        corpo: t`
$\log_b a$ é o **expoente** a que preciso elevar a base $b$ para obter $a$. Ele responde a pergunta "$b$ elevado a quanto dá $a$?".

- $\log_2 8=3$, porque $2^3=8$.
- $\log_{10}1000=3$, porque $10^3=1000$.
- Sem base escrita ($\log 1000$), a base é **10**.

Condições: $a>0$, $b>0$ e $b\neq1$. Não existe logaritmo de número negativo ou de zero.
`,
        formula: t`\log_b a=x\iff b^{x}=a`,
      },
      {
        titulo: "Propriedades que você vai usar",
        corpo: t`
Logaritmo transforma **multiplicação em soma**, **divisão em subtração** e **potência em multiplicação**. Veja as três regras abaixo; duas consequências diretas são $\log_b1=0$ e $\log_bb=1$.
`,
        formula: t`\log(a\cdot c)=\log a+\log c\quad \log\tfrac{a}{c}=\log a-\log c\quad \log a^{n}=n\cdot\log a`,
      },
      {
        titulo: "Usando valores dados (o jeito do ENEM)",
        corpo: t`
O ENEM costuma entregar, por exemplo, $\log2\approx0{,}30$ e $\log3\approx0{,}48$, e esperar que você **monte** o que precisa por propriedades.

- $\log6=\log(2\cdot3)=0{,}30+0{,}48=0{,}78$
- $\log5=\log\frac{10}{2}=1-0{,}30=0{,}70$
- $\log8=\log2^3=3\cdot0{,}30=0{,}90$

Fatore o número que você precisa em termos dos que foram dados, e use as propriedades.
`,
      },
      {
        titulo: "Aplicações clássicas",
        corpo: t`
- **Tempo de uma aplicação:** de $M=C(1+i)^t$, isola-se $t=\frac{\log(M/C)}{\log(1+i)}$. Para dobrar, $M/C=2$.
- **Terremotos:** $M=\log\frac{A}{A_0}$, em que $A$ é a amplitude da onda. Cada +1 de magnitude é ×10 na amplitude.
- **Acidez:** $\text{pH}=-\log[\text{H}^+]$. Pouco hidrogênio, pH alto.
- **Mudança de base:** $\log_ba=\frac{\log a}{\log b}$ (permite usar a tabela dada).
`,
        formula: t`\log_b a=\frac{\log a}{\log b}`,
      },
    ],
    armadilhas: [
      t`**Logaritmo da soma.** $\log(a+c)$ **não** é $\log a+\log c$. A soma só aparece quando há multiplicação dentro.`,
      t`**Esquecer a base 10 quando ela não aparece.**`,
      t`**Aplicar potência errada.** $\log a^{n}=n\log a$, mas $(\log a)^{n}$ é outra coisa.`,
      t`**Esquecer a diferença de escala em terremotos.** Diferença de 2 na magnitude é fator de $10^2$ na amplitude (e não 2 vezes).`,
    ],
    viz: "logaritmo",
    vizLegenda: "A curva vermelha (exponencial) e a azul (logaritmo) são espelhos uma da outra na reta pontilhada. O ponto vermelho (y, x) e o azul (x, y) trocam as coordenadas.",
    exercicios: [
      q("facil",
        t`O valor de $\log_{2}32$ é:`,
        ["2", "4", "5", "6", "16"], 2,
        t`Pergunta: 2 elevado a quanto dá 32? $2^5=32$, então $\log_232=5$.`),
      q("medio",
        t`Sabendo que $\log2=0{,}30$, o valor de $\log8+\log5$ é:`,
        ["1,2", "1,5", "1,9", "1,6", "2,1"], 3,
        t`- $\log8=\log2^3=3\cdot0{,}30=0{,}90$
- $\log5=\log\frac{10}{2}=1-0{,}30=0{,}70$

Soma: $0{,}90+0{,}70=1{,}60$.

Conferindo por outra via: $\log8+\log5=\log40=\log(4\cdot10)=0{,}60+1=1{,}60$ ✓.`),
      q("dificil",
        t`Um capital é aplicado a juros compostos de 10% ao ano. Considerando $\log2=0{,}30$ e $\log1{,}1=0{,}04$, em quanto tempo o capital dobra?`,
        ["7,5 anos", "5 anos", "10 anos", "12,5 anos", "20 anos"], 0,
        t`Dobrar significa $(1{,}1)^t=2$.

Aplicando log dos dois lados: $t\cdot\log1{,}1=\log2$, então $t=\frac{0{,}30}{0{,}04}=7{,}5$ anos.`),
      q("dificil",
        t`A magnitude de um terremoto é dada por $M=\log\frac{A}{A_0}$, em que $A$ é a amplitude da onda sísmica e $A_0$ é uma amplitude de referência. Um terremoto de magnitude 7 tem a amplitude da onda quantas vezes maior que a de um de magnitude 5?`,
        ["2", "20", "200", "100", "10.000"], 3,
        t`Para magnitude 7: $\frac{A_7}{A_0}=10^7$. Para magnitude 5: $\frac{A_5}{A_0}=10^5$.

Razão: $\frac{A_7}{A_5}=\frac{10^7}{10^5}=10^2=100$.

Dois pontos de diferença na magnitude equivalem a ×100 na amplitude.`),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "progressoes",
    area: "algebra",
    titulo: "Progressões aritmética e geométrica",
    resumo: "Sequências em que cada termo soma (PA) ou multiplica (PG) um valor fixo, com a fórmula do termo e da soma.",
    incidencia: "media",
    competencias: [4, 5],
    cotidiano: {
      titulo: "O cofrinho que aumenta e a bactéria que multiplica",
      texto: t`
Você guarda R$ 50 no primeiro mês e a cada mês põe R$ 20 a mais que no anterior: 50, 70, 90, 110… Cada passo **soma** a mesma quantia: é uma **PA**.

Já uma colônia de bactérias que começa com 3 e triplica por dia vai 3, 9, 27, 81… Cada passo **multiplica** pelo mesmo número: é uma **PG**. A diferença entre as duas é a diferença entre crescer em linha reta e crescer em explosão.
`,
    },
    secoes: [
      {
        titulo: "Progressão aritmética (PA)",
        corpo: t`
Cada termo é o anterior **mais** uma constante $r$ (a razão). Para chegar ao $n$-ésimo termo você parte do primeiro e dá $n-1$ passos de tamanho $r$.

Na PA 7, 10, 13, … a razão é 3 e o 20º termo é $7+19\cdot3=64$.
`,
        formula: t`a_n=a_1+(n-1)\cdot r`,
      },
      {
        titulo: "Soma dos termos da PA",
        corpo: t`
Gauss descobriu, ainda menino, que $1+2+\cdots+100$ se resolve juntando as pontas: $1+100=101$, $2+99=101$, e assim por diante, 50 pares iguais, total $50\cdot101=5050$.

É a ideia da fórmula: média do primeiro e do último termo, vezes a quantidade de termos.
`,
        formula: t`S_n=\frac{(a_1+a_n)\cdot n}{2}`,
      },
      {
        titulo: "Progressão geométrica (PG)",
        corpo: t`
Cada termo é o anterior **vezes** uma constante $q$. O termo geral e a soma são:

Se $|q|<1$ e a PG é infinita, a soma "converge": $S=\frac{a_1}{1-q}$. Exemplo: $1+\frac{1}{2}+\frac{1}{4}+\cdots=2$.
`,
        formula: t`a_n=a_1\cdot q^{\,n-1}\qquad S_n=a_1\cdot\frac{q^{n}-1}{q-1}`,
      },
      {
        titulo: "Como reconhecer e quanto contar",
        corpo: t`
Olhe a diferença e a razão entre termos vizinhos: se a **diferença** é constante, é PA; se a **razão** é constante, é PG. Juros simples dão PA; juros compostos dão PG.

Para contar termos de uma PA entre dois valores: $n=\frac{a_n-a_1}{r}+1$. Ex.: de 5 a 50 de 3 em 3 são $\frac{50-5}{3}+1=16$ termos; já de 5 a 50 de 4 em 4 a conta não fecha em número inteiro, então 50 não é termo dessa PA.
`,
      },
    ],
    armadilhas: [
      t`**Usar $n$ em vez de $n-1$** no termo geral. O 1º termo tem **zero** passos.`,
      t`**Confundir PA com PG.** 2, 4, 6 é PA (soma 2); 2, 4, 8 é PG (vezes 2).`,
      t`**Contar errado quantos termos há.** Entre 5 e 50 com razão 5, são 10 termos, e não 9.`,
      t`**Usar a soma da PA quando só queria o termo** (ou o contrário).`,
    ],
    viz: "progressoes",
    vizLegenda: "Alterne entre PA e PG com a mesma razão aparente. Na PA as barras sobem em degraus iguais; na PG, os degraus crescem.",
    exercicios: [
      q("facil",
        t`Na progressão aritmética 7, 10, 13, 16, …, o 20º termo é:`,
        ["57", "60", "64", "67", "70"], 2,
        t`$r=3$ e $a_1=7$. $a_{20}=7+19\cdot3=7+57=64$.`),
      q("facil",
        t`A soma dos números inteiros de 1 até 100 é:`,
        ["5.000", "5.050", "5.100", "10.100", "4.950"], 1,
        t`$S=\frac{(1+100)\cdot100}{2}=\frac{101\cdot100}{2}=5.050$.`),
      q("medio",
        t`Uma pessoa começa uma poupança depositando R$ 50,00 no primeiro mês, e a cada mês deposita R$ 20,00 a mais que no mês anterior. O total depositado ao fim de 12 meses é:`,
        ["R$ 1.600,00", "R$ 2.400,00", "R$ 3.240,00", "R$ 1.920,00", "R$ 1.560,00"], 3,
        t`PA com $a_1=50$ e $r=20$.

$a_{12}=50+11\cdot20=270$.

$S_{12}=\frac{(50+270)\cdot12}{2}=\frac{320\cdot12}{2}=1.920$.`),
      q("medio",
        t`Uma colônia começa com 3 bactérias no primeiro dia, e a quantidade triplica a cada dia. No sexto dia, haverá:`,
        ["18", "243", "1.458", "2.187", "729"], 4,
        t`PG com $a_1=3$ e $q=3$.

$a_6=3\cdot3^{5}=3\cdot243=729$.

(2.187 é $3^7$, de contar um passo a mais.)`),
    ],
  },
];
