/* =====================================================================
   Arena Eliseu v8.1 — Banco de Questões (2 Reis 2–9)
   Variáveis globais consumidas pelo app.js:
   CHAPTERS, QUESTIONS, SHORT_ANSWERS, FAST_CARDS, PAIR_SETS,
   KEY_NUMBERS, SCHEDULE
   Conteúdo: 60 questões, 20 respostas curtas, 24 cards, 5 rodadas.
   ===================================================================== */

const CHAPTERS = [
  {
    cap: 2,
    titulo: "Sucessão e Betel",
    versos: "2 Rs 2:1–25",
    resumo: "Redemoinho, porção dobrada, capa no Jordão, sal em Jericó e 42 rapazes em Betel.",
    destaque: "50 profetas • 3 dias • 42 rapazes",
    pegadinha: "Não confunda o ponto de partida (Gilgal) com a cidade das águas curadas (Jericó) nem com o local das duas ursas (Betel). Também lembre que Elias subiu ao céu num redemoinho, depois que o carro e os cavalos de fogo os separaram.",
    contexto: "A passagem da capa de Elias para Eliseu ocorre diante de cinquenta filhos dos profetas, legitimando a continuidade profética em meio ao culto ao bezerro de ouro em Betel.",
    hebraico: "פִּי שְׁנַיִם (pi shnayim) — 'porção dobrada', expressão do direito do primogênito (Dt 21:17)."
  },
  {
    cap: 3,
    titulo: "Aliança dos 3 Reis",
    versos: "2 Rs 3:1–27",
    resumo: "Jorão, Josafá e Edom marcham contra Mesa de Moabe; covas no vale e águas vermelhas ao sol.",
    destaque: "3 reis • 7 dias • 100 mil cordeiros",
    pegadinha: "O tributo de Moabe era 100 mil cordeiros E 100 mil carneiros com a lã (não apenas um deles). E quem pediu um tangedor antes de profetizar foi Eliseu (v. 15).",
    contexto: "A revolta de Mesa contra Israel após a morte de Acabe é iluminada historicamente pela Estela de Mesa (1868).",
    hebraico: "גֵּבִים גֵּבִים (gevim gevim) — 'muitas covas' abertas na fé antes de aparecer qualquer chuva."
  },
  {
    cap: 4,
    titulo: "Azeite, Suném e Pães",
    versos: "2 Rs 4:1–44",
    resumo: "Azeite da viúva, filho da sunamita, caldo purificado em Gilgal e 20 pães para 100 homens.",
    destaque: "7 espirros • 20 pães • 100 homens",
    pegadinha: "O caldo envenenado e a multiplicação dos 20 pães acontecem em Gilgal (vv. 38–44), mas o homem que trouxe os pães veio de Baal-Salisa. O bordão levado por Geazi não ressuscitou o menino.",
    contexto: "Capítulo central da compaixão cotidiana de Eliseu com famílias comuns e discípulos em meio à fome.",
    hebraico: "שָׁלוֹם (shalom) — 'está tudo bem', resposta de fé da sunamita mesmo em luto (4:23,26)."
  },
  {
    cap: 5,
    titulo: "Naamã e Geazi",
    versos: "2 Rs 5:1–27",
    resumo: "Menina cativa, 7 mergulhos no Jordão, carga de duas mulas de terra e ganância de Geazi.",
    destaque: "7 mergulhos • 10 talentos • 2 mulas",
    pegadinha: "Geazi pediu 1 talento de prata e 2 mudas de vestes, mas Naamã insistiu em dar 2 talentos de prata em duas sacolas (v. 23). E a lepra alcançou Geazi e sua descendência (v. 27).",
    contexto: "Mostra a graça divina alcançando o general inimigo de Arã-Damasco, episódio citado por Jesus em Lc 4:27.",
    hebraico: "צָרַעַת (tzara'at) — afecção de pele / impureza ritual mais ampla que apenas hanseníase moderna."
  },
  {
    cap: 6,
    titulo: "Machado, Dotã e Cerco",
    versos: "2 Rs 6:1–33",
    resumo: "Ferro flutua no Jordão, exército de fogo em Dotã, banquete aos sírios e fome em Samaria.",
    destaque: "80 pratas • 5 pratas • Dotã",
    pegadinha: "Em Dotã, Eliseu não matou os sírios cegos: levou-os a Samaria e mandou preparar banquete e soltá-los (vv. 22–23). Na fome, a cabeça de jumento custou 80 peças de prata e um quarto de cab de esterco de pombas custou 5.",
    contexto: "Contrasta o pânico humano diante do cerco militar com a realidade invisível do amparo divino.",
    hebraico: "סַנְוֵרִים (sanwerim) — ofuscamento / cegueira momentânea (ocorre só aqui e em Gn 19:11)."
  },
  {
    cap: 7,
    titulo: "Libertação de Samaria",
    versos: "2 Rs 7:1–20",
    resumo: "Promessa de fartura em 24h, incredulidade do capitão e os 4 leprosos à porta.",
    destaque: "4 leprosos • 1 siclo • 2 medidas",
    pegadinha: "No v. 1, 1 medida de farinha fina custaria 1 siclo e 2 medidas de cevada também custariam 1 siclo. O capitão não morreu em batalha, mas pisoteado pelo povo na porta da cidade.",
    contexto: "Os sírios fugiram ao ouvir ruído sobrenatural, julgando que Israel contratara os reis dos heteus e dos egípcios.",
    hebraico: "יוֹם בְּשׂוֹרָה (yom besorah) — 'dia de boas novas', proclamação dos quatro leprosos (7:9)."
  },
  {
    cap: 8,
    titulo: "Sunamita e Hazael",
    versos: "2 Rs 8:1–29",
    resumo: "Fome de 7 anos, restituição das terras, 40 camelos de Ben-Hadade e choro diante de Hazael.",
    destaque: "7 anos • 40 camelos • cobertor molhado",
    pegadinha: "A sunamita não foi para o Egito, e sim para a terra dos filisteus (v. 2). Quem matou Ben-Hadade com um cobertor molhado foi Hazael (v. 15), após trazer 40 camelos carregados de presentes.",
    contexto: "Eliseu atua até em Damasco; seu choro revela compaixão mesmo diante do juízo sobre Israel.",
    hebraico: "וַיֵּבְךְּ (vayyevk) — 'e chorou' (8:11), emoção marcante do homem de Deus."
  },
  {
    cap: 9,
    titulo: "Unção de Jeú e Jezabel",
    versos: "2 Rs 9:1–37",
    resumo: "Jovem profeta unge Jeú em Ramote-Gileade; morte de Jorão, Acazias e Jezabel em Jezreel.",
    destaque: "Ramote-Gileade • Campo de Nabote • Jezreel",
    pegadinha: "Eliseu não foi pessoalmente a Ramote-Gileade: enviou um dos filhos dos profetas (v. 1). De Jezabel restaram apenas crânio, pés e palmas das mãos (v. 35).",
    contexto: "Cumpre o juízo anunciado sobre a casa de Acabe lá atrás em 1 Rs 19:16–17 e 1 Rs 21.",
    hebraico: "חֶלְקַת נָבוֹת — campo de Nabote, cenário simbólico da retribuição sobre Jorão (9:25–26)."
  }
];

