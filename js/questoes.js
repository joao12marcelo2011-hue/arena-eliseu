const CHAPTERS = [
  {
    cap: 2,
    versos: "2 Rs 2:1–25",
    title: "Sucessão e Betel",
    resumo: "Redemoinho, porção dobrada, capa no Jordão, sal em Jericó e 42 rapazes em Betel.",
    destaque: "50 profetas • 3 dias • 42 rapazes",
    pegadinha: "Elias subiu num redemoinho — não no carro de fogo. O carro e os cavalos apenas separaram os dois (v. 11)."
  },
  {
    cap: 3,
    versos: "2 Rs 3:1–27",
    title: "Aliança dos 3 Reis",
    resumo: "Jorão, Josafá e Edom; covas no vale, águas como sangue e sacrifício de Mesa.",
    destaque: "3 reis • 7 dias • 100 mil cordeiros",
    pegadinha: "Eliseu garantiu: não haveria vento nem chuva para encher o vale de água (v. 17)."
  },
  {
    cap: 4,
    versos: "2 Rs 4:1–44",
    title: "Quatro Milagres",
    resumo: "Azeite da viúva, filho da sunamita, farinha na panela e 20 pães para 100 homens.",
    destaque: "7 espirros • 20 pães • 100 homens",
    pegadinha: "Na panela envenenada em Gilgal foi farinha (v. 41); o sal foi nas águas de Jericó (2:20)."
  },
  {
    cap: 5,
    versos: "2 Rs 5:1–27",
    title: "Naamã e Geazi",
    resumo: "7 mergulhos no Jordão, recusa do presente e a lepra transferida a Geazi.",
    destaque: "7 mergulhos • 1 vs 2 talentos",
    pegadinha: "Geazi pediu 1 talento de prata (v. 22), mas Naamã insistiu em dar 2 talentos (v. 23)."
  },
  {
    cap: 6,
    versos: "2 Rs 6:1–33",
    title: "Dotã e Cerco",
    resumo: "Machado flutua, carros de fogo em Dotã, cegueira dos sírios e fome em Samaria.",
    destaque: "Dotã • 80 peças de prata",
    pegadinha: "Em Samaria, Eliseu não mandou ferir os sírios cegos: deu pão e água e os despediu (v. 22–23)."
  },
  {
    cap: 7,
    versos: "2 Rs 7:1–20",
    title: "Os 4 Leprosos",
    resumo: "Abundância profetizada, arraial vazio e capitão atropelado na porta.",
    destaque: "4 leprosos • 2 cavalos • 1 siclo",
    pegadinha: "Um servo sugeriu 5 cavalos (v. 13), mas foram enviados apenas 2 cavalos de carro (v. 14)."
  },
  {
    cap: 8,
    versos: "2 Rs 8:1–29",
    title: "7 Anos e Hazael",
    resumo: "Restituição da sunamita, cobertor molhado em Ben-Hadade, Jeorão e Acazias.",
    destaque: "7 anos • 40 camelos",
    pegadinha: "Ben-Hadade não morreu por veneno ou espada: Hazael usou um cobertor molhado na água (v. 15)."
  },
  {
    cap: 9,
    versos: "2 Rs 9:1–37",
    title: "Unção de Jeú",
    resumo: "Jeú ungido em Ramote-Gileade; mortes de Jorão, Acazias e Jezabel.",
    destaque: "Campo de Nabote • Jezabel",
    pegadinha: "Eliseu não foi pessoalmente a Ramote-Gileade: enviou um dos filhos dos profetas (v. 1–3)."
  }
];

