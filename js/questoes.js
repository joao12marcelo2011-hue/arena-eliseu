const CHAPTERS = [
  { cap: 2, title: "Sucessão e Betel", resumo: "Redemoinho, porção dobrada, capa no Jordão, sal em Jericó e 42 rapazes em Betel." },
  { cap: 3, title: "Aliança dos 3 Reis", resumo: "Jorão, Josafá e Edom; covas no vale, águas como sangue e sacrifício de Mesa." },
  { cap: 4, title: "Quatro Milagres", resumo: "Azeite da viúva, filho da sunamita, farinha na panela e 20 pães para 100 homens." },
  { cap: 5, title: "Naamã e Geazi", resumo: "7 mergulhos no Jordão, recusa do presente e a lepra transferida a Geazi." },
  { cap: 6, title: "Dotã e Cerco", resumo: "Machado flutua, carros de fogo em Dotã, cegueira dos sírios e fome em Samaria." },
  { cap: 7, title: "Os 4 Leprosos", resumo: "Abundância profetizada, arraial vazio e capitão atropelado na porta." },
  { cap: 8, title: "7 Anos e Hazael", resumo: "Restituição da sunamita, cobertor molhado em Ben-Hadade, Jeorão e Acazias." },
  { cap: 9, title: "Unção de Jeú", resumo: "Jeú ungido em Ramote-Gileade; mortes de Jorão, Acazias e Jezabel." }
];