const KEY_NUMBERS = [
  { n: "50", label: "Filhos dos profetas olhando de longe no Jordão e buscando Elias", ref: "2 Rs 2:7,16" },
  { n: "3", label: "Dias em que procuraram Elias nos montes e vales", ref: "2 Rs 2:17" },
  { n: "42", label: "Rapazes despedaçados por duas ursas em Betel", ref: "2 Rs 2:24" },
  { n: "3", label: "Reis aliados contra Moabe (Jorão, Josafá e Edom)", ref: "2 Rs 3:9" },
  { n: "7", label: "Dias de marcha sem água pelo deserto de Edom", ref: "2 Rs 3:9" },
  { n: "100 mil", label: "Cordeiros e 100 mil carneiros com lã de tributo moabita", ref: "2 Rs 3:4" },
  { n: "7", label: "Espirros do filho da sunamita ao voltar à vida", ref: "2 Rs 4:35" },
  { n: "20 / 100", label: "20 pães de cevada multiplicados para 100 homens", ref: "2 Rs 4:42–44" },
  { n: "7", label: "Mergulhos de Naamã no Rio Jordão", ref: "2 Rs 5:10,14" },
  { n: "10 / 6.000", label: "10 talentos de prata e 6.000 siclos de ouro trazidos por Naamã", ref: "2 Rs 5:5" },
  { n: "2 / 2", label: "2 talentos de prata e 2 mudas de vestes tomados por Geazi", ref: "2 Rs 5:23" },
  { n: "80 / 5", label: "Cabeça de jumento (80 pratas) e 1/4 cab esterco (5 pratas)", ref: "2 Rs 6:25" },
  { n: "4", label: "Leprosos sentados à entrada da porta de Samaria", ref: "2 Rs 7:3" },
  { n: "1 / 2", label: "1 medida de farinha fina e 2 de cevada por 1 siclo", ref: "2 Rs 7:1" },
  { n: "7", label: "Anos de fome avisados à sunamita antes de ir aos filisteus", ref: "2 Rs 8:1–2" },
  { n: "40", label: "Camelos carregados levados por Hazael a Eliseu", ref: "2 Rs 8:9" }
];

const SCHEDULE = [
  "Semana 1 (18–24/12): Leitura atenta de 2 Reis 2 e 3 + Atlas",
  "Semana 2 (25–31/12): Leitura de 2 Reis 4 e 5 + revisão de números",
  "Semana 3 (01–07/01): Leitura de 2 Reis 6 e 7 + atenção às pegadinhas",
  "Semana 4 (08–14/01): Leitura de 2 Reis 8 e 9 + Elias × Eliseu",
  "Reta Final (15–22/01): 2 simulados de 30 questões + zerar Caderno de Erros",
  "Dia D (23/01/2027): Caneta preta/azul às 14h (tolerância 20 min)"
];

