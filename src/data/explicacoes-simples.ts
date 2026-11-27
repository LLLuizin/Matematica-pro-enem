import type { Topico } from "./types";

/** Uma explicação curta, em linguagem direta, para abrir cada assunto. */
export const EXPLICACAO_SIMPLES: Record<string, string> = {
  "fracoes": "Fração é um jeito de mostrar uma parte de algo inteiro. O número de baixo diz em quantas partes iguais dividimos; o de cima diz quantas partes estamos usando.",
  "razao-proporcao": "Razão é uma comparação feita por divisão. Proporção acontece quando duas comparações têm o mesmo valor. A regra de três ajuda a descobrir um número que está faltando.",
  "porcentagem": "Porcentagem significa uma parte de cada 100. Para calcular, transforme a porcentagem em número decimal e multiplique pelo valor total.",
  "juros": "Juros são o valor a mais que aparece quando pegamos dinheiro emprestado ou deixamos dinheiro aplicado. Nos juros compostos, os juros também passam a render.",
  "potencias-notacao": "Potência é uma multiplicação repetida. A notação científica é um jeito curto de escrever números enormes ou muito pequenos usando potências de 10.",
  "mmc-mdc": "Use o MMC quando eventos precisam voltar a acontecer juntos. Use o MDC quando quiser dividir quantidades em grupos iguais, do maior tamanho possível e sem sobras.",
  "unidades": "Antes de fazer a conta, deixe tudo na mesma unidade. Lembre que área muda de 100 em 100 e volume muda de 1.000 em 1.000 a cada mudança de unidade.",
  "funcao-conceito": "Função é uma regra: você coloca um valor de entrada e ela devolve um único resultado. O domínio reúne os valores que podem entrar; a imagem reúne os resultados que aparecem.",
  "sistemas-matrizes": "Um sistema reúne duas ou mais equações que precisam ser verdadeiras ao mesmo tempo. Resolver é encontrar os valores que funcionam em todas elas.",
  "equacoes-1grau": "Equação é uma igualdade com um valor desconhecido. Pense numa balança: tudo o que você faz de um lado precisa fazer do outro para manter o equilíbrio.",
  "equacao-2grau": "Na equação do segundo grau, a incógnita aparece elevada ao quadrado. Resolver significa descobrir quais valores fazem a igualdade ficar verdadeira.",
  "funcao-afim": "A função afim descreve situações em que uma quantidade começa com um valor fixo e depois aumenta ou diminui sempre no mesmo ritmo.",
  "funcao-quadratica": "A função quadrática forma uma parábola. Ela ajuda a encontrar situações de máximo ou mínimo, como a maior altura de um objeto lançado.",
  "funcao-exponencial": "Na função exponencial, a quantidade é multiplicada pelo mesmo fator em intervalos iguais. Por isso ela pode crescer ou diminuir cada vez mais rápido.",
  "logaritmo": "Logaritmo responde à pergunta: a que expoente preciso elevar uma base para chegar a este número? Ele desfaz uma potência.",
  "progressoes": "Progressão é uma sequência que segue uma regra. Na PA, somamos sempre o mesmo número; na PG, multiplicamos sempre pelo mesmo número.",
  "graficos-tabelas": "Leia primeiro o título, as legendas, as unidades e a escala. Depois compare os dados. Um gráfico pode parecer mostrar uma diferença enorme só porque o eixo foi cortado.",
  "media-mediana-moda": "Média é o total dividido pela quantidade. Mediana é o valor que fica no meio quando os dados estão em ordem. Moda é o valor que mais se repete.",
  "desvio-padrao": "O desvio padrão mostra se os valores costumam ficar perto da média ou espalhados longe dela. Quanto maior, mais diferentes são os dados entre si.",
  "analise-combinatoria": "Análise combinatória é uma forma de contar possibilidades sem precisar escrever todas. A pergunta principal é: a ordem dos elementos faz diferença?",
  "probabilidade": "Probabilidade mede a chance de algo acontecer. Em situações simples, dividimos o número de resultados que servem pelo número de resultados possíveis.",
  "angulos-triangulos": "Ângulos medem abertura. Em triângulos, a soma dos três ângulos internos é 180°. Pitágoras relaciona os lados de um triângulo retângulo.",
  "semelhanca-escala": "Figuras semelhantes têm o mesmo formato, mas podem ter tamanhos diferentes. A escala compara o tamanho do desenho com o tamanho real.",
  "areas-perimetros": "Perímetro é a medida do contorno. Área é o espaço que a figura ocupa por dentro. São medidas diferentes e usam unidades diferentes.",
  "circunferencia": "Circunferência é a linha em volta do círculo. O comprimento depende do raio e de π; a área mede toda a região de dentro.",
  "geometria-espacial": "Para calcular o volume, descubra quanto espaço cabe dentro do sólido. Em prismas e cilindros, multiplique a área da base pela altura.",
  "trigonometria-triangulo": "No triângulo retângulo, seno, cosseno e tangente comparam os lados em relação a um ângulo. Eles ajudam a descobrir alturas e distâncias.",
  "trigonometria-ciclo": "O ciclo trigonométrico transforma ângulos em posições numa circunferência. Seno e cosseno ajudam a descrever movimentos que se repetem.",
  "geometria-analitica": "A geometria analítica usa números e coordenadas para localizar pontos e estudar retas e circunferências no plano.",
};

export function explicacaoSimples(topico: Pick<Topico, "slug" | "resumo">) {
  return EXPLICACAO_SIMPLES[topico.slug] ?? topico.resumo;
}