const QUESTIONS = [
  { id: "Q001", cap: 2, type: "me", q: "De qual cidade Elias partiu com Eliseu antes de ser elevado?", opts: ["Betel", "Jericó", "Gilgal", "Samaria"], ans: 2, exp: "2 Rs 2:1: Elias partiu com Eliseu de Gilgal." },
  { id: "Q002", cap: 2, type: "me", q: "Qual foi a sequência correta antes do rio Jordão?", opts: ["Gilgal → Jericó → Betel", "Gilgal → Betel → Jericó", "Betel → Gilgal → Jericó", "Jericó → Betel → Gilgal"], ans: 1, exp: "2 Rs 2:1-6: Gilgal, Betel, Jericó e Jordão." },
  { id: "Q004", cap: 2, type: "me", q: "Quantos filhos dos profetas pararam defronte ao Jordão?", opts: ["20", "40", "50", "100"], ans: 2, exp: "2 Rs 2:7: foram cinquenta homens." },
  { id: "Q007", cap: 2, type: "vf", q: "Elias garantiu a porção dobrada mesmo sem Eliseu vê-lo subir.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. A condição era vê-lo ao ser tomado (2 Rs 2:10)." },
  { id: "Q008", cap: 2, type: "me", q: "Como Elias subiu ao céu após o carro e os cavalos de fogo os separarem?", opts: ["Sobre os cavalos de fogo", "Num redemoinho", "Dentro do carro de fogo", "Caminhando numa nuvem"], ans: 1, exp: "Pegadinha clássica: o carro e os cavalos os separaram, e Elias subiu num redemoinho (2 Rs 2:11)." },
  { id: "Q014", cap: 2, type: "me", q: "O que Eliseu pediu para tornar saudáveis as águas ruins de Jericó?", opts: ["Um pau cortado", "Uma salva nova com sal", "Um pouco de farinha", "Uma botija de azeite"], ans: 1, exp: "2 Rs 2:20: 'Trazei-me uma salva nova e ponde nela sal.'" },
  { id: "Q015", cap: 2, type: "me", q: "Quantos rapazes foram despedaçados pelas ursas em Betel?", opts: ["24", "42", "50", "70"], ans: 1, exp: "2 Rs 2:24 registra quarenta e dois rapazes." },
  { id: "Q018", cap: 3, type: "me", q: "Qual tributo Mesa pagava ao rei de Israel antes da revolta?", opts: ["10 talentos de prata", "100 mil cordeiros e 100 mil carneiros com lã", "40 camelos carregados", "2 medidas de cevada"], ans: 1, exp: "2 Rs 3:4: cem mil cordeiros e cem mil carneiros com sua lã." },
  { id: "Q023", cap: 3, type: "me", q: "O que Eliseu pediu para que viesse sobre ele a mão do Senhor?", opts: ["Um tangedor", "Uma salva com sal", "Uma almotolia", "Um livro"], ans: 0, exp: "2 Rs 3:15: 'Trazei-me um tangedor.'" },
  { id: "Q025", cap: 3, type: "vf", q: "Eliseu profetizou vento forte e chuva abundante para encher o vale.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. 'Não vereis vento e não vereis chuva' (2 Rs 3:17)." },
  { id: "Q032", cap: 4, type: "me", q: "O que a viúva de um dos filhos dos profetas respondeu ter em casa?", opts: ["Um cesto de pães", "Uma botija de azeite", "Duas moedas de prata", "Uma saca de farinha"], ans: 1, exp: "2 Rs 4:2: 'Tua serva não tem nada em casa, senão uma botija de azeite.'" },
  { id: "Q037", cap: 4, type: "ms", q: "Marque TODOS os itens colocados no quarto de Eliseu em Suném:", opts: ["Cama", "Mesa", "Cadeira", "Candeeiro"], ans: [0, 1, 2, 3], exp: "2 Rs 4:10 lista cama, mesa, cadeira e candeeiro." },
  { id: "Q047", cap: 4, type: "me", q: "O que o filho da sunamita fez antes de abrir os olhos?", opts: ["Suspirou fundo", "Espirrou sete vezes", "Chamou a mãe", "Bebeu água"], ans: 1, exp: "2 Rs 4:35: o menino espirrou sete vezes." },
  { id: "Q049", cap: 4, type: "me", q: "O que Eliseu lançou na panela com caldo venenoso em Gilgal?", opts: ["Sal", "Azeite", "Farinha", "Água"], ans: 2, exp: "2 Rs 4:41: pediu farinha (o sal foi em Jericó)." },
  { id: "Q052", cap: 4, type: "me", q: "Quantos pães de cevada alimentaram cem homens em 2 Reis 4:42-44?", opts: ["5 pães", "12 pães", "20 pães", "40 pães"], ans: 2, exp: "2 Rs 4:42: vinte pães de cevada e espigas verdes." },
  { id: "Q058", cap: 5, type: "me", q: "Quais rios de Damasco Naamã citou com indignação?", opts: ["Eufrates e Tigre", "Abana e Farpar", "Jaboque e Arnom", "Quisom e Cedrom"], ans: 1, exp: "2 Rs 5:12 cita Abana e Farpar." },
  { id: "Q060", cap: 5, type: "me", q: "Quantas vezes Naamã mergulhou no Jordão?", opts: ["3", "5", "7", "10"], ans: 2, exp: "2 Rs 5:14: sete vezes." },
  { id: "Q066", cap: 5, type: "me", q: "Quanto Geazi pediu a Naamã em nome de Eliseu?", opts: ["Dois talentos de prata e duas mudas de vestidos", "Um talento de prata e duas mudas de vestidos", "Dez talentos de prata", "Um talento de ouro"], ans: 1, exp: "Pegadinha: Geazi pediu 1 talento (v. 22), mas Naamã insistiu em dar 2 talentos (v. 23)." },
  { id: "Q069", cap: 5, type: "vf", q: "A lepra de Naamã ficou apenas com Geazi, sem atingir sua descendência.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. A sentença incluía Geazi e sua semente (2 Rs 5:27)." },
  { id: "Q073", cap: 6, type: "me", q: "O que Eliseu lançou no Jordão para o ferro do machado flutuar?", opts: ["Capa", "Um pau cortado", "Sal", "Bordão"], ans: 1, exp: "2 Rs 6:6: cortou um pau e lançou ali." },
  { id: "Q075", cap: 6, type: "me", q: "Em que cidade Eliseu estava cercado pelos sírios com carros de fogo?", opts: ["Jericó", "Dotã", "Suném", "Jezreel"], ans: 1, exp: "2 Rs 6:13-14 identifica Dotã." },
  { id: "Q084", cap: 6, type: "me", q: "Na grande fome em Samaria, por quanto foi vendida a cabeça de um jumento?", opts: ["30 peças de prata", "50 peças de prata", "80 peças de prata", "100 peças de prata"], ans: 2, exp: "2 Rs 6:25: oitenta peças de prata (e a quarta parte de um cabo de esterco de pombas por cinco peças)." },
  { id: "Q092", cap: 7, type: "me", q: "Quantos leprosos estavam à porta de Samaria?", opts: ["2", "3", "4", "7"], ans: 2, exp: "2 Rs 7:3: quatro homens leprosos." },
  { id: "Q098", cap: 7, type: "me", q: "Quantos cavalos de carro o rei realmente enviou após os sírios?", opts: ["5", "2", "10", "1"], ans: 1, exp: "Pegadinha: sugeriram 5 (v.13), mas enviaram 2 (v.14)." },
  { id: "Q104", cap: 8, type: "me", q: "Quantos anos durou a fome anunciada por Eliseu à mulher sunamita?", opts: ["3 anos", "5 anos", "7 anos", "10 anos"], ans: 2, exp: "2 Rs 8:1: o Senhor havia chamado a fome para vir sobre a terra por sete anos." },
  { id: "Q107", cap: 8, type: "me", q: "Quantos camelos carregados Hazael levou a Eliseu?", opts: ["10", "20", "40", "70"], ans: 2, exp: "2 Rs 8:9: quarenta camelos carregados." },
  { id: "Q112", cap: 8, type: "me", q: "Como Hazael matou Ben-Hadade?", opts: ["Flecha", "Cobertor molhado", "Veneno", "Espada"], ans: 1, exp: "2 Rs 8:15: cobertor molhado na água." },
  { id: "Q124", cap: 9, type: "me", q: "Onde Jorão e Acazias encontraram Jeú?", opts: ["Porta de Samaria", "Campo de Nabote", "Vale de Edom", "Rio Jordão"], ans: 1, exp: "2 Rs 9:21: no pedaço de campo de Nabote, o jezreelita." },
  { id: "Q128", cap: 9, type: "me", q: "Quem lançou Jezabel da janela abaixo?", opts: ["Capitães", "Dois ou três eunucos", "Profetas", "Servos"], ans: 1, exp: "2 Rs 9:32-33: dois ou três eunucos." },
  { id: "Q130", cap: 9, type: "vf", q: "Eliseu foi pessoalmente a Ramote-Gileade ungir Jeú como rei.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. Eliseu enviou um dos filhos dos profetas (2 Rs 9:1-3)." }
];