const QUESTIONS = [
  // 2 Reis 2
  { id:"Q001", cap:2, tipo:"ME", q:"De qual cidade Elias e Eliseu partiram no início da jornada final em 2 Reis 2?", opts:["Betel","Jericó","Samaria","Gilgal"], ans:3, ref:"2 Rs 2:1", exp:"A narrativa começa em Gilgal e segue para Betel, Jericó e o Jordão." },
  { id:"Q002", cap:2, tipo:"ME", q:"Quantos filhos dos profetas pararam defronte ao Jordão para observar Elias e Eliseu?", opts:["40","50","20","100"], ans:1, ref:"2 Rs 2:7", exp:"Foram cinquenta homens dos filhos dos profetas que pararam ao longe." },
  { id:"Q003", cap:2, tipo:"ME", q:"O que Eliseu pediu a Elias antes de serem separados?", opts:["O bordão de Elias","Riqueza em Israel","Porção dobrada do seu espírito","Longa vida em Samaria"], ans:2, ref:"2 Rs 2:9", exp:"Eliseu pediu 'porção dobrada do teu espírito', alusão ao direito de primogênito espiritual (Dt 21:17)." },
  { id:"Q004", cap:2, tipo:"ME", q:"Por meio de que fenômeno Elias subiu ao céu?", opts:["Um redemoinho","Uma nuvem espessa","Um terremoto","Um barco no Jordão"], ans:0, ref:"2 Rs 2:11", exp:"O carro e os cavalos de fogo os separaram, e Elias subiu ao céu num redemoinho." },
  { id:"Q005", cap:2, tipo:"ME", q:"Qual era o problema relatado pelos homens de Jericó a Eliseu?", opts:["Muralhas caídas","Seca de três anos","Cerco sírio","Águas más e terra estéril"], ans:3, ref:"2 Rs 2:19", exp:"A cidade era bem situada, porém as águas eram más e a terra estéril." },
  { id:"Q006", cap:2, tipo:"ME", q:"O que Eliseu pediu para lançar na fonte de Jericó?", opts:["Cinzas e azeite","Sal numa tigela nova","Farinha em uma cesta","Água do Jordão"], ans:1, ref:"2 Rs 2:20–21", exp:"Eliseu pediu uma tigela nova com sal e o lançou na nascente das águas." },
  { id:"Q007", cap:2, tipo:"VF", q:"As duas ursas despedaçaram quarenta e dois rapazes em Jericó.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 2:23–24", exp:"Falso. O episódio ocorreu em Betel, não em Jericó." },
  { id:"Q008", cap:2, tipo:"MS", q:"Quais afirmações estão corretas sobre 2 Reis 2?", opts:["Buscaram Elias durante três dias","Eliseu recolheu a capa que caiu de Elias","As águas de Jericó foram curadas com farinha","Os profetas insistiram para buscar Elias"], ans:[0,1,3], ref:"2 Rs 2:13–21", exp:"Corretas: busca de 3 dias, capa recolhida e insistência dos profetas. Em Jericó usou-se sal, não farinha." },

  // 2 Reis 3
  { id:"Q009", cap:3, tipo:"ME", q:"Quem eram os três reis aliados contra Moabe em 2 Reis 3?", opts:["Acabe, Josafá e Síria","Jorão, Josafá e Edom","Jeú, Acazias e Moabe","Jorão, Hazael e Edom"], ans:1, ref:"2 Rs 3:6–9", exp:"Jorão (Israel), Josafá (Judá) e o rei de Edom marcharam juntos contra Mesa." },
  { id:"Q010", cap:3, tipo:"ME", q:"Qual era o tributo anual enviado por Mesa, rei de Moabe, a Israel?", opts:["10 mil cordeiros","50 mil bois","100 mil cordeiros e 100 mil carneiros com a lã","10 talentos de ouro"], ans:2, ref:"2 Rs 3:4", exp:"Eram cem mil cordeiros e cem mil carneiros com a sua lã." },
  { id:"Q011", cap:3, tipo:"ME", q:"Como um servo apresentou Eliseu quando Josafá perguntou por um profeta?", opts:["O homem do manto de ouro","Aquele que deitava água sobre as mãos de Elias","O sacerdote de Betel","O escriba de Samaria"], ans:1, ref:"2 Rs 3:11", exp:"O servo identificou Eliseu como aquele que deitava água sobre as mãos de Elias — serviço fiel." },
  { id:"Q012", cap:3, tipo:"ME", q:"O que Eliseu pediu para que viesse sobre ele a mão do Senhor?", opts:["Um tangedor","Um holocausto","Um jejum de 7 dias","Um livro da lei"], ans:0, ref:"2 Rs 3:15", exp:"'Trazei-me um tangedor.' Enquanto ele tangia, veio a mão do Senhor sobre Eliseu." },
  { id:"Q013", cap:3, tipo:"ME", q:"Por quantos dias a marcha dos reis seguiu sem água pelo deserto?", opts:["3 dias","7 dias","12 dias","40 dias"], ans:1, ref:"2 Rs 3:9", exp:"Rodearam pelo caminho de sete dias e não houve água para o exército." },
  { id:"Q014", cap:3, tipo:"VF", q:"A água que encheu o vale veio acompanhada de forte chuva e ventania.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 3:17,20", exp:"Falso. Eliseu disse: 'Não vereis vento nem chuva', e pela manhã veio água pelo caminho de Edom." },
  { id:"Q015", cap:3, tipo:"ME", q:"Que ato extremo Mesa realizou sobre o muro diante da derrota?", opts:["Fugiu para Damasco","Entregou suas armas","Sacrificou seu filho primogênito","Destruiu a fonte de água"], ans:2, ref:"2 Rs 3:27", exp:"Tomou o filho primogênito que reinaria em seu lugar e o ofereceu em holocausto sobre o muro." },

  // 2 Reis 4
  { id:"Q016", cap:4, tipo:"ME", q:"O que a viúva de um dos filhos dos profetas ainda tinha em casa?", opts:["Um saco de farinha","Uma botija de azeite","Sete ovelhas","Um vaso de prata"], ans:1, ref:"2 Rs 4:2", exp:"Ela respondeu: 'Tua serva não tem nada em casa, senão uma botija de azeite'." },
  { id:"Q017", cap:4, tipo:"VF", q:"O azeite da viúva cessou assim que o profeta ordenou fechar a porta.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 4:6", exp:"Falso. O azeite parou somente quando não havia mais nenhuma vasilha vazia." },
  { id:"Q018", cap:4, tipo:"ME", q:"Quais móveis a sunamita colocou no quarto construído no terraço?", opts:["Cama, tapete, jarro e arco","Cama, mesa, cadeira e candeeiro","Mesa, banco, altar e cântaro","Cama, baú, lareira e espelho"], ans:1, ref:"2 Rs 4:10", exp:"Colocou ali uma cama, uma mesa, uma cadeira e um candeeiro." },
  { id:"Q019", cap:4, tipo:"ME", q:"Onde Eliseu estava quando a sunamita foi buscá-lo após a morte do filho?", opts:["Em Jericó","Em Samaria","No Monte Carmelo","Em Gilgal"], ans:2, ref:"2 Rs 4:25", exp:"Ela partiu imediatamente ao encontro do homem de Deus no Monte Carmelo." },
  { id:"Q020", cap:4, tipo:"ME", q:"Quantas vezes o menino de Suném espirrou ao voltar à vida?", opts:["Três vezes","Cinco vezes","Sete vezes","Uma vez"], ans:2, ref:"2 Rs 4:35", exp:"O menino espirrou sete vezes e abriu os olhos." },
  { id:"Q021", cap:4, tipo:"VF", q:"O bordão de Eliseu colocado por Geazi ressuscitou o filho da sunamita.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 4:31", exp:"Falso. Não houve voz nem atenção; Eliseu precisou ir pessoalmente e orar." },
  { id:"Q022", cap:4, tipo:"ME", q:"O que Eliseu lançou na panela com caldo venenoso em Gilgal?", opts:["Sal","Azeite","Farinha","Vinagre"], ans:2, ref:"2 Rs 4:41", exp:"Eliseu pediu farinha, lançou-a na panela e não houve mais mal no cozido." },
  { id:"Q023", cap:4, tipo:"ME", q:"De qual lugar veio o homem que trouxe 20 pães de cevada a Eliseu?", opts:["Baal-Salisa","Suném","Abel-Meolá","Dotã"], ans:0, ref:"2 Rs 4:42", exp:"Veio um homem de Baal-Salisa trazendo pães das primícias: vinte pães de cevada e espigas verdes." },
  { id:"Q024", cap:4, tipo:"ME", q:"Quantos homens comeram dos vinte pães de cevada e ainda sobrou?", opts:["50","70","100","120"], ans:2, ref:"2 Rs 4:43–44", exp:"Eliseu mandou servir a cem homens; comeram e sobejaram conforme a palavra do Senhor." },

  // 2 Reis 5
  { id:"Q025", cap:5, tipo:"ME", q:"Quem indicou à esposa de Naamã que havia um profeta em Samaria?", opts:["Um sacerdote sírio","Uma menina israelita cativa","Um embaixador","Geazi"], ans:1, ref:"2 Rs 5:2–3", exp:"Uma menina pequena trazida cativa de Israel sugeriu que Naamã fosse ao profeta em Samaria." },
  { id:"Q026", cap:5, tipo:"ME", q:"Quais presentes o rei da Síria enviou junto com Naamã?", opts:["40 camelos","10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes","100 mil cordeiros","2 talentos e 2 vestes"], ans:1, ref:"2 Rs 5:5", exp:"Dez talentos de prata, seis mil siclos de ouro e dez vestes festivas." },
  { id:"Q027", cap:5, tipo:"ME", q:"Quais rios de Damasco Naamã citou como melhores que o Jordão?", opts:["Tigre e Eufrates","Abana e Farpar","Quisom e Jaboque","Nilo e Cedrom"], ans:1, ref:"2 Rs 5:12", exp:"Naamã indignado citou Abana e Farpar, rios de Damasco." },
  { id:"Q028", cap:5, tipo:"ME", q:"O que Naamã pediu a Eliseu para levar de Israel após ser curado?", opts:["Um cântaro de azeite","A capa de Elias","A carga de duas mulas de terra","Uma cópia da Lei"], ans:2, ref:"2 Rs 5:17", exp:"Pediu a carga de terra de duas mulas para sacrificar somente ao Senhor." },
  { id:"Q029", cap:5, tipo:"ME", q:"Qual era o nome do ídolo em cujo templo Naamã precisaria amparar seu senhor?", opts:["Baal","Dagom","Rimom","Moloque"], ans:2, ref:"2 Rs 5:18", exp:"O templo de Rimom, divindade arameia em Damasco." },
  { id:"Q030", cap:5, tipo:"MS", q:"O que Geazi pediu e o que efetivamente recebeu de Naamã?", opts:["Pediu 1 talento de prata","Recebeu 2 talentos de prata","Pediu 2 mudas de vestes","Recebeu 10 mudas de vestes"], ans:[0,1,2], ref:"2 Rs 5:22–23", exp:"Geazi pediu 1 talento e 2 vestes; Naamã insistiu em dar 2 talentos de prata em duas sacolas e 2 vestes." },
  { id:"Q031", cap:5, tipo:"VF", q:"A lepra de Naamã ficou apenas com Geazi, sem atingir sua descendência.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 5:27", exp:"Falso. A sentença incluía Geazi e a sua semente para sempre." },
  { id:"Q032", cap:5, tipo:"ME", q:"Como Eliseu instruiu Naamã ao chegar à porta da sua casa?", opts:["Recebeu-o com um banquete","Enviou um mensageiro mandando mergulhar 7 vezes no Jordão","Impos as mãos sobre ele","Ordenou oferta de prata"], ans:1, ref:"2 Rs 5:10", exp:"Eliseu sequer saiu; mandou um mensageiro instruindo sete mergulhos no Jordão." },

  // 2 Reis 6
  { id:"Q033", cap:6, tipo:"ME", q:"O que Eliseu lançou no Jordão para fazer o ferro do machado flutuar?", opts:["Sal","Um pedaço de madeira (pau)","A capa de Elias","Farinha"], ans:1, ref:"2 Rs 6:6", exp:"Cortou um pau, lançou-o ali e fez flutuar o ferro emprestado." },
  { id:"Q034", cap:6, tipo:"ME", q:"Em qual cidade Eliseu foi cercado pelo exército sírio e seu moço viu carros de fogo?", opts:["Jezreel","Dotã","Betel","Gilgal"], ans:1, ref:"2 Rs 6:13–17", exp:"O exército sírio cercou Dotã de noite; após oração, o moço viu cavalos e carros de fogo no monte." },
  { id:"Q035", cap:6, tipo:"ME", q:"O que Eliseu ordenou ao rei de Israel fazer com os sírios levados cegos a Samaria?", opts:["Executá-los na praça","Mantê-los presos para sempre","Dar-lhes pão e água e despedi-los","Vendê-los a Judá"], ans:2, ref:"2 Rs 6:22–23", exp:"Eliseu proibiu feri-los e mandou preparar grande banquete; depois foram em paz." },
  { id:"Q036", cap:6, tipo:"ME", q:"Qual era o preço de uma cabeça de jumento durante o cerco de Samaria?", opts:["5 peças de prata","20 peças de prata","80 peças de prata","100 peças de prata"], ans:2, ref:"2 Rs 6:25", exp:"Uma cabeça de jumento vendia-se por oitenta peças de prata." },
  { id:"Q037", cap:6, tipo:"ME", q:"Qual era o preço de um quarto de cab de esterco de pombas no cerco?", opts:["1 peça de prata","5 peças de prata","10 peças de prata","80 peças de prata"], ans:1, ref:"2 Rs 6:25", exp:"Um quarto de cab de esterco de pombas custava cinco peças de prata." },
  { id:"Q038", cap:6, tipo:"VF", q:"Ao rasgar as vestes durante o cerco, o povo viu que o rei usava pano de saco por dentro.", opts:["Verdadeiro","Falso"], ans:0, ref:"2 Rs 6:30", exp:"Verdadeiro. O rei trazia pano de saco sobre a carne, sob as vestes reais." },
  { id:"Q039", cap:6, tipo:"ME", q:"Qual rei da Síria cercou Samaria provocando a fome narrada em 2 Rs 6:24?", opts:["Hazael","Ben-Hadade","Salmaneser","Rezim"], ans:1, ref:"2 Rs 6:24", exp:"Ben-Hadade, rei da Síria, ajuntou todo o seu exército e sitiou Samaria." },
  { id:"Q040", cap:6, tipo:"VF", q:"Os sírios conseguiram capturar Eliseu em Dotã porque ele saiu sozinho da cidade.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 6:18–20", exp:"Falso. Eliseu orou, eles foram feridos de cegueira momentânea e levados até Samaria." },

  // 2 Reis 7
  { id:"Q041", cap:7, tipo:"ME", q:"Quantos leprosos estavam assentados à entrada da porta de Samaria?", opts:["2","3","4","7"], ans:2, ref:"2 Rs 7:3", exp:"Quatro homens leprosos estavam à entrada da porta." },
  { id:"Q042", cap:7, tipo:"ME", q:"Quanto custaria uma medida de farinha fina e duas medidas de cevada no dia seguinte?", opts:["1 siclo cada","5 siclos cada","1 talento","80 peças de prata"], ans:0, ref:"2 Rs 7:1", exp:"Uma medida de farinha fina por 1 siclo, e duas medidas de cevada por 1 siclo." },
  { id:"Q043", cap:7, tipo:"ME", q:"Qual oficial duvidou da promessa dizendo que nem com 'janelas no céu' aconteceria?", opts:["O porteiro da cidade","O capitão em cujo braço o rei se apoiava","Geazi","O sumo sacerdote"], ans:1, ref:"2 Rs 7:2", exp:"O capitão (shalish) zombou da palavra e recebeu a sentença de ver, mas não comer." },
  { id:"Q044", cap:7, tipo:"ME", q:"Por que os sírios abandonaram o acampamento durante a noite?", opts:["Chegou o exército de Judá","Houve terremoto","O Senhor lhes fez ouvir estrondo de carros e cavalos","Faltou água no vale"], ans:2, ref:"2 Rs 7:6", exp:"Pensaram que Israel contratara os reis dos heteus e dos egípcios." },
  { id:"Q045", cap:7, tipo:"VF", q:"Os quatro leprosos guardaram para si o saque em segredo até a manhã seguinte.", opts:["Verdadeiro","Falso"], ans:1, ref:"2 Rs 7:9–10", exp:"Falso. Disseram: 'Este dia é dia de boas novas' e avisaram os porteiros da cidade." },
  { id:"Q046", cap:7, tipo:"ME", q:"Como morreu o capitão incrédulo?", opts:["Por espada síria","Por fome","Pisoteado pelo povo na porta","Em queda da muralha"], ans:2, ref:"2 Rs 7:17,20", exp:"O rei o pôs à porta; o povo saiu saqueando e o atropelou até morrer." },
  { id:"Q047", cap:7, tipo:"ME", q:"Quantos cavalos ainda restavam em Samaria segundo um servo do rei ao enviar espias?", opts:["Cinco cavalos","Dez cavalos","Dois cavalos","Nenhum"], ans:0, ref:"2 Rs 7:13", exp:"Um dos servos propôs enviar homens com cinco dos cavalos que ainda restavam." },

  // 2 Reis 8
  { id:"Q048", cap:8, tipo:"ME", q:"Para onde a sunamita foi morar durante os sete anos de fome anunciados por Eliseu?", opts:["Egito","Terra dos filisteus","Moabe","Damasco"], ans:1, ref:"2 Rs 8:2", exp:"Ela foi com sua família e peregrinou sete anos na terra dos filisteus." },
  { id:"Q049", cap:8, tipo:"ME", q:"Quem estava narrando ao rei os feitos de Eliseu quando a sunamita chegou para pedir suas terras?", opts:["Jeú","Geazi","Josafá","O porteiro"], ans:1, ref:"2 Rs 8:4–5", exp:"Geazi relatava exatamente a ressurreição do filho quando ela apareceu diante do rei." },
  { id:"Q050", cap:8, tipo:"ME", q:"Quantos camelos carregados de bens de Damasco Hazael levou ao encontro de Eliseu?", opts:["10","20","40","70"], ans:2, ref:"2 Rs 8:9", exp:"Hazael tomou presentes com carga de quarenta camelos." },
  { id:"Q051", cap:8, tipo:"ME", q:"Por que Eliseu chorou ao olhar fixamente para Hazael?", opts:["Porque trouxe poucos presentes","Porque previu o mal que Hazael faria a Israel","Porque sentiu saudades de Elias","Porque Ben-Hadade já morrera"], ans:1, ref:"2 Rs 8:11–12", exp:"Chorou porque sabia o mal que Hazael causaria às fortalezas, jovens e crianças de Israel." },
  { id:"Q052", cap:8, tipo:"ME", q:"Como Hazael assassinou o rei Ben-Hadade no dia seguinte?", opts:["Com espada","Com veneno no vinho","Com um cobertor molhado estendido sobre o rosto","Com flecha na janela"], ans:2, ref:"2 Rs 8:15", exp:"Tomou um cobertor, molhou-o em água e o estendeu sobre o rosto do rei até sufocá-lo." },
  { id:"Q053", cap:8, tipo:"VF", q:"Jeorão de Judá era casado com uma filha da casa de Acabe.", opts:["Verdadeiro","Falso"], ans:0, ref:"2 Rs 8:18", exp:"Verdadeiro. Casou-se com Atalia, filha de Acabe, andando nos maus caminhos daquela casa." },

  // 2 Reis 9
  { id:"Q054", cap:9, tipo:"ME", q:"Quem Eliseu enviou para ungir Jeú como rei sobre Israel?", opts:["Geazi","Ele mesmo foi a cavalo","Um dos filhos dos profetas","O rei Josafá"], ans:2, ref:"2 Rs 9:1–3", exp:"Eliseu enviou um jovem profeta com um frasco de azeite até Ramote-Gileade." },
  { id:"Q055", cap:9, tipo:"ME", q:"Em qual cidade Jeú foi ungido rei?", opts:["Samaria","Betel","Ramote-Gileade","Jericó"], ans:2, ref:"2 Rs 9:1,4,6", exp:"A unção secreta aconteceu em Ramote-Gileade, onde os capitães estavam reunidos." },
  { id:"Q056", cap:9, tipo:"ME", q:"Como a sentinela de Jezreel reconheceu que quem se aproximava era Jeú?", opts:["Pela bandeira azul","Porque guiava o carro loucamente","Pelo som de trombetas","Pelo manto branco"], ans:1, ref:"2 Rs 9:20", exp:"'O guiar é como o guiar de Jeú, filho de Ninsi, porque guia loucamente.'" },
  { id:"Q057", cap:9, tipo:"ME", q:"Em qual propriedade agrícola o rei Jorão foi atingido pela flecha de Jeú?", opts:["Campo de Nabote","Vinhedo de Suném","Vale de Sidim","Monte Carmelo"], ans:0, ref:"2 Rs 9:25–26", exp:"Jeú lembrou a sentença divina e mandou lançar o corpo no campo de Nabote, o jezreelita." },
  { id:"Q058", cap:9, tipo:"ME", q:"Em qual cidade morreu Acazias, rei de Judá, após ser ferido na perseguição?", opts:["Samaria","Megido","Jericó","Betel"], ans:1, ref:"2 Rs 9:27", exp:"Ferido junto a Ibleão, fugiu para Megido e morreu ali." },
  { id:"Q059", cap:9, tipo:"ME", q:"Quais partes do corpo de Jezabel restaram quando foram sepultá-la?", opts:["Apenas o manto","Nada restou","Crânio, pés e palmas das mãos","Apenas as pernas e o peito"], ans:2, ref:"2 Rs 9:35", exp:"Os cães haviam devorado sua carne; só acharam o crânio, os pés e as palmas das mãos." },
  { id:"Q060", cap:9, tipo:"VF", q:"A morte de Jezabel em Jezreel cumpriu a profecia anunciada anteriormente por Elias.", opts:["Verdadeiro","Falso"], ans:0, ref:"2 Rs 9:36–37", exp:"Verdadeiro. Jeú reconheceu literalmente a palavra do Senhor dita por intermédio de Elias, o tisbita." }
];