const KEY_NUMBERS = [
  { num: "50", label: "Profetas no Jordão (2:7)" },
  { num: "3 dias", label: "Buscando Elias (2:17)" },
  { num: "42", label: "Rapazes em Betel (2:24)" },
  { num: "100 mil", label: "Cordeiros e carneiros (3:4)" },
  { num: "7 dias", label: "Marcha sem água (3:9)" },
  { num: "7", label: "Espirros do menino (4:35)" },
  { num: "20 / 100", label: "Pães para homens (4:42)" },
  { num: "7", label: "Mergulhos de Naamã (5:14)" },
  { num: "1 vs 2", label: "Talentos de Geazi (5:22–23)" },
  { num: "80", label: "Peças cabeça jumento (6:25)" },
  { num: "1 siclo", label: "Farinha fina (7:1)" },
  { num: "4 / 2", label: "Leprosos / cavalos (7:3,14)" },
  { num: "7 anos", label: "Fome da sunamita (8:1)" },
  { num: "40", label: "Camelos de Hazael (8:9)" },
  { num: "2 ou 3", label: "Eunucos e Jezabel (9:32)" }
];

const QUESTIONS = [
  { id: "Q001", cap: 2, type: "me", q: "De qual cidade Elias partiu com Eliseu antes de ser elevado?", opts: ["Betel", "Jericó", "Gilgal", "Samaria"], ans: 2, exp: "2 Rs 2:1: Elias partiu com Eliseu de Gilgal." },
  { id: "Q002", cap: 2, type: "me", q: "Qual foi a sequência correta antes do rio Jordão?", opts: ["Gilgal → Jericó → Betel", "Gilgal → Betel → Jericó", "Betel → Gilgal → Jericó", "Jericó → Betel → Gilgal"], ans: 1, exp: "2 Rs 2:1-6: Gilgal, Betel, Jericó e Jordão." },
  { id: "Q004", cap: 2, type: "me", q: "Quantos filhos dos profetas pararam defronte ao Jordão?", opts: ["20", "40", "50", "100"], ans: 2, exp: "2 Rs 2:7: foram cinquenta homens." },
  { id: "Q007", cap: 2, type: "vf", q: "Elias garantiu a porção dobrada mesmo sem Eliseu vê-lo subir.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. A condição era vê-lo ao ser tomado (2 Rs 2:10)." },
  { id: "Q008", cap: 2, type: "me", q: "Como Elias subiu ao céu após o carro e os cavalos de fogo os separarem?", opts: ["Sobre os cavalos de fogo", "Num redemoinho", "Dentro do carro de fogo", "Caminhando numa nuvem"], ans: 1, exp: "Pegadinha clássica: o carro e os cavalos os separaram, e Elias subiu num redemoinho (2 Rs 2:11)." },
  { id: "Q009", cap: 2, type: "me", q: "O que Eliseu clamou ao ver Elias ser elevado ao céu?", opts: ["Meu pai, meu pai, carros de Israel e seus cavaleiros!", "Onde está o Senhor, Deus de Elias?", "Eis que os que estão conosco são mais!", "O Senhor ouviu a minha oração!"], ans: 0, exp: "2 Rs 2:12 registra esse clamor de Eliseu ao ver a ascensão de Elias." },
  { id: "Q012", cap: 2, type: "me", q: "Qual era o problema de Jericó relatado pelos homens da cidade a Eliseu?", opts: ["Muralhas caídas e falta de comida", "Cerco dos sírios no vale", "Águas más e terra estéril", "Seca que durava três anos"], ans: 2, exp: "2 Rs 2:19: a situação da cidade é boa, mas as águas são más e a terra é estéril." },
  { id: "Q014", cap: 2, type: "me", q: "O que Eliseu pediu para tornar saudáveis as águas ruins de Jericó?", opts: ["Um pau cortado", "Uma salva nova com sal", "Um pouco de farinha", "Uma botija de azeite"], ans: 1, exp: "2 Rs 2:20: 'Trazei-me uma salva nova e ponde nela sal.'" },
  { id: "Q015", cap: 2, type: "me", q: "Quantos rapazes foram despedaçados pelas ursas em Betel?", opts: ["24", "42", "50", "70"], ans: 1, exp: "2 Rs 2:24 registra quarenta e dois rapazes." },
  { id: "Q016", cap: 2, type: "me", q: "Por quantos dias os 50 filhos dos profetas buscaram Elias nos montes e vales?", opts: ["1 dia", "3 dias", "7 dias", "40 dias"], ans: 1, exp: "2 Rs 2:17: buscaram-no por três dias e não o acharam." },

  { id: "Q018", cap: 3, type: "me", q: "Qual tributo Mesa pagava ao rei de Israel antes da revolta?", opts: ["10 talentos de prata", "100 mil cordeiros e 100 mil carneiros com lã", "40 camelos carregados", "2 medidas de cevada"], ans: 1, exp: "2 Rs 3:4: cem mil cordeiros e cem mil carneiros com sua lã." },
  { id: "Q019", cap: 3, type: "me", q: "Como um servo apresentou Eliseu quando Josafá perguntou por um profeta?", opts: ["Aquele que deitava água sobre as mãos de Elias", "O vidente de Dotã e Samaria", "O homem que sarou as águas de Betel", "O filho do profeta de Gilgal"], ans: 0, exp: "2 Rs 3:11: 'Aqui está Eliseu, filho de Safate, que deitava água sobre as mãos de Elias.'" },
  { id: "Q020", cap: 3, type: "me", q: "Por quantos dias os três reis caminharam sem água pelo deserto de Edom?", opts: ["3 dias", "5 dias", "7 dias", "12 dias"], ans: 2, exp: "2 Rs 3:9: rodearam pelo caminho de sete dias e não houve água." },
  { id: "Q023", cap: 3, type: "me", q: "O que Eliseu pediu para que viesse sobre ele a mão do Senhor?", opts: ["Um tangedor", "Uma salva com sal", "Uma almotolia", "Um livro"], ans: 0, exp: "2 Rs 3:15: 'Trazei-me um tangedor.'" },
  { id: "Q025", cap: 3, type: "vf", q: "Eliseu profetizou vento forte e chuva abundante para encher o vale.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. 'Não vereis vento e não vereis chuva' (2 Rs 3:17)." },
  { id: "Q027", cap: 3, type: "me", q: "Por que os moabitas acharam que o vale estava cheio de sangue?", opts: ["Os reis derramaram sangue de touros", "O reflexo do sol nas águas defronte", "Houve chuva vermelha do deserto", "Eliseu lançou barro no rio"], ans: 1, exp: "2 Rs 3:22: o sol nasceu sobre as águas, e os moabitas as viram vermelhas como sangue." },
  { id: "Q028", cap: 3, type: "ms", q: "Quais três reis se uniram contra Moabe em 2 Reis 3?", opts: ["Jorão (Israel)", "Josafá (Judá)", "Rei de Edom", "Rei da Síria"], ans: [0, 1, 2], exp: "2 Rs 3:6-9: uniram-se o rei de Israel, o rei de Judá e o rei de Edom." },
  { id: "Q029", cap: 3, type: "me", q: "O que Mesa, rei de Moabe, fez sobre o muro ao ver a derrota iminente?", opts: ["Rendeu-se ao rei de Judá", "Queimou as tendas do arraial", "Ofereceu seu filho primogênito em holocausto", "Fugiu com 700 cavaleiros"], ans: 2, exp: "2 Rs 3:27: tomou seu filho primogênito e o ofereceu em holocausto sobre o muro." },

  { id: "Q032", cap: 4, type: "me", q: "O que a viúva de um dos filhos dos profetas respondeu ter em casa?", opts: ["Um cesto de pães", "Uma botija de azeite", "Duas moedas de prata", "Uma saca de farinha"], ans: 1, exp: "2 Rs 4:2: 'Tua serva não tem nada em casa, senão uma botija de azeite.'" },
  { id: "Q033", cap: 4, type: "me", q: "De qual lugar veio o homem que trouxe os 20 pães de cevada?", opts: ["Suném", "Baal-Salisa", "Gilgal", "Dotã"], ans: 1, exp: "2 Rs 4:42: veio um homem de Baal-Salisa." },
  { id: "Q034", cap: 4, type: "me", q: "Quando o azeite da viúva cessou de correr em 2 Reis 4?", opts: ["Ao pôr do sol", "Quando a dívida foi paga", "Quando não houve mais vasilhas vazias", "Na sétima botija"], ans: 2, exp: "2 Rs 4:6: 'Não há mais vasilhas. Então o azeite parou.'" },
  { id: "Q037", cap: 4, type: "ms", q: "Marque TODOS os itens colocados no quarto de Eliseu em Suném:", opts: ["Cama", "Mesa", "Cadeira", "Candeeiro"], ans: [0, 1, 2, 3], exp: "2 Rs 4:10 lista cama, mesa, cadeira e candeeiro." },
  { id: "Q039", cap: 4, type: "me", q: "O que Geazi observou que poderia ser feito pela mulher sunamita?", opts: ["Dar-lhe terras junto ao rei", "Ela não tinha filho e o marido era velho", "Curar a lepra do seu irmão", "Quitar suas dívidas de trigo"], ans: 1, exp: "2 Rs 4:14: 'Ora, ela não tem filho, e seu marido é velho.'" },
  { id: "Q044", cap: 4, type: "vf", q: "O bordão de Eliseu, posto por Geazi sobre o menino morto, o fez ressuscitar.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. Em 2 Rs 4:31, não houve voz nem sentido." },
  { id: "Q047", cap: 4, type: "me", q: "O que o filho da sunamita fez antes de abrir os olhos?", opts: ["Suspirou fundo", "Espirrou sete vezes", "Chamou a mãe", "Bebeu água"], ans: 1, exp: "2 Rs 4:35: o menino espirrou sete vezes." },
  { id: "Q049", cap: 4, type: "me", q: "O que Eliseu lançou na panela com caldo venenoso em Gilgal?", opts: ["Sal", "Azeite", "Farinha", "Água"], ans: 2, exp: "2 Rs 4:41: pediu farinha (o sal foi em Jericó)." },
  { id: "Q052", cap: 4, type: "me", q: "Quantos pães de cevada alimentaram cem homens em 2 Reis 4:42-44?", opts: ["5 pães", "12 pães", "20 pães", "40 pães"], ans: 2, exp: "2 Rs 4:42: vinte pães de cevada e espigas verdes." },
  { id: "Q053", cap: 4, type: "me", q: "O que aconteceu após os cem homens comerem os vinte pães de cevada?", opts: ["Faltou pão para os últimos", "Comeram e ainda sobejou", "Transformaram-se em trigo", "Foram guardados para a viagem"], ans: 1, exp: "2 Rs 4:44: 'Comeram e deixaram sobejar, conforme a palavra do Senhor.'" },

  { id: "Q055", cap: 5, type: "me", q: "O que Naamã pediu a Eliseu para levar de Israel após ser curado?", opts: ["Água do Jordão", "A carga de duas mulas de terra", "A capa de Elias", "Uma botija de azeite"], ans: 1, exp: "2 Rs 5:17: pediu a carga de duas mulas de terra para sacrificar só ao Senhor." },
  { id: "Q057", cap: 5, type: "me", q: "Quem falou à esposa de Naamã sobre o profeta que estava em Samaria?", opts: ["Um mercador de Damasco", "O rei da Síria", "Uma menina israelita levada cativa", "Um dos servos da carruagem"], ans: 2, exp: "2 Rs 5:2-3: uma menina pequena levada cativa da terra de Israel." },
  { id: "Q058", cap: 5, type: "me", q: "Quais rios de Damasco Naamã citou com indignação?", opts: ["Eufrates e Tigre", "Abana e Farpar", "Jaboque e Arnom", "Quisom e Cedrom"], ans: 1, exp: "2 Rs 5:12 cita Abana e Farpar." },
  { id: "Q060", cap: 5, type: "me", q: "Quantas vezes Naamã mergulhou no Jordão?", opts: ["3", "5", "7", "10"], ans: 2, exp: "2 Rs 5:14: sete vezes." },
  { id: "Q063", cap: 5, type: "ms", q: "Marque os bens que Naamã levou consigo da Síria em 2 Reis 5:5:", opts: ["10 talentos de prata", "6 mil siclos de ouro", "10 mudas de vestidos", "40 camelos carregados"], ans: [0, 1, 2], exp: "2 Rs 5:5 cita 10 talentos de prata, 6 mil siclos de ouro e 10 mudas de vestidos." },
  { id: "Q066", cap: 5, type: "me", q: "Quanto Geazi pediu a Naamã em nome de Eliseu?", opts: ["Dois talentos de prata e duas mudas de vestidos", "Um talento de prata e duas mudas de vestidos", "Dez talentos de prata", "Um talento de ouro"], ans: 1, exp: "Pegadinha: Geazi pediu 1 talento (v. 22), mas Naamã insistiu em dar 2 talentos (v. 23)." },
  { id: "Q068", cap: 5, type: "me", q: "Qual pergunta Eliseu fez a Geazi ao desmascarar sua mentira?", opts: ["Quem te enviou ao Jordão?", "Por que tocaste na minha capa?", "Porventura não foi contigo o meu coração?", "Não viste os carros de fogo?"], ans: 2, exp: "2 Rs 5:26: 'Porventura não foi contigo o meu coração, quando aquele homem voltou do seu carro...'" },
  { id: "Q069", cap: 5, type: "vf", q: "A lepra de Naamã ficou apenas com Geazi, sem atingir sua descendência.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. A sentença incluía Geazi e sua semente (2 Rs 5:27)." },

  { id: "Q071", cap: 6, type: "me", q: "Por que o filho dos profetas gritou ao ver o ferro do machado cair no Jordão?", opts: ["Porque era emprestado", "Porque fora herança do seu pai", "Porque era o único no acampamento", "Porque pertencia ao rei"], ans: 0, exp: "2 Rs 6:5: 'Ai, meu senhor! Porque era emprestado!'" },
  { id: "Q073", cap: 6, type: "me", q: "O que Eliseu lançou no Jordão para o ferro do machado flutuar?", opts: ["Capa", "Um pau cortado", "Sal", "Bordão"], ans: 1, exp: "2 Rs 6:6: cortou um pau e lançou ali." },
  { id: "Q075", cap: 6, type: "me", q: "Em que cidade Eliseu estava cercado pelos sírios com carros de fogo?", opts: ["Jericó", "Dotã", "Suném", "Jezreel"], ans: 1, exp: "2 Rs 6:13-14 identifica Dotã." },
  { id: "Q078", cap: 6, type: "me", q: "O que o moço de Eliseu viu quando o Senhor abriu seus olhos em Dotã?", opts: ["O rio secando diante do arraial", "O monte cheio de cavalos e carros de fogo", "Sete anjos com trombetas", "Uma nuvem escura cobrindo a Síria"], ans: 1, exp: "2 Rs 6:17: viu o monte cheio de cavalos e carros de fogo em redor de Eliseu." },
  { id: "Q080", cap: 6, type: "vf", q: "Ao levar os sírios cegos até Samaria, Eliseu mandou matá-los à espada.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. Deu-lhes pão e água e os despediu em paz (2 Rs 6:22-23)." },
  { id: "Q084", cap: 6, type: "me", q: "Na grande fome em Samaria, por quanto foi vendida a cabeça de um jumento?", opts: ["30 peças de prata", "50 peças de prata", "80 peças de prata", "100 peças de prata"], ans: 2, exp: "2 Rs 6:25: oitenta peças de prata (esterco de pombas: cinco peças)." },

  { id: "Q090", cap: 7, type: "me", q: "Por quanto Eliseu profetizou que uma medida de farinha fina seria vendida à porta de Samaria?", opts: ["Um siclo", "Cinco siclos", "Dez peças de prata", "Duas moedas"], ans: 0, exp: "2 Rs 7:1: uma medida de farinha fina por um siclo (e duas medidas de cevada por um siclo)." },
  { id: "Q092", cap: 7, type: "me", q: "Quantos leprosos estavam à porta de Samaria?", opts: ["2", "3", "4", "7"], ans: 2, exp: "2 Rs 7:3: quatro homens leprosos." },
  { id: "Q095", cap: 7, type: "me", q: "Quais reis os sírios pensaram que Israel alugara contra eles?", opts: ["Assírios e caldeus", "Heteus e egípcios", "Moabitas e amonitas", "Filisteus e edomitas"], ans: 1, exp: "2 Rs 7:6: pensaram nos reis dos heteus e nos reis dos egípcios." },
  { id: "Q098", cap: 7, type: "me", q: "Quantos cavalos de carro o rei realmente enviou após os sírios?", opts: ["5", "2", "10", "1"], ans: 1, exp: "Pegadinha: sugeriram 5 (v.13), mas enviaram 2 (v.14)." },
  { id: "Q099", cap: 7, type: "me", q: "O que aconteceu ao capitão cético encarregado da porta de Samaria?", opts: ["Foi preso pelos sírios", "Fugiu com a prata", "Viu a abundância, não comeu e morreu atropelado", "Voltou para seu posto à noite"], ans: 2, exp: "2 Rs 7:17-20: o povo o atropelou na porta, e ele morreu sem comer." },

  { id: "Q104", cap: 8, type: "me", q: "Quantos anos durou a fome anunciada por Eliseu à mulher sunamita?", opts: ["3 anos", "5 anos", "7 anos", "10 anos"], ans: 2, exp: "2 Rs 8:1: a fome veio sobre a terra por sete anos." },
  { id: "Q107", cap: 8, type: "me", q: "Quantos camelos carregados Hazael levou a Eliseu?", opts: ["10", "20", "40", "70"], ans: 2, exp: "2 Rs 8:9: quarenta camelos carregados." },
  { id: "Q109", cap: 8, type: "me", q: "Por que Eliseu chorou ao olhar fixamente para Hazael?", opts: ["Por causa da doença de Ben-Hadade", "Porque previu o mal que Hazael faria a Israel", "Porque Hazael trouxe poucos presentes", "Pela morte da sunamita"], ans: 1, exp: "2 Rs 8:11-12: 'Porque sei o mal que hás de fazer aos filhos de Israel.'" },
  { id: "Q112", cap: 8, type: "me", q: "Como Hazael matou Ben-Hadade?", opts: ["Flecha", "Cobertor molhado", "Veneno", "Espada"], ans: 1, exp: "2 Rs 8:15: cobertor molhado na água." },

  { id: "Q119", cap: 9, type: "me", q: "O que os capitães fizeram logo após Jeú revelar que fora ungido rei?", opts: ["Chamaram Jorão a juízo", "Estenderam suas vestes nos degraus e tocaram a trombeta", "Queimaram o portão da cidade", "Fugiram para Jezreel"], ans: 1, exp: "2 Rs 9:13: estenderam as vestes sobre os degraus, tocaram a trombeta e gritaram 'Jeú reina!'" },
  { id: "Q121", cap: 9, type: "me", q: "Como o atalaia reconheceu de longe que quem se aproximava era Jeú?", opts: ["Pela cor da bandeira", "Pelo som da trombeta", "Pelo modo furioso de conduzir o carro", "Pelo número de cavalos brancos"], ans: 2, exp: "2 Rs 9:20: 'O andar é como o andar de Jeú, porque anda furiosamente.'" },
  { id: "Q124", cap: 9, type: "me", q: "Onde Jorão e Acazias encontraram Jeú?", opts: ["Porta de Samaria", "Campo de Nabote", "Vale de Edom", "Rio Jordão"], ans: 1, exp: "2 Rs 9:21: no pedaço de campo de Nabote, o jezreelita." },
  { id: "Q125", cap: 9, type: "me", q: "Qual palavra profética Jeú lembrou ao mandar jogar Jorão no campo de Nabote?", opts: ["A profecia contra Acabe sobre o sangue de Nabote e seus filhos", "O juízo de Elias sobre Jericó", "A promessa feita ao rei Josafá", "A visão das águas vermelhas"], ans: 0, exp: "2 Rs 9:25-26: Jeú citou a sentença divina proferida sobre a propriedade de Nabote." },
  { id: "Q126", cap: 9, type: "me", q: "O que acharam de Jezabel quando foram sepultá-la?", opts: ["Apenas o manto", "Caveira, pés e palmas das mãos", "Coroa e anéis", "Nada foi achado"], ans: 1, exp: "2 Rs 9:35: apenas a caveira, os pés e as palmas das mãos." },
  { id: "Q128", cap: 9, type: "me", q: "Quem lançou Jezabel da janela abaixo?", opts: ["Capitães", "Dois ou três eunucos", "Profetas", "Servos"], ans: 1, exp: "2 Rs 9:32-33: dois ou três eunucos." },
  { id: "Q130", cap: 9, type: "vf", q: "Eliseu foi pessoalmente a Ramote-Gileade ungir Jeú como rei.", opts: ["Verdadeiro", "Falso"], ans: 1, exp: "Falso. Eliseu enviou um dos filhos dos profetas (2 Rs 9:1-3)." }
];