const PAIR_SETS = [
  [
    ["Sal na fonte", "2 Reis 2"],
    ["Covas no vale", "2 Reis 3"],
    ["20 pães para 100", "2 Reis 4"],
    ["7 mergulhos", "2 Reis 5"],
    ["Ferro flutua", "2 Reis 6"],
    ["4 leprosos", "2 Reis 7"]
  ],
  [
    ["42 rapazes em Betel", "2 Reis 2"],
    ["Um tangedor", "2 Reis 3"],
    ["Espirrou 7 vezes", "2 Reis 4"],
    ["Lepra de Geazi", "2 Reis 5"],
    ["Cobertor molhado", "2 Reis 8"],
    ["Campo de Nabote", "2 Reis 9"]
  ],
  [
    ["Redemoinho e capa", "2 Reis 2"],
    ["Abana e Farpar", "2 Reis 5"],
    ["Carros em Dotã", "2 Reis 6"],
    ["2 cavalos de carro", "2 Reis 7"],
    ["40 camelos", "2 Reis 8"],
    ["Unção de Jeú", "2 Reis 9"]
  ]
];

const SCHEDULE = [
  "Semana 1 (18–24/12): Leitura atenta de 2 Reis 2 e 3",
  "Semana 2 (25–31/12): Leitura de 2 Reis 4 e 5 + revisão de números",
  "Semana 3 (01–07/01): Leitura de 2 Reis 6 e 7 + atenção às pegadinhas",
  "Semana 4 (08–14/01): Leitura de 2 Reis 8 e 9 + unção de Jeú",
  "Reta Final (15–22/01): Caderno de Erros + Simulado 1h",
  "Dia D (23/01/2027): Caneta preta/azul às 14h (tolerância 20 min)"
];