const SHORT_ANSWERS = [
  { id:"S01", cap:2, q:"De qual cidade Elias e Eliseu partiram antes de ir a Betel?", answers:["gilgal"], hint:"Começa com G", ref:"2 Rs 2:1" },
  { id:"S02", cap:2, q:"Quantos filhos dos profetas viram de longe junto ao Jordão?", answers:["50","cinquenta"], hint:"Número exato", ref:"2 Rs 2:7" },
  { id:"S03", cap:2, q:"O que Eliseu lançou na fonte de Jericó para sarar as águas?", answers:["sal"], hint:"Numa tigela nova", ref:"2 Rs 2:20–21" },
  { id:"S04", cap:2, q:"Quantos rapazes foram despedaçados pelas ursas em Betel?", answers:["42","quarenta e dois"], hint:"Número exato", ref:"2 Rs 2:24" },
  { id:"S05", cap:3, q:"Quem Eliseu pediu antes de profetizar na campanha contra Moabe?", answers:["tangedor","um tangedor","musico"], hint:"Instrumentista", ref:"2 Rs 3:15" },
  { id:"S06", cap:3, q:"Qual era o nome do rei de Moabe que se rebelou?", answers:["mesa"], hint:"4 letras", ref:"2 Rs 3:4" },
  { id:"S07", cap:4, q:"O que a viúva ainda tinha numa botija em casa?", answers:["azeite","oleo"], hint:"Multiplicado nas vasilhas", ref:"2 Rs 4:2" },
  { id:"S08", cap:4, q:"Quantas vezes o menino de Suném espirrou ao reviver?", answers:["7","sete"], hint:"Número entre 1 e 10", ref:"2 Rs 4:35" },
  { id:"S09", cap:4, q:"O que Eliseu lançou na panela em Gilgal para tirar o veneno?", answers:["farinha"], hint:"Ingrediente de pão", ref:"2 Rs 4:41" },
  { id:"S10", cap:4, q:"Quantos pães de cevada alimentaram 100 homens?", answers:["20","vinte"], hint:"Número exato", ref:"2 Rs 4:42" },
  { id:"S11", cap:5, q:"Quantas vezes Naamã teve que mergulhar no Rio Jordão?", answers:["7","sete"], hint:"Ordem de Eliseu", ref:"2 Rs 5:10" },
  { id:"S12", cap:5, q:"Qual era o nome do servo ganancioso de Eliseu?", answers:["geazi"], hint:"Começa com G", ref:"2 Rs 5:20" },
  { id:"S13", cap:6, q:"Em qual cidade os cavalos e carros de fogo cercaram Eliseu?", answers:["dota","dotã"], hint:"4 letras", ref:"2 Rs 6:13" },
  { id:"S14", cap:6, q:"Quantas peças de prata custava uma cabeça de jumento no cerco?", answers:["80","oitenta"], hint:"Dezena exata", ref:"2 Rs 6:25" },
  { id:"S15", cap:7, q:"Quantos leprosos estavam à entrada da porta de Samaria?", answers:["4","quatro"], hint:"Número menor que 10", ref:"2 Rs 7:3" },
  { id:"S16", cap:7, q:"Por quantos siclos se venderia 1 medida de farinha fina no dia seguinte?", answers:["1","um","1 siclo"], hint:"Número mínimo", ref:"2 Rs 7:1" },
  { id:"S17", cap:8, q:"Por quantos anos durou a fome anunciada à sunamita?", answers:["7","sete"], hint:"Mesmo nº dos mergulhos", ref:"2 Rs 8:1" },
  { id:"S18", cap:8, q:"Quantos camelos carregados Hazael levou a Eliseu?", answers:["40","quarenta"], hint:"Dezena exata", ref:"2 Rs 8:9" },
  { id:"S19", cap:9, q:"Qual cidade foi o local da unção secreta de Jeú?", answers:["ramote-gileade","ramote gileade","ramote"], hint:"Transjordânia", ref:"2 Rs 9:1" },
  { id:"S20", cap:9, q:"Em qual propriedade agrícola Jorão foi morto por Jeú?", answers:["campo de nabote","nabote","vinha de nabote"], hint:"Lembra 1 Rs 21", ref:"2 Rs 9:25–26" }
];