const SHORT_ANSWERS = [
  { id: "S01", cap: 2, q: "De qual cidade Elias e Eliseu partiram antes de ir a Betel?", a: "Gilgal", accepts: ["gilgal"], ref: "2 Rs 2:1" },
  { id: "S02", cap: 2, q: "O que Elias usou para separar o céu enquanto subia em um redemoinho?", a: "Redemoinho", accepts: ["redemoinho"], ref: "Pegadinha: foi um redemoinho (2 Rs 2:11)" },
  { id: "S03", cap: 2, q: "Quantos rapazes foram despedaçados pelas ursas em Betel?", a: "42", accepts: ["42", "quarenta e dois"], ref: "2 Rs 2:24" },
  { id: "S04", cap: 2, q: "Que ingrediente purificou as águas ruins de Jericó?", a: "Sal", accepts: ["sal", "salva com sal"], ref: "2 Rs 2:20–21" },
  { id: "S05", cap: 3, q: "Que profissional Eliseu pediu para tocar antes de profetizar aos três reis?", a: "Tangedor", accepts: ["tangedor", "um tangedor", "musico"], ref: "2 Rs 3:15" },
  { id: "S06", cap: 4, q: "Qual ingrediente tirou a 'morte' da panela em Gilgal?", a: "Farinha", accepts: ["farinha"], ref: "2 Rs 4:41" },
  { id: "S07", cap: 4, q: "Quantas vezes o filho da sunamita espirrou ao reviver?", a: "7", accepts: ["7", "sete", "sete vezes"], ref: "2 Rs 4:35" },
  { id: "S08", cap: 4, q: "De qual cidade veio o homem dos 20 pães de cevada?", a: "Baal-Salisa", accepts: ["baal-salisa", "baal salisa", "baalsalisa"], ref: "2 Rs 4:42" },
  { id: "S09", cap: 5, q: "Cite um dos rios de Damasco elogiados por Naamã.", a: "Abana ou Farpar", accepts: ["abana", "farpar", "abana e farpar"], ref: "2 Rs 5:12" },
  { id: "S10", cap: 5, q: "Quantos talentos de prata Geazi pediu a Naamã?", a: "1", accepts: ["1", "um", "um talento"], ref: "Pediu 1, recebeu 2 (2 Rs 5:22–23)" },
  { id: "S11", cap: 6, q: "Em que cidade Eliseu foi cercado pelos sírios e carros de fogo?", a: "Dotã", accepts: ["dota", "dotã"], ref: "2 Rs 6:13–14" },
  { id: "S12", cap: 6, q: "Quantas peças de prata custou a cabeça de um jumento em Samaria?", a: "80", accepts: ["80", "oitenta"], ref: "2 Rs 6:25" },
  { id: "S13", cap: 7, q: "Quantos cavalos de carro o rei realmente enviou após os sírios?", a: "2", accepts: ["2", "dois"], ref: "Sugeriram 5, enviaram 2 (2 Rs 7:13–14)" },
  { id: "S14", cap: 8, q: "Quantos camelos carregados Hazael levou a Eliseu?", a: "40", accepts: ["40", "quarenta"], ref: "2 Rs 8:9" },
  { id: "S15", cap: 8, q: "Por quantos anos durou a fome anunciada à sunamita?", a: "7", accepts: ["7", "sete", "sete anos"], ref: "2 Rs 8:1" },
  { id: "S16", cap: 9, q: "De quem era o campo onde Jeú encontrou Jorão?", a: "Nabote", accepts: ["nabote", "campo de nabote"], ref: "2 Rs 9:21" }
];