const FAST_CARDS = [
  { id:"C01", cap:2, front:"Ordem das cidades antes do Jordão?", back:"Gilgal → Betel → Jericó → Rio Jordão (2 Rs 2:1–6).", ref:"2 Rs 2:1–6" },
  { id:"C02", cap:2, front:"Como Elias subiu ao céu?", back:"Num redemoinho, após carro e cavalos de fogo os separarem (2 Rs 2:11).", ref:"2 Rs 2:11" },
  { id:"C03", cap:2, front:"Quantos rapazes em Betel e dias buscando Elias?", back:"42 rapazes em Betel (v. 24) e 3 dias buscando Elias (v. 17).", ref:"2 Rs 2:17,24" },
  { id:"C04", cap:2, front:"O que significa 'porção dobrada'?", back:"Alusão ao direito do primogênito (Dt 21:17) — herdeiro legítimo do ministério.", ref:"Dt 21:17" },
  { id:"C05", cap:3, front:"Quem eram os 3 reis aliados contra Moabe?", back:"Jorão (Israel), Josafá (Judá) e o rei de Edom (2 Rs 3:6–9).", ref:"2 Rs 3:6–9" },
  { id:"C06", cap:3, front:"Qual era o tributo anual de Mesa?", back:"100 mil cordeiros e 100 mil carneiros com a lã (2 Rs 3:4).", ref:"2 Rs 3:4" },
  { id:"C07", cap:3, front:"Como Eliseu era apresentado a Josafá?", back:"'Aquele que deitava água sobre as mãos de Elias' (2 Rs 3:11).", ref:"2 Rs 3:11" },
  { id:"C08", cap:4, front:"Quatro móveis do quarto da sunamita?", back:"Cama, mesa, cadeira e candeeiro (2 Rs 4:10).", ref:"2 Rs 4:10" },
  { id:"C09", cap:4, front:"Sal × Farinha: onde cada um foi usado?", back:"Sal: águas de Jericó (2 Rs 2:21). Farinha: caldo envenenado em Gilgal (2 Rs 4:41).", ref:"2 Rs 2:21; 4:41" },
  { id:"C10", cap:4, front:"De onde vieram os 20 pães de cevada?", back:"De Baal-Salisa — alimentaram 100 homens e ainda sobrou (2 Rs 4:42–44).", ref:"2 Rs 4:42–44" },
  { id:"C11", cap:4, front:"O que aconteceu ao pôr o bordão no menino?", back:"Nada. Geazi falhou; Eliseu orou e o menino espirrou 7 vezes (2 Rs 4:31–35).", ref:"2 Rs 4:31–35" },
  { id:"C12", cap:5, front:"Rios de Damasco citados por Naamã?", back:"Abana e Farpar (2 Rs 5:12).", ref:"2 Rs 5:12" },
  { id:"C13", cap:5, front:"O que Naamã pediu para levar de Israel?", back:"A carga de duas mulas de terra (2 Rs 5:17).", ref:"2 Rs 5:17" },
  { id:"C14", cap:5, front:"Pegadinha de Geazi: pediu × recebeu?", back:"Pediu 1 talento e 2 vestes; recebeu 2 talentos e 2 vestes (2 Rs 5:22–23).", ref:"2 Rs 5:22–23" },
  { id:"C15", cap:6, front:"O que fez o ferro do machado flutuar?", back:"Eliseu cortou e lançou um pedaço de madeira (pau) no Jordão (2 Rs 6:6).", ref:"2 Rs 6:6" },
  { id:"C16", cap:6, front:"Que destino tiveram os sírios cegos em Samaria?", back:"Receberam pão e água num banquete e voltaram em paz (2 Rs 6:22–23).", ref:"2 Rs 6:22–23" },
  { id:"C17", cap:6, front:"Preços da fome no cerco de Samaria?", back:"Cabeça de jumento: 80 pratas. Um quarto de cab de esterco de pombas: 5 pratas (6:25).", ref:"2 Rs 6:25" },
  { id:"C18", cap:7, front:"Preços profetizados em 2 Rs 7:1?", back:"1 medida de farinha fina = 1 siclo; 2 medidas de cevada = 1 siclo.", ref:"2 Rs 7:1" },
  { id:"C19", cap:7, front:"Como o capitão incrédulo morreu?", back:"Pisoteado pelo povo à porta de Samaria (2 Rs 7:17,20).", ref:"2 Rs 7:17,20" },
  { id:"C20", cap:8, front:"Para onde foi a sunamita nos 7 anos de fome?", back:"Terra dos filisteus (2 Rs 8:2).", ref:"2 Rs 8:2" },
  { id:"C21", cap:8, front:"Quantos camelos e como morreu Ben-Hadade?", back:"40 camelos (8:9); sufocado por Hazael com cobertor molhado (8:15).", ref:"2 Rs 8:9,15" },
  { id:"C22", cap:9, front:"Quem ungiu Jeú e em qual cidade?", back:"Um dos filhos dos profetas, em Ramote-Gileade (2 Rs 9:1–6).", ref:"2 Rs 9:1–6" },
  { id:"C23", cap:9, front:"Onde morreram Jorão e Acazias?", back:"Jorão no campo de Nabote (Jezreel); Acazias em Megido (2 Rs 9:25–27).", ref:"2 Rs 9:25–27" },
  { id:"C24", cap:9, front:"O que sobrou do corpo de Jezabel?", back:"Apenas crânio, pés e palmas das mãos (2 Rs 9:35).", ref:"2 Rs 9:35" }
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
    ["50 profetas no Jordão", "2 Reis 2"],
    ["100 mil cordeiros", "2 Reis 3"],
    ["Azeite da viúva", "2 Reis 4"],
    ["Carros de fogo (Dotã)", "2 Reis 6"],
    ["Capitão pisoteado", "2 Reis 7"],
    ["40 camelos", "2 Reis 8"]
  ],
  [
    ["Tigela nova", "2 Reis 2"],
    ["Caldo com farinha", "2 Reis 4"],
    ["Abana e Farpar", "2 Reis 5"],
    ["80 peças de prata", "2 Reis 6"],
    ["Terra dos filisteus", "2 Reis 8"],
    ["Ramote-Gileade", "2 Reis 9"]
  ],
  [
    ["Porção dobrada", "2 Reis 2"],
    ["Água como sangue", "2 Reis 3"],
    ["2 mulas de terra", "2 Reis 5"],
    ["Banquete aos sírios", "2 Reis 6"],
    ["Dia de boas novas", "2 Reis 7"],
    ["Crânio, pés e palmas", "2 Reis 9"]
  ]
];