const FAST_CARDS = [
  { id: "F01", cap: 2, q: "Ordem das cidades antes do Jordão?", a: "Gilgal → Betel → Jericó", exp: "2 Rs 2:1-6" },
  { id: "F02", cap: 2, q: "Como Elias subiu ao céu?", a: "Num redemoinho", exp: "O carro de fogo apenas os separou (2 Rs 2:11)." },
  { id: "F03", cap: 2, q: "O que purificou as águas de Jericó?", a: "Sal em salva nova", exp: "2 Rs 2:20" },
  { id: "F04", cap: 2, q: "Quantos rapazes em Betel e dias buscando Elias?", a: "42 rapazes • 3 dias", exp: "2 Rs 2:24 e 2:17" },
  { id: "F05", cap: 3, q: "Quem Eliseu pediu antes de profetizar?", a: "Um tangedor", exp: "2 Rs 3:15" },
  { id: "F06", cap: 3, q: "Tributo anual de Mesa (Moabe)?", a: "100 mil cordeiros + 100 mil carneiros", exp: "2 Rs 3:4" },
  { id: "F07", cap: 4, q: "Os 4 itens do quarto em Suném?", a: "Cama, mesa, cadeira e candeeiro", exp: "2 Rs 4:10" },
  { id: "F08", cap: 4, q: "Sinal do menino ao ressuscitar?", a: "Espirrou 7 vezes", exp: "2 Rs 4:35" },
  { id: "F09", cap: 4, q: "Pães e origem do ofertante?", a: "20 pães • Baal-Salisa", exp: "Alimentaram 100 homens (2 Rs 4:42)" },
  { id: "F10", cap: 5, q: "Dois rios de Damasco citados por Naamã?", a: "Abana e Farpar", exp: "2 Rs 5:12" },
  { id: "F11", cap: 5, q: "Quantos talentos Geazi pediu vs recebeu?", a: "Pediu 1 • Recebeu 2", exp: "2 Rs 5:22-23" },
  { id: "F12", cap: 6, q: "Cidade cercada por carros de fogo?", a: "Dotã", exp: "2 Rs 6:13-17" },
  { id: "F13", cap: 6, q: "Preço da cabeça de jumento em Samaria?", a: "80 peças de prata", exp: "Esterco de pombas: 5 peças (2 Rs 6:25)" },
  { id: "F14", cap: 7, q: "Cavalos sugeridos vs enviados?", a: "5 sugeridos • 2 enviados", exp: "2 Rs 7:13-14" },
  { id: "F15", cap: 8, q: "Anos de fome e camelos de Hazael?", a: "7 anos • 40 camelos", exp: "2 Rs 8:1 e 8:9" },
  { id: "F16", cap: 9, q: "O que restou de Jezabel?", a: "Caveira, pés e palmas", exp: "2 Rs 9:35" },
  { id: "F17", cap: 7, q: "Preço profetizado da medida de farinha fina?", a: "1 siclo", exp: "Duas medidas de cevada também por 1 siclo (2 Rs 7:1)" },
  { id: "F18", cap: 9, q: "Como o atalaia reconheceu Jeú de longe?", a: "Andava furiosamente", exp: "2 Rs 9:20" }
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
  ],
  [
    ["3 dias buscando Elias", "2 Reis 2"],
    ["7 dias sem água", "2 Reis 3"],
    ["Baal-Salisa", "2 Reis 4"],
    ["2 mulas de terra", "2 Reis 5"],
    ["80 peças de prata", "2 Reis 6"],
    ["2 ou 3 eunucos", "2 Reis 9"]
  ],
  [
    ["Águas más / terra estéril", "2 Reis 2"],
    ["Filho de Mesa no muro", "2 Reis 3"],
    ["Farinha na panela", "2 Reis 4"],
    ["Menina cativa israelita", "2 Reis 5"],
    ["1 siclo a farinha fina", "2 Reis 7"],
    ["Jeú anda furiosamente", "2 Reis 9"]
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
