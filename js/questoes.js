/* =====================================================================
   Arena Eliseu v8.2 — Banco de Questões (2 Reis 2–9)
   Variáveis globais consumidas pelo app.js:
   CHAPTERS, QUESTIONS, SHORT_ANSWERS, FAST_CARDS, PAIR_SETS,
   KEY_NUMBERS, SCHEDULE
   Conteúdo: 178 questões (ME/VF/MS — retomando a meta original de 178),
             40 respostas curtas, 48 flashcards,
             8 rodadas de associação e 20 números-chave.
   Compatibilidade: IDs Q001–Q060, S01–S20 e C01–C24 preservados.
   ===================================================================== */

const CHAPTERS = [
  {
      "cap": 2,
      "titulo": "Sucessão e Betel",
      "versos": "2 Rs 2:1–25",
      "resumo": "Redemoinho, porção dobrada, capa no Jordão, sal em Jericó e 42 rapazes em Betel.",
      "destaque": "50 profetas • 3 dias • 42 rapazes",
      "pegadinha": "Não confunda o ponto de partida (Gilgal) com a cidade das águas curadas (Jericó) nem com o local das duas ursas (Betel). Também lembre que Elias subiu ao céu num redemoinho, depois que o carro e os cavalos de fogo os separaram (v. 11).",
      "contexto": "A passagem da capa de Elias para Eliseu ocorre diante de cinquenta filhos dos profetas, legitimando a continuidade profética em meio ao culto ao bezerro de ouro em Betel.",
      "hebraico": "פִּי שְׁנַיִם (pi shnayim) — 'porção dobrada', expressão do direito do primogênito (Dt 21:17)."
  },
  {
      "cap": 3,
      "titulo": "Aliança dos 3 Reis",
      "versos": "2 Rs 3:1–27",
      "resumo": "Jorão, Josafá e Edom marcham contra Mesa de Moabe; covas no vale e águas vermelhas ao sol.",
      "destaque": "3 reis • 7 dias • 100 mil cordeiros",
      "pegadinha": "O tributo de Moabe era 100 mil cordeiros E 100 mil carneiros com a lã (não apenas um deles). E quem pediu um tangedor antes de profetizar foi Eliseu (v. 15). Note também que Jorão tirou a coluna de Baal, mas manteve os pecados de Jeroboão (vv. 2–3).",
      "contexto": "A revolta de Mesa contra Israel após a morte de Acabe é iluminada historicamente pela Estela de Mesa (descoberta em 1868 em Dibom).",
      "hebraico": "גֵּבִים גֵּבִים (gevim gevim) — 'muitas covas' abertas na fé antes de aparecer qualquer chuva."
  },
  {
      "cap": 4,
      "titulo": "Azeite, Suném e Pães",
      "versos": "2 Rs 4:1–44",
      "resumo": "Azeite da viúva, filho da sunamita, caldo purificado em Gilgal e 20 pães para 100 homens.",
      "destaque": "7 espirros • 20 pães • 100 homens",
      "pegadinha": "O caldo envenenado e a multiplicação dos 20 pães acontecem em Gilgal (vv. 38–44), mas o homem que trouxe os pães veio de Baal-Salisa. O bordão levado por Geazi não ressuscitou o menino.",
      "contexto": "Capítulo central da compaixão cotidiana de Eliseu com famílias comuns e discípulos em meio à fome.",
      "hebraico": "שָׁלוֹם (shalom) — 'está tudo bem', resposta de fé da sunamita mesmo em luto (4:23,26)."
  },
  {
      "cap": 5,
      "titulo": "Naamã e Geazi",
      "versos": "2 Rs 5:1–27",
      "resumo": "Menina cativa, 7 mergulhos no Jordão, carga de duas mulas de terra e ganância de Geazi.",
      "destaque": "7 mergulhos • 10 talentos • 2 mulas",
      "pegadinha": "Geazi pediu 1 talento de prata e 2 mudas de vestes, mas Naamã insistiu em dar 2 talentos de prata em duas sacolas (v. 23). E a lepra alcançou Geazi e sua descendência (v. 27).",
      "contexto": "Mostra a graça divina alcançando o general inimigo de Arã-Damasco, episódio citado por Jesus em Lc 4:27.",
      "hebraico": "צָרַעַת (tzara'at) — afecção de pele / impureza ritual mais ampla que apenas hanseníase moderna."
  },
  {
      "cap": 6,
      "titulo": "Machado, Dotã e Cerco",
      "versos": "2 Rs 6:1–33",
      "resumo": "Ferro flutua no Jordão, exército de fogo em Dotã, banquete aos sírios e fome em Samaria.",
      "destaque": "80 pratas • 5 pratas • Dotã",
      "pegadinha": "Em Dotã, Eliseu não matou os sírios cegos: levou-os a Samaria e mandou preparar banquete e soltá-los (vv. 22–23). Na fome, a cabeça de jumento custou 80 peças de prata e um quarto de cab de esterco de pombas custou 5 peças de prata.",
      "contexto": "Contrasta o pânico humano diante do cerco militar com a realidade invisível do amparo divino.",
      "hebraico": "סַנְוֵרִים (sanwerim) — ofuscamento / cegueira momentânea (ocorre só aqui e em Gn 19:11)."
  },
  {
      "cap": 7,
      "titulo": "Libertação de Samaria",
      "versos": "2 Rs 7:1–20",
      "resumo": "Promessa de fartura em 24h, incredulidade do capitão e os 4 leprosos à porta.",
      "destaque": "4 leprosos • 1 siclo • 2 medidas",
      "pegadinha": "No v. 1, 1 medida de farinha fina custaria 1 siclo e 2 medidas de cevada também custariam 1 siclo. O capitão não morreu em batalha, mas pisoteado pelo povo na porta da cidade.",
      "contexto": "Os sírios fugiram ao ouvir ruído sobrenatural, julgando que Israel contratara os reis dos heteus e dos egípcios.",
      "hebraico": "יוֹם בְּשׂוֹרָה (yom besorah) — 'dia de boas novas', proclamação dos quatro leprosos (7:9)."
  },
  {
      "cap": 8,
      "titulo": "Sunamita e Hazael",
      "versos": "2 Rs 8:1–29",
      "resumo": "Fome de 7 anos, restituição das terras, 40 camelos de Ben-Hadade, choro diante de Hazael e reis de Judá.",
      "destaque": "7 anos • 40 camelos • cobertor molhado",
      "pegadinha": "A sunamita foi para a terra dos filisteus (não para o Egito). Quem sufocou Ben-Hadade com cobertor (pano grosso) molhado foi Hazael (v. 15). E não confunda Jorão de Israel (filho de Acabe) com Jeorão de Judá (filho de Josafá, casado com Atalia, v. 18).",
      "contexto": "Eliseu atua até em Damasco; seu choro revela compaixão mesmo diante do juízo sobre Israel. A parte final (vv. 16–29) narra os reinados de Jeorão e Acazias em Judá.",
      "hebraico": "וַיֵּבְךְּ (vayyevk) — 'e chorou' (8:11), emoção marcante do homem de Deus."
  },
  {
      "cap": 9,
      "titulo": "Unção de Jeú e Jezabel",
      "versos": "2 Rs 9:1–37",
      "resumo": "Jovem profeta unge Jeú em Ramote-Gileade; morte de Jorão, Acazias e Jezabel em Jezreel.",
      "destaque": "Ramote-Gileade • Campo de Nabote • Jezreel",
      "pegadinha": "Eliseu não foi pessoalmente a Ramote-Gileade: enviou um dos filhos dos profetas (v. 1). Jeú era filho de Josafá e neto de Ninsi (vv. 2,14), embora chamado 'filho de Ninsi' no v. 20. De Jezabel restaram apenas crânio, pés e palmas das mãos (v. 35).",
      "contexto": "Cumpre o juízo anunciado sobre a casa de Acabe lá atrás em 1 Rs 19:16–17 e 1 Rs 21.",
      "hebraico": "חֶלְקַת נָבוֹת (chelqat Nabot) — campo de Nabote, cenário simbólico da retribuição sobre Jorão (9:25–26)."
  }
];

const KEY_NUMBERS = [
  {"n": "3", "label": "Vezes que Elias pediu para Eliseu ficar antes de atravessarem o Jordão", "ref": "2 Rs 2:2,4,6"},
  {"n": "50", "label": "Filhos dos profetas olhando de longe no Jordão e buscando Elias", "ref": "2 Rs 2:7,16"},
  {"n": "3", "label": "Dias em que procuraram Elias nos montes e vales", "ref": "2 Rs 2:17"},
  {"n": "42", "label": "Rapazes despedaçados por duas ursas em Betel", "ref": "2 Rs 2:24"},
  {"n": "3", "label": "Reis aliados contra Moabe (Jorão, Josafá e Edom)", "ref": "2 Rs 3:9"},
  {"n": "7", "label": "Dias de marcha sem água pelo deserto de Edom", "ref": "2 Rs 3:9"},
  {"n": "100 mil", "label": "Cordeiros e 100 mil carneiros com lã de tributo moabita", "ref": "2 Rs 3:4"},
  {"n": "2", "label": "Filhos da viúva ameaçados de servidão pelo credor", "ref": "2 Rs 4:1"},
  {"n": "7", "label": "Espirros do filho da sunamita ao voltar à vida", "ref": "2 Rs 4:35"},
  {"n": "20 / 100", "label": "20 pães de cevada multiplicados para 100 homens", "ref": "2 Rs 4:42–44"},
  {"n": "7", "label": "Mergulhos de Naamã no Rio Jordão", "ref": "2 Rs 5:10,14"},
  {"n": "10 / 6.000", "label": "10 talentos de prata, 6.000 siclos de ouro e 10 vestes trazidos por Naamã", "ref": "2 Rs 5:5"},
  {"n": "2 / 2", "label": "2 talentos de prata (em 2 sacolas) e 2 mudas de vestes tomados por Geazi", "ref": "2 Rs 5:23"},
  {"n": "80 / 5", "label": "Cabeça de jumento (80 pratas) e 1/4 cab esterco (5 pratas)", "ref": "2 Rs 6:25"},
  {"n": "4", "label": "Leprosos sentados à entrada da porta de Samaria", "ref": "2 Rs 7:3"},
  {"n": "5", "label": "Cavalos restantes em Samaria citados pelo servo (2 carros enviados)", "ref": "2 Rs 7:13–14"},
  {"n": "1 / 2", "label": "1 medida de farinha fina e 2 de cevada por 1 siclo", "ref": "2 Rs 7:1"},
  {"n": "7", "label": "Anos de fome avisados à sunamita antes de ir aos filisteus", "ref": "2 Rs 8:1–2"},
  {"n": "40", "label": "Camelos carregados levados por Hazael a Eliseu", "ref": "2 Rs 8:9"},
  {"n": "2 ou 3", "label": "Eunucos que olharam da janela e lançaram Jezabel para baixo", "ref": "2 Rs 9:32–33"}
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
  // Banco base (Q001–Q060) — 2 Reis 2
  {"id": "Q001", "cap": 2, "tipo": "ME", "q": "De qual cidade Elias e Eliseu partiram no início da jornada final em 2 Reis 2?", "opts": ["Betel", "Jericó", "Samaria", "Gilgal"], "ans": 3, "ref": "2 Rs 2:1", "exp": "A narrativa começa em Gilgal e segue para Betel, Jericó e o Jordão."},
  {"id": "Q002", "cap": 2, "tipo": "ME", "q": "Quantos filhos dos profetas pararam defronte ao Jordão para observar Elias e Eliseu?", "opts": ["40", "50", "20", "100"], "ans": 1, "ref": "2 Rs 2:7", "exp": "Foram cinquenta homens dos filhos dos profetas que pararam ao longe."},
  {"id": "Q003", "cap": 2, "tipo": "ME", "q": "O que Eliseu pediu a Elias antes de serem separados?", "opts": ["O bordão de Elias", "Riqueza em Israel", "Porção dobrada do seu espírito", "Longa vida em Samaria"], "ans": 2, "ref": "2 Rs 2:9", "exp": "Eliseu pediu 'porção dobrada do teu espírito', alusão ao direito de primogênito espiritual (Dt 21:17)."},
  {"id": "Q004", "cap": 2, "tipo": "ME", "q": "Por meio de que fenômeno Elias subiu ao céu?", "opts": ["Um redemoinho", "Uma nuvem espessa", "Um terremoto", "Um barco no Jordão"], "ans": 0, "ref": "2 Rs 2:11", "exp": "O carro e os cavalos de fogo os separaram, e Elias subiu ao céu num redemoinho."},
  {"id": "Q005", "cap": 2, "tipo": "ME", "q": "Qual era o problema relatado pelos homens de Jericó a Eliseu?", "opts": ["Muralhas caídas", "Seca de três anos", "Cerco sírio", "Águas más e terra estéril"], "ans": 3, "ref": "2 Rs 2:19", "exp": "A cidade era bem situada, porém as águas eram más e a terra estéril."},
  {"id": "Q006", "cap": 2, "tipo": "ME", "q": "O que Eliseu pediu para lançar na fonte de Jericó?", "opts": ["Cinzas e azeite", "Sal numa tigela nova", "Farinha em uma cesta", "Água do Jordão"], "ans": 1, "ref": "2 Rs 2:20–21", "exp": "Eliseu pediu uma tigela nova com sal e o lançou na nascente das águas."},
  {"id": "Q007", "cap": 2, "tipo": "VF", "q": "As duas ursas despedaçaram quarenta e dois rapazes em Jericó.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:23–24", "exp": "Falso. O episódio ocorreu em Betel, não em Jericó."},
  {"id": "Q008", "cap": 2, "tipo": "MS", "q": "Quais afirmações estão corretas sobre 2 Reis 2?", "opts": ["Buscaram Elias durante três dias", "Eliseu recolheu a capa que caiu de Elias", "As águas de Jericó foram curadas com farinha", "Os profetas insistiram para buscar Elias"], "ans": [0, 1, 3], "ref": "2 Rs 2:13–22", "exp": "Corretas: busca de 3 dias (v. 17), capa recolhida (v. 13) e insistência dos profetas (v. 17). Em Jericó usou-se sal (vv. 20–21), não farinha."},

  // Banco base (Q001–Q060) — 2 Reis 3
  {"id": "Q009", "cap": 3, "tipo": "ME", "q": "Quem eram os três reis aliados contra Moabe em 2 Reis 3?", "opts": ["Acabe, Josafá e Síria", "Jorão, Josafá e Edom", "Jeú, Acazias e Moabe", "Jorão, Hazael e Edom"], "ans": 1, "ref": "2 Rs 3:6–9", "exp": "Jorão (Israel), Josafá (Judá) e o rei de Edom marcharam juntos contra Mesa."},
  {"id": "Q010", "cap": 3, "tipo": "ME", "q": "Qual era o tributo anual enviado por Mesa, rei de Moabe, a Israel?", "opts": ["10 mil cordeiros", "50 mil bois", "100 mil cordeiros e 100 mil carneiros com a lã", "10 talentos de ouro"], "ans": 2, "ref": "2 Rs 3:4", "exp": "Eram cem mil cordeiros e cem mil carneiros com a sua lã."},
  {"id": "Q011", "cap": 3, "tipo": "ME", "q": "Como um servo apresentou Eliseu quando Josafá perguntou por um profeta?", "opts": ["O homem do manto de ouro", "Aquele que deitava água sobre as mãos de Elias", "O sacerdote de Betel", "O escriba de Samaria"], "ans": 1, "ref": "2 Rs 3:11", "exp": "O servo identificou Eliseu como aquele que deitava água sobre as mãos de Elias — serviço fiel."},
  {"id": "Q012", "cap": 3, "tipo": "ME", "q": "O que Eliseu pediu para que viesse sobre ele a mão do Senhor?", "opts": ["Um tangedor", "Um holocausto", "Um jejum de 7 dias", "Um livro da lei"], "ans": 0, "ref": "2 Rs 3:15", "exp": "'Trazei-me um tangedor.' Enquanto ele tangia, veio a mão do Senhor sobre Eliseu."},
  {"id": "Q013", "cap": 3, "tipo": "ME", "q": "Por quantos dias a marcha dos reis seguiu sem água pelo deserto?", "opts": ["3 dias", "7 dias", "12 dias", "40 dias"], "ans": 1, "ref": "2 Rs 3:9", "exp": "Rodearam pelo caminho de sete dias e não houve água para o exército."},
  {"id": "Q014", "cap": 3, "tipo": "VF", "q": "A água que encheu o vale veio acompanhada de forte chuva e ventania.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:17,20", "exp": "Falso. Eliseu disse: 'Não vereis vento nem chuva', e pela manhã veio água pelo caminho de Edom."},
  {"id": "Q015", "cap": 3, "tipo": "ME", "q": "Que ato extremo Mesa realizou sobre o muro diante da derrota?", "opts": ["Fugiu para Damasco", "Entregou suas armas", "Sacrificou seu filho primogênito", "Destruiu a fonte de água"], "ans": 2, "ref": "2 Rs 3:27", "exp": "Tomou o filho primogênito que reinaria em seu lugar e o ofereceu em holocausto sobre o muro."},

  // Banco base (Q001–Q060) — 2 Reis 4
  {"id": "Q016", "cap": 4, "tipo": "ME", "q": "O que a viúva de um dos filhos dos profetas ainda tinha em casa?", "opts": ["Um saco de farinha", "Uma botija de azeite", "Sete ovelhas", "Um vaso de prata"], "ans": 1, "ref": "2 Rs 4:2", "exp": "Ela respondeu: 'Tua serva não tem nada em casa, senão uma botija de azeite'."},
  {"id": "Q017", "cap": 4, "tipo": "VF", "q": "O azeite da viúva cessou assim que o profeta ordenou fechar a porta.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:6", "exp": "Falso. O azeite parou somente quando não havia mais nenhuma vasilha vazia."},
  {"id": "Q018", "cap": 4, "tipo": "ME", "q": "Quais móveis a sunamita colocou no quarto construído no terraço?", "opts": ["Cama, tapete, jarro e arco", "Cama, mesa, cadeira e candeeiro", "Mesa, banco, altar e cântaro", "Cama, baú, lareira e espelho"], "ans": 1, "ref": "2 Rs 4:10", "exp": "Colocou ali uma cama, uma mesa, uma cadeira e um candeeiro."},
  {"id": "Q019", "cap": 4, "tipo": "ME", "q": "Onde Eliseu estava quando a sunamita foi buscá-lo após a morte do filho?", "opts": ["Em Jericó", "Em Samaria", "No Monte Carmelo", "Em Gilgal"], "ans": 2, "ref": "2 Rs 4:25", "exp": "Ela partiu imediatamente ao encontro do homem de Deus no Monte Carmelo."},
  {"id": "Q020", "cap": 4, "tipo": "ME", "q": "Quantas vezes o menino de Suném espirrou ao voltar à vida?", "opts": ["Três vezes", "Cinco vezes", "Sete vezes", "Uma vez"], "ans": 2, "ref": "2 Rs 4:35", "exp": "O menino espirrou sete vezes e abriu os olhos."},
  {"id": "Q021", "cap": 4, "tipo": "VF", "q": "O bordão de Eliseu colocado por Geazi ressuscitou o filho da sunamita.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:31", "exp": "Falso. Não houve voz nem atenção; Eliseu precisou ir pessoalmente e orar."},
  {"id": "Q022", "cap": 4, "tipo": "ME", "q": "O que Eliseu lançou na panela com caldo venenoso em Gilgal?", "opts": ["Sal", "Azeite", "Farinha", "Vinagre"], "ans": 2, "ref": "2 Rs 4:41", "exp": "Eliseu pediu farinha, lançou-a na panela e não houve mais mal no cozido."},
  {"id": "Q023", "cap": 4, "tipo": "ME", "q": "De qual lugar veio o homem que trouxe 20 pães de cevada a Eliseu?", "opts": ["Baal-Salisa", "Suném", "Abel-Meolá", "Dotã"], "ans": 0, "ref": "2 Rs 4:42", "exp": "Veio um homem de Baal-Salisa trazendo pães das primícias: vinte pães de cevada e espigas verdes."},
  {"id": "Q024", "cap": 4, "tipo": "ME", "q": "Quantos homens comeram dos vinte pães de cevada e ainda sobrou?", "opts": ["50", "70", "100", "120"], "ans": 2, "ref": "2 Rs 4:43–44", "exp": "Eliseu mandou servir a cem homens; comeram e sobejaram conforme a palavra do Senhor."},

  // Banco base (Q001–Q060) — 2 Reis 5
  {"id": "Q025", "cap": 5, "tipo": "ME", "q": "Quem indicou à esposa de Naamã que havia um profeta em Samaria?", "opts": ["Um sacerdote sírio", "Uma menina israelita cativa", "Um embaixador", "Geazi"], "ans": 1, "ref": "2 Rs 5:2–3", "exp": "Uma menina pequena trazida cativa de Israel sugeriu que Naamã fosse ao profeta em Samaria."},
  {"id": "Q026", "cap": 5, "tipo": "ME", "q": "Quais presentes o rei da Síria enviou junto com Naamã?", "opts": ["40 camelos", "10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes", "100 mil cordeiros", "2 talentos e 2 vestes"], "ans": 1, "ref": "2 Rs 5:5", "exp": "Dez talentos de prata, seis mil siclos de ouro e dez vestes festivas."},
  {"id": "Q027", "cap": 5, "tipo": "ME", "q": "Quais rios de Damasco Naamã citou como melhores que o Jordão?", "opts": ["Tigre e Eufrates", "Abana e Farpar", "Quisom e Jaboque", "Nilo e Cedrom"], "ans": 1, "ref": "2 Rs 5:12", "exp": "Naamã indignado citou Abana e Farpar, rios de Damasco."},
  {"id": "Q028", "cap": 5, "tipo": "ME", "q": "O que Naamã pediu a Eliseu para levar de Israel após ser curado?", "opts": ["Um cântaro de azeite", "A capa de Elias", "A carga de duas mulas de terra", "Uma cópia da Lei"], "ans": 2, "ref": "2 Rs 5:17", "exp": "Pediu a carga de terra de duas mulas para sacrificar somente ao Senhor."},
  {"id": "Q029", "cap": 5, "tipo": "ME", "q": "Qual era o nome do ídolo em cujo templo Naamã precisaria amparar seu senhor?", "opts": ["Baal", "Dagom", "Rimom", "Moloque"], "ans": 2, "ref": "2 Rs 5:18", "exp": "O templo de Rimom, divindade arameia em Damasco."},
  {"id": "Q030", "cap": 5, "tipo": "MS", "q": "O que Geazi pediu e o que efetivamente recebeu de Naamã?", "opts": ["Pediu 1 talento de prata", "Recebeu 2 talentos de prata", "Pediu 2 mudas de vestes", "Recebeu 10 mudas de vestes"], "ans": [0, 1, 2], "ref": "2 Rs 5:22–23", "exp": "Geazi pediu 1 talento e 2 vestes; Naamã insistiu em dar 2 talentos de prata em duas sacolas e 2 vestes."},
  {"id": "Q031", "cap": 5, "tipo": "VF", "q": "A lepra de Naamã ficou apenas com Geazi, sem atingir sua descendência.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:27", "exp": "Falso. A sentença incluía Geazi e a sua semente para sempre."},
  {"id": "Q032", "cap": 5, "tipo": "ME", "q": "Como Eliseu instruiu Naamã ao chegar à porta da sua casa?", "opts": ["Recebeu-o com um banquete", "Enviou um mensageiro mandando mergulhar 7 vezes no Jordão", "Impôs as mãos sobre ele", "Ordenou oferta de prata"], "ans": 1, "ref": "2 Rs 5:10", "exp": "Eliseu sequer saiu; mandou um mensageiro instruindo sete mergulhos no Jordão."},

  // Banco base (Q001–Q060) — 2 Reis 6
  {"id": "Q033", "cap": 6, "tipo": "ME", "q": "O que Eliseu lançou no Jordão para fazer o ferro do machado flutuar?", "opts": ["Sal", "Um pedaço de madeira (pau)", "A capa de Elias", "Farinha"], "ans": 1, "ref": "2 Rs 6:6", "exp": "Cortou um pau, lançou-o ali e fez flutuar o ferro emprestado."},
  {"id": "Q034", "cap": 6, "tipo": "ME", "q": "Em qual cidade Eliseu foi cercado pelo exército sírio e seu moço viu carros de fogo?", "opts": ["Jezreel", "Dotã", "Betel", "Gilgal"], "ans": 1, "ref": "2 Rs 6:13–17", "exp": "O exército sírio cercou Dotã de noite; após oração, o moço viu cavalos e carros de fogo no monte."},
  {"id": "Q035", "cap": 6, "tipo": "ME", "q": "O que Eliseu ordenou ao rei de Israel fazer com os sírios levados cegos a Samaria?", "opts": ["Executá-los na praça", "Mantê-los presos para sempre", "Dar-lhes pão e água e despedi-los", "Vendê-los a Judá"], "ans": 2, "ref": "2 Rs 6:22–23", "exp": "Eliseu proibiu feri-los e mandou preparar grande banquete; depois foram em paz."},
  {"id": "Q036", "cap": 6, "tipo": "ME", "q": "Qual era o preço de uma cabeça de jumento durante o cerco de Samaria?", "opts": ["5 peças de prata", "20 peças de prata", "80 peças de prata", "100 peças de prata"], "ans": 2, "ref": "2 Rs 6:25", "exp": "Uma cabeça de jumento vendia-se por oitenta peças de prata."},
  {"id": "Q037", "cap": 6, "tipo": "ME", "q": "Qual era o preço de um quarto de cab de esterco de pombas no cerco?", "opts": ["1 peça de prata", "5 peças de prata", "10 peças de prata", "80 peças de prata"], "ans": 1, "ref": "2 Rs 6:25", "exp": "Um quarto de cab de esterco de pombas custava cinco peças de prata."},
  {"id": "Q038", "cap": 6, "tipo": "VF", "q": "Ao rasgar as vestes durante o cerco, o povo viu que o rei usava pano de saco por dentro.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 6:30", "exp": "Verdadeiro. O rei trazia pano de saco sobre a carne, sob as vestes reais."},
  {"id": "Q039", "cap": 6, "tipo": "ME", "q": "Qual rei da Síria cercou Samaria provocando a fome narrada em 2 Rs 6:24?", "opts": ["Hazael", "Ben-Hadade", "Salmaneser", "Rezim"], "ans": 1, "ref": "2 Rs 6:24", "exp": "Ben-Hadade (historicamente identificado como Ben-Hadade II), rei da Síria, sitiou Samaria."},
  {"id": "Q040", "cap": 6, "tipo": "VF", "q": "Os sírios conseguiram capturar Eliseu em Dotã porque ele saiu sozinho da cidade.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 6:18–20", "exp": "Falso. Eliseu orou, eles foram feridos de cegueira momentânea (sanwerim) e levados até Samaria."},

  // Banco base (Q001–Q060) — 2 Reis 7
  {"id": "Q041", "cap": 7, "tipo": "ME", "q": "Quantos leprosos estavam assentados à entrada da porta de Samaria?", "opts": ["2", "3", "4", "7"], "ans": 2, "ref": "2 Rs 7:3", "exp": "Quatro homens leprosos estavam à entrada da porta."},
  {"id": "Q042", "cap": 7, "tipo": "ME", "q": "No dia seguinte em Samaria, quanto custariam 1 medida de farinha fina e 2 medidas de cevada, respectivamente?", "opts": ["1 siclo e 1 siclo", "1 siclo e 2 siclos", "5 siclos e 1 siclo", "80 pratas e 5 pratas"], "ans": 0, "ref": "2 Rs 7:1", "exp": "Eliseu anunciou: uma medida de flor de farinha por 1 siclo, e duas medidas de cevada por 1 siclo."},
  {"id": "Q043", "cap": 7, "tipo": "ME", "q": "Qual oficial duvidou da promessa dizendo que nem com 'janelas no céu' aconteceria?", "opts": ["O porteiro da cidade", "O capitão em cujo braço o rei se apoiava", "Geazi", "O sumo sacerdote"], "ans": 1, "ref": "2 Rs 7:2", "exp": "O capitão (shalish) zombou da palavra e recebeu a sentença de ver, mas não comer."},
  {"id": "Q044", "cap": 7, "tipo": "ME", "q": "Por que os sírios abandonaram o acampamento durante a noite?", "opts": ["Chegou o exército de Judá", "Houve terremoto", "O Senhor lhes fez ouvir estrondo de carros e cavalos", "Faltou água no vale"], "ans": 2, "ref": "2 Rs 7:6", "exp": "Pensaram que Israel contratara os reis dos heteus e dos egípcios."},
  {"id": "Q045", "cap": 7, "tipo": "VF", "q": "Os quatro leprosos guardaram para si o saque em segredo até a manhã seguinte.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 7:9–10", "exp": "Falso. Disseram: 'Este dia é dia de boas novas' e avisaram os porteiros da cidade."},
  {"id": "Q046", "cap": 7, "tipo": "ME", "q": "Como morreu o capitão incrédulo?", "opts": ["Por espada síria", "Por fome", "Pisoteado pelo povo na porta", "Em queda da muralha"], "ans": 2, "ref": "2 Rs 7:17,20", "exp": "O rei o pôs à porta; o povo saiu saqueando e o atropelou até morrer."},
  {"id": "Q047", "cap": 7, "tipo": "ME", "q": "Quantos cavalos ainda restavam em Samaria segundo um servo do rei ao enviar espias?", "opts": ["Cinco cavalos", "Dez cavalos", "Dois cavalos", "Nenhum"], "ans": 0, "ref": "2 Rs 7:13", "exp": "Um dos servos propôs tomar cinco dos cavalos que ainda restavam; acabaram enviando dois carros com cavalos (v. 14)."},

  // Banco base (Q001–Q060) — 2 Reis 8
  {"id": "Q048", "cap": 8, "tipo": "ME", "q": "Para onde a sunamita foi morar durante os sete anos de fome anunciados por Eliseu?", "opts": ["Egito", "Terra dos filisteus", "Moabe", "Damasco"], "ans": 1, "ref": "2 Rs 8:2", "exp": "Ela foi com sua família e peregrinou sete anos na terra dos filisteus."},
  {"id": "Q049", "cap": 8, "tipo": "ME", "q": "Quem estava narrando ao rei os feitos de Eliseu quando a sunamita chegou para pedir suas terras?", "opts": ["Jeú", "Geazi", "Josafá", "O porteiro"], "ans": 1, "ref": "2 Rs 8:4–5", "exp": "Geazi relatava a ressurreição do filho quando ela apareceu diante do rei. (Estudiosos observam possível deslocamento cronológico desse episódio em relação a 2 Rs 5:27.)"},
  {"id": "Q050", "cap": 8, "tipo": "ME", "q": "Quantos camelos carregados de bens de Damasco Hazael levou ao encontro de Eliseu?", "opts": ["10", "20", "40", "70"], "ans": 2, "ref": "2 Rs 8:9", "exp": "Hazael tomou presentes com carga de quarenta camelos."},
  {"id": "Q051", "cap": 8, "tipo": "ME", "q": "Por que Eliseu chorou ao olhar fixamente para Hazael?", "opts": ["Porque trouxe poucos presentes", "Porque previu o mal que Hazael faria a Israel", "Porque sentiu saudades de Elias", "Porque Ben-Hadade já morrera"], "ans": 1, "ref": "2 Rs 8:11–12", "exp": "Chorou porque sabia o mal que Hazael causaria às fortalezas, jovens e crianças de Israel."},
  {"id": "Q052", "cap": 8, "tipo": "ME", "q": "Como Hazael assassinou o rei Ben-Hadade no dia seguinte?", "opts": ["Com espada", "Com veneno no vinho", "Com um cobertor molhado estendido sobre o rosto", "Com flecha na janela"], "ans": 2, "ref": "2 Rs 8:15", "exp": "Tomou um cobertor (pano grosso), molhou-o em água e o estendeu sobre o rosto do rei até sufocá-lo."},
  {"id": "Q053", "cap": 8, "tipo": "VF", "q": "Jeorão de Judá era casado com uma filha da casa de Acabe.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 8:18", "exp": "Verdadeiro. Casou-se com Atalia, filha de Acabe (cf. v. 26), andando nos maus caminhos daquela casa."},

  // Banco base (Q001–Q060) — 2 Reis 9
  {"id": "Q054", "cap": 9, "tipo": "ME", "q": "Quem Eliseu enviou para ungir Jeú como rei sobre Israel?", "opts": ["Geazi", "Ele mesmo foi a cavalo", "Um dos filhos dos profetas", "O rei Josafá"], "ans": 2, "ref": "2 Rs 9:1–3", "exp": "Eliseu enviou um jovem profeta com um frasco de azeite até Ramote-Gileade."},
  {"id": "Q055", "cap": 9, "tipo": "ME", "q": "Em qual cidade Jeú foi ungido rei?", "opts": ["Samaria", "Betel", "Ramote-Gileade", "Jericó"], "ans": 2, "ref": "2 Rs 9:1,4,6", "exp": "A unção secreta aconteceu em Ramote-Gileade, onde os capitães estavam reunidos."},
  {"id": "Q056", "cap": 9, "tipo": "ME", "q": "Como a sentinela de Jezreel reconheceu que quem se aproximava era Jeú?", "opts": ["Pela bandeira azul", "Porque guiava o carro loucamente", "Pelo som de trombetas", "Pelo manto branco"], "ans": 1, "ref": "2 Rs 9:20", "exp": "'O guiar é como o guiar de Jeú, filho de Ninsi, porque guia loucamente.' (Jeú era neto de Ninsi e filho de Josafá, cf. vv. 2,14.)"},
  {"id": "Q057", "cap": 9, "tipo": "ME", "q": "Em qual propriedade agrícola o rei Jorão foi atingido pela flecha de Jeú?", "opts": ["Campo de Nabote", "Vinhedo de Suném", "Vale de Sidim", "Monte Carmelo"], "ans": 0, "ref": "2 Rs 9:25–26", "exp": "Atingido entre os ombros/braços junto à propriedade de Nabote (vv. 24–25), seu corpo foi ali lançado por ordem de Jeú (vv. 25–26)."},
  {"id": "Q058", "cap": 9, "tipo": "ME", "q": "Em qual cidade morreu Acazias, rei de Judá, após ser ferido na perseguição?", "opts": ["Samaria", "Megido", "Jericó", "Betel"], "ans": 1, "ref": "2 Rs 9:27", "exp": "Ferido na subida de Gur, junto a Ibleão, fugiu para Megido e morreu ali."},
  {"id": "Q059", "cap": 9, "tipo": "ME", "q": "Quais partes do corpo de Jezabel restaram quando foram sepultá-la?", "opts": ["Apenas o manto", "Nada restou", "Crânio, pés e palmas das mãos", "Apenas as pernas e o peito"], "ans": 2, "ref": "2 Rs 9:35", "exp": "Os cães haviam devorado sua carne; só acharam o crânio, os pés e as palmas das mãos."},
  {"id": "Q060", "cap": 9, "tipo": "VF", "q": "A morte de Jezabel em Jezreel cumpriu a profecia anunciada anteriormente por Elias.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 9:36–37", "exp": "Verdadeiro. Jeú reconheceu literalmente a palavra do Senhor dita por intermédio de Elias, o tisbita."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 2
  {"id": "Q061", "cap": 2, "tipo": "ME", "q": "Quantas vezes Elias disse a Eliseu 'Fica-te aqui' durante a caminhada até o Jordão?", "opts": ["Quatro vezes (incluindo Samaria)", "Uma vez (apenas em Gilgal)", "Duas vezes (Betel e Jericó)", "Três vezes (Gilgal, Betel e Jericó)"], "ans": 3, "ref": "2 Rs 2:2,4,6", "exp": "Elias repetiu o pedido três vezes: em Gilgal (v. 2), Betel (v. 4) e Jericó (v. 6). Em todas, Eliseu respondeu que não o deixaria."},
  {"id": "Q062", "cap": 2, "tipo": "ME", "q": "O que os filhos dos profetas em Betel e Jericó perguntaram a Eliseu?", "opts": ["Se ele sabia que o Senhor tomaria o seu senhor naquele dia", "Onde ficava o Monte Carmelo", "Se Elias havia fugido de Jezabel", "Se ele queria morar na escola deles"], "ans": 0, "ref": "2 Rs 2:3,5", "exp": "Nos dois lugares perguntaram: 'Sabes que o Senhor hoje tomará o teu senhor por sobre a tua cabeça?' — Eliseu respondeu: 'Também eu bem o sei; calai-vos'."},
  {"id": "Q063", "cap": 2, "tipo": "ME", "q": "Como Elias fez para que ele e Eliseu atravessassem o Rio Jordão em seco?", "opts": ["Orou em silêncio até a maré baixar", "Bateu na água com um cajado de cedro", "Pediu aos 50 profetas que erguessem a arca", "Enrolou sua capa e feriu as águas"], "ans": 3, "ref": "2 Rs 2:8", "exp": "Elias tomou a sua capa, a dobrou/enrolou e feriu as águas; elas se dividiram para um e outro lado."},
  {"id": "Q064", "cap": 2, "tipo": "ME", "q": "Qual condição Elias impôs para que Eliseu recebesse a 'porção dobrada' pedida?", "opts": ["Ver Elias quando ele fosse tomado de Eliseu", "Sacrificar doze bois junto ao Jordão", "Jejuar por sete dias no Carmelo", "Permanecer em Jericó por três anos"], "ans": 0, "ref": "2 Rs 2:10", "exp": "Elias disse: 'Coisa difícil pediste; se me vires quando for tomado de ti, assim se te fará'."},
  {"id": "Q065", "cap": 2, "tipo": "ME", "q": "Que exclamação Eliseu gritou ao ver Elias subir ao céu?", "opts": ["'Onde está o Senhor, Deus de Elias?'", "'Sobe, profeta do Senhor, sobe!'", "'Louvado seja o Deus de Abraão!'", "'Meu pai, meu pai, carros de Israel e seus cavaleiros!'"], "ans": 3, "ref": "2 Rs 2:12", "exp": "Eliseu clamou 'Meu pai, meu pai, carros de Israel e seus cavaleiros!' — só no v. 14, ao ferir o Jordão, ele perguntou 'Onde está o Senhor, Deus de Elias?'."},
  {"id": "Q066", "cap": 2, "tipo": "ME", "q": "O que Eliseu fez com as próprias vestes logo após deixar de ver Elias?", "opts": ["Rasgou-as em duas partes", "Guardou-as numa caverna", "Deu-as aos filhos dos profetas", "Vendeu-as em Jericó"], "ans": 0, "ref": "2 Rs 2:12", "exp": "Sinal profundo de luto e ruptura: Eliseu tomou suas vestes e as rasgou em duas partes, antes de recolher a capa de Elias."},
  {"id": "Q067", "cap": 2, "tipo": "ME", "q": "O que os filhos dos profetas de Jericó disseram ao ver Eliseu reabrir o Jordão?", "opts": ["'Este homem é maior que Moisés'", "'Elias voltou do deserto'", "'Vamos voltar para Samaria'", "'O espírito de Elias repousa sobre Eliseu'"], "ans": 3, "ref": "2 Rs 2:15", "exp": "Ao presenciarem o milagre, vieram ao encontro dele, se prostraram em terra e reconheceram: 'O espírito de Elias repousa sobre Eliseu'."},
  {"id": "Q068", "cap": 2, "tipo": "ME", "q": "Qual argumento os profetas usaram para convencer Eliseu a deixá-los procurar Elias?", "opts": ["Achavam que o Espírito do Senhor o lançara em algum monte ou vale", "Queriam encontrar a capa perdida", "Temiam que os sírios o tivessem capturado", "Queriam confirmar sua sepultura em Gilgal"], "ans": 0, "ref": "2 Rs 2:16", "exp": "Disseram que o Espírito poderia tê-lo levado e lançado sobre algum dos montes ou em algum dos vales. Eliseu resistiu até ficar envergonhado pela insistência (v. 17)."},
  {"id": "Q069", "cap": 2, "tipo": "ME", "q": "Depois do episódio das duas ursas em Betel, para onde Eliseu seguiu?", "opts": ["Direto para Damasco", "Para a terra dos filisteus", "De volta a Gilgal", "De Betel ao Monte Carmelo e depois a Samaria"], "ans": 3, "ref": "2 Rs 2:25", "exp": "O v. 25 registra: 'Dali foi para o monte Carmelo, de onde voltou para Samaria'."},
  {"id": "Q070", "cap": 2, "tipo": "VF", "q": "Eliseu aceitou logo na primeira tentativa que os 50 homens fossem procurar Elias nos montes.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:17", "exp": "Falso. Ele disse 'Não envieis', mas insistiram tanto até ele se envergonhar e responder: 'Enviai'."},
  {"id": "Q071", "cap": 2, "tipo": "VF", "q": "Na expressão 'Sobe, calvo!', os rapazes de Betel também aludiam com escárnio à recente partida de Elias.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 2:23", "exp": "Verdadeiro. A zombaria em Betel (centro do culto ao bezerro) combinava ofensa pessoal ('calvo') e desafio profético ('sobe', aludindo à ascensão de Elias)."},
  {"id": "Q072", "cap": 2, "tipo": "VF", "q": "O texto afirma que as águas de Jericó foram saradas apenas temporariamente, voltando a secar após três dias.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:22", "exp": "Falso. O texto diz explicitamente: 'E sararam-se aquelas águas até ao dia de hoje, conforme a palavra que Eliseu tinha dito'."},
  {"id": "Q073", "cap": 2, "tipo": "VF", "q": "Na subida de Elias, foi um redemoinho — e não o carro de fogo diretamente — o veículo mencionado como o meio de sua ascensão.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 2:11", "exp": "Verdadeiro. Pegadinha clássica: 'um carro de fogo, com cavalos de fogo, os separou um do outro; e Elias subiu ao céu num redemoinho'."},
  {"id": "Q074", "cap": 2, "tipo": "MS", "q": "Assinale as afirmações verdadeiras sobre a ordem das cidades e eventos em 2 Reis 2:", "opts": ["Partiram de Gilgal antes de passar por Betel", "Em Jericó, Eliseu pediu uma tigela nova com sal", "A travessia do Jordão aconteceu antes da cura das águas de Jericó", "As duas ursas atacaram os rapazes em Gilgal"], "ans": [0, 1, 2], "ref": "2 Rs 2:1–24", "exp": "Gilgal → Betel → Jericó → Jordão → retorno a Jericó (sal em tigela nova) → Betel (42 rapazes). O ataque das ursas ocorreu em Betel, não em Gilgal."},
  {"id": "Q075", "cap": 2, "tipo": "MS", "q": "Quais elementos aparecem literalmente em 2 Reis 2:13–21?", "opts": ["Capa de Elias recolhida por Eliseu", "Cinquenta homens fortes procurando Elias por três dias", "Uma tigela usada e velha com cinzas", "Proclamação: 'Não haverá mais dali morte nem esterilidade'"], "ans": [0, 1, 3], "ref": "2 Rs 2:13–21", "exp": "Eliseu pediu uma tigela NOVA com SAL (não usada com cinzas). Os demais itens são literais do texto."},
  {"id": "Q076", "cap": 2, "tipo": "MS", "q": "Compare as frases exclamadas por Eliseu em 2 Reis 2:", "opts": ["Ao ver Elias subir: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!'", "Ao ferir o Jordão: 'Onde está o Senhor, Deus de Elias?'", "Em Jericó: 'Sarei estas águas' (falando em nome do Senhor)", "Em Betel: pediu fogo do céu para consumir os 42 rapazes"], "ans": [0, 1, 2], "ref": "2 Rs 2:12,14,21,24", "exp": "Em Betel, Eliseu amaldiçoou-os em nome do Senhor e duas ursas saíram do bosque; não houve fogo do céu."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 3
  {"id": "Q077", "cap": 3, "tipo": "ME", "q": "Qual atitude religiosa de Jorão (filho de Acabe) o distinguiu parcialmente de seus pais?", "opts": ["Tirou a coluna (estátua) de Baal que seu pai fizera", "Ungiu um novo sumo sacerdote em Samaria", "Destruiu os bezerros de ouro em Betel", "Reconstruiu o templo em Jerusalém"], "ans": 0, "ref": "2 Rs 3:2–3", "exp": "Jorão fez o que era mau, porém não como seu pai e mãe: tirou a coluna de Baal, mas manteve os pecados de Jeroboão, filho de Nebate."},
  {"id": "Q078", "cap": 3, "tipo": "ME", "q": "Em que ano do reinado de Josafá de Judá Jorão começou a reinar sobre Israel?", "opts": ["Vigésimo ano", "Décimo segundo ano", "Décimo quinto ano", "Décimo oitavo ano"], "ans": 3, "ref": "2 Rs 3:1", "exp": "O v. 1 registra que Jorão começou a reinar em Samaria no décimo oitavo ano de Josafá, rei de Judá, e reinou doze anos."},
  {"id": "Q079", "cap": 3, "tipo": "ME", "q": "Por qual rota os três reis decidiram marchar contra Moabe?", "opts": ["Pelo deserto de Edom", "Pela costa dos filisteus", "Pelo vale de Jezreel", "Pelo norte, via Damasco"], "ans": 0, "ref": "2 Rs 3:8", "exp": "Jorão perguntou por qual caminho subiriam; decidiram: 'Pelo caminho do deserto de Edom'."},
  {"id": "Q080", "cap": 3, "tipo": "ME", "q": "Por que Eliseu disse que não olharia nem veria a face de Jorão?", "opts": ["Porque tinha pressa de voltar a Jericó", "Porque Edom se recusou a orar", "Porque os profetas de Baal estavam presentes", "Por respeito à presença de Josafá, rei de Judá, único motivo para atendê-los"], "ans": 3, "ref": "2 Rs 3:13–14", "exp": "Eliseu mandou Jorão procurar os profetas de seu pai e de sua mãe, e declarou que só o atendia em consideração a Josafá, rei de Judá."},
  {"id": "Q081", "cap": 3, "tipo": "ME", "q": "Que frase de resposta idêntica Josafá deu a Jorão antes da guerra contra Moabe?", "opts": ["'Eu sou como tu, meu povo como o teu povo, meus cavalos como os teus cavalos'", "'Primeiro paga o tributo em prata'", "'Subirei apenas se Edom for primeiro'", "'Enviarei meus arqueiros, mas ficarei em Jerusalém'"], "ans": 0, "ref": "2 Rs 3:7", "exp": "Josafá repetiu a mesma aliança verbal usada outrora com Acabe (1 Rs 22:4)."},
  {"id": "Q082", "cap": 3, "tipo": "ME", "q": "Qual cidade fortificada de Moabe resistiu enquanto os aliados destruíam o restante?", "opts": ["Nebo", "Hesbom", "Dibom", "Quir-Haresete"], "ans": 3, "ref": "2 Rs 3:25", "exp": "Destruíram cidades e lançaram pedras nos campos férteis; somente em Quir-Haresete deixaram ficar as pedras, cercada pelos fundeiros."},
  {"id": "Q083", "cap": 3, "tipo": "ME", "q": "Quantos homens que puxavam espada Mesa reuniu ao tentar romper até o rei de Edom?", "opts": ["700 homens", "300 homens", "500 homens", "1.000 homens"], "ans": 0, "ref": "2 Rs 3:26", "exp": "Mesa tomou setecentos homens que arrancavam espada para romper até o rei de Edom, porém não puderam."},
  {"id": "Q084", "cap": 3, "tipo": "ME", "q": "De que direção veio a água que encheu a terra na manhã seguinte?", "opts": ["Do Mar da Galileia", "Do caminho de Damasco", "De uma fonte em Betel", "Do caminho de Edom"], "ans": 3, "ref": "2 Rs 3:20", "exp": "Na hora da oferta de manjares da manhã, eis que vinham águas pelo caminho de Edom e encheram a terra."},
  {"id": "Q085", "cap": 3, "tipo": "ME", "q": "O que causou a confusão dos moabitas ao olhar para as águas pela manhã?", "opts": ["O sol nascendo sobre as águas fê-las parecer vermelhas como sangue", "Acharam que o Jordão transbordara", "Ouviam barulho de carros egípcios", "Viram nuvens de fogo sobre o vale"], "ans": 0, "ref": "2 Rs 3:22–23", "exp": "Concluíram apressadamente: 'Isto é sangue! Os reis se destruíram a espada uns aos outros' — e correram para o saque."},
  {"id": "Q086", "cap": 3, "tipo": "VF", "q": "Em 2 Reis 3, Mesa é descrito como 'criador de ovelhas' (ou possuidor de grandes rebanhos).", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 3:4", "exp": "Verdadeiro. O texto apresenta Mesa, rei de Moabe, como criador/possuidor de gado miúdo (noqed), que pagava tributo em cordeiros e carneiros."},
  {"id": "Q087", "cap": 3, "tipo": "VF", "q": "As águas milagrosas vieram exatamente à meia-noite, antes do sacrifício da tarde.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:20", "exp": "Falso. Veio pela manhã, à hora em que se oferece a oferta de manjares (sacrifício matinal)."},
  {"id": "Q088", "cap": 3, "tipo": "VF", "q": "Na campanha contra Moabe, os israelitas pouparam todas as árvores frutíferas e fontes de água.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:19,25", "exp": "Falso. Eliseu anunciou (e cumpriram) que feririam cidades, derrubariam boas árvores, tapariam fontes de água e cobririam campos férteis de pedras."},
  {"id": "Q089", "cap": 3, "tipo": "MS", "q": "Assinale os fatos corretos sobre 2 Reis 3:1–15:", "opts": ["Jorão reinou 12 anos sobre Israel", "A revolta de Moabe ocorreu após a morte de Acabe", "Quem sugeriu consultar um profeta do Senhor foi Josafá", "O tangedor foi solicitado pelo rei Jorão"], "ans": [0, 1, 2], "ref": "2 Rs 3:1,5,11,15", "exp": "Quem pediu um tangedor foi ELISEU (v. 15), não Jorão. Os outros três pontos estão corretos."},
  {"id": "Q090", "cap": 3, "tipo": "MS", "q": "O que ocorreu durante o avanço de Israel contra Moabe (vv. 23–27)?", "opts": ["Os moabitas julgaram que os reis aliados tinham se matado mutuamente", "Os israelitas fugiram ao ver sangue verdadeiro", "O rei de Moabe tentou romper em direção ao rei de Edom com 700 homens", "Mesa sacrificou o filho primogênito sobre o muro"], "ans": [0, 2, 3], "ref": "2 Rs 3:23–27", "exp": "Não era sangue verdadeiro, e foram os israelitas que feriram os moabitas; depois do sacrifício houve grande indignação contra Israel e retornaram."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 4
  {"id": "Q091", "cap": 4, "tipo": "ME", "q": "Qual ameaça fez a viúva clamar desesperada a Eliseu no início de 2 Reis 4?", "opts": ["Ela estava leprosa", "O rei confiscara suas terras", "Sua casa fora queimada pelos sírios", "O credor viera levar seus dois filhos para lhe serem servos"], "ans": 3, "ref": "2 Rs 4:1", "exp": "O marido morrera temente ao Senhor, e o credor exigia levar seus dois filhos como escravos para quitar a dívida."},
  {"id": "Q092", "cap": 4, "tipo": "ME", "q": "Que orientação final Eliseu deu à viúva após as vasilhas ficarem cheias?", "opts": ["'Vai, vende o azeite e paga a tua dívida; e tu e teus filhos vivei do resto'", "'Leva tudo ao templo de Betel'", "'Guarda todas as vasilhas até a chuva cair'", "'Divide o azeite com os 50 profetas'"], "ans": 0, "ref": "2 Rs 4:7", "exp": "O milagre não só quitou a dívida como proveu sustento contínuo para a viúva e seus dois filhos."},
  {"id": "Q093", "cap": 4, "tipo": "ME", "q": "Qual detalhe o marido da sunamita observou ao ouvir o pedido dela pelo quarto no terraço?", "opts": ["Que os quartos já estavam lotados", "Que ele próprio fora discípulo de Elias", "Que Eliseu cobrava prata pelas hospedagens", "Que Eliseu era um santo homem de Deus que sempre passava por ali"], "ans": 3, "ref": "2 Rs 4:9", "exp": "Ela mesma disse ao marido: 'Eis que tenho observado que este que sempre passa por nós é um santo homem de Deus'."},
  {"id": "Q094", "cap": 4, "tipo": "ME", "q": "O que Eliseu ofereceu inicialmente para recompensar a sunamita antes de saber da falta de filho?", "opts": ["Interceder em favor dela junto ao rei ou ao chefe do exército", "Ouro da Síria", "Uma casa em Samaria", "Uma vinha em Jezreel"], "ans": 0, "ref": "2 Rs 4:13", "exp": "Eliseu mandou Geazi perguntar se queria que falassem por ela ao rei ou ao chefe do exército; ela respondeu: 'Habito no meio do meu povo'."},
  {"id": "Q095", "cap": 4, "tipo": "ME", "q": "Quem lembrou a Eliseu que a sunamita não tinha filho e que o marido era velho?", "opts": ["A própria sunamita", "Um dos filhos dos profetas", "O chefe do exército", "Geazi"], "ans": 3, "ref": "2 Rs 4:14", "exp": "Geazi sugeriu: 'Ora, ela não tem filho, e seu marido é velho'. Então Eliseu a chamou e anunciou o nascimento."},
  {"id": "Q096", "cap": 4, "tipo": "ME", "q": "Onde o menino de Suném estava quando sentiu forte dor na cabeça e morreu?", "opts": ["No campo, junto ao pai e aos segadores", "Dentro do quarto de Eliseu", "No mercado de Baal-Salisa", "No rio Jordão"], "ans": 0, "ref": "2 Rs 4:18–20", "exp": "O menino gritou 'Ai, a minha cabeça!' no campo; levado à mãe, assentou-se sobre seus joelhos até ao meio-dia e morreu."},
  {"id": "Q097", "cap": 4, "tipo": "ME", "q": "O que a sunamita fez com o corpo do filho morto antes de sair ao encontro de Eliseu?", "opts": ["Sepultou-o no campo", "Levou-o até o Monte Carmelo", "Deixou-o nos braços do marido", "Deitou-o sobre a cama do homem de Deus e fechou a porta"], "ans": 3, "ref": "2 Rs 4:21", "exp": "Com firmeza e esperança, subiu, pôs o menino na cama de Eliseu, fechou a porta e partiu sem contar a morte ao marido."},
  {"id": "Q098", "cap": 4, "tipo": "ME", "q": "Por que o marido da sunamita estranhou o pedido de uma jumenta e um moço para ir ao profeta?", "opts": ["Porque não era lua nova nem sábado", "Porque chovia fortemente", "Porque Eliseu estava em Damasco", "Porque a jumenta estava ferida"], "ans": 0, "ref": "2 Rs 4:22–23", "exp": "Ele perguntou: 'Por que vais a ele hoje? Não é lua nova nem sábado'. Ela apenas respondeu: 'Tudo vai bem' (shalom)."},
  {"id": "Q099", "cap": 4, "tipo": "ME", "q": "Que instrução severa Eliseu deu a Geazi ao enviá-lo com seu bordão?", "opts": ["'Chama cinquenta profetas para orar'", "'Passa primeiro em Gilgal e pega farinha'", "'Lava o bordão sete vezes no Jordão'", "'Se encontrares alguém, não o saúdes; e se alguém te saudar, não lhe respondas'"], "ans": 3, "ref": "2 Rs 4:29", "exp": "A urgência era máxima: não parar para saudações demoradas do Oriente, e pôr o bordão sobre o rosto do menino."},
  {"id": "Q100", "cap": 4, "tipo": "ME", "q": "Ao falar sobre a angústia da sunamita no Monte Carmelo, o que Eliseu admitiu sinceramente?", "opts": ["Que Deus lhe havia ocultado o motivo e não lho manifestara", "Que Geazi tinha a resposta", "Que ele sabia desde a noite anterior", "Que não queria descer a Suném"], "ans": 0, "ref": "2 Rs 4:27", "exp": "Ao Geazi tentar afastá-la, Eliseu disse: 'Deixa-a, porque a sua alma está amargurada; o Senhor mo encobriu e não mo manifestou'."},
  {"id": "Q101", "cap": 4, "tipo": "ME", "q": "O que os discípulos clamaram ao provarem o caldo contaminado em Gilgal?", "opts": ["'Águas más há aqui!'", "'Falta sal neste alimento!'", "'Não há mais azeite!'", "'Morte há na panela, ó homem de Deus!'"], "ans": 3, "ref": "2 Rs 4:40", "exp": "Ao comerem do cozido com ervas/frutos silvestres desconhecidos (coloquíntidas), gritaram: 'Morte há na panela!'."},
  {"id": "Q102", "cap": 4, "tipo": "ME", "q": "Além dos vinte pães de cevada, o que mais trouxe o homem de Baal-Salisa?", "opts": ["Duas botijas de azeite", "Um cordeiro sem defeito", "Espigas verdes no seu alforje/saco", "Dez cântaros de vinho"], "ans": 2, "ref": "2 Rs 4:42", "exp": "Trouxe pães das primícias: vinte pães de cevada e espigas verdes (trigo/grãos novos) em sua sacola."},
  {"id": "Q103", "cap": 4, "tipo": "VF", "q": "Na multiplicação do azeite, apenas a viúva e Eliseu estavam dentro da casa com a porta fechada.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:4–5", "exp": "Falso. Estavam a viúva e seus dois filhos (ela os mandou trazer as vasilhas e despejava o azeite enquanto eles entregavam)."},
  {"id": "Q104", "cap": 4, "tipo": "VF", "q": "A sunamita disse que desejava falar ao rei por causa da esterilidade antes de Eliseu prometer o filho.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:13", "exp": "Falso. Ela recusou ajuda junto ao rei ou chefe do exército; nem mesmo pediu o filho — foi Eliseu quem prometeu após ouvir Geazi."},
  {"id": "Q105", "cap": 4, "tipo": "VF", "q": "Ao reviver o menino, Eliseu subiu à cama e pôs boca sobre boca, olhos sobre olhos e mãos sobre mãos.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 4:34", "exp": "Verdadeiro. A carne do menino aqueceu; Eliseu andou de um lado para o outro, subiu de novo e o menino espirrou sete vezes."},
  {"id": "Q106", "cap": 4, "tipo": "MS", "q": "Quais elementos pertencem aos dois milagres em Gilgal (2 Rs 4:38–44)?", "opts": ["Havia fome na terra quando Eliseu chegou", "Um discípulo encheu sua capa com frutos silvestres (coloquíntidas) sem conhecê-los", "Vinte pães de cevada vieram de Baal-Salisa", "Os discípulos trouxeram sal de Jericó para limpar o caldo"], "ans": [0, 1, 2], "ref": "2 Rs 4:38–44", "exp": "No caldo em Gilgal usou-se FARINHA (v. 41), não sal de Jericó."},
  {"id": "Q107", "cap": 4, "tipo": "MS", "q": "Assinale as afirmações corretas sobre a sunamita em 2 Reis 4:", "opts": ["Ela fez um pequeno quarto sobre o terraço/muro", "Ao ser questionada por Geazi sobre marido e filho, respondeu 'Vai tudo bem'", "Promessa: 'Por este tempo, daqui a um ano, abraçarás um filho'", "Ela duvidou rindo atrás da porta como Sara"], "ans": [0, 1, 2], "ref": "2 Rs 4:10,16,26", "exp": "Ela não riu; sua fala foi 'Não mintas à tua serva, ó homem de Deus!' (v. 16), expressando o temor de criar esperança em vão."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 5
  {"id": "Q108", "cap": 5, "tipo": "ME", "q": "Qual era a posição militar e o drama pessoal de Naamã segundo 2 Reis 5:1?", "opts": ["Era governador de Moabe e surdo", "Era sumo sacerdote de Rimom e cego", "Era conselheiro de Samaria e paralítico", "Era capitão do exército da Síria e grande diante de seu senhor, porém leproso"], "ans": 3, "ref": "2 Rs 5:1", "exp": "O texto destaca que por meio dele o Senhor dera vitória à Síria; era homem valoroso, mas leproso."},
  {"id": "Q109", "cap": 5, "tipo": "ME", "q": "Como o rei de Israel reagiu ao ler a carta enviada pelo rei da Síria?", "opts": ["Rasgou suas vestes achando que o rei sírio buscava motivo de guerra", "Alegrou-se e mandou escoltar Naamã a Eliseu", "Enviou prata em dobro como resposta", "Convocou Josafá de Judá"], "ans": 0, "ref": "2 Rs 5:7", "exp": "Disse: 'Sou eu Deus, para matar e vivificar...? Vede como procura ocasiões contra mim!'."},
  {"id": "Q110", "cap": 5, "tipo": "ME", "q": "Qual foi o principal motivo de irritação de Naamã ao receber o recado de Eliseu?", "opts": ["Queria pagar mais talentos de prata", "Exigiu ser recebido pelo rei Josafá", "Achou que sete mergulhos eram poucos", "Achou que o profeta deveria sair, invocar o Senhor e mover a mão sobre o lugar, além de preferir os rios de Damasco"], "ans": 3, "ref": "2 Rs 5:11–12", "exp": "Naamã se indignou pela falta de cerimônia ('Eis que eu dizia comigo: Certamente ele sairá...') e pelo rio simples (Jordão × Abana e Farpar)."},
  {"id": "Q111", "cap": 5, "tipo": "ME", "q": "Qual argumento sábio os servos de Naamã usaram para fazê-lo obedecer?", "opts": ["'O rei da Síria deu essa ordem secreta'", "'Os soldados de Israel nos cercarão se não formos'", "'Se te pedisse coisa difícil, não a farias? Quanto mais dizendo: Lava-te e serás purificado'", "'A menina israelita já previu sete mergulhos'"], "ans": 2, "ref": "2 Rs 5:13", "exp": "Chamando-o de 'Meu pai', apelaram à humildade e lógica simples, quebrando a resistência de Naamã."},
  {"id": "Q112", "cap": 5, "tipo": "ME", "q": "Como ficou a pele de Naamã após o sétimo mergulho no Rio Jordão?", "opts": ["Sem manchas, porém marcada por cicatrizes", "Não mudou até ele voltar a Damasco", "Ficou branca como a neve", "Tornou-se como a carne de um menino"], "ans": 3, "ref": "2 Rs 5:14", "exp": "A pele de Naamã voltou a ser 'como a carne de um menino' — contraste intencional com Geazi, que saiu 'leproso, branco como a neve' (v. 27)!"},
  {"id": "Q113", "cap": 5, "tipo": "ME", "q": "Que confissão de fé Naamã declarou ao retornar à casa de Eliseu após ser curado?", "opts": ["'Eis que agora sei que em toda a terra não há Deus senão em Israel'", "'Eliseu é igual aos sacerdotes sírios'", "'O Jordão é o único rio sagrado de Damasco'", "'Adorarei ao Senhor e também a Rimom igualmente'"], "ans": 0, "ref": "2 Rs 5:15", "exp": "Naamã reconheceu o monoteísmo exclusivo: 'em toda a terra não há Deus senão em Israel'."},
  {"id": "Q114", "cap": 5, "tipo": "ME", "q": "Qual desculpa Geazi inventou ao correr atrás de Naamã?", "opts": ["Que Eliseu precisava construir uma escola em Jericó", "Que haviam chegado dois jovens dos filhos dos profetas vindos das montanhas de Efraim", "Que o rei de Israel exigira tributo", "Que a menina cativa ficara doente"], "ans": 1, "ref": "2 Rs 5:22", "exp": "Inventou a chegada súbita de dois moços dos filhos dos profetas das montanhas de Efraim precisando de 1 talento e 2 vestes."},
  {"id": "Q115", "cap": 5, "tipo": "ME", "q": "Onde Geazi escondeu a prata e as vestes recebidas de Naamã?", "opts": ["No quarto da sunamita", "Dentro da caverna de Elias", "No outeiro/colina (ou casa fortificada — Ofel)", "Junto ao Rio Jordão"], "ans": 2, "ref": "2 Rs 5:24", "exp": "Em chegando ao outeiro (heb. 'Ofel'), tomou as coisas das mãos dos dois servos, guardou-as na casa e os despediu."},
  {"id": "Q116", "cap": 5, "tipo": "ME", "q": "Que pergunta Eliseu fez quando Geazi entrou e mentiu dizendo que não fora a lugar nenhum?", "opts": ["'Quem te contou sobre a lepra?'", "'Onde escondeste a carta do rei?'", "'Por que não levaste três sacolas?'", "'Porventura não foi contigo o meu coração quando aquele homem voltou do seu carro?'"], "ans": 3, "ref": "2 Rs 5:26", "exp": "Eliseu repreendeu-o espiritualmente: 'Era este o tempo de tomar prata, vestes, olivais, vinhas, ovelhas, bois, servos e servas?'."},
  {"id": "Q117", "cap": 5, "tipo": "ME", "q": "O que a carta do rei da Síria enviada a Israel pedia diretamente?", "opts": ["Que o rei curasse Naamã da sua lepra", "Que Israel pagasse tributo em prata", "Que Eliseu fosse enviado para morar em Damasco", "Que os rios de Damasco fossem desviados"], "ans": 0, "ref": "2 Rs 5:6", "exp": "A carta omitiu o nome do profeta e apenas dizia: 'Envio-te Naamã, meu servo, para que o cures da sua lepra' — daí o desespero do rei de Israel."},
  {"id": "Q118", "cap": 5, "tipo": "VF", "q": "Naamã ficou curado parcialmente a cada mergulho, limpando um sétimo do corpo de cada vez.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:14", "exp": "Falso. O texto não diz que houve cura gradual; afirma que ele mergulhou sete vezes conforme a palavra do homem de Deus e sua carne se restaurou."},
  {"id": "Q119", "cap": 5, "tipo": "VF", "q": "Quando Geazi pediu prata, Naamã enviou dois de seus servos para carregar as sacolas até o outeiro.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 5:23", "exp": "Verdadeiro. Naamã atou dois talentos de prata em duas sacolas com duas mudas de vestes e pôs sobre dois de seus servos."},
  {"id": "Q120", "cap": 5, "tipo": "VF", "q": "Eliseu aceitou apenas uma muda de veste de Naamã como gesto de diplomacia.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:16", "exp": "Falso. Eliseu jurou: 'Tão certo como vive o Senhor... não o aceitarei'. Mesmo Naamã insistindo, ele recusou tudo."},
  {"id": "Q121", "cap": 5, "tipo": "MS", "q": "Assinale as afirmações verdadeiras sobre o pedido de Naamã em 2 Reis 5:17–19:", "opts": ["Pediu a carga de duas mulas de terra para sacrificar somente ao Senhor", "Pediu perdão antecipado quando precisasse amparar seu senhor no templo de Rimom", "Prometeu nunca mais oferecer holocausto a outros deuses", "Eliseu proibiu seu retorno e respondeu com maldição"], "ans": [0, 1, 2], "ref": "2 Rs 5:17–19", "exp": "Eliseu respondeu em paz: 'Vai em paz' (v. 19), sem repreendê-lo ou proibir seu retorno."},
  {"id": "Q122", "cap": 5, "tipo": "MS", "q": "Quais detalhes do contraste entre a cura de Naamã e o juízo de Geazi estão corretos?", "opts": ["Naamã voltou com pele como de menino", "Geazi saiu leproso, branco como a neve", "Naamã ofereceu presentes e foi recusado", "Geazi revelou tudo antes de entrar na presença de Eliseu"], "ans": [0, 1, 2], "ref": "2 Rs 5:14–27", "exp": "Geazi mentiu a Eliseu dizendo 'Teu servo não foi a parte alguma' (v. 25); ele não confessou antes."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 6
  {"id": "Q123", "cap": 6, "tipo": "ME", "q": "Por que os filhos dos profetas propuseram ir até o Jordão em 2 Reis 6:1–2?", "opts": ["Para fugir da seca de sete anos", "Porque o lugar onde habitavam com Eliseu se tornara estreito demais", "Para reconstruir os muros de Jericó", "Para procurar Elias novamente"], "ans": 1, "ref": "2 Rs 6:1–2", "exp": "A comunidade crescera e precisava cortar vigas/madeiras junto ao Jordão para construir uma habitação mais ampla."},
  {"id": "Q124", "cap": 6, "tipo": "ME", "q": "Qual detalhe agravou o desespero do discípulo ao ver o ferro do machado cair no Jordão?", "opts": ["Era um presente do rei de Judá", "Cortou o pé do colega", "Era emprestado", "Era feito de ouro"], "ans": 2, "ref": "2 Rs 6:5", "exp": "Ele gritou: 'Ai, meu senhor! Porque era emprestado!' — numa época em que o ferro era raro e caro."},
  {"id": "Q125", "cap": 6, "tipo": "ME", "q": "O que Eliseu fez antes de cortar o pau e jogá-lo na água do Jordão?", "opts": ["Mandou o discípulo esvaziar o saco de farinha", "Pediu que Geazi mergulhasse sete vezes", "Orou três vezes com os discípulos", "Perguntou 'Onde caiu?'"], "ans": 3, "ref": "2 Rs 6:6", "exp": "O homem de Deus perguntou 'Onde caiu?'; mostrado o lugar, cortou um pau, lançou-o ali e fez o ferro flutuar."},
  {"id": "Q126", "cap": 6, "tipo": "ME", "q": "Por que o rei da Síria desconfiou de que havia traidores entre seus próprios servos?", "opts": ["Porque o rei de Israel sempre escapava das emboscadas sírias graças a Eliseu", "Porque seu cavalo desapareceu", "Porque os sírios fugiram sem lutar em Moabe", "Porque suas cartas vazaram para o Egito"], "ans": 0, "ref": "2 Rs 6:8–12", "exp": "Um servo esclareceu: não há traidor entre nós, mas 'Eliseu, o profeta que está em Israel, faz saber ao rei de Israel as palavras que tu falas na tua câmara de dormir'."},
  {"id": "Q127", "cap": 6, "tipo": "ME", "q": "Que frase tranquilizadora Eliseu disse ao moço apavorado em Dotã?", "opts": ["'Chama o exército de Judá'", "'Não temas; porque mais são os que estão conosco do que os que estão com eles'", "'Traz o bordão e uma tigela de sal'", "'Fugiremos pelo túnel sob a muralha'"], "ans": 1, "ref": "2 Rs 6:16", "exp": "Em seguida orou: 'Senhor, peço-te que lhe abras os olhos, para que veja', revelando o monte cheio de cavalos e carros de fogo."},
  {"id": "Q128", "cap": 6, "tipo": "ME", "q": "Qual foi o efeito imediato do banquete oferecido aos sírios em Samaria (v. 23)?", "opts": ["Atacaram a cidade de surpresa na mesma noite", "Foram levados cativos ao Egito", "As tropas da Síria desistiram de invadir a terra de Israel por um tempo", "Renderam-se como servos de Israel"], "ans": 2, "ref": "2 Rs 6:23", "exp": "O texto registra: 'E não tornaram mais as tropas dos siros a entrar na terra de Israel' — antes do cerco posterior de Ben-Hadade (v. 24)."},
  {"id": "Q129", "cap": 6, "tipo": "ME", "q": "Ao falar sobre os sírios capturados, que título respeitoso o rei de Israel usou para Eliseu?", "opts": ["'Meu servo'", "'Escriba de Samaria'", "'Meu irmão'", "'Meu pai'"], "ans": 3, "ref": "2 Rs 6:21", "exp": "O rei perguntou empolgado: 'Feri-los-ei, feri-los-ei, meu pai?' — mostrando o prestígio de Eliseu mesmo diante da realeza."},
  {"id": "Q130", "cap": 6, "tipo": "ME", "q": "Qual disputa trágica uma mulher apresentou ao rei de Israel sobre o muro de Samaria?", "opts": ["Acordo entre duas mães para comer seus próprios filhos durante a fome extrema", "Disputa por um quarto no terraço", "Roubo de prata do palácio", "Roubo de uma ovelha"], "ans": 0, "ref": "2 Rs 6:26–29", "exp": "O horror da fome extrema cumpria advertências da aliança (Dt 28:53–57) e levou o rei a rasgar as vestes."},
  {"id": "Q131", "cap": 6, "tipo": "ME", "q": "A quem o rei culpou pela tragédia do cerco após ouvir a mulher no muro?", "opts": ["Aos quatro leprosos da porta", "A Eliseu, filho de Safate, jurando tirar-lhe a cabeça naquele dia", "Ao próprio pai Acabe", "Ao rei Josafá de Judá"], "ans": 1, "ref": "2 Rs 6:31", "exp": "O rei jurou: 'Assim me faça Deus, e outro tanto, se a cabeça de Eliseu, filho de Safate, ficar hoje sobre ele'."},
  {"id": "Q132", "cap": 6, "tipo": "ME", "q": "O que Eliseu mandou os anciãos fazerem quando soube que o mensageiro do rei vinha buscá-lo?", "opts": ["Fugir pelos fundos", "Preparar um banquete de pães", "Fechar a porta e segurar o mensageiro junto a ela", "Sair com armas na mão"], "ans": 2, "ref": "2 Rs 6:32", "exp": "Eliseu identificou o rei como 'esse filho de homicida' e previu que os pés do seu senhor viriam logo atrás do mensageiro."},
  {"id": "Q133", "cap": 6, "tipo": "VF", "q": "Eliseu pediu para ir sozinho ao Jordão com os discípulos, recusando o convite inicial.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 6:3", "exp": "Falso. Quando um discípulo pediu 'Peço-te que vás com os teus servos', Eliseu respondeu prontamente: 'Eu irei'."},
  {"id": "Q134", "cap": 6, "tipo": "VF", "q": "Após os sírios chegarem a Samaria, Eliseu orou para que o Senhor lhes abrisse os olhos e eles viram onde estavam.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 6:20", "exp": "Verdadeiro. Entraram em Samaria sem saber; lá Eliseu orou para que seus olhos se abrissem, e viram que estavam no meio da capital."},
  {"id": "Q135", "cap": 6, "tipo": "MS", "q": "Quais fatos ocorreram em Dotã (2 Rs 6:13–19)?", "opts": ["O rei da Síria enviou cavalos, carros e grande exército durante a noite", "O moço de Eliseu levantou-se bem cedo e viu a cidade cercada", "Eliseu enganou os sírios dizendo que aquela não era a cidade certa e prometeu levá-los ao homem que buscavam", "Os soldados sírios saquearam os cofres de Dotã"], "ans": [0, 1, 2], "ref": "2 Rs 6:13–19", "exp": "Não houve saque de Dotã; feridos de sanwerim, foram conduzidos direto para Samaria."},
  {"id": "Q136", "cap": 6, "tipo": "MS", "q": "Assinale os itens corretos sobre o cerco de Samaria em 2 Reis 6:24–33:", "opts": ["Cabeça de jumento custava 80 peças de prata", "Um quarto de cab de esterco de pombas custava 5 peças de prata", "O rei vestia pano de saco por baixo das vestes", "O rei chegou a decapitar Eliseu naquele dia"], "ans": [0, 1, 2], "ref": "2 Rs 6:24–33", "exp": "O rei não decapitou Eliseu; os anciãos seguraram a porta e o capítulo 7 abre com a profecia de fartura para o dia seguinte."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 7
  {"id": "Q137", "cap": 7, "tipo": "ME", "q": "Onde deveria ocorrer a venda de farinha e cevada prometida por Eliseu para o dia seguinte?", "opts": ["No mercado de Betel", "Na praça de Jezreel", "No átrio do palácio", "À porta de Samaria"], "ans": 3, "ref": "2 Rs 7:1", "exp": "'Amanhã, quase a este tempo, haverá uma medida de flor de farinha por um siclo... à porta de Samaria.'"},
  {"id": "Q138", "cap": 7, "tipo": "ME", "q": "Que dilema os quatro leprosos discutiram à entrada da porta?", "opts": ["Se entrarmos na cidade morreremos de fome; se ficarmos aqui morreremos também — melhor ir ao arraial dos siros", "Se fugirmos para o Egito venderemos armas", "Vamos cavar um túnel sob a muralha", "Devemos pedir prata ao rei"], "ans": 0, "ref": "2 Rs 7:3–4", "exp": "Concluíram: se os sírios nos deixarem viver, viveremos; se nos matarem, tão somente morreremos."},
  {"id": "Q139", "cap": 7, "tipo": "ME", "q": "Em qual momento do dia os quatro leprosos foram ao acampamento dos sírios?", "opts": ["Ao nascer do sol", "Ao crepúsculo (ao pôr do sol)", "Ao meio-dia", "À meia-noite"], "ans": 1, "ref": "2 Rs 7:5", "exp": "Levantaram-se ao crepúsculo (ou pôr do sol / boca da noite) e não acharam ninguém no arraial."},
  {"id": "Q140", "cap": 7, "tipo": "ME", "q": "Que povos o rei da Síria imaginou que Israel contratara contra eles?", "opts": ["Filisteus e moabitas", "Assírios e babilônios", "Reis dos heteus e dos egípcios", "Persas e medos"], "ans": 2, "ref": "2 Rs 7:6", "exp": "Disseram uns aos outros: 'Eis que o rei de Israel alugou contra nós os reis dos heteus e os reis dos egípcios'."},
  {"id": "Q141", "cap": 7, "tipo": "ME", "q": "O que os leprosos fizeram nas primeiras tendas do arraial vazio?", "opts": ["Queimaram tudo imediatamente", "Mataram os animais abandonados", "Dormiram até o meio-dia", "Comeram, beberam e esconderam prata, ouro e vestes"], "ans": 3, "ref": "2 Rs 7:8", "exp": "Primeiro comeram, beberam e esconderam prata, ouro e vestes de duas tendas; só depois pesou-lhes a consciência (v. 9)."},
  {"id": "Q142", "cap": 7, "tipo": "ME", "q": "Qual receio levou o rei de Israel a desconfiar do relato dos leprosos?", "opts": ["Achou que era uma emboscada síria para atrair o povo para fora da cidade", "Acreditava que Judá estava chegando", "Pensava que Ben-Hadade morrera", "Achou que os leprosos mentiam para roubar o palácio"], "ans": 0, "ref": "2 Rs 7:12", "exp": "O rei levantou-se de noite e suspeitou de cilada: sírios escondidos no campo esperando que o povo faminto saísse."},
  {"id": "Q143", "cap": 7, "tipo": "ME", "q": "Quantos carros com cavalos o rei efetivamente enviou para averiguar o rastro dos sírios?", "opts": ["Cinquenta soldados a pé", "Dois carros com cavalos", "Dez cavaleiros", "Cinco carros"], "ans": 1, "ref": "2 Rs 7:14", "exp": "Embora o servo mencionasse 5 cavalos restantes (v. 13), enviaram dois carros de cavalos com a ordem: 'Ide e vede'."},
  {"id": "Q144", "cap": 7, "tipo": "ME", "q": "Até qual rio os mensageiros seguiram o rastro de vestes e armas abandonadas pelos sírios?", "opts": ["Rio Abana", "Rio Quisom", "Rio Jordão", "Rio Nilo"], "ans": 2, "ref": "2 Rs 7:15", "exp": "Foram após eles até o Jordão, e todo o caminho estava cheio de vestes e armas lançadas na fuga apressada."},
  {"id": "Q145", "cap": 7, "tipo": "VF", "q": "No arraial abandonado, os sírios deixaram atados tanto seus cavalos quanto seus jumentos e tendas intactas.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 7:7,10", "exp": "Verdadeiro. Fugiram para salvar a vida, deixando as tendas como estavam, com cavalos e jumentos ainda presos."},
  {"id": "Q146", "cap": 7, "tipo": "VF", "q": "Os leprosos entraram diretamente no palácio do rei para dar a boa notícia.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 7:10–11", "exp": "Falso. Eles gritaram aos porteiros da cidade; os porteiros é que anunciaram o fato na casa do rei."},
  {"id": "Q147", "cap": 7, "tipo": "MS", "q": "Assinale o que o texto confirma sobre o capitão incrédulo (2 Rs 7:2,17–20):", "opts": ["O rei se apoiava no braço dele", "Ele zombou: 'Ainda que o Senhor fizesse janelas no céu...'", "Eliseu avisou: 'Verás com os teus olhos, mas dali não comerás'", "Ele conseguiu fugir e sobreviveu em Damasco"], "ans": [0, 1, 2], "ref": "2 Rs 7:2,17–20", "exp": "Ele morreu pisoteado pelo povo na porta de Samaria exatamente conforme o homem de Deus falara."},
  {"id": "Q148", "cap": 7, "tipo": "MS", "q": "Quais frases ou ideias constam em 2 Reis 7:9?", "opts": ["'Não fazemos bem'", "'Este dia é dia de boas novas, e nós nos calamos'", "'Se esperarmos até a luz da manhã, algum mal nos sobrevirá'", "'Vamos vender o ouro ao rei antes de contar ao povo'"], "ans": [0, 1, 2], "ref": "2 Rs 7:9", "exp": "Eles temeram culpa/castigo por reterem a boa notícia até a manhã e decidiram avisar a casa do rei imediatamente."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 8
  {"id": "Q149", "cap": 8, "tipo": "ME", "q": "Qual instrução Eliseu deu à sunamita antes da fome de sete anos?", "opts": ["'Vende teus campos aos filisteus'", "'Vem morar em Samaria no palácio'", "'Constrói mais dois quartos no terraço'", "'Levanta-te e vai com tua família, peregrina onde puderes'"], "ans": 3, "ref": "2 Rs 8:1", "exp": "Eliseu avisou que o Senhor chamaria uma fome sobre a terra por sete anos e mandou que peregrinasse onde pudesse."},
  {"id": "Q150", "cap": 8, "tipo": "ME", "q": "Além da casa e das terras, o que mais o rei ordenou devolver à sunamita?", "opts": ["Todas as rendas/frutos do campo desde o dia em que ela saiu até então", "Cinco cavalos de guerra", "Metade do tributo de Moabe", "As vestes de Naamã"], "ans": 0, "ref": "2 Rs 8:6", "exp": "O rei designou um oficial (eunuco) dizendo: 'Faze restituir tudo quanto era seu, e todas as rendas do campo'."},
  {"id": "Q151", "cap": 8, "tipo": "ME", "q": "Para qual cidade Eliseu viajou no episódio em que adoeceu Ben-Hadade?", "opts": ["Jericó", "Damasco", "Suném", "Megido"], "ans": 1, "ref": "2 Rs 8:7", "exp": "'E veio Eliseu a Damasco; e Ben-Hadade, rei da Síria, estava doente.'"},
  {"id": "Q152", "cap": 8, "tipo": "ME", "q": "Que pergunta Ben-Hadade mandou Hazael fazer a Eliseu?", "opts": ["'Onde está Geazi?'", "'Por que Israel não pagou tributo?'", "'Sararei desta doença?'", "'Venceremos Israel este ano?'"], "ans": 2, "ref": "2 Rs 8:8", "exp": "Ben-Hadade pediu: 'Toma presentes... e consulta por ele ao Senhor, dizendo: Sararei desta doença?'."},
  {"id": "Q153", "cap": 8, "tipo": "ME", "q": "Qual resposta enigmática Eliseu deu sobre a doença de Ben-Hadade?", "opts": ["'Ele morrerá em batalha no Jordão'", "'Ele viverá ainda mais quinze anos'", "'Nada sei sobre o rei da Síria'", "'Vai, dize-lhe que certamente sarará; porém o Senhor me mostrou que certamente morrerá'"], "ans": 3, "ref": "2 Rs 8:10", "exp": "A doença em si não era necessariamente fatal, mas o Senhor mostrou a Eliseu que o rei certamente morreria (pelas mãos de Hazael). (Nota textual: no hebraico há variante Qere/Ketiv entre 'lo' (לא, 'não sararás') e 'lo' (לו, 'dize-lhe: sararás'), mas ambos concordam que ele certamente morreria.)"},
  {"id": "Q154", "cap": 8, "tipo": "ME", "q": "Qual reação de humildade fingida ou surpresa Hazael teve ao ouvir as crueldades que praticaria?", "opts": ["'Pois que é teu servo, que é este cão, para fazer tão grande coisa?'", "'Eliseu está mentindo'", "'Eu nunca comandarei exércitos'", "'Jamais tocarei no rei Ben-Hadade!'"], "ans": 0, "ref": "2 Rs 8:13", "exp": "Usando a autodepreciação 'este cão', perguntou como faria tão grande coisa. Eliseu respondeu: 'O Senhor me mostrou que tu hás de ser rei da Síria'."},
  {"id": "Q155", "cap": 8, "tipo": "ME", "q": "Por que Deus não quis destruir Judá durante o reinado ímpio de Jeorão?", "opts": ["Porque Judá era forte demais", "Por amor a Davi, seu servo, conforme prometera dar-lhe sempre uma lâmpada", "Porque Edom protegeu Jerusalém", "Por amor a Josafá apenas"], "ans": 1, "ref": "2 Rs 8:19", "exp": "O texto destaca a aliança davídica: 'não quis destruir a Judá, por amor de Davi, seu servo'."},
  {"id": "Q156", "cap": 8, "tipo": "ME", "q": "Quais povos/cidades se rebelaram contra Judá no reinado de Jeorão de Judá?", "opts": ["Egito e Assíria", "Filisteus e Tiro", "Edom e Libna", "Moabe e Damasco"], "ans": 2, "ref": "2 Rs 8:20,22", "exp": "Edom se rebelou constituindo rei próprio; naquele mesmo tempo também Libna se rebelou contra o domínio de Judá."},
  {"id": "Q157", "cap": 8, "tipo": "ME", "q": "Qual era o nome da mãe de Acazias de Judá, filha (ou neta) de Onri, que o induziu ao mal?", "opts": ["Seraia", "Jezabel", "Maaca", "Atalia"], "ans": 3, "ref": "2 Rs 8:26–27", "exp": "Atalia, neta de Onri (filha de Acabe e Jezabel), casou-se com Jeorão de Judá e foi mãe de Acazias."},
  {"id": "Q158", "cap": 8, "tipo": "ME", "q": "Contra quem Jorão (de Israel) e Acazias (de Judá) lutaram em Ramote-Gileade?", "opts": ["Hazael, rei da Síria", "Salmaneser da Assíria", "Mesa de Moabe", "O rei de Edom"], "ans": 0, "ref": "2 Rs 8:28–29", "exp": "Os sírios feriram Jorão em Ramote-Gileade; ele voltou a Jezreel para curar-se, e Acazias desceu para visitá-lo."},
  {"id": "Q159", "cap": 8, "tipo": "VF", "q": "Em 2 Reis 8, Jeorão de Judá reinou oito anos em Jerusalém e andou nos caminhos de seu pai Josafá.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 8:17–18", "exp": "Falso. Ele reinou oito anos, mas andou no caminho dos reis de Israel, como fizera a casa de Acabe."},
  {"id": "Q160", "cap": 8, "tipo": "VF", "q": "Na terra dos filisteus, a sunamita conseguiu preservar suas terras sem precisar ir ao rei quando voltou.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 8:3", "exp": "Falso. Ao retornar após sete anos, ela precisou ir clamar ao rei pela sua casa e pelas suas terras."},
  {"id": "Q161", "cap": 8, "tipo": "MS", "q": "Assinale as afirmações corretas sobre Hazael em 2 Reis 8:", "opts": ["Foi enviado por Ben-Hadade com carga de 40 camelos", "Eliseu fitou o rosto dele até ficar envergonhado/perturbado e chorou", "Ouviu que queimaria fortalezas, mataria jovens à espada e despedaçaria crianças", "Recebeu a coroa diretamente das mãos de Eliseu"], "ans": [0, 1, 2], "ref": "2 Rs 8:9–15", "exp": "Eliseu não o coroou; Hazael tomou o trono sufocando Ben-Hadade no dia seguinte."},
  {"id": "Q162", "cap": 8, "tipo": "MS", "q": "Compare corretamente os homônimos presentes em 2 Reis 8:", "opts": ["Jorão de Israel era filho de Acabe", "Jeorão de Judá era filho de Josafá e esposo de Atalia", "Acazias de Judá foi a Jezreel visitar Jorão de Israel ferido", "Acazias de Judá era irmão de Jorão de Israel"], "ans": [0, 1, 2], "ref": "2 Rs 8:16–29", "exp": "Eles eram parentes por casamento (cunhado/tio), mas não irmãos de sangue — Jorão era filho de Acabe; Acazias era filho de Jeorão de Judá e Atalia."},

  // Expansão Vestibular (Q061–Q178) — 2 Reis 9
  {"id": "Q163", "cap": 9, "tipo": "ME", "q": "Que instrução de fuga imediata Eliseu deu ao jovem profeta após ungir Jeú?", "opts": ["'Entrega o frasco a Bidcar'", "'Abre a porta, e foge, e não te detenhas'", "'Pede uma carruagem de volta a Samaria'", "'Fica para o jantar dos capitães'"], "ans": 1, "ref": "2 Rs 9:3", "exp": "A missão era arriscada e urgente: derramar o azeite, proclamar a palavra e fugir sem demora."},
  {"id": "Q164", "cap": 9, "tipo": "ME", "q": "Em qual parte da casa o jovem profeta ungiu Jeú em Ramote-Gileade?", "opts": ["No pátio aberto", "No terraço", "Numa câmara interior (recôndito)", "Junto ao portão da cidade"], "ans": 2, "ref": "2 Rs 9:2,6", "exp": "Eliseu ordenou: 'faze-o entrar numa câmara interior' — longe dos outros capitães no pátio."},
  {"id": "Q165", "cap": 9, "tipo": "ME", "q": "Como os capitães descreveram o jovem profeta antes de saberem o teor da unção?", "opts": ["'O mensageiro de Judá'", "Um sábio de Damasco", "'O sumo sacerdote'", "'Esse louco'"], "ans": 3, "ref": "2 Rs 9:11", "exp": "Zombaram: 'Por que veio esse louco a ti?'. Quando Jeú revelou a unção, apressaram-se em tocar a trombeta e proclamá-lo rei (v. 13)."},
  {"id": "Q166", "cap": 9, "tipo": "ME", "q": "O que os capitães puseram sobre os degraus para proclamar Jeú rei?", "opts": ["Cada um a sua veste, sobre os degraus altos", "Folhas de palmeira", "As lanças de bronze", "Tapetes de Moabe"], "ans": 0, "ref": "2 Rs 9:13", "exp": "Tomaram suas vestes e as puseram sob ele, sobre os degraus, tocaram a trombeta e gritaram: 'Jeú reina!'."},
  {"id": "Q167", "cap": 9, "tipo": "ME", "q": "Qual medida Jeú impôs para que a notícia não vazasse até Jezreel?", "opts": ["Prendeu o jovem profeta", "Mandou ninguém sair da cidade (Ramote-Gileade)", "Subornou os mensageiros sírios", "Cortou a ponte do Jordão"], "ans": 1, "ref": "2 Rs 9:15", "exp": "Jeú avisou: 'Se isto é o vosso parecer, não deixeis escapar da cidade alguém que vá anunciá-lo em Jezreel'."},
  {"id": "Q168", "cap": 9, "tipo": "ME", "q": "Quantos cavaleiros Jorão enviou ao encontro da tropa de Jeú antes de sair pessoalmente?", "opts": ["Um cavaleiro", "Três cavaleiros", "Dois cavaleiros, um após o outro", "Cinco carros"], "ans": 2, "ref": "2 Rs 9:17–19", "exp": "Enviou primeiro um cavaleiro e depois um segundo; ambos ouviram 'Que tens tu com a paz? Passa para trás de mim!' e juntaram-se a Jeú."},
  {"id": "Q169", "cap": 9, "tipo": "ME", "q": "Que pergunta Jorão fez pessoalmente a Jeú ao encontrá-lo?", "opts": ["'Venceste Hazael?'", "'Trouxeste ouro de Ramote?'", "'Onde está o profeta Eliseu?'", "'Há paz, Jeú?'"], "ans": 3, "ref": "2 Rs 9:22", "exp": "Jeú respondeu: 'Que paz, enquanto há as prostituições de Jezabel, tua mãe, e as suas muitas feitiçarias?'."},
  {"id": "Q170", "cap": 9, "tipo": "ME", "q": "Qual capitão de Jeú recebeu ordem para lançar o corpo de Jorão no campo de Nabote?", "opts": ["Bidcar", "Hazael", "Geazi", "Josafá"], "ans": 0, "ref": "2 Rs 9:25", "exp": "Jeú lembrou a Bidcar, seu capitão, que outrora cavalgavam juntos atrás de Acabe quando o Senhor pronunciou aquela sentença contra ele."},
  {"id": "Q171", "cap": 9, "tipo": "ME", "q": "Por qual caminho Acazias de Judá tentou fugir após ver Jorão morrer?", "opts": ["Pelo caminho do mar até a Fenícia", "Pelo caminho da casa do jardim (ferido na subida de Gur, junto a Ibleão)", "Para o deserto de Moabe", "Direto para Damasco"], "ans": 1, "ref": "2 Rs 9:27", "exp": "Jeú mandou feri-lo também no carro, na subida de Gur perto de Ibleão; fugiu até Megido e ali morreu."},
  {"id": "Q172", "cap": 9, "tipo": "ME", "q": "A quem Jezabel comparou Jeú ao olhar pela janela de Jezreel?", "opts": ["A Mesa de Moabe", "A Elias", "A Zinri, que matara seu senhor", "A Jeroboão"], "ans": 2, "ref": "2 Rs 9:31", "exp": "Com ironia provocadora disse: 'Teve paz Zinri, que matou a seu senhor?' (cf. 1 Rs 16:9–18, rei por apenas sete dias)."},
  {"id": "Q173", "cap": 9, "tipo": "ME", "q": "O que Jeú estava fazendo antes de dar ordem para sepultar 'aquela maldita' por ser filha de rei?", "opts": ["Dormiu até a manhã seguinte", "Lavava seu carro no Jordão", "Escrevia cartas aos eunucos", "Entrou e comeu e bebeu"], "ans": 3, "ref": "2 Rs 9:34", "exp": "Após os cavalos a pisotearem, Jeú entrou, comeu e bebeu, e só depois ordenou sepultá-la por ser filha de rei."},
  {"id": "Q174", "cap": 9, "tipo": "VF", "q": "Na unção de Jeú, o jovem profeta também anunciou o extermínio da casa de Acabe para vingar o sangue dos profetas.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 9:7", "exp": "Verdadeiro. 'Ferirás a casa de Acabe, teu senhor, para que eu vingue o sangue de meus servos, os profetas...'"},
  {"id": "Q175", "cap": 9, "tipo": "VF", "q": "Antes de olhar pela janela, Jezabel vestiu pano de saco em arrependimento diante de Jeú.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 9:30", "exp": "Falso. Ela pintou os olhos (com estibio/antimônio), enfeitou a cabeça e olhou pela janela com postura desafiadora."},
  {"id": "Q176", "cap": 9, "tipo": "MS", "q": "Assinale os detalhes exatos sobre a morte de Jezabel (2 Rs 9:30–37):", "opts": ["Dois ou três eunucos olharam da janela e a lançaram abaixo", "O sangue dela salpicou a parede e os cavalos", "Jeú pisoteou o corpo passando por cima com os cavalos", "O corpo inteiro foi levado para Samaria para sepultamento"], "ans": [0, 1, 2], "ref": "2 Rs 9:30–37", "exp": "Quando foram sepultá-la, restavam apenas o crânio, os pés e as palmas das mãos; seu cadáver seria como esterco no campo de Jezreel."},
  {"id": "Q177", "cap": 9, "tipo": "MS", "q": "Quais fatos ocorreram no encontro entre Jeú e os reis Jorão e Acazias (2 Rs 9:21–28)?", "opts": ["Jorão e Acazias saíram cada um no seu carro", "A flecha de Jeú entrou entre os braços de Jorão e saiu-lhe pelo coração", "Os servos de Acazias o levaram em carro para Jerusalém e o sepultaram com seus pais na cidade de Davi", "Jorão fugiu vivo para Ramote-Gileade"], "ans": [0, 1, 2], "ref": "2 Rs 9:21–28", "exp": "Jorão morreu imediatamente no próprio carro (v. 24) e teve o corpo lançado no campo de Nabote."},
  {"id": "Q178", "cap": 9, "tipo": "MS", "q": "Quem aparece corretamente associado à família ou título de Jeú em 2 Reis 9?", "opts": ["Filho de Josafá", "Neto de Ninsi (chamado 'filho de Ninsi' no v. 20)", "Apoio de Bidcar como seu capitão", "Irmão de Acazias de Judá"], "ans": [0, 1, 2], "ref": "2 Rs 9:2,14,20,25", "exp": "Jeú não era irmão de Acazias de Judá; era comandante do exército de Israel (filho de Josafá, filho de Ninsi)."}
];

const SHORT_ANSWERS = [
  {"id": "S01", "cap": 2, "q": "De qual cidade Elias e Eliseu partiram antes de ir a Betel?", "answers": ["gilgal"], "hint": "Começa com G", "ref": "2 Rs 2:1"},
  {"id": "S02", "cap": 2, "q": "Quantos filhos dos profetas viram de longe junto ao Jordão?", "answers": ["50", "cinquenta"], "hint": "Número exato", "ref": "2 Rs 2:7"},
  {"id": "S03", "cap": 2, "q": "O que Eliseu lançou na fonte de Jericó para sarar as águas?", "answers": ["sal"], "hint": "Numa tigela nova", "ref": "2 Rs 2:20–21"},
  {"id": "S04", "cap": 2, "q": "Quantos rapazes foram despedaçados pelas ursas em Betel?", "answers": ["42", "quarenta e dois"], "hint": "Número exato", "ref": "2 Rs 2:24"},
  {"id": "S05", "cap": 3, "q": "Quem Eliseu pediu antes de profetizar na campanha contra Moabe?", "answers": ["tangedor", "um tangedor", "musico", "músico"], "hint": "Instrumentista", "ref": "2 Rs 3:15"},
  {"id": "S06", "cap": 3, "q": "Qual era o nome do rei de Moabe que se rebelou?", "answers": ["mesa"], "hint": "4 letras", "ref": "2 Rs 3:4"},
  {"id": "S07", "cap": 4, "q": "O que a viúva ainda tinha numa botija em casa?", "answers": ["azeite", "oleo", "óleo"], "hint": "Multiplicado nas vasilhas", "ref": "2 Rs 4:2"},
  {"id": "S08", "cap": 4, "q": "Quantas vezes o menino de Suném espirrou ao reviver?", "answers": ["7", "sete"], "hint": "Número entre 1 e 10", "ref": "2 Rs 4:35"},
  {"id": "S09", "cap": 4, "q": "O que Eliseu lançou na panela em Gilgal para tirar o veneno?", "answers": ["farinha"], "hint": "Ingrediente de pão", "ref": "2 Rs 4:41"},
  {"id": "S10", "cap": 4, "q": "Quantos pães de cevada alimentaram 100 homens?", "answers": ["20", "vinte"], "hint": "Número exato", "ref": "2 Rs 4:42"},
  {"id": "S11", "cap": 5, "q": "Quantas vezes Naamã teve que mergulhar no Rio Jordão?", "answers": ["7", "sete"], "hint": "Ordem de Eliseu", "ref": "2 Rs 5:10"},
  {"id": "S12", "cap": 5, "q": "Qual era o nome do servo ganancioso de Eliseu?", "answers": ["geazi"], "hint": "Começa com G", "ref": "2 Rs 5:20"},
  {"id": "S13", "cap": 6, "q": "Em qual cidade os cavalos e carros de fogo cercaram Eliseu?", "answers": ["dota", "dotã"], "hint": "4 letras", "ref": "2 Rs 6:13"},
  {"id": "S14", "cap": 6, "q": "Quantas peças de prata custava uma cabeça de jumento no cerco?", "answers": ["80", "oitenta"], "hint": "Dezena exata", "ref": "2 Rs 6:25"},
  {"id": "S15", "cap": 7, "q": "Quantos leprosos estavam à entrada da porta de Samaria?", "answers": ["4", "quatro"], "hint": "Número menor que 10", "ref": "2 Rs 7:3"},
  {"id": "S16", "cap": 7, "q": "Por quantos siclos se venderia 1 medida de farinha fina no dia seguinte?", "answers": ["1", "um", "1 siclo", "um siclo"], "hint": "Número mínimo", "ref": "2 Rs 7:1"},
  {"id": "S17", "cap": 8, "q": "Por quantos anos durou a fome anunciada à sunamita?", "answers": ["7", "sete"], "hint": "Mesmo nº dos mergulhos", "ref": "2 Rs 8:1"},
  {"id": "S18", "cap": 8, "q": "Quantos camelos carregados Hazael levou a Eliseu?", "answers": ["40", "quarenta"], "hint": "Dezena exata", "ref": "2 Rs 8:9"},
  {"id": "S19", "cap": 9, "q": "Qual cidade foi o local da unção secreta de Jeú?", "answers": ["ramote-gileade", "ramote gileade", "ramote"], "hint": "Transjordânia", "ref": "2 Rs 9:1"},
  {"id": "S20", "cap": 9, "q": "Em qual propriedade agrícola Jorão foi morto por Jeú?", "answers": ["campo de nabote", "nabote", "vinha de nabote"], "hint": "Lembra 1 Rs 21", "ref": "2 Rs 9:25–26"},
  {"id": "S21", "cap": 2, "q": "Por meio de qual fenômeno Elias subiu ao céu?", "answers": ["redemoinho", "um redemoinho"], "hint": "Não foi carro de fogo", "ref": "2 Rs 2:11"},
  {"id": "S22", "cap": 3, "q": "Por quantos dias os três reis marcharam sem água no deserto?", "answers": ["7", "sete", "7 dias", "sete dias"], "hint": "Entre 1 e 10", "ref": "2 Rs 3:9"},
  {"id": "S23", "cap": 3, "q": "Qual cidade fortificada de Moabe resistiu enquanto destruíam o restante?", "answers": ["quir-hareset", "quir haresete", "quir-haresete", "quir hareset"], "hint": "Começa com Q", "ref": "2 Rs 3:25"},
  {"id": "S24", "cap": 3, "q": "Quantos homens de espada Mesa reuniu para romper até Edom?", "answers": ["700", "setecentos"], "hint": "Centena exata", "ref": "2 Rs 3:26"},
  {"id": "S25", "cap": 4, "q": "De qual povoado veio o homem com 20 pães de cevada?", "answers": ["baal-salisa", "baal salisa"], "hint": "Começa com B", "ref": "2 Rs 4:42"},
  {"id": "S26", "cap": 5, "q": "Qual ídolo era adorado no templo onde Naamã amparava o rei da Síria?", "answers": ["rimom"], "hint": "5 letras", "ref": "2 Rs 5:18"},
  {"id": "S27", "cap": 5, "q": "Quantos talentos de prata Naamã insistiu em dar a Geazi?", "answers": ["2", "dois", "2 talentos", "dois talentos"], "hint": "O dobro do que Geazi pediu", "ref": "2 Rs 5:23"},
  {"id": "S28", "cap": 5, "q": "Quais os dois rios de Damasco citados por Naamã (use 'e')?", "answers": ["abana e farpar", "farpar e abana", "abana/farpar"], "hint": "A... e F...", "ref": "2 Rs 5:12"},
  {"id": "S29", "cap": 6, "q": "O que Eliseu lançou no Jordão para o machado flutuar?", "answers": ["pau", "um pau", "madeira", "pedaco de madeira", "pedaço de madeira"], "hint": "Cortado ali perto", "ref": "2 Rs 6:6"},
  {"id": "S30", "cap": 6, "q": "Quantas peças de prata custava 1/4 de cab de esterco de pombas?", "answers": ["5", "cinco"], "hint": "Menor que 10", "ref": "2 Rs 6:25"},
  {"id": "S31", "cap": 6, "q": "Qual rei da Síria sitiou Samaria em 2 Reis 6:24?", "answers": ["ben-hadade", "ben hadade", "ben-hadade ii", "ben hadade ii"], "hint": "Começa com B", "ref": "2 Rs 6:24"},
  {"id": "S32", "cap": 7, "q": "Quantos cavalos restavam em Samaria segundo um servo?", "answers": ["5", "cinco"], "hint": "Menor que 10", "ref": "2 Rs 7:13"},
  {"id": "S33", "cap": 7, "q": "Quantos carros com cavalos saíram para verificar o rastro sírio?", "answers": ["2", "dois", "dois carros", "2 carros"], "hint": "Menor que 5", "ref": "2 Rs 7:14"},
  {"id": "S34", "cap": 7, "q": "Até qual rio os espias encontraram vestes e armas abandonadas?", "answers": ["jordao", "jordão", "rio jordao", "rio jordão"], "hint": "Rio principal de Israel", "ref": "2 Rs 7:15"},
  {"id": "S35", "cap": 8, "q": "Para qual terra a sunamita foi nos 7 anos de fome?", "answers": ["filisteus", "terra dos filisteus", "filistia"], "hint": "Não foi o Egito", "ref": "2 Rs 8:2"},
  {"id": "S36", "cap": 8, "q": "Quem matou Ben-Hadade com um cobertor molhado?", "answers": ["hazael"], "hint": "Começa com H", "ref": "2 Rs 8:15"},
  {"id": "S37", "cap": 8, "q": "Com quem Jeorão de Judá se casou (filha de Acabe)?", "answers": ["atalia"], "hint": "Começa com A", "ref": "2 Rs 8:18,26"},
  {"id": "S38", "cap": 9, "q": "Qual capitão de Jeú lançou o corpo de Jorão no campo de Nabote?", "answers": ["bidcar"], "hint": "Começa com B", "ref": "2 Rs 9:25"},
  {"id": "S39", "cap": 9, "q": "Em qual cidade morreu Acazias, rei de Judá?", "answers": ["megido"], "hint": "Começa com M", "ref": "2 Rs 9:27"},
  {"id": "S40", "cap": 9, "q": "A qual rei assassino Jezabel comparou Jeú na janela?", "answers": ["zinri", "zimri"], "hint": "Reinou 7 dias (1 Rs 16)", "ref": "2 Rs 9:31"}
];

const FAST_CARDS = [
  {"id": "C01", "cap": 2, "front": "Ordem das cidades antes do Jordão?", "back": "Gilgal → Betel → Jericó → Rio Jordão (2 Rs 2:1–6).", "ref": "2 Rs 2:1–6"},
  {"id": "C02", "cap": 2, "front": "Como Elias subiu ao céu?", "back": "Num redemoinho, após carro e cavalos de fogo os separarem (2 Rs 2:11).", "ref": "2 Rs 2:11"},
  {"id": "C03", "cap": 2, "front": "Quantos rapazes em Betel e dias buscando Elias?", "back": "42 rapazes em Betel (v. 24) e 3 dias buscando Elias (v. 17).", "ref": "2 Rs 2:17,24"},
  {"id": "C04", "cap": 2, "front": "O que significa 'porção dobrada'?", "back": "Alusão ao direito do primogênito (Dt 21:17) — herdeiro legítimo do ministério.", "ref": "Dt 21:17"},
  {"id": "C05", "cap": 3, "front": "Quem eram os 3 reis aliados contra Moabe?", "back": "Jorão (Israel), Josafá (Judá) e o rei de Edom (2 Rs 3:6–9).", "ref": "2 Rs 3:6–9"},
  {"id": "C06", "cap": 3, "front": "Qual era o tributo anual de Mesa?", "back": "100 mil cordeiros e 100 mil carneiros com a lã (2 Rs 3:4).", "ref": "2 Rs 3:4"},
  {"id": "C07", "cap": 3, "front": "Como Eliseu era apresentado a Josafá?", "back": "'Aquele que deitava água sobre as mãos de Elias' (2 Rs 3:11).", "ref": "2 Rs 3:11"},
  {"id": "C08", "cap": 4, "front": "Quatro móveis do quarto da sunamita?", "back": "Cama, mesa, cadeira e candeeiro (2 Rs 4:10).", "ref": "2 Rs 4:10"},
  {"id": "C09", "cap": 4, "front": "Sal × Farinha: onde cada um foi usado?", "back": "Sal: águas de Jericó (2 Rs 2:21). Farinha: caldo envenenado em Gilgal (2 Rs 4:41).", "ref": "2 Rs 2:21; 4:41"},
  {"id": "C10", "cap": 4, "front": "De onde vieram os 20 pães de cevada?", "back": "De Baal-Salisa — alimentaram 100 homens e ainda sobrou (2 Rs 4:42–44).", "ref": "2 Rs 4:42–44"},
  {"id": "C11", "cap": 4, "front": "O que aconteceu ao pôr o bordão no menino?", "back": "Nada. Geazi falhou; Eliseu orou e o menino espirrou 7 vezes (2 Rs 4:31–35).", "ref": "2 Rs 4:31–35"},
  {"id": "C12", "cap": 5, "front": "Rios de Damasco citados por Naamã?", "back": "Abana e Farpar (2 Rs 5:12).", "ref": "2 Rs 5:12"},
  {"id": "C13", "cap": 5, "front": "O que Naamã pediu para levar de Israel?", "back": "A carga de duas mulas de terra (2 Rs 5:17).", "ref": "2 Rs 5:17"},
  {"id": "C14", "cap": 5, "front": "Pegadinha de Geazi: pediu × recebeu?", "back": "Pediu 1 talento e 2 vestes; recebeu 2 talentos (em 2 sacolas) e 2 vestes (2 Rs 5:22–23).", "ref": "2 Rs 5:22–23"},
  {"id": "C15", "cap": 6, "front": "O que fez o ferro do machado flutuar?", "back": "Eliseu cortou e lançou um pedaço de madeira (pau) no Jordão (2 Rs 6:6).", "ref": "2 Rs 6:6"},
  {"id": "C16", "cap": 6, "front": "Que destino tiveram os sírios cegos em Samaria?", "back": "Receberam pão e água num banquete e voltaram em paz (2 Rs 6:22–23).", "ref": "2 Rs 6:22–23"},
  {"id": "C17", "cap": 6, "front": "Preços da fome no cerco de Samaria?", "back": "Cabeça de jumento: 80 peças de prata. Um quarto de cab de esterco de pombas: 5 peças de prata (6:25).", "ref": "2 Rs 6:25"},
  {"id": "C18", "cap": 7, "front": "Preços profetizados em 2 Rs 7:1?", "back": "1 medida de farinha fina = 1 siclo; 2 medidas de cevada = 1 siclo.", "ref": "2 Rs 7:1"},
  {"id": "C19", "cap": 7, "front": "Como o capitão incrédulo morreu?", "back": "Pisoteado pelo povo à porta de Samaria (2 Rs 7:17,20).", "ref": "2 Rs 7:17,20"},
  {"id": "C20", "cap": 8, "front": "Para onde foi a sunamita nos 7 anos de fome?", "back": "Terra dos filisteus (2 Rs 8:2).", "ref": "2 Rs 8:2"},
  {"id": "C21", "cap": 8, "front": "Quantos camelos e como morreu Ben-Hadade?", "back": "40 camelos (8:9); sufocado por Hazael com cobertor molhado (8:15).", "ref": "2 Rs 8:9,15"},
  {"id": "C22", "cap": 9, "front": "Quem ungiu Jeú e em qual cidade?", "back": "Um dos filhos dos profetas, em Ramote-Gileade (2 Rs 9:1–6).", "ref": "2 Rs 9:1–6"},
  {"id": "C23", "cap": 9, "front": "Onde morreram Jorão e Acazias?", "back": "Jorão no campo de Nabote (Jezreel); Acazias em Megido (2 Rs 9:25–27).", "ref": "2 Rs 9:25–27"},
  {"id": "C24", "cap": 9, "front": "O que sobrou do corpo de Jezabel?", "back": "Apenas crânio, pés e palmas das mãos (2 Rs 9:35).", "ref": "2 Rs 9:35"},
  {"id": "C25", "cap": 2, "front": "O que Eliseu exclamou ao ver Elias subir × ao ferir o Jordão?", "back": "Subida: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!' (v. 12). Jordão: 'Onde está o Senhor, Deus de Elias?' (v. 14).", "ref": "2 Rs 2:12,14"},
  {"id": "C26", "cap": 2, "front": "Qual foi o trajeto de Eliseu após Betel (2 Rs 2:25)?", "back": "De Betel foi para o Monte Carmelo e dali voltou para Samaria.", "ref": "2 Rs 2:25"},
  {"id": "C27", "cap": 3, "front": "Jorão tirou a coluna de Baal?", "back": "Sim (2 Rs 3:2), mas continuou nos pecados de Jeroboão, filho de Nebate (v. 3).", "ref": "2 Rs 3:2–3"},
  {"id": "C28", "cap": 3, "front": "Cidade moabita que ficou de pé e nº de homens de Mesa?", "back": "Quir-Haresete (v. 25) e 700 homens de espada que tentaram romper até Edom (v. 26).", "ref": "2 Rs 3:25–26"},
  {"id": "C29", "cap": 3, "front": "Qual foi a ordem de Eliseu no vale antes de chover?", "back": "'Fazei neste vale muitas covas' (gevim gevim), pois não veriam vento nem chuva (3:16–17).", "ref": "2 Rs 3:16–17"},
  {"id": "C30", "cap": 4, "front": "O que a viúva fez quando acabou o espaço das vasilhas?", "back": "O azeite parou; Eliseu mandou vender, pagar a dívida e viver do restante (4:6–7).", "ref": "2 Rs 4:6–7"},
  {"id": "C31", "cap": 4, "front": "Por que o marido da sunamita estranhou a ida ao profeta?", "back": "Porque não era lua nova nem sábado (4:23). Ela respondeu apenas 'Tudo vai bem' (shalom).", "ref": "2 Rs 4:23"},
  {"id": "C32", "cap": 5, "front": "Presentes trazidos originalmente pelo rei da Síria?", "back": "10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes (2 Rs 5:5).", "ref": "2 Rs 5:5"},
  {"id": "C33", "cap": 5, "front": "Ídolo e casa onde Naamã pediu perdão antecipado?", "back": "Templo de Rimom, em Damasco, onde precisaria apoiar o rei (2 Rs 5:18).", "ref": "2 Rs 5:18"},
  {"id": "C34", "cap": 5, "front": "Contraste da pele: Naamã × Geazi?", "back": "Naamã: como carne de menino (5:14). Geazi: branco como a neve, leproso (5:27).", "ref": "2 Rs 5:14,27"},
  {"id": "C35", "cap": 6, "front": "Qual palavra hebraica descreve a cegueira dos sírios em Dotã?", "back": "Sanwerim (סַנְוֵרִים) — ofuscamento momentâneo, usada só em Gn 19:11 e 2 Rs 6:18.", "ref": "2 Rs 6:18"},
  {"id": "C36", "cap": 6, "front": "Qual detalhe secreto do rei de Israel o povo viu no muro?", "back": "Ele rasgou as vestes e trazia pano de saco por dentro, sobre a carne (2 Rs 6:30).", "ref": "2 Rs 6:30"},
  {"id": "C37", "cap": 6, "front": "O que Eliseu mandou os anciãos fazerem ante o mensageiro?", "back": "Fechar a porta e segurá-la firmemente (2 Rs 6:32).", "ref": "2 Rs 6:32"},
  {"id": "C38", "cap": 7, "front": "Que povos os sírios acharam que Israel contratara?", "back": "Reis dos heteus e dos egípcios (2 Rs 7:6).", "ref": "2 Rs 7:6"},
  {"id": "C39", "cap": 7, "front": "Cavalos restantes × carros enviados para espiar?", "back": "5 cavalos restantes citados pelo servo (v. 13); 2 carros enviados até o Jordão (vv. 14–15).", "ref": "2 Rs 7:13–15"},
  {"id": "C40", "cap": 7, "front": "Expressão marcante dos leprosos ao se arrependerem?", "back": "'Este dia é dia de boas novas (yom besorah), e nós nos calamos' (2 Rs 7:9).", "ref": "2 Rs 7:9"},
  {"id": "C41", "cap": 7, "front": "Horário em que os leprosos foram ao arraial sírio?", "back": "Ao crepúsculo / pôr do sol (2 Rs 7:5).", "ref": "2 Rs 7:5"},
  {"id": "C42", "cap": 8, "front": "Quem relatava ao rei quando a sunamita pediu suas terras?", "back": "Geazi, exatamente contando a ressurreição do menino (2 Rs 8:4–5).", "ref": "2 Rs 8:4–5"},
  {"id": "C43", "cap": 8, "front": "Homônimos perigosos de 2 Rs 8?", "back": "Jorão de Israel (filho de Acabe) × Jeorão de Judá (filho de Josafá, casado com Atalia).", "ref": "2 Rs 8:16–29"},
  {"id": "C44", "cap": 8, "front": "Por que Deus não destruiu Judá sob Jeorão?", "back": "Por amor a Davi, seu servo, prometendo conservar-lhe uma lâmpada (2 Rs 8:19).", "ref": "2 Rs 8:19"},
  {"id": "C45", "cap": 8, "front": "Povos que se rebelaram contra Jeorão de Judá?", "back": "Edom e Libna (2 Rs 8:20,22).", "ref": "2 Rs 8:20,22"},
  {"id": "C46", "cap": 9, "front": "Linhagem completa de Jeú?", "back": "Filho de Josafá, neto de Ninsi (chamado 'filho de Ninsi' no v. 20).", "ref": "2 Rs 9:2,14,20"},
  {"id": "C47", "cap": 9, "front": "Capitão de Jeú que jogou Jorão no campo de Nabote?", "back": "Bidcar (2 Rs 9:25).", "ref": "2 Rs 9:25"},
  {"id": "C48", "cap": 9, "front": "Rei assassino citado por Jezabel na janela?", "back": "Zinri — que matou seu senhor e reinou apenas 7 dias (2 Rs 9:31; 1 Rs 16:15).", "ref": "2 Rs 9:31"}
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
  ],
  [
    ["Redemoinho", "2 Reis 2"],
    ["Quir-Haresete", "2 Reis 3"],
    ["Baal-Salisa", "2 Reis 4"],
    ["Templo de Rimom", "2 Reis 5"],
    ["Heteus e egípcios", "2 Reis 7"],
    ["Bidcar", "2 Reis 9"]
  ],
  [
    ["3 dias buscando Elias", "2 Reis 2"],
    ["Primogênito no muro", "2 Reis 3"],
    ["Cama, mesa, cadeira", "2 Reis 4"],
    ["Pano de saco oculto", "2 Reis 6"],
    ["Choro diante de Hazael", "2 Reis 8"],
    ["Guiar loucamente", "2 Reis 9"]
  ],
  [
    ["Deitava água nas mãos", "2 Reis 3"],
    ["Bordão sem efeito", "2 Reis 4"],
    ["Menina israelita cativa", "2 Reis 5"],
    ["Esterco de pombas (5)", "2 Reis 6"],
    ["5 cavalos restantes", "2 Reis 7"],
    ["Atalia e Edom/Libna", "2 Reis 8"]
  ]
];

// Integração opcional com js/data.js (não sobrescreve globais nem quebra sem ele)
if (typeof window !== "undefined") {
  window.ARENA_QUESTOES_META = {
    version: "8.2",
    chapters: CHAPTERS.length,
    questions: QUESTIONS.length,
    shortAnswers: SHORT_ANSWERS.length,
    fastCards: FAST_CARDS.length,
    pairSets: PAIR_SETS.length,
    keyNumbers: KEY_NUMBERS.length,
    types: {
      ME: QUESTIONS.filter((q) => q.tipo === "ME").length,
      VF: QUESTIONS.filter((q) => q.tipo === "VF").length,
      MS: QUESTIONS.filter((q) => q.tipo === "MS").length
    }
  };

  if (window.ARENA_DATA && typeof window.ARENA_DATA.registerModule === "function") {
    window.ARENA_DATA.registerModule("questoes", {
      CHAPTERS,
      KEY_NUMBERS,
      SCHEDULE,
      QUESTIONS,
      SHORT_ANSWERS,
      FAST_CARDS,
      PAIR_SETS
    });
  }
   }
/* =====================================================================
   Arena Eliseu v8.2 — Banco de Questões (2 Reis 2–9)
   Variáveis globais consumidas pelo app.js:
   CHAPTERS, QUESTIONS, SHORT_ANSWERS, FAST_CARDS, PAIR_SETS,
   KEY_NUMBERS, SCHEDULE
   Conteúdo: 178 questões (ME/VF/MS — retomando a meta original de 178),
             40 respostas curtas, 48 flashcards,
             8 rodadas de associação e 20 números-chave.
   Compatibilidade: IDs Q001–Q060, S01–S20 e C01–C24 preservados.
   ===================================================================== */

const CHAPTERS = [
  {
    "cap": 2,
    "titulo": "Sucessão e Betel",
    "versos": "2 Rs 2:1–25",
    "resumo": "Redemoinho, porção dobrada, capa no Jordão, sal em Jericó e 42 rapazes em Betel.",
    "destaque": "50 profetas • 3 dias • 42 rapazes",
    "pegadinha": "Não confunda o ponto de partida (Gilgal) com a cidade das águas curadas (Jericó) nem com o local das duas ursas (Betel). Também lembre que Elias subiu ao céu num redemoinho, depois que o carro e os cavalos de fogo os separaram (v. 11).",
    "contexto": "A passagem da capa de Elias para Eliseu ocorre diante de cinquenta filhos dos profetas, legitimando a continuidade profética em meio ao culto ao bezerro de ouro em Betel.",
    "hebraico": "פִּי שְׁנַיִם (pi shnayim) — 'porção dobrada', expressão do direito do primogênito (Dt 21:17)."
  },
  {
    "cap": 3,
    "titulo": "Aliança dos 3 Reis",
    "versos": "2 Rs 3:1–27",
    "resumo": "Jorão, Josafá e Edom marcham contra Mesa de Moabe; covas no vale e águas vermelhas ao sol.",
    "destaque": "3 reis • 7 dias • 100 mil cordeiros",
    "pegadinha": "O tributo de Moabe era 100 mil cordeiros E 100 mil carneiros com a lã (não apenas um deles). E quem pediu um tangedor antes de profetizar foi Eliseu (v. 15). Note também que Jorão tirou a coluna de Baal, mas manteve os pecados de Jeroboão (vv. 2–3).",
    "contexto": "A revolta de Mesa contra Israel após a morte de Acabe é iluminada historicamente pela Estela de Mesa (descoberta em 1868 em Dibom).",
    "hebraico": "גֵּבִים גֵּבִים (gevim gevim) — 'muitas covas' abertas na fé antes de aparecer qualquer chuva."
  },
  {
    "cap": 4,
    "titulo": "Azeite, Suném e Pães",
    "versos": "2 Rs 4:1–44",
    "resumo": "Azeite da viúva, filho da sunamita, caldo purificado em Gilgal e 20 pães para 100 homens.",
    "destaque": "7 espirros • 20 pães • 100 homens",
    "pegadinha": "O caldo envenenado e a multiplicação dos 20 pães acontecem em Gilgal (vv. 38–44), mas o homem que trouxe os pães veio de Baal-Salisa. O bordão levado por Geazi não ressuscitou o menino.",
    "contexto": "Capítulo central da compaixão cotidiana de Eliseu com famílias comuns e discípulos em meio à fome.",
    "hebraico": "שָׁלוֹם (shalom) — 'está tudo bem', resposta de fé da sunamita mesmo em luto (4:23,26)."
  },
  {
    "cap": 5,
    "titulo": "Naamã e Geazi",
    "versos": "2 Rs 5:1–27",
    "resumo": "Menina cativa, 7 mergulhos no Jordão, carga de duas mulas de terra e ganância de Geazi.",
    "destaque": "7 mergulhos • 10 talentos • 2 mulas",
    "pegadinha": "Geazi pediu 1 talento de prata e 2 mudas de vestes, mas Naamã insistiu em dar 2 talentos de prata em duas sacolas (v. 23). E a lepra alcançou Geazi e sua descendência (v. 27).",
    "contexto": "Mostra a graça divina alcançando o general inimigo de Arã-Damasco, episódio citado por Jesus em Lc 4:27.",
    "hebraico": "צָרַעַת (tzara'at) — afecção de pele / impureza ritual mais ampla que apenas hanseníase moderna."
  },
  {
    "cap": 6,
    "titulo": "Machado, Dotã e Cerco",
    "versos": "2 Rs 6:1–33",
    "resumo": "Ferro flutua no Jordão, exército de fogo em Dotã, banquete aos sírios e fome em Samaria.",
    "destaque": "80 pratas • 5 pratas • Dotã",
    "pegadinha": "Em Dotã, Eliseu não matou os sírios cegos: levou-os a Samaria e mandou preparar banquete e soltá-los (vv. 22–23). Na fome, a cabeça de jumento custou 80 peças de prata e um quarto de cab de esterco de pombas custou 5 peças de prata.",
    "contexto": "Contrasta o pânico humano diante do cerco militar com a realidade invisível do amparo divino.",
    "hebraico": "סַנְוֵרִים (sanwerim) — ofuscamento / cegueira momentânea (ocorre só aqui e em Gn 19:11)."
  },
  {
    "cap": 7,
    "titulo": "Libertação de Samaria",
    "versos": "2 Rs 7:1–20",
    "resumo": "Promessa de fartura em 24h, incredulidade do capitão e os 4 leprosos à porta.",
    "destaque": "4 leprosos • 1 siclo • 2 medidas",
    "pegadinha": "No v. 1, 1 medida de farinha fina custaria 1 siclo e 2 medidas de cevada também custariam 1 siclo. O capitão não morreu em batalha, mas pisoteado pelo povo na porta da cidade.",
    "contexto": "Os sírios fugiram ao ouvir ruído sobrenatural, julgando que Israel contratara os reis dos heteus e dos egípcios.",
    "hebraico": "יוֹם בְּשׂוֹרָה (yom besorah) — 'dia de boas novas', proclamação dos quatro leprosos (7:9)."
  },
  {
    "cap": 8,
    "titulo": "Sunamita e Hazael",
    "versos": "2 Rs 8:1–29",
    "resumo": "Fome de 7 anos, restituição das terras, 40 camelos de Ben-Hadade, choro diante de Hazael e reis de Judá.",
    "destaque": "7 anos • 40 camelos • cobertor molhado",
    "pegadinha": "A sunamita foi para a terra dos filisteus (não para o Egito). Quem sufocou Ben-Hadade com cobertor (pano grosso) molhado foi Hazael (v. 15). E não confunda Jorão de Israel (filho de Acabe) com Jeorão de Judá (filho de Josafá, casado com Atalia, v. 18).",
    "contexto": "Eliseu atua até em Damasco; seu choro revela compaixão mesmo diante do juízo sobre Israel. A parte final (vv. 16–29) narra os reinados de Jeorão e Acazias em Judá.",
    "hebraico": "וַיֵּבְךְּ (vayyevk) — 'e chorou' (8:11), emoção marcante do homem de Deus."
  },
  {
    "cap": 9,
    "titulo": "Unção de Jeú e Jezabel",
    "versos": "2 Rs 9:1–37",
    "resumo": "Jovem profeta unge Jeú em Ramote-Gileade; morte de Jorão, Acazias e Jezabel em Jezreel.",
    "destaque": "Ramote-Gileade • Campo de Nabote • Jezreel",
    "pegadinha": "Eliseu não foi pessoalmente a Ramote-Gileade: enviou um dos filhos dos profetas (v. 1). Jeú era filho de Josafá e neto de Ninsi (vv. 2,14), embora chamado 'filho de Ninsi' no v. 20. De Jezabel restaram apenas crânio, pés e palmas das mãos (v. 35).",
    "contexto": "Cumpre o juízo anunciado sobre a casa de Acabe lá atrás em 1 Rs 19:16–17 e 1 Rs 21.",
    "hebraico": "חֶלְקַת נָבוֹת (chelqat Nabot) — campo de Nabote, cenário simbólico da retribuição sobre Jorão (9:25–26)."
  }
];

const KEY_NUMBERS = [
  { "n": "3", "label": "Vezes que Elias pediu para Eliseu ficar antes de atravessarem o Jordão", "ref": "2 Rs 2:2,4,6" },
  { "n": "50", "label": "Filhos dos profetas olhando de longe no Jordão e buscando Elias", "ref": "2 Rs 2:7,16" },
  { "n": "3", "label": "Dias em que procuraram Elias nos montes e vales", "ref": "2 Rs 2:17" },
  { "n": "42", "label": "Rapazes despedaçados por duas ursas em Betel", "ref": "2 Rs 2:24" },
  { "n": "3", "label": "Reis aliados contra Moabe (Jorão, Josafá e Edom)", "ref": "2 Rs 3:9" },
  { "n": "7", "label": "Dias de marcha sem água pelo deserto de Edom", "ref": "2 Rs 3:9" },
  { "n": "100 mil", "label": "Cordeiros e 100 mil carneiros com lã de tributo moabita", "ref": "2 Rs 3:4" },
  { "n": "2", "label": "Filhos da viúva ameaçados de servidão pelo credor", "ref": "2 Rs 4:1" },
  { "n": "7", "label": "Espirros do filho da sunamita ao voltar à vida", "ref": "2 Rs 4:35" },
  { "n": "20 / 100", "label": "20 pães de cevada multiplicados para 100 homens", "ref": "2 Rs 4:42–44" },
  { "n": "7", "label": "Mergulhos de Naamã no Rio Jordão", "ref": "2 Rs 5:10,14" },
  { "n": "10 / 6.000", "label": "10 talentos de prata, 6.000 siclos de ouro e 10 vestes trazidos por Naamã", "ref": "2 Rs 5:5" },
  { "n": "2 / 2", "label": "2 talentos de prata (em 2 sacolas) e 2 mudas de vestes tomados por Geazi", "ref": "2 Rs 5:23" },
  { "n": "80 / 5", "label": "Cabeça de jumento (80 pratas) e 1/4 cab esterco (5 pratas)", "ref": "2 Rs 6:25" },
  { "n": "4", "label": "Leprosos sentados à entrada da porta de Samaria", "ref": "2 Rs 7:3" },
  { "n": "5", "label": "Cavalos restantes em Samaria citados pelo servo (2 carros enviados)", "ref": "2 Rs 7:13–14" },
  { "n": "1 / 2", "label": "1 medida de farinha fina e 2 de cevada por 1 siclo", "ref": "2 Rs 7:1" },
  { "n": "7", "label": "Anos de fome avisados à sunamita antes de ir aos filisteus", "ref": "2 Rs 8:1–2" },
  { "n": "40", "label": "Camelos carregados levados por Hazael a Eliseu", "ref": "2 Rs 8:9" },
  { "n": "2 ou 3", "label": "Eunucos que olharam da janela e lançaram Jezabel para baixo", "ref": "2 Rs 9:32–33" }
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
  // Banco base (Q001–Q060) — 2 Reis 2
  { "id": "Q001", "cap": 2, "tipo": "ME", "q": "De qual cidade Elias e Eliseu partiram no início da jornada final em 2 Reis 2?", "opts": ["Betel", "Jericó", "Samaria", "Gilgal"], "ans": 3, "ref": "2 Rs 2:1", "exp": "A narrativa começa em Gilgal e segue para Betel, Jericó e o Jordão." },
  { "id": "Q002", "cap": 2, "tipo": "ME", "q": "Quantos filhos dos profetas pararam defronte ao Jordão para observar Elias e Eliseu?", "opts": ["40", "50", "20", "100"], "ans": 1, "ref": "2 Rs 2:7", "exp": "Foram cinquenta homens dos filhos dos profetas que pararam ao longe." },
  { "id": "Q003", "cap": 2, "tipo": "ME", "q": "O que Eliseu pediu a Elias antes de serem separados?", "opts": ["O bordão de Elias", "Riqueza em Israel", "Porção dobrada do seu espírito", "Longa vida em Samaria"], "ans": 2, "ref": "2 Rs 2:9", "exp": "Eliseu pediu 'porção dobrada do teu espírito', alusão ao direito de primogênito espiritual (Dt 21:17)." },
  { "id": "Q004", "cap": 2, "tipo": "ME", "q": "Por meio de que fenômeno Elias subiu ao céu?", "opts": ["Um redemoinho", "Uma nuvem espessa", "Um terremoto", "Um barco no Jordão"], "ans": 0, "ref": "2 Rs 2:11", "exp": "O carro e os cavalos de fogo os separaram, e Elias subiu ao céu num redemoinho." },
  { "id": "Q005", "cap": 2, "tipo": "ME", "q": "Qual era o problema relatado pelos homens de Jericó a Eliseu?", "opts": ["Muralhas caídas", "Seca de três anos", "Cerco sírio", "Águas más e terra estéril"], "ans": 3, "ref": "2 Rs 2:19", "exp": "A cidade era bem situada, porém as águas eram más e a terra estéril." },
  { "id": "Q006", "cap": 2, "tipo": "ME", "q": "O que Eliseu pediu para lançar na fonte de Jericó?", "opts": ["Cinzas e azeite", "Sal numa tigela nova", "Farinha em uma cesta", "Água do Jordão"], "ans": 1, "ref": "2 Rs 2:20–21", "exp": "Eliseu pediu uma tigela nova com sal e o lançou na nascente das águas." },
  { "id": "Q007", "cap": 2, "tipo": "VF", "q": "As duas ursas despedaçaram quarenta e dois rapazes em Jericó.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:23–24", "exp": "Falso. O episódio ocorreu em Betel, não em Jericó." },
  { "id": "Q008", "cap": 2, "tipo": "MS", "q": "Quais afirmações estão corretas sobre 2 Reis 2?", "opts": ["Buscaram Elias durante três dias", "Eliseu recolheu a capa que caiu de Elias", "As águas de Jericó foram curadas com farinha", "Os profetas insistiram para buscar Elias"], "ans": [0, 1, 3], "ref": "2 Rs 2:13–22", "exp": "Corretas: busca de 3 dias (v. 17), capa recolhida (v. 13) e insistência dos profetas (v. 17). Em Jericó usou-se sal (vv. 20–21), não farinha." },

  // Banco base (Q001–Q060) — 2 Reis 3
  { "id": "Q009", "cap": 3, "tipo": "ME", "q": "Quem eram os três reis aliados contra Moabe em 2 Reis 3?", "opts": ["Acabe, Josafá e Síria", "Jorão, Josafá e Edom", "Jeú, Acazias e Moabe", "Jorão, Hazael e Edom"], "ans": 1, "ref": "2 Rs 3:6–9", "exp": "Jorão (Israel), Josafá (Judá) e o rei de Edom marcharam juntos contra Mesa." },
  { "id": "Q010", "cap": 3, "tipo": "ME", "q": "Qual era o tributo anual enviado por Mesa, rei de Moabe, a Israel?", "opts": ["10 mil cordeiros", "50 mil bois", "100 mil cordeiros e 100 mil carneiros com a lã", "10 talentos de ouro"], "ans": 2, "ref": "2 Rs 3:4", "exp": "Eram cem mil cordeiros e cem mil carneiros com a sua lã." },
  { "id": "Q011", "cap": 3, "tipo": "ME", "q": "Como um servo apresentou Eliseu quando Josafá perguntou por um profeta?", "opts": ["O homem do manto de ouro", "Aquele que deitava água sobre as mãos de Elias", "O sacerdote de Betel", "O escriba de Samaria"], "ans": 1, "ref": "2 Rs 3:11", "exp": "O servo identificou Eliseu como aquele que deitava água sobre as mãos de Elias — serviço fiel." },
  { "id": "Q012", "cap": 3, "tipo": "ME", "q": "O que Eliseu pediu para que viesse sobre ele a mão do Senhor?", "opts": ["Um tangedor", "Um holocausto", "Um jejum de 7 dias", "Um livro da lei"], "ans": 0, "ref": "2 Rs 3:15", "exp": "'Trazei-me um tangedor.' Enquanto ele tangia, veio a mão do Senhor sobre Eliseu." },
  { "id": "Q013", "cap": 3, "tipo": "ME", "q": "Por quantos dias a marcha dos reis seguiu sem água pelo deserto?", "opts": ["3 dias", "7 dias", "12 dias", "40 dias"], "ans": 1, "ref": "2 Rs 3:9", "exp": "Rodearam pelo caminho de sete dias e não houve água para o exército." },
  { "id": "Q014", "cap": 3, "tipo": "VF", "q": "A água que encheu o vale veio acompanhada de forte chuva e ventania.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:17,20", "exp": "Falso. Eliseu disse: 'Não vereis vento nem chuva', e pela manhã veio água pelo caminho de Edom." },
  { "id": "Q015", "cap": 3, "tipo": "ME", "q": "Que ato extremo Mesa realizou sobre o muro diante da derrota?", "opts": ["Fugiu para Damasco", "Entregou suas armas", "Sacrificou seu filho primogênito", "Destruiu a fonte de água"], "ans": 2, "ref": "2 Rs 3:27", "exp": "Tomou o filho primogênito que reinaria em seu lugar e o ofereceu em holocausto sobre o muro." },

  // Banco base (Q001–Q060) — 2 Reis 4
  { "id": "Q016", "cap": 4, "tipo": "ME", "q": "O que a viúva de um dos filhos dos profetas ainda tinha em casa?", "opts": ["Um saco de farinha", "Uma botija de azeite", "Sete ovelhas", "Um vaso de prata"], "ans": 1, "ref": "2 Rs 4:2", "exp": "Ela respondeu: 'Tua serva não tem nada em casa, senão uma botija de azeite'." },
  { "id": "Q017", "cap": 4, "tipo": "VF", "q": "O azeite da viúva cessou assim que o profeta ordenou fechar a porta.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:6", "exp": "Falso. O azeite parou somente quando não havia mais nenhuma vasilha vazia." },
  { "id": "Q018", "cap": 4, "tipo": "ME", "q": "Quais móveis a sunamita colocou no quarto construído no terraço?", "opts": ["Cama, tapete, jarro e arco", "Cama, mesa, cadeira e candeeiro", "Mesa, banco, altar e cântaro", "Cama, baú, lareira e espelho"], "ans": 1, "ref": "2 Rs 4:10", "exp": "Colocou ali uma cama, uma mesa, uma cadeira e um candeeiro." },
  { "id": "Q019", "cap": 4, "tipo": "ME", "q": "Onde Eliseu estava quando a sunamita foi buscá-lo após a morte do filho?", "opts": ["Em Jericó", "Em Samaria", "No Monte Carmelo", "Em Gilgal"], "ans": 2, "ref": "2 Rs 4:25", "exp": "Ela partiu imediatamente ao encontro do homem de Deus no Monte Carmelo." },
  { "id": "Q020", "cap": 4, "tipo": "ME", "q": "Quantas vezes o menino de Suném espirrou ao voltar à vida?", "opts": ["Três vezes", "Cinco vezes", "Sete vezes", "Uma vez"], "ans": 2, "ref": "2 Rs 4:35", "exp": "O menino espirrou sete vezes e abriu os olhos." },
  { "id": "Q021", "cap": 4, "tipo": "VF", "q": "O bordão de Eliseu colocado por Geazi ressuscitou o filho da sunamita.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:31", "exp": "Falso. Não houve voz nem atenção; Eliseu precisou ir pessoalmente e orar." },
  { "id": "Q022", "cap": 4, "tipo": "ME", "q": "O que Eliseu lançou na panela com caldo venenoso em Gilgal?", "opts": ["Sal", "Azeite", "Farinha", "Vinagre"], "ans": 2, "ref": "2 Rs 4:41", "exp": "Eliseu pediu farinha, lançou-a na panela e não houve mais mal no cozido." },
  { "id": "Q023", "cap": 4, "tipo": "ME", "q": "De qual lugar veio o homem que trouxe 20 pães de cevada a Eliseu?", "opts": ["Baal-Salisa", "Suném", "Abel-Meolá", "Dotã"], "ans": 0, "ref": "2 Rs 4:42", "exp": "Veio um homem de Baal-Salisa trazendo pães das primícias: vinte pães de cevada e espigas verdes." },
  { "id": "Q024", "cap": 4, "tipo": "ME", "q": "Quantos homens comeram dos vinte pães de cevada e ainda sobrou?", "opts": ["50", "70", "100", "120"], "ans": 2, "ref": "2 Rs 4:43–44", "exp": "Eliseu mandou servir a cem homens; comeram e sobejaram conforme a palavra do Senhor." },

  // Banco base (Q001–Q060) — 2 Reis 5
  { "id": "Q025", "cap": 5, "tipo": "ME", "q": "Quem indicou à esposa de Naamã que havia um profeta em Samaria?", "opts": ["Um sacerdote sírio", "Uma menina israelita cativa", "Um embaixador", "Geazi"], "ans": 1, "ref": "2 Rs 5:2–3", "exp": "Uma menina pequena trazida cativa de Israel sugeriu que Naamã fosse ao profeta em Samaria." },
  { "id": "Q026", "cap": 5, "tipo": "ME", "q": "Quais presentes o rei da Síria enviou junto com Naamã?", "opts": ["40 camelos", "10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes", "100 mil cordeiros", "2 talentos e 2 vestes"], "ans": 1, "ref": "2 Rs 5:5", "exp": "Dez talentos de prata, seis mil siclos de ouro e dez vestes festivas." },
  { "id": "Q027", "cap": 5, "tipo": "ME", "q": "Quais rios de Damasco Naamã citou como melhores que o Jordão?", "opts": ["Tigre e Eufrates", "Abana e Farpar", "Quisom e Jaboque", "Nilo e Cedrom"], "ans": 1, "ref": "2 Rs 5:12", "exp": "Naamã indignado citou Abana e Farpar, rios de Damasco." },
  { "id": "Q028", "cap": 5, "tipo": "ME", "q": "O que Naamã pediu a Eliseu para levar de Israel após ser curado?", "opts": ["Um cântaro de azeite", "A capa de Elias", "A carga de duas mulas de terra", "Uma cópia da Lei"], "ans": 2, "ref": "2 Rs 5:17", "exp": "Pediu a carga de terra de duas mulas para sacrificar somente ao Senhor." },
  { "id": "Q029", "cap": 5, "tipo": "ME", "q": "Qual era o nome do ídolo em cujo templo Naamã precisaria amparar seu senhor?", "opts": ["Baal", "Dagom", "Rimom", "Moloque"], "ans": 2, "ref": "2 Rs 5:18", "exp": "O templo de Rimom, divindade arameia em Damasco." },
  { "id": "Q030", "cap": 5, "tipo": "MS", "q": "O que Geazi pediu e o que efetivamente recebeu de Naamã?", "opts": ["Pediu 1 talento de prata", "Recebeu 2 talentos de prata", "Pediu 2 mudas de vestes", "Recebeu 10 mudas de vestes"], "ans": [0, 1, 2], "ref": "2 Rs 5:22–23", "exp": "Geazi pediu 1 talento e 2 vestes; Naamã insistiu em dar 2 talentos de prata em duas sacolas e 2 vestes." },
  { "id": "Q031", "cap": 5, "tipo": "VF", "q": "A lepra de Naamã ficou apenas com Geazi, sem atingir sua descendência.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:27", "exp": "Falso. A sentença incluía Geazi e a sua semente para sempre." },
  { "id": "Q032", "cap": 5, "tipo": "ME", "q": "Como Eliseu instruiu Naamã ao chegar à porta da sua casa?", "opts": ["Recebeu-o com um banquete", "Enviou um mensageiro mandando mergulhar 7 vezes no Jordão", "Impôs as mãos sobre ele", "Ordenou oferta de prata"], "ans": 1, "ref": "2 Rs 5:10", "exp": "Eliseu sequer saiu; mandou um mensageiro instruindo sete mergulhos no Jordão." },

  // Banco base (Q001–Q060) — 2 Reis 6
  { "id": "Q033", "cap": 6, "tipo": "ME", "q": "O que Eliseu lançou no Jordão para fazer o ferro do machado flutuar?", "opts": ["Sal", "Um pedaço de madeira (pau)", "A capa de Elias", "Farinha"], "ans": 1, "ref": "2 Rs 6:6", "exp": "Cortou um pau, lançou-o ali e fez flutuar o ferro emprestado." },
  { "id": "Q034", "cap": 6, "tipo": "ME", "q": "Em qual cidade Eliseu foi cercado pelo exército sírio e seu moço viu carros de fogo?", "opts": ["Jezreel", "Dotã", "Betel", "Gilgal"], "ans": 1, "ref": "2 Rs 6:13–17", "exp": "O exército sírio cercou Dotã de noite; após oração, o moço viu cavalos e carros de fogo no monte." },
  { "id": "Q035", "cap": 6, "tipo": "ME", "q": "O que Eliseu ordenou ao rei de Israel fazer com os sírios levados cegos a Samaria?", "opts": ["Executá-los na praça", "Mantê-los presos para sempre", "Dar-lhes pão e água e despedi-los", "Vendê-los a Judá"], "ans": 2, "ref": "2 Rs 6:22–23", "exp": "Eliseu proibiu feri-los e mandou preparar grande banquete; depois foram em paz." },
  { "id": "Q036", "cap": 6, "tipo": "ME", "q": "Qual era o preço de uma cabeça de jumento durante o cerco de Samaria?", "opts": ["5 peças de prata", "20 peças de prata", "80 peças de prata", "100 peças de prata"], "ans": 2, "ref": "2 Rs 6:25", "exp": "Uma cabeça de jumento vendia-se por oitenta peças de prata." },
  { "id": "Q037", "cap": 6, "tipo": "ME", "q": "Qual era o preço de um quarto de cab de esterco de pombas no cerco?", "opts": ["1 peça de prata", "5 peças de prata", "10 peças de prata", "80 peças de prata"], "ans": 1, "ref": "2 Rs 6:25", "exp": "Um quarto de cab de esterco de pombas custava cinco peças de prata." },
  { "id": "Q038", "cap": 6, "tipo": "VF", "q": "Ao rasgar as vestes durante o cerco, o povo viu que o rei usava pano de saco por dentro.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 6:30", "exp": "Verdadeiro. O rei trazia pano de saco sobre a carne, sob as vestes reais." },
  { "id": "Q039", "cap": 6, "tipo": "ME", "q": "Qual rei da Síria cercou Samaria provocando a fome narrada em 2 Rs 6:24?", "opts": ["Hazael", "Ben-Hadade", "Salmaneser", "Rezim"], "ans": 1, "ref": "2 Rs 6:24", "exp": "Ben-Hadade (historicamente identificado como Ben-Hadade II), rei da Síria, sitiou Samaria." },
  { "id": "Q040", "cap": 6, "tipo": "VF", "q": "Os sírios conseguiram capturar Eliseu em Dotã porque ele saiu sozinho da cidade.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 6:18–20", "exp": "Falso. Eliseu orou, eles foram feridos de cegueira momentânea (sanwerim) e levados até Samaria." },

  // Banco base (Q001–Q060) — 2 Reis 7
  { "id": "Q041", "cap": 7, "tipo": "ME", "q": "Quantos leprosos estavam assentados à entrada da porta de Samaria?", "opts": ["2", "3", "4", "7"], "ans": 2, "ref": "2 Rs 7:3", "exp": "Quatro homens leprosos estavam à entrada da porta." },
  { "id": "Q042", "cap": 7, "tipo": "ME", "q": "No dia seguinte em Samaria, quanto custariam 1 medida de farinha fina e 2 medidas de cevada, respectivamente?", "opts": ["1 siclo e 1 siclo", "1 siclo e 2 siclos", "5 siclos e 1 siclo", "80 pratas e 5 pratas"], "ans": 0, "ref": "2 Rs 7:1", "exp": "Eliseu anunciou: uma medida de flor de farinha por 1 siclo, e duas medidas de cevada por 1 siclo." },
  { "id": "Q043", "cap": 7, "tipo": "ME", "q": "Qual oficial duvidou da promessa dizendo que nem com 'janelas no céu' aconteceria?", "opts": ["O porteiro da cidade", "O capitão em cujo braço o rei se apoiava", "Geazi", "O sumo sacerdote"], "ans": 1, "ref": "2 Rs 7:2", "exp": "O capitão (shalish) zombou da palavra e recebeu a sentença de ver, mas não comer." },
  { "id": "Q044", "cap": 7, "tipo": "ME", "q": "Por que os sírios abandonaram o acampamento durante a noite?", "opts": ["Chegou o exército de Judá", "Houve terremoto", "O Senhor lhes fez ouvir estrondo de carros e cavalos", "Faltou água no vale"], "ans": 2, "ref": "2 Rs 7:6", "exp": "Pensaram que Israel contratara os reis dos heteus e dos egípcios." },
  { "id": "Q045", "cap": 7, "tipo": "VF", "q": "Os quatro leprosos guardaram para si o saque em segredo até a manhã seguinte.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 7:9–10", "exp": "Falso. Disseram: 'Este dia é dia de boas novas' e avisaram os porteiros da cidade." },
  { "id": "Q046", "cap": 7, "tipo": "ME", "q": "Como morreu o capitão incrédulo?", "opts": ["Por espada síria", "Por fome", "Pisoteado pelo povo na porta", "Em queda da muralha"], "ans": 2, "ref": "2 Rs 7:17,20", "exp": "O rei o pôs à porta; o povo saiu saqueando e o atropelou até morrer." },
  { "id": "Q047", "cap": 7, "tipo": "ME", "q": "Quantos cavalos ainda restavam em Samaria segundo um servo do rei ao enviar espias?", "opts": ["Cinco cavalos", "Dez cavalos", "Dois cavalos", "Nenhum"], "ans": 0, "ref": "2 Rs 7:13", "exp": "Um dos servos propôs tomar cinco dos cavalos que ainda restavam; acabaram enviando dois carros com cavalos (v. 14)." },

  // Banco base (Q001–Q060) — 2 Reis 8
  { "id": "Q048", "cap": 8, "tipo": "ME", "q": "Para onde a sunamita foi morar durante os sete anos de fome anunciados por Eliseu?", "opts": ["Egito", "Terra dos filisteus", "Moabe", "Damasco"], "ans": 1, "ref": "2 Rs 8:2", "exp": "Ela foi com sua família e peregrinou sete anos na terra dos filisteus." },
  { "id": "Q049", "cap": 8, "tipo": "ME", "q": "Quem estava narrando ao rei os feitos de Eliseu quando a sunamita chegou para pedir suas terras?", "opts": ["Jeú", "Geazi", "Josafá", "O porteiro"], "ans": 1, "ref": "2 Rs 8:4–5", "exp": "Geazi relatava a ressurreição do filho quando ela apareceu diante do rei. (Estudiosos observam possível deslocamento cronológico desse episódio em relação a 2 Rs 5:27.)" },
  { "id": "Q050", "cap": 8, "tipo": "ME", "q": "Quantos camelos carregados de bens de Damasco Hazael levou ao encontro de Eliseu?", "opts": ["10", "20", "40", "70"], "ans": 2, "ref": "2 Rs 8:9", "exp": "Hazael tomou presentes com carga de quarenta camelos." },
  { "id": "Q051", "cap": 8, "tipo": "ME", "q": "Por que Eliseu chorou ao olhar fixamente para Hazael?", "opts": ["Porque trouxe poucos presentes", "Porque previu o mal que Hazael faria a Israel", "Porque sentiu saudades de Elias", "Porque Ben-Hadade já morrera"], "ans": 1, "ref": "2 Rs 8:11–12", "exp": "Chorou porque sabia o mal que Hazael causaria às fortalezas, jovens e crianças de Israel." },
  { "id": "Q052", "cap": 8, "tipo": "ME", "q": "Como Hazael assassinou o rei Ben-Hadade no dia seguinte?", "opts": ["Com espada", "Com veneno no vinho", "Com um cobertor molhado estendido sobre o rosto", "Com flecha na janela"], "ans": 2, "ref": "2 Rs 8:15", "exp": "Tomou um cobertor (pano grosso), molhou-o em água e o estendeu sobre o rosto do rei até sufocá-lo." },
  { "id": "Q053", "cap": 8, "tipo": "VF", "q": "Jeorão de Judá era casado com uma filha da casa de Acabe.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 8:18", "exp": "Verdadeiro. Casou-se com Atalia, filha de Acabe (cf. v. 26), andando nos maus caminhos daquela casa." },

  // Banco base (Q001–Q060) — 2 Reis 9
  { "id": "Q054", "cap": 9, "tipo": "ME", "q": "Quem Eliseu enviou para ungir Jeú como rei sobre Israel?", "opts": ["Geazi", "Ele mesmo foi a cavalo", "Um dos filhos dos profetas", "O rei Josafá"], "ans": 2, "ref": "2 Rs 9:1–3", "exp": "Eliseu enviou um jovem profeta com um frasco de azeite até Ramote-Gileade." },
  { "id": "Q055", "cap": 9, "tipo": "ME", "q": "Em qual cidade Jeú foi ungido rei?", "opts": ["Samaria", "Betel", "Ramote-Gileade", "Jericó"], "ans": 2, "ref": "2 Rs 9:1,4,6", "exp": "A unção secreta aconteceu em Ramote-Gileade, onde os capitães estavam reunidos." },
  { "id": "Q056", "cap": 9, "tipo": "ME", "q": "Como a sentinela de Jezreel reconheceu que quem se aproximava era Jeú?", "opts": ["Pela bandeira azul", "Porque guiava o carro loucamente", "Pelo som de trombetas", "Pelo manto branco"], "ans": 1, "ref": "2 Rs 9:20", "exp": "'O guiar é como o guiar de Jeú, filho de Ninsi, porque guia loucamente.' (Jeú era neto de Ninsi e filho de Josafá, cf. vv. 2,14.)" },
  { "id": "Q057", "cap": 9, "tipo": "ME", "q": "Em qual propriedade agrícola o rei Jorão foi atingido pela flecha de Jeú?", "opts": ["Campo de Nabote", "Vinhedo de Suném", "Vale de Sidim", "Monte Carmelo"], "ans": 0, "ref": "2 Rs 9:25–26", "exp": "Atingido entre os ombros/braços junto à propriedade de Nabote (vv. 24–25), seu corpo foi ali lançado por ordem de Jeú (vv. 25–26)." },
  { "id": "Q058", "cap": 9, "tipo": "ME", "q": "Em qual cidade morreu Acazias, rei de Judá, após ser ferido na perseguição?", "opts": ["Samaria", "Megido", "Jericó", "Betel"], "ans": 1, "ref": "2 Rs 9:27", "exp": "Ferido na subida de Gur, junto a Ibleão, fugiu para Megido e morreu ali." },
  { "id": "Q059", "cap": 9, "tipo": "ME", "q": "Quais partes do corpo de Jezabel restaram quando foram sepultá-la?", "opts": ["Apenas o manto", "Nada restou", "Crânio, pés e palmas das mãos", "Apenas as pernas e o peito"], "ans": 2, "ref": "2 Rs 9:35", "exp": "Os cães haviam devorado sua carne; só acharam o crânio, os pés e as palmas das mãos." },
  { "id": "Q060", "cap": 9, "tipo": "VF", "q": "A morte de Jezabel em Jezreel cumpriu a profecia anunciada anteriormente por Elias.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 9:36–37", "exp": "Verdadeiro. Jeú reconheceu literalmente a palavra do Senhor dita por intermédio de Elias, o tisbita." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 2
  { "id": "Q061", "cap": 2, "tipo": "ME", "q": "Quantas vezes Elias disse a Eliseu 'Fica-te aqui' durante a caminhada até o Jordão?", "opts": ["Quatro vezes (incluindo Samaria)", "Uma vez (apenas em Gilgal)", "Duas vezes (Betel e Jericó)", "Três vezes (Gilgal, Betel e Jericó)"], "ans": 3, "ref": "2 Rs 2:2,4,6", "exp": "Elias repetiu o pedido três vezes: em Gilgal (v. 2), Betel (v. 4) e Jericó (v. 6). Em todas, Eliseu respondeu que não o deixaria." },
  { "id": "Q062", "cap": 2, "tipo": "ME", "q": "O que os filhos dos profetas em Betel e Jericó perguntaram a Eliseu?", "opts": ["Se ele sabia que o Senhor tomaria o seu senhor naquele dia", "Onde ficava o Monte Carmelo", "Se Elias havia fugido de Jezabel", "Se ele queria morar na escola deles"], "ans": 0, "ref": "2 Rs 2:3,5", "exp": "Nos dois lugares perguntaram: 'Sabes que o Senhor hoje tomará o teu senhor por sobre a tua cabeça?' — Eliseu respondeu: 'Também eu bem o sei; calai-vos'." },
  { "id": "Q063", "cap": 2, "tipo": "ME", "q": "Como Elias fez para que ele e Eliseu atravessassem o Rio Jordão em seco?", "opts": ["Orou em silêncio até a maré baixar", "Bateu na água com um cajado de cedro", "Pediu aos 50 profetas que erguessem a arca", "Enrolou sua capa e feriu as águas"], "ans": 3, "ref": "2 Rs 2:8", "exp": "Elias tomou a sua capa, a dobrou/enrolou e feriu as águas; elas se dividiram para um e outro lado." },
  { "id": "Q064", "cap": 2, "tipo": "ME", "q": "Qual condição Elias impôs para que Eliseu recebesse a 'porção dobrada' pedida?", "opts": ["Ver Elias quando ele fosse tomado de Eliseu", "Sacrificar doze bois junto ao Jordão", "Jejuar por sete dias no Carmelo", "Permanecer em Jericó por três anos"], "ans": 0, "ref": "2 Rs 2:10", "exp": "Elias disse: 'Coisa difícil pediste; se me vires quando for tomado de ti, assim se te fará'." },
  { "id": "Q065", "cap": 2, "tipo": "ME", "q": "Que exclamação Eliseu gritou ao ver Elias subir ao céu?", "opts": ["'Onde está o Senhor, Deus de Elias?'", "'Sobe, profeta do Senhor, sobe!'", "'Louvado seja o Deus de Abraão!'", "'Meu pai, meu pai, carros de Israel e seus cavaleiros!'"], "ans": 3, "ref": "2 Rs 2:12", "exp": "Eliseu clamou 'Meu pai, meu pai, carros de Israel e seus cavaleiros!' — só no v. 14, ao ferir o Jordão, ele perguntou 'Onde está o Senhor, Deus de Elias?'." },
  { "id": "Q066", "cap": 2, "tipo": "ME", "q": "O que Eliseu fez com as próprias vestes logo após deixar de ver Elias?", "opts": ["Rasgou-as em duas partes", "Guardou-as numa caverna", "Deu-as aos filhos dos profetas", "Vendeu-as em Jericó"], "ans": 0, "ref": "2 Rs 2:12", "exp": "Sinal profundo de luto e ruptura: Eliseu tomou suas vestes e as rasgou em duas partes, antes de recolher a capa de Elias." },
  { "id": "Q067", "cap": 2, "tipo": "ME", "q": "O que os filhos dos profetas de Jericó disseram ao ver Eliseu reabrir o Jordão?", "opts": ["'Este homem é maior que Moisés'", "'Elias voltou do deserto'", "'Vamos voltar para Samaria'", "'O espírito de Elias repousa sobre Eliseu'"], "ans": 3, "ref": "2 Rs 2:15", "exp": "Ao presenciarem o milagre, vieram ao encontro dele, se prostraram em terra e reconheceram: 'O espírito de Elias repousa sobre Eliseu'." },
  { "id": "Q068", "cap": 2, "tipo": "ME", "q": "Qual argumento os profetas usaram para convencer Eliseu a deixá-los procurar Elias?", "opts": ["Achavam que o Espírito do Senhor o lançara em algum monte ou vale", "Queriam encontrar a capa perdida", "Temiam que os sírios o tivessem capturado", "Queriam confirmar sua sepultura em Gilgal"], "ans": 0, "ref": "2 Rs 2:16", "exp": "Disseram que o Espírito poderia tê-lo levado e lançado sobre algum dos montes ou em algum dos vales. Eliseu resistiu até ficar envergonhado pela insistência (v. 17)." },
  { "id": "Q069", "cap": 2, "tipo": "ME", "q": "Depois do episódio das duas ursas em Betel, para onde Eliseu seguiu?", "opts": ["Direto para Damasco", "Para a terra dos filisteus", "De volta a Gilgal", "De Betel ao Monte Carmelo e depois a Samaria"], "ans": 3, "ref": "2 Rs 2:25", "exp": "O v. 25 registra: 'Dali foi para o monte Carmelo, de onde voltou para Samaria'." },
  { "id": "Q070", "cap": 2, "tipo": "VF", "q": "Eliseu aceitou logo na primeira tentativa que os 50 homens fossem procurar Elias nos montes.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:17", "exp": "Falso. Ele disse 'Não envieis', mas insistiram tanto até ele se envergonhar e responder: 'Enviai'." },
  { "id": "Q071", "cap": 2, "tipo": "VF", "q": "Na expressão 'Sobe, calvo!', os rapazes de Betel também aludiam com escárnio à recente partida de Elias.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 2:23", "exp": "Verdadeiro. A zombaria em Betel (centro do culto ao bezerro) combinava ofensa pessoal ('calvo') e desafio profético ('sobe', aludindo à ascensão de Elias)." },
  { "id": "Q072", "cap": 2, "tipo": "VF", "q": "O texto afirma que as águas de Jericó foram saradas apenas temporariamente, voltando a secar após três dias.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 2:22", "exp": "Falso. O texto diz explicitamente: 'E sararam-se aquelas águas até ao dia de hoje, conforme a palavra que Eliseu tinha dito'." },
  { "id": "Q073", "cap": 2, "tipo": "VF", "q": "Na subida de Elias, foi um redemoinho — e não o carro de fogo diretamente — o veículo mencionado como o meio de sua ascensão.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 2:11", "exp": "Verdadeiro. Pegadinha clássica: 'um carro de fogo, com cavalos de fogo, os separou um do outro; e Elias subiu ao céu num redemoinho'." },
  { "id": "Q074", "cap": 2, "tipo": "MS", "q": "Assinale as afirmações verdadeiras sobre a ordem das cidades e eventos em 2 Reis 2:", "opts": ["Partiram de Gilgal antes de passar por Betel", "Em Jericó, Eliseu pediu uma tigela nova com sal", "A travessia do Jordão aconteceu antes da cura das águas de Jericó", "As duas ursas atacaram os rapazes em Gilgal"], "ans": [0, 1, 2], "ref": "2 Rs 2:1–24", "exp": "Gilgal → Betel → Jericó → Jordão → retorno a Jericó (sal em tigela nova) → Betel (42 rapazes). O ataque das ursas ocorreu em Betel, não em Gilgal." },
  { "id": "Q075", "cap": 2, "tipo": "MS", "q": "Quais elementos aparecem literalmente em 2 Reis 2:13–21?", "opts": ["Capa de Elias recolhida por Eliseu", "Cinquenta homens fortes procurando Elias por três dias", "Uma tigela usada e velha com cinzas", "Proclamação: 'Não haverá mais dali morte nem esterilidade'"], "ans": [0, 1, 3], "ref": "2 Rs 2:13–21", "exp": "Eliseu pediu uma tigela NOVA com SAL (não usada com cinzas). Os demais itens são literais do texto." },
  { "id": "Q076", "cap": 2, "tipo": "MS", "q": "Compare as frases exclamadas por Eliseu em 2 Reis 2:", "opts": ["Ao ver Elias subir: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!'", "Ao ferir o Jordão: 'Onde está o Senhor, Deus de Elias?'", "Em Jericó: 'Sarei estas águas' (falando em nome do Senhor)", "Em Betel: pediu fogo do céu para consumir os 42 rapazes"], "ans": [0, 1, 2], "ref": "2 Rs 2:12,14,21,24", "exp": "Em Betel, Eliseu amaldiçoou-os em nome do Senhor e duas ursas saíram do bosque; não houve fogo do céu." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 3
  { "id": "Q077", "cap": 3, "tipo": "ME", "q": "Qual atitude religiosa de Jorão (filho de Acabe) o distinguiu parcialmente de seus pais?", "opts": ["Tirou a coluna (estátua) de Baal que seu pai fizera", "Ungiu um novo sumo sacerdote em Samaria", "Destruiu os bezerros de ouro em Betel", "Reconstruiu o templo em Jerusalém"], "ans": 0, "ref": "2 Rs 3:2–3", "exp": "Jorão fez o que era mau, porém não como seu pai e mãe: tirou a coluna de Baal, mas manteve os pecados de Jeroboão, filho de Nebate." },
  { "id": "Q078", "cap": 3, "tipo": "ME", "q": "Em que ano do reinado de Josafá de Judá Jorão começou a reinar sobre Israel?", "opts": ["Vigésimo ano", "Décimo segundo ano", "Décimo quinto ano", "Décimo oitavo ano"], "ans": 3, "ref": "2 Rs 3:1", "exp": "O v. 1 registra que Jorão começou a reinar em Samaria no décimo oitavo ano de Josafá, rei de Judá, e reinou doze anos." },
  { "id": "Q079", "cap": 3, "tipo": "ME", "q": "Por qual rota os três reis decidiram marchar contra Moabe?", "opts": ["Pelo deserto de Edom", "Pela costa dos filisteus", "Pelo vale de Jezreel", "Pelo norte, via Damasco"], "ans": 0, "ref": "2 Rs 3:8", "exp": "Jorão perguntou por qual caminho subiriam; decidiram: 'Pelo caminho do deserto de Edom'." },
  { "id": "Q080", "cap": 3, "tipo": "ME", "q": "Por que Eliseu disse que não olharia nem veria a face de Jorão?", "opts": ["Porque tinha pressa de voltar a Jericó", "Porque Edom se recusou a orar", "Porque os profetas de Baal estavam presentes", "Por respeito à presença de Josafá, rei de Judá, único motivo para atendê-los"], "ans": 3, "ref": "2 Rs 3:13–14", "exp": "Eliseu mandou Jorão procurar os profetas de seu pai e de sua mãe, e declarou que só o atendia em consideração a Josafá, rei de Judá." },
  { "id": "Q081", "cap": 3, "tipo": "ME", "q": "Que frase de resposta idêntica Josafá deu a Jorão antes da guerra contra Moabe?", "opts": ["'Eu sou como tu, meu povo como o teu povo, meus cavalos como os teus cavalos'", "'Primeiro paga o tributo em prata'", "'Subirei apenas se Edom for primeiro'", "'Enviarei meus arqueiros, mas ficarei em Jerusalém'"], "ans": 0, "ref": "2 Rs 3:7", "exp": "Josafá repetiu a mesma aliança verbal usada outrora com Acabe (1 Rs 22:4)." },
  { "id": "Q082", "cap": 3, "tipo": "ME", "q": "Qual cidade fortificada de Moabe resistiu enquanto os aliados destruíam o restante?", "opts": ["Nebo", "Hesbom", "Dibom", "Quir-Haresete"], "ans": 3, "ref": "2 Rs 3:25", "exp": "Destruíram cidades e lançaram pedras nos campos férteis; somente em Quir-Haresete deixaram ficar as pedras, cercada pelos fundeiros." },
  { "id": "Q083", "cap": 3, "tipo": "ME", "q": "Quantos homens que puxavam espada Mesa reuniu ao tentar romper até o rei de Edom?", "opts": ["700 homens", "300 homens", "500 homens", "1.000 homens"], "ans": 0, "ref": "2 Rs 3:26", "exp": "Mesa tomou setecentos homens que arrancavam espada para romper até o rei de Edom, porém não puderam." },
  { "id": "Q084", "cap": 3, "tipo": "ME", "q": "De que direção veio a água que encheu a terra na manhã seguinte?", "opts": ["Do Mar da Galileia", "Do caminho de Damasco", "De uma fonte em Betel", "Do caminho de Edom"], "ans": 3, "ref": "2 Rs 3:20", "exp": "Na hora da oferta de manjares da manhã, eis que vinham águas pelo caminho de Edom e encheram a terra." },
  { "id": "Q085", "cap": 3, "tipo": "ME", "q": "O que causou a confusão dos moabitas ao olhar para as águas pela manhã?", "opts": ["O sol nascendo sobre as águas fê-las parecer vermelhas como sangue", "Acharam que o Jordão transbordara", "Ouviam barulho de carros egípcios", "Viram nuvens de fogo sobre o vale"], "ans": 0, "ref": "2 Rs 3:22–23", "exp": "Concluíram apressadamente: 'Isto é sangue! Os reis se destruíram a espada uns aos outros' — e correram para o saque." },
  { "id": "Q086", "cap": 3, "tipo": "VF", "q": "Em 2 Reis 3, Mesa é descrito como 'criador de ovelhas' (ou possuidor de grandes rebanhos).", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 3:4", "exp": "Verdadeiro. O texto apresenta Mesa, rei de Moabe, como criador/possuidor de gado miúdo (noqed), que pagava tributo em cordeiros e carneiros." },
  { "id": "Q087", "cap": 3, "tipo": "VF", "q": "As águas milagrosas vieram exatamente à meia-noite, antes do sacrifício da tarde.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:20", "exp": "Falso. Veio pela manhã, à hora em que se oferece a oferta de manjares (sacrifício matinal)." },
  { "id": "Q088", "cap": 3, "tipo": "VF", "q": "Na campanha contra Moabe, os israelitas pouparam todas as árvores frutíferas e fontes de água.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 3:19,25", "exp": "Falso. Eliseu anunciou (e cumpriram) que feririam cidades, derrubariam boas árvores, tapariam fontes de água e cobririam campos férteis de pedras." },
  { "id": "Q089", "cap": 3, "tipo": "MS", "q": "Assinale os fatos corretos sobre 2 Reis 3:1–15:", "opts": ["Jorão reinou 12 anos sobre Israel", "A revolta de Moabe ocorreu após a morte de Acabe", "Quem sugeriu consultar um profeta do Senhor foi Josafá", "O tangedor foi solicitado pelo rei Jorão"], "ans": [0, 1, 2], "ref": "2 Rs 3:1,5,11,15", "exp": "Quem pediu um tangedor foi ELISEU (v. 15), não Jorão. Os outros três pontos estão corretos." },
  { "id": "Q090", "cap": 3, "tipo": "MS", "q": "O que ocorreu durante o avanço de Israel contra Moabe (vv. 23–27)?", "opts": ["Os moabitas julgaram que os reis aliados tinham se matado mutuamente", "Os israelitas fugiram ao ver sangue verdadeiro", "O rei de Moabe tentou romper em direção ao rei de Edom com 700 homens", "Mesa sacrificou o filho primogênito sobre o muro"], "ans": [0, 2, 3], "ref": "2 Rs 3:23–27", "exp": "Não era sangue verdadeiro, e foram os israelitas que feriram os moabitas; depois do sacrifício houve grande indignação contra Israel e retornaram." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 4
  { "id": "Q091", "cap": 4, "tipo": "ME", "q": "Qual ameaça fez a viúva clamar desesperada a Eliseu no início de 2 Reis 4?", "opts": ["Ela estava leprosa", "O rei confiscara suas terras", "Sua casa fora queimada pelos sírios", "O credor viera levar seus dois filhos para lhe serem servos"], "ans": 3, "ref": "2 Rs 4:1", "exp": "O marido morrera temente ao Senhor, e o credor exigia levar seus dois filhos como escravos para quitar a dívida." },
  { "id": "Q092", "cap": 4, "tipo": "ME", "q": "Que orientação final Eliseu deu à viúva após as vasilhas ficarem cheias?", "opts": ["'Vai, vende o azeite e paga a tua dívida; e tu e teus filhos vivei do resto'", "'Leva tudo ao templo de Betel'", "'Guarda todas as vasilhas até a chuva cair'", "'Divide o azeite com os 50 profetas'"], "ans": 0, "ref": "2 Rs 4:7", "exp": "O milagre não só quitou a dívida como proveu sustento contínuo para a viúva e seus dois filhos." },
  { "id": "Q093", "cap": 4, "tipo": "ME", "q": "Qual detalhe o marido da sunamita observou ao ouvir o pedido dela pelo quarto no terraço?", "opts": ["Que os quartos já estavam lotados", "Que ele próprio fora discípulo de Elias", "Que Eliseu cobrava prata pelas hospedagens", "Que Eliseu era um santo homem de Deus que sempre passava por ali"], "ans": 3, "ref": "2 Rs 4:9", "exp": "Ela mesma disse ao marido: 'Eis que tenho observado que este que sempre passa por nós é um santo homem de Deus'." },
  { "id": "Q094", "cap": 4, "tipo": "ME", "q": "O que Eliseu ofereceu inicialmente para recompensar a sunamita antes de saber da falta de filho?", "opts": ["Interceder em favor dela junto ao rei ou ao chefe do exército", "Ouro da Síria", "Uma casa em Samaria", "Uma vinha em Jezreel"], "ans": 0, "ref": "2 Rs 4:13", "exp": "Eliseu mandou Geazi perguntar se queria que falassem por ela ao rei ou ao chefe do exército; ela respondeu: 'Habito no meio do meu povo'." },
  { "id": "Q095", "cap": 4, "tipo": "ME", "q": "Quem lembrou a Eliseu que a sunamita não tinha filho e que o marido era velho?", "opts": ["A própria sunamita", "Um dos filhos dos profetas", "O chefe do exército", "Geazi"], "ans": 3, "ref": "2 Rs 4:14", "exp": "Geazi sugeriu: 'Ora, ela não tem filho, e seu marido é velho'. Então Eliseu a chamou e anunciou o nascimento." },
  { "id": "Q096", "cap": 4, "tipo": "ME", "q": "Onde o menino de Suném estava quando sentiu forte dor na cabeça e morreu?", "opts": ["No campo, junto ao pai e aos segadores", "Dentro do quarto de Eliseu", "No mercado de Baal-Salisa", "No rio Jordão"], "ans": 0, "ref": "2 Rs 4:18–20", "exp": "O menino gritou 'Ai, a minha cabeça!' no campo; levado à mãe, assentou-se sobre seus joelhos até ao meio-dia e morreu." },
  { "id": "Q097", "cap": 4, "tipo": "ME", "q": "O que a sunamita fez com o corpo do filho morto antes de sair ao encontro de Eliseu?", "opts": ["Sepultou-o no campo", "Levou-o até o Monte Carmelo", "Deixou-o nos braços do marido", "Deitou-o sobre a cama do homem de Deus e fechou a porta"], "ans": 3, "ref": "2 Rs 4:21", "exp": "Com firmeza e esperança, subiu, pôs o menino na cama de Eliseu, fechou a porta e partiu sem contar a morte ao marido." },
  { "id": "Q098", "cap": 4, "tipo": "ME", "q": "Por que o marido da sunamita estranhou o pedido de uma jumenta e um moço para ir ao profeta?", "opts": ["Porque não era lua nova nem sábado", "Porque chovia fortemente", "Porque Eliseu estava em Damasco", "Porque a jumenta estava ferida"], "ans": 0, "ref": "2 Rs 4:22–23", "exp": "Ele perguntou: 'Por que vais a ele hoje? Não é lua nova nem sábado'. Ela apenas respondeu: 'Tudo vai bem' (shalom)." },
  { "id": "Q099", "cap": 4, "tipo": "ME", "q": "Que instrução severa Eliseu deu a Geazi ao enviá-lo com seu bordão?", "opts": ["'Chama cinquenta profetas para orar'", "'Passa primeiro em Gilgal e pega farinha'", "'Lava o bordão sete vezes no Jordão'", "'Se encontrares alguém, não o saúdes; e se alguém te saudar, não lhe respondas'"], "ans": 3, "ref": "2 Rs 4:29", "exp": "A urgência era máxima: não parar para saudações demoradas do Oriente, e pôr o bordão sobre o rosto do menino." },
  { "id": "Q100", "cap": 4, "tipo": "ME", "q": "Ao falar sobre a angústia da sunamita no Monte Carmelo, o que Eliseu admitiu sinceramente?", "opts": ["Que Deus lhe havia ocultado o motivo e não lho manifestara", "Que Geazi tinha a resposta", "Que ele sabia desde a noite anterior", "Que não queria descer a Suném"], "ans": 0, "ref": "2 Rs 4:27", "exp": "Ao Geazi tentar afastá-la, Eliseu disse: 'Deixa-a, porque a sua alma está amargurada; o Senhor mo encobriu e não mo manifestou'." },
  { "id": "Q101", "cap": 4, "tipo": "ME", "q": "O que os discípulos clamaram ao provarem o caldo contaminado em Gilgal?", "opts": ["'Águas más há aqui!'", "'Falta sal neste alimento!'", "'Não há mais azeite!'", "'Morte há na panela, ó homem de Deus!'"], "ans": 3, "ref": "2 Rs 4:40", "exp": "Ao comerem do cozido com ervas/frutos silvestres desconhecidos (coloquíntidas), gritaram: 'Morte há na panela!'." },
  { "id": "Q102", "cap": 4, "tipo": "ME", "q": "Além dos vinte pães de cevada, o que mais trouxe o homem de Baal-Salisa?", "opts": ["Duas botijas de azeite", "Um cordeiro sem defeito", "Espigas verdes no seu alforje/saco", "Dez cântaros de vinho"], "ans": 2, "ref": "2 Rs 4:42", "exp": "Trouxe pães das primícias: vinte pães de cevada e espigas verdes (trigo/grãos novos) em sua sacola." },
  { "id": "Q103", "cap": 4, "tipo": "VF", "q": "Na multiplicação do azeite, apenas a viúva e Eliseu estavam dentro da casa com a porta fechada.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:4–5", "exp": "Falso. Estavam a viúva e seus dois filhos (ela os mandou trazer as vasilhas e despejava o azeite enquanto eles entregavam)." },
  { "id": "Q104", "cap": 4, "tipo": "VF", "q": "A sunamita disse que desejava falar ao rei por causa da esterilidade antes de Eliseu prometer o filho.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 4:13", "exp": "Falso. Ela recusou ajuda junto ao rei ou chefe do exército; nem mesmo pediu o filho — foi Eliseu quem prometeu após ouvir Geazi." },
  { "id": "Q105", "cap": 4, "tipo": "VF", "q": "Ao reviver o menino, Eliseu subiu à cama e pôs boca sobre boca, olhos sobre olhos e mãos sobre mãos.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 4:34", "exp": "Verdadeiro. A carne do menino aqueceu; Eliseu andou de um lado para o outro, subiu de novo e o menino espirrou sete vezes." },
  { "id": "Q106", "cap": 4, "tipo": "MS", "q": "Quais elementos pertencem aos dois milagres em Gilgal (2 Rs 4:38–44)?", "opts": ["Havia fome na terra quando Eliseu chegou", "Um discípulo encheu sua capa com frutos silvestres (coloquíntidas) sem conhecê-los", "Vinte pães de cevada vieram de Baal-Salisa", "Os discípulos trouxeram sal de Jericó para limpar o caldo"], "ans": [0, 1, 2], "ref": "2 Rs 4:38–44", "exp": "No caldo em Gilgal usou-se FARINHA (v. 41), não sal de Jericó." },
  { "id": "Q107", "cap": 4, "tipo": "MS", "q": "Assinale as afirmações corretas sobre a sunamita em 2 Reis 4:", "opts": ["Ela fez um pequeno quarto sobre o terraço/muro", "Ao ser questionada por Geazi sobre marido e filho, respondeu 'Vai tudo bem'", "Promessa: 'Por este tempo, daqui a um ano, abraçarás um filho'", "Ela duvidou rindo atrás da porta como Sara"], "ans": [0, 1, 2], "ref": "2 Rs 4:10,16,26", "exp": "Ela não riu; sua fala foi 'Não mintas à tua serva, ó homem de Deus!' (v. 16), expressando o temor de criar esperança em vão." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 5
  { "id": "Q108", "cap": 5, "tipo": "ME", "q": "Qual era a posição militar e o drama pessoal de Naamã segundo 2 Reis 5:1?", "opts": ["Era governador de Moabe e surdo", "Era sumo sacerdote de Rimom e cego", "Era conselheiro de Samaria e paralítico", "Era capitão do exército da Síria e grande diante de seu senhor, porém leproso"], "ans": 3, "ref": "2 Rs 5:1", "exp": "O texto destaca que por meio dele o Senhor dera vitória à Síria; era homem valoroso, mas leproso." },
  { "id": "Q109", "cap": 5, "tipo": "ME", "q": "Como o rei de Israel reagiu ao ler a carta enviada pelo rei da Síria?", "opts": ["Rasgou suas vestes achando que o rei sírio buscava motivo de guerra", "Alegrou-se e mandou escoltar Naamã a Eliseu", "Enviou prata em dobro como resposta", "Convocou Josafá de Judá"], "ans": 0, "ref": "2 Rs 5:7", "exp": "Disse: 'Sou eu Deus, para matar e vivificar...? Vede como procura ocasiões contra mim!'." },
  { "id": "Q110", "cap": 5, "tipo": "ME", "q": "Qual foi o principal motivo de irritação de Naamã ao receber o recado de Eliseu?", "opts": ["Queria pagar mais talentos de prata", "Exigiu ser recebido pelo rei Josafá", "Achou que sete mergulhos eram poucos", "Achou que o profeta deveria sair, invocar o Senhor e mover a mão sobre o lugar, além de preferir os rios de Damasco"], "ans": 3, "ref": "2 Rs 5:11–12", "exp": "Naamã se indignou pela falta de cerimônia ('Eis que eu dizia comigo: Certamente ele sairá...') e pelo rio simples (Jordão × Abana e Farpar)." },
  { "id": "Q111", "cap": 5, "tipo": "ME", "q": "Qual argumento sábio os servos de Naamã usaram para fazê-lo obedecer?", "opts": ["'O rei da Síria deu essa ordem secreta'", "'Os soldados de Israel nos cercarão se não formos'", "'Se te pedisse coisa difícil, não a farias? Quanto mais dizendo: Lava-te e serás purificado'", "'A menina israelita já previu sete mergulhos'"], "ans": 2, "ref": "2 Rs 5:13", "exp": "Chamando-o de 'Meu pai', apelaram à humildade e lógica simples, quebrando a resistência de Naamã." },
  { "id": "Q112", "cap": 5, "tipo": "ME", "q": "Como ficou a pele de Naamã após o sétimo mergulho no Rio Jordão?", "opts": ["Sem manchas, porém marcada por cicatrizes", "Não mudou até ele voltar a Damasco", "Ficou branca como a neve", "Tornou-se como a carne de um menino"], "ans": 3, "ref": "2 Rs 5:14", "exp": "A pele de Naamã voltou a ser 'como a carne de um menino' — contraste intencional com Geazi, que saiu 'leproso, branco como a neve' (v. 27)!" },
  { "id": "Q113", "cap": 5, "tipo": "ME", "q": "Que confissão de fé Naamã declarou ao retornar à casa de Eliseu após ser curado?", "opts": ["'Eis que agora sei que em toda a terra não há Deus senão em Israel'", "'Eliseu é igual aos sacerdotes sírios'", "'O Jordão é o único rio sagrado de Damasco'", "'Adorarei ao Senhor e também a Rimom igualmente'"], "ans": 0, "ref": "2 Rs 5:15", "exp": "Naamã reconheceu o monoteísmo exclusivo: 'em toda a terra não há Deus senão em Israel'." },
  { "id": "Q114", "cap": 5, "tipo": "ME", "q": "Qual desculpa Geazi inventou ao correr atrás de Naamã?", "opts": ["Que Eliseu precisava construir uma escola em Jericó", "Que haviam chegado dois jovens dos filhos dos profetas vindos das montanhas de Efraim", "Que o rei de Israel exigira tributo", "Que a menina cativa ficara doente"], "ans": 1, "ref": "2 Rs 5:22", "exp": "Inventou a chegada súbita de dois moços dos filhos dos profetas das montanhas de Efraim precisando de 1 talento e 2 vestes." },
  { "id": "Q115", "cap": 5, "tipo": "ME", "q": "Onde Geazi escondeu a prata e as vestes recebidas de Naamã?", "opts": ["No quarto da sunamita", "Dentro da caverna de Elias", "No outeiro/colina (ou casa fortificada — Ofel)", "Junto ao Rio Jordão"], "ans": 2, "ref": "2 Rs 5:24", "exp": "Em chegando ao outeiro (heb. 'Ofel'), tomou as coisas das mãos dos dois servos, guardou-as na casa e os despediu." },
  { "id": "Q116", "cap": 5, "tipo": "ME", "q": "Que pergunta Eliseu fez quando Geazi entrou e mentiu dizendo que não fora a lugar nenhum?", "opts": ["'Quem te contou sobre a lepra?'", "'Onde escondeste a carta do rei?'", "'Por que não levaste três sacolas?'", "'Porventura não foi contigo o meu coração quando aquele homem voltou do seu carro?'"], "ans": 3, "ref": "2 Rs 5:26", "exp": "Eliseu repreendeu-o espiritualmente: 'Era este o tempo de tomar prata, vestes, olivais, vinhas, ovelhas, bois, servos e servas?'." },
  { "id": "Q117", "cap": 5, "tipo": "ME", "q": "O que a carta do rei da Síria enviada a Israel pedia diretamente?", "opts": ["Que o rei curasse Naamã da sua lepra", "Que Israel pagasse tributo em prata", "Que Eliseu fosse enviado para morar em Damasco", "Que os rios de Damasco fossem desviados"], "ans": 0, "ref": "2 Rs 5:6", "exp": "A carta omitiu o nome do profeta e apenas dizia: 'Envio-te Naamã, meu servo, para que o cures da sua lepra' — daí o desespero do rei de Israel." },
  { "id": "Q118", "cap": 5, "tipo": "VF", "q": "Naamã ficou curado parcialmente a cada mergulho, limpando um sétimo do corpo de cada vez.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:14", "exp": "Falso. O texto não diz que houve cura gradual; afirma que ele mergulhou sete vezes conforme a palavra do homem de Deus e sua carne se restaurou." },
  { "id": "Q119", "cap": 5, "tipo": "VF", "q": "Quando Geazi pediu prata, Naamã enviou dois de seus servos para carregar as sacolas até o outeiro.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 5:23", "exp": "Verdadeiro. Naamã atou dois talentos de prata em duas sacolas com duas mudas de vestes e pôs sobre dois de seus servos." },
  { "id": "Q120", "cap": 5, "tipo": "VF", "q": "Eliseu aceitou apenas uma muda de veste de Naamã como gesto de diplomacia.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 5:16", "exp": "Falso. Eliseu jurou: 'Tão certo como vive o Senhor... não o aceitarei'. Mesmo Naamã insistindo, ele recusou tudo." },
  { "id": "Q121", "cap": 5, "tipo": "MS", "q": "Assinale as afirmações verdadeiras sobre o pedido de Naamã em 2 Reis 5:17–19:", "opts": ["Pediu a carga de duas mulas de terra para sacrificar somente ao Senhor", "Pediu perdão antecipado quando precisasse amparar seu senhor no templo de Rimom", "Prometeu nunca mais oferecer holocausto a outros deuses", "Eliseu proibiu seu retorno e respondeu com maldição"], "ans": [0, 1, 2], "ref": "2 Rs 5:17–19", "exp": "Eliseu respondeu em paz: 'Vai em paz' (v. 19), sem repreendê-lo ou proibir seu retorno." },
  { "id": "Q122", "cap": 5, "tipo": "MS", "q": "Quais detalhes do contraste entre a cura de Naamã e o juízo de Geazi estão corretos?", "opts": ["Naamã voltou com pele como de menino", "Geazi saiu leproso, branco como a neve", "Naamã ofereceu presentes e foi recusado", "Geazi revelou tudo antes de entrar na presença de Eliseu"], "ans": [0, 1, 2], "ref": "2 Rs 5:14–27", "exp": "Geazi mentiu a Eliseu dizendo 'Teu servo não foi a parte alguma' (v. 25); ele não confessou antes." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 6
  { "id": "Q123", "cap": 6, "tipo": "ME", "q": "Por que os filhos dos profetas propuseram ir até o Jordão em 2 Reis 6:1–2?", "opts": ["Para fugir da seca de sete anos", "Porque o lugar onde habitavam com Eliseu se tornara estreito demais", "Para reconstruir os muros de Jericó", "Para procurar Elias novamente"], "ans": 1, "ref": "2 Rs 6:1–2", "exp": "A comunidade crescera e precisava cortar vigas/madeiras junto ao Jordão para construir uma habitação mais ampla." },
  { "id": "Q124", "cap": 6, "tipo": "ME", "q": "Qual detalhe agravou o desespero do discípulo ao ver o ferro do machado cair no Jordão?", "opts": ["Era um presente do rei de Judá", "Cortou o pé do colega", "Era emprestado", "Era feito de ouro"], "ans": 2, "ref": "2 Rs 6:5", "exp": "Ele gritou: 'Ai, meu senhor! Porque era emprestado!' — numa época em que o ferro era raro e caro." },
  { "id": "Q125", "cap": 6, "tipo": "ME", "q": "O que Eliseu fez antes de cortar o pau e jogá-lo na água do Jordão?", "opts": ["Mandou o discípulo esvaziar o saco de farinha", "Pediu que Geazi mergulhasse sete vezes", "Orou três vezes com os discípulos", "Perguntou 'Onde caiu?'"], "ans": 3, "ref": "2 Rs 6:6", "exp": "O homem de Deus perguntou 'Onde caiu?'; mostrado o lugar, cortou um pau, lançou-o ali e fez o ferro flutuar." },
  { "id": "Q126", "cap": 6, "tipo": "ME", "q": "Por que o rei da Síria desconfiou de que havia traidores entre seus próprios servos?", "opts": ["Porque o rei de Israel sempre escapava das emboscadas sírias graças a Eliseu", "Porque seu cavalo desapareceu", "Porque os sírios fugiram sem lutar em Moabe", "Porque suas cartas vazaram para o Egito"], "ans": 0, "ref": "2 Rs 6:8–12", "exp": "Um servo esclareceu: não há traidor entre nós, mas 'Eliseu, o profeta que está em Israel, faz saber ao rei de Israel as palavras que tu falas na tua câmara de dormir'." },
  { "id": "Q127", "cap": 6, "tipo": "ME", "q": "Que frase tranquilizadora Eliseu disse ao moço apavorado em Dotã?", "opts": ["'Chama o exército de Judá'", "'Não temas; porque mais são os que estão conosco do que os que estão com eles'", "'Traz o bordão e uma tigela de sal'", "'Fugiremos pelo túnel sob a muralha'"], "ans": 1, "ref": "2 Rs 6:16", "exp": "Em seguida orou: 'Senhor, peço-te que lhe abras os olhos, para que veja', revelando o monte cheio de cavalos e carros de fogo." },
  { "id": "Q128", "cap": 6, "tipo": "ME", "q": "Qual foi o efeito imediato do banquete oferecido aos sírios em Samaria (v. 23)?", "opts": ["Atacaram a cidade de surpresa na mesma noite", "Foram levados cativos ao Egito", "As tropas da Síria desistiram de invadir a terra de Israel por um tempo", "Renderam-se como servos de Israel"], "ans": 2, "ref": "2 Rs 6:23", "exp": "O texto registra: 'E não tornaram mais as tropas dos siros a entrar na terra de Israel' — antes do cerco posterior de Ben-Hadade (v. 24)." },
  { "id": "Q129", "cap": 6, "tipo": "ME", "q": "Ao falar sobre os sírios capturados, que título respeitoso o rei de Israel usou para Eliseu?", "opts": ["'Meu servo'", "'Escriba de Samaria'", "'Meu irmão'", "'Meu pai'"], "ans": 3, "ref": "2 Rs 6:21", "exp": "O rei perguntou empolgado: 'Feri-los-ei, feri-los-ei, meu pai?' — mostrando o prestígio de Eliseu mesmo diante da realeza." },
  { "id": "Q130", "cap": 6, "tipo": "ME", "q": "Qual disputa trágica uma mulher apresentou ao rei de Israel sobre o muro de Samaria?", "opts": ["Acordo entre duas mães para comer seus próprios filhos durante a fome extrema", "Disputa por um quarto no terraço", "Roubo de prata do palácio", "Roubo de uma ovelha"], "ans": 0, "ref": "2 Rs 6:26–29", "exp": "O horror da fome extrema cumpria advertências da aliança (Dt 28:53–57) e levou o rei a rasgar as vestes." },
  { "id": "Q131", "cap": 6, "tipo": "ME", "q": "A quem o rei culpou pela tragédia do cerco após ouvir a mulher no muro?", "opts": ["Aos quatro leprosos da porta", "A Eliseu, filho de Safate, jurando tirar-lhe a cabeça naquele dia", "Ao próprio pai Acabe", "Ao rei Josafá de Judá"], "ans": 1, "ref": "2 Rs 6:31", "exp": "O rei jurou: 'Assim me faça Deus, e outro tanto, se a cabeça de Eliseu, filho de Safate, ficar hoje sobre ele'." },
  { "id": "Q132", "cap": 6, "tipo": "ME", "q": "O que Eliseu mandou os anciãos fazerem quando soube que o mensageiro do rei vinha buscá-lo?", "opts": ["Fugir pelos fundos", "Preparar um banquete de pães", "Fechar a porta e segurar o mensageiro junto a ela", "Sair com armas na mão"], "ans": 2, "ref": "2 Rs 6:32", "exp": "Eliseu identificou o rei como 'esse filho de homicida' e previu que os pés do seu senhor viriam logo atrás do mensageiro." },
  { "id": "Q133", "cap": 6, "tipo": "VF", "q": "Eliseu pediu para ir sozinho ao Jordão com os discípulos, recusando o convite inicial.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 6:3", "exp": "Falso. Quando um discípulo pediu 'Peço-te que vás com os teus servos', Eliseu respondeu prontamente: 'Eu irei'." },
  { "id": "Q134", "cap": 6, "tipo": "VF", "q": "Após os sírios chegarem a Samaria, Eliseu orou para que o Senhor lhes abrisse os olhos e eles viram onde estavam.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 6:20", "exp": "Verdadeiro. Entraram em Samaria sem saber; lá Eliseu orou para que seus olhos se abrissem, e viram que estavam no meio da capital." },
  { "id": "Q135", "cap": 6, "tipo": "MS", "q": "Quais fatos ocorreram em Dotã (2 Rs 6:13–19)?", "opts": ["O rei da Síria enviou cavalos, carros e grande exército durante a noite", "O moço de Eliseu levantou-se bem cedo e viu a cidade cercada", "Eliseu enganou os sírios dizendo que aquela não era a cidade certa e prometeu levá-los ao homem que buscavam", "Os soldados sírios saquearam os cofres de Dotã"], "ans": [0, 1, 2], "ref": "2 Rs 6:13–19", "exp": "Não houve saque de Dotã; feridos de sanwerim, foram conduzidos direto para Samaria." },
  { "id": "Q136", "cap": 6, "tipo": "MS", "q": "Assinale os itens corretos sobre o cerco de Samaria em 2 Reis 6:24–33:", "opts": ["Cabeça de jumento custava 80 peças de prata", "Um quarto de cab de esterco de pombas custava 5 peças de prata", "O rei vestia pano de saco por baixo das vestes", "O rei chegou a decapitar Eliseu naquele dia"], "ans": [0, 1, 2], "ref": "2 Rs 6:24–33", "exp": "O rei não decapitou Eliseu; os anciãos seguraram a porta e o capítulo 7 abre com a profecia de fartura para o dia seguinte." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 7
  { "id": "Q137", "cap": 7, "tipo": "ME", "q": "Onde deveria ocorrer a venda de farinha e cevada prometida por Eliseu para o dia seguinte?", "opts": ["No mercado de Betel", "Na praça de Jezreel", "No átrio do palácio", "À porta de Samaria"], "ans": 3, "ref": "2 Rs 7:1", "exp": "'Amanhã, quase a este tempo, haverá uma medida de flor de farinha por um siclo... à porta de Samaria.'" },
  { "id": "Q138", "cap": 7, "tipo": "ME", "q": "Que dilema os quatro leprosos discutiram à entrada da porta?", "opts": ["Se entrarmos na cidade morreremos de fome; se ficarmos aqui morreremos também — melhor ir ao arraial dos siros", "Se fugirmos para o Egito venderemos armas", "Vamos cavar um túnel sob a muralha", "Devemos pedir prata ao rei"], "ans": 0, "ref": "2 Rs 7:3–4", "exp": "Concluíram: se os sírios nos deixarem viver, viveremos; se nos matarem, tão somente morreremos." },
  { "id": "Q139", "cap": 7, "tipo": "ME", "q": "Em qual momento do dia os quatro leprosos foram ao acampamento dos sírios?", "opts": ["Ao nascer do sol", "Ao crepúsculo (ao pôr do sol)", "Ao meio-dia", "À meia-noite"], "ans": 1, "ref": "2 Rs 7:5", "exp": "Levantaram-se ao crepúsculo (ou pôr do sol / boca da noite) e não acharam ninguém no arraial." },
  { "id": "Q140", "cap": 7, "tipo": "ME", "q": "Que povos o rei da Síria imaginou que Israel contratara contra eles?", "opts": ["Filisteus e moabitas", "Assírios e babilônios", "Reis dos heteus e dos egípcios", "Persas e medos"], "ans": 2, "ref": "2 Rs 7:6", "exp": "Disseram uns aos outros: 'Eis que o rei de Israel alugou contra nós os reis dos heteus e os reis dos egípcios'." },
  { "id": "Q141", "cap": 7, "tipo": "ME", "q": "O que os leprosos fizeram nas primeiras tendas do arraial vazio?", "opts": ["Queimaram tudo imediatamente", "Mataram os animais abandonados", "Dormiram até o meio-dia", "Comeram, beberam e esconderam prata, ouro e vestes"], "ans": 3, "ref": "2 Rs 7:8", "exp": "Primeiro comeram, beberam e esconderam prata, ouro e vestes de duas tendas; só depois pesou-lhes a consciência (v. 9)." },
  { "id": "Q142", "cap": 7, "tipo": "ME", "q": "Qual receio levou o rei de Israel a desconfiar do relato dos leprosos?", "opts": ["Achou que era uma emboscada síria para atrair o povo para fora da cidade", "Acreditava que Judá estava chegando", "Pensava que Ben-Hadade morrera", "Achou que os leprosos mentiam para roubar o palácio"], "ans": 0, "ref": "2 Rs 7:12", "exp": "O rei levantou-se de noite e suspeitou de cilada: sírios escondidos no campo esperando que o povo faminto saísse." },
  { "id": "Q143", "cap": 7, "tipo": "ME", "q": "Quantos carros com cavalos o rei efetivamente enviou para averiguar o rastro dos sírios?", "opts": ["Cinquenta soldados a pé", "Dois carros com cavalos", "Dez cavaleiros", "Cinco carros"], "ans": 1, "ref": "2 Rs 7:14", "exp": "Embora o servo mencionasse 5 cavalos restantes (v. 13), enviaram dois carros de cavalos com a ordem: 'Ide e vede'." },
  { "id": "Q144", "cap": 7, "tipo": "ME", "q": "Até qual rio os mensageiros seguiram o rastro de vestes e armas abandonadas pelos sírios?", "opts": ["Rio Abana", "Rio Quisom", "Rio Jordão", "Rio Nilo"], "ans": 2, "ref": "2 Rs 7:15", "exp": "Foram após eles até o Jordão, e todo o caminho estava cheio de vestes e armas lançadas na fuga apressada." },
  { "id": "Q145", "cap": 7, "tipo": "VF", "q": "No arraial abandonado, os sírios deixaram atados tanto seus cavalos quanto seus jumentos e tendas intactas.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 7:7,10", "exp": "Verdadeiro. Fugiram para salvar a vida, deixando as tendas como estavam, com cavalos e jumentos ainda presos." },
  { "id": "Q146", "cap": 7, "tipo": "VF", "q": "Os leprosos entraram diretamente no palácio do rei para dar a boa notícia.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 7:10–11", "exp": "Falso. Eles gritaram aos porteiros da cidade; os porteiros é que anunciaram o fato na casa do rei." },
  { "id": "Q147", "cap": 7, "tipo": "MS", "q": "Assinale o que o texto confirma sobre o capitão incrédulo (2 Rs 7:2,17–20):", "opts": ["O rei se apoiava no braço dele", "Ele zombou: 'Ainda que o Senhor fizesse janelas no céu...'", "Eliseu avisou: 'Verás com os teus olhos, mas dali não comerás'", "Ele conseguiu fugir e sobreviveu em Damasco"], "ans": [0, 1, 2], "ref": "2 Rs 7:2,17–20", "exp": "Ele morreu pisoteado pelo povo na porta de Samaria exatamente conforme o homem de Deus falara." },
  { "id": "Q148", "cap": 7, "tipo": "MS", "q": "Quais frases ou ideias constam em 2 Reis 7:9?", "opts": ["'Não fazemos bem'", "'Este dia é dia de boas novas, e nós nos calamos'", "'Se esperarmos até a luz da manhã, algum mal nos sobrevirá'", "'Vamos vender o ouro ao rei antes de contar ao povo'"], "ans": [0, 1, 2], "ref": "2 Rs 7:9", "exp": "Eles temeram culpa/castigo por reterem a boa notícia até a manhã e decidiram avisar a casa do rei imediatamente." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 8
  { "id": "Q149", "cap": 8, "tipo": "ME", "q": "Qual instrução Eliseu deu à sunamita antes da fome de sete anos?", "opts": ["'Vende teus campos aos filisteus'", "'Vem morar em Samaria no palácio'", "'Constrói mais dois quartos no terraço'", "'Levanta-te e vai com tua família, peregrina onde puderes'"], "ans": 3, "ref": "2 Rs 8:1", "exp": "Eliseu avisou que o Senhor chamaria uma fome sobre a terra por sete anos e mandou que peregrinasse onde pudesse." },
  { "id": "Q150", "cap": 8, "tipo": "ME", "q": "Além da casa e das terras, o que mais o rei ordenou devolver à sunamita?", "opts": ["Todas as rendas/frutos do campo desde o dia em que ela saiu até então", "Cinco cavalos de guerra", "Metade do tributo de Moabe", "As vestes de Naamã"], "ans": 0, "ref": "2 Rs 8:6", "exp": "O rei designou um oficial (eunuco) dizendo: 'Faze restituir tudo quanto era seu, e todas as rendas do campo'." },
  { "id": "Q151", "cap": 8, "tipo": "ME", "q": "Para qual cidade Eliseu viajou no episódio em que adoeceu Ben-Hadade?", "opts": ["Jericó", "Damasco", "Suném", "Megido"], "ans": 1, "ref": "2 Rs 8:7", "exp": "'E veio Eliseu a Damasco; e Ben-Hadade, rei da Síria, estava doente.'" },
  { "id": "Q152", "cap": 8, "tipo": "ME", "q": "Que pergunta Ben-Hadade mandou Hazael fazer a Eliseu?", "opts": ["'Onde está Geazi?'", "'Por que Israel não pagou tributo?'", "'Sararei desta doença?'", "'Venceremos Israel este ano?'"], "ans": 2, "ref": "2 Rs 8:8", "exp": "Ben-Hadade pediu: 'Toma presentes... e consulta por ele ao Senhor, dizendo: Sararei desta doença?'." },
  { "id": "Q153", "cap": 8, "tipo": "ME", "q": "Qual resposta enigmática Eliseu deu sobre a doença de Ben-Hadade?", "opts": ["'Ele morrerá em batalha no Jordão'", "'Ele viverá ainda mais quinze anos'", "'Nada sei sobre o rei da Síria'", "'Vai, dize-lhe que certamente sarará; porém o Senhor me mostrou que certamente morrerá'"], "ans": 3, "ref": "2 Rs 8:10", "exp": "A doença em si não era necessariamente fatal, mas o Senhor mostrou a Eliseu que o rei certamente morreria (pelas mãos de Hazael). (Nota textual: no hebraico há variante Qere/Ketiv entre 'lo' (לא, 'não sararás') e 'lo' (לו, 'dize-lhe: sararás'), mas ambos concordam que ele certamente morreria.)" },
  { "id": "Q154", "cap": 8, "tipo": "ME", "q": "Qual reação de humildade fingida ou surpresa Hazael teve ao ouvir as crueldades que praticaria?", "opts": ["'Pois que é teu servo, que é este cão, para fazer tão grande coisa?'", "'Eliseu está mentindo'", "'Eu nunca comandarei exércitos'", "'Jamais tocarei no rei Ben-Hadade!'"], "ans": 0, "ref": "2 Rs 8:13", "exp": "Usando a autodepreciação 'este cão', perguntou como faria tão grande coisa. Eliseu respondeu: 'O Senhor me mostrou que tu hás de ser rei da Síria'." },
  { "id": "Q155", "cap": 8, "tipo": "ME", "q": "Por que Deus não quis destruir Judá durante o reinado ímpio de Jeorão?", "opts": ["Porque Judá era forte demais", "Por amor a Davi, seu servo, conforme prometera dar-lhe sempre uma lâmpada", "Porque Edom protegeu Jerusalém", "Por amor a Josafá apenas"], "ans": 1, "ref": "2 Rs 8:19", "exp": "O texto destaca a aliança davídica: 'não quis destruir a Judá, por amor de Davi, seu servo'." },
  { "id": "Q156", "cap": 8, "tipo": "ME", "q": "Quais povos/cidades se rebelaram contra Judá no reinado de Jeorão de Judá?", "opts": ["Egito e Assíria", "Filisteus e Tiro", "Edom e Libna", "Moabe e Damasco"], "ans": 2, "ref": "2 Rs 8:20,22", "exp": "Edom se rebelou constituindo rei próprio; naquele mesmo tempo também Libna se rebelou contra o domínio de Judá." },
  { "id": "Q157", "cap": 8, "tipo": "ME", "q": "Qual era o nome da mãe de Acazias de Judá, filha (ou neta) de Onri, que o induziu ao mal?", "opts": ["Seraia", "Jezabel", "Maaca", "Atalia"], "ans": 3, "ref": "2 Rs 8:26–27", "exp": "Atalia, neta de Onri (filha de Acabe e Jezabel), casou-se com Jeorão de Judá e foi mãe de Acazias." },
  { "id": "Q158", "cap": 8, "tipo": "ME", "q": "Contra quem Jorão (de Israel) e Acazias (de Judá) lutaram em Ramote-Gileade?", "opts": ["Hazael, rei da Síria", "Salmaneser da Assíria", "Mesa de Moabe", "O rei de Edom"], "ans": 0, "ref": "2 Rs 8:28–29", "exp": "Os sírios feriram Jorão em Ramote-Gileade; ele voltou a Jezreel para curar-se, e Acazias desceu para visitá-lo." },
  { "id": "Q159", "cap": 8, "tipo": "VF", "q": "Em 2 Reis 8, Jeorão de Judá reinou oito anos em Jerusalém e andou nos caminhos de seu pai Josafá.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 8:17–18", "exp": "Falso. Ele reinou oito anos, mas andou no caminho dos reis de Israel, como fizera a casa de Acabe." },
  { "id": "Q160", "cap": 8, "tipo": "VF", "q": "Na terra dos filisteus, a sunamita conseguiu preservar suas terras sem precisar ir ao rei quando voltou.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 8:3", "exp": "Falso. Ao retornar após sete anos, ela precisou ir clamar ao rei pela sua casa e pelas suas terras." },
  { "id": "Q161", "cap": 8, "tipo": "MS", "q": "Assinale as afirmações corretas sobre Hazael em 2 Reis 8:", "opts": ["Foi enviado por Ben-Hadade com carga de 40 camelos", "Eliseu fitou o rosto dele até ficar envergonhado/perturbado e chorou", "Ouviu que queimaria fortalezas, mataria jovens à espada e despedaçaria crianças", "Recebeu a coroa diretamente das mãos de Eliseu"], "ans": [0, 1, 2], "ref": "2 Rs 8:9–15", "exp": "Eliseu não o coroou; Hazael tomou o trono sufocando Ben-Hadade no dia seguinte." },
  { "id": "Q162", "cap": 8, "tipo": "MS", "q": "Compare corretamente os homônimos presentes em 2 Reis 8:", "opts": ["Jorão de Israel era filho de Acabe", "Jeorão de Judá era filho de Josafá e esposo de Atalia", "Acazias de Judá foi a Jezreel visitar Jorão de Israel ferido", "Acazias de Judá era irmão de Jorão de Israel"], "ans": [0, 1, 2], "ref": "2 Rs 8:16–29", "exp": "Eles eram parentes por casamento (cunhado/tio), mas não irmãos de sangue — Jorão era filho de Acabe; Acazias era filho de Jeorão de Judá e Atalia." },

  // Expansão Vestibular (Q061–Q178) — 2 Reis 9
  { "id": "Q163", "cap": 9, "tipo": "ME", "q": "Que instrução de fuga imediata Eliseu deu ao jovem profeta após ungir Jeú?", "opts": ["'Entrega o frasco a Bidcar'", "'Abre a porta, e foge, e não te detenhas'", "'Pede uma carruagem de volta a Samaria'", "'Fica para o jantar dos capitães'"], "ans": 1, "ref": "2 Rs 9:3", "exp": "A missão era arriscada e urgente: derramar o azeite, proclamar a palavra e fugir sem demora." },
  { "id": "Q164", "cap": 9, "tipo": "ME", "q": "Em qual parte da casa o jovem profeta ungiu Jeú em Ramote-Gileade?", "opts": ["No pátio aberto", "No terraço", "Numa câmara interior (recôndito)", "Junto ao portão da cidade"], "ans": 2, "ref": "2 Rs 9:2,6", "exp": "Eliseu ordenou: 'faze-o entrar numa câmara interior' — longe dos outros capitães no pátio." },
  { "id": "Q165", "cap": 9, "tipo": "ME", "q": "Como os capitães descreveram o jovem profeta antes de saberem o teor da unção?", "opts": ["'O mensageiro de Judá'", "Um sábio de Damasco", "'O sumo sacerdote'", "'Esse louco'"], "ans": 3, "ref": "2 Rs 9:11", "exp": "Zombaram: 'Por que veio esse louco a ti?'. Quando Jeú revelou a unção, apressaram-se em tocar a trombeta e proclamá-lo rei (v. 13)." },
  { "id": "Q166", "cap": 9, "tipo": "ME", "q": "O que os capitães puseram sobre os degraus para proclamar Jeú rei?", "opts": ["Cada um a sua veste, sobre os degraus altos", "Folhas de palmeira", "As lanças de bronze", "Tapetes de Moabe"], "ans": 0, "ref": "2 Rs 9:13", "exp": "Tomaram suas vestes e as puseram sob ele, sobre os degraus, tocaram a trombeta e gritaram: 'Jeú reina!'." },
  { "id": "Q167", "cap": 9, "tipo": "ME", "q": "Qual medida Jeú impôs para que a notícia não vazasse até Jezreel?", "opts": ["Prendeu o jovem profeta", "Mandou ninguém sair da cidade (Ramote-Gileade)", "Subornou os mensageiros sírios", "Cortou a ponte do Jordão"], "ans": 1, "ref": "2 Rs 9:15", "exp": "Jeú avisou: 'Se isto é o vosso parecer, não deixeis escapar da cidade alguém que vá anunciá-lo em Jezreel'." },
  { "id": "Q168", "cap": 9, "tipo": "ME", "q": "Quantos cavaleiros Jorão enviou ao encontro da tropa de Jeú antes de sair pessoalmente?", "opts": ["Um cavaleiro", "Três cavaleiros", "Dois cavaleiros, um após o outro", "Cinco carros"], "ans": 2, "ref": "2 Rs 9:17–19", "exp": "Enviou primeiro um cavaleiro e depois um segundo; ambos ouviram 'Que tens tu com a paz? Passa para trás de mim!' e juntaram-se a Jeú." },
  { "id": "Q169", "cap": 9, "tipo": "ME", "q": "Que pergunta Jorão fez pessoalmente a Jeú ao encontrá-lo?", "opts": ["'Venceste Hazael?'", "'Trouxeste ouro de Ramote?'", "'Onde está o profeta Eliseu?'", "'Há paz, Jeú?'"], "ans": 3, "ref": "2 Rs 9:22", "exp": "Jeú respondeu: 'Que paz, enquanto há as prostituições de Jezabel, tua mãe, e as suas muitas feitiçarias?'." },
  { "id": "Q170", "cap": 9, "tipo": "ME", "q": "Qual capitão de Jeú recebeu ordem para lançar o corpo de Jorão no campo de Nabote?", "opts": ["Bidcar", "Hazael", "Geazi", "Josafá"], "ans": 0, "ref": "2 Rs 9:25", "exp": "Jeú lembrou a Bidcar, seu capitão, que outrora cavalgavam juntos atrás de Acabe quando o Senhor pronunciou aquela sentença contra ele." },
  { "id": "Q171", "cap": 9, "tipo": "ME", "q": "Por qual caminho Acazias de Judá tentou fugir após ver Jorão morrer?", "opts": ["Pelo caminho do mar até a Fenícia", "Pelo caminho da casa do jardim (ferido na subida de Gur, junto a Ibleão)", "Para o deserto de Moabe", "Direto para Damasco"], "ans": 1, "ref": "2 Rs 9:27", "exp": "Jeú mandou feri-lo também no carro, na subida de Gur perto de Ibleão; fugiu até Megido e ali morreu." },
  { "id": "Q172", "cap": 9, "tipo": "ME", "q": "A quem Jezabel comparou Jeú ao olhar pela janela de Jezreel?", "opts": ["A Mesa de Moabe", "A Elias", "A Zinri, que matara seu senhor", "A Jeroboão"], "ans": 2, "ref": "2 Rs 9:31", "exp": "Com ironia provocadora disse: 'Teve paz Zinri, que matou a seu senhor?' (cf. 1 Rs 16:9–18, rei por apenas sete dias)." },
  { "id": "Q173", "cap": 9, "tipo": "ME", "q": "O que Jeú estava fazendo antes de dar ordem para sepultar 'aquela maldita' por ser filha de rei?", "opts": ["Dormiu até a manhã seguinte", "Lavava seu carro no Jordão", "Escrevia cartas aos eunucos", "Entrou e comeu e bebeu"], "ans": 3, "ref": "2 Rs 9:34", "exp": "Após os cavalos a pisotearem, Jeú entrou, comeu e bebeu, e só depois ordenou sepultá-la por ser filha de rei." },
  { "id": "Q174", "cap": 9, "tipo": "VF", "q": "Na unção de Jeú, o jovem profeta também anunciou o extermínio da casa de Acabe para vingar o sangue dos profetas.", "opts": ["Verdadeiro", "Falso"], "ans": 0, "ref": "2 Rs 9:7", "exp": "Verdadeiro. 'Ferirás a casa de Acabe, teu senhor, para que eu vingue o sangue de meus servos, os profetas...'" },
  { "id": "Q175", "cap": 9, "tipo": "VF", "q": "Antes de olhar pela janela, Jezabel vestiu pano de saco em arrependimento diante de Jeú.", "opts": ["Verdadeiro", "Falso"], "ans": 1, "ref": "2 Rs 9:30", "exp": "Falso. Ela pintou os olhos (com estibio/antimônio), enfeitou a cabeça e olhou pela janela com postura desafiadora." },
  { "id": "Q176", "cap": 9, "tipo": "MS", "q": "Assinale os detalhes exatos sobre a morte de Jezabel (2 Rs 9:30–37):", "opts": ["Dois ou três eunucos olharam da janela e a lançaram abaixo", "O sangue dela salpicou a parede e os cavalos", "Jeú pisoteou o corpo passando por cima com os cavalos", "O corpo inteiro foi levado para Samaria para sepultamento"], "ans": [0, 1, 2], "ref": "2 Rs 9:30–37", "exp": "Quando foram sepultá-la, restavam apenas o crânio, os pés e as palmas das mãos; seu cadáver seria como esterco no campo de Jezreel." },
  { "id": "Q177", "cap": 9, "tipo": "MS", "q": "Quais fatos ocorreram no encontro entre Jeú e os reis Jorão e Acazias (2 Rs 9:21–28)?", "opts": ["Jorão e Acazias saíram cada um no seu carro", "A flecha de Jeú entrou entre os braços de Jorão e saiu-lhe pelo coração", "Os servos de Acazias o levaram em carro para Jerusalém e o sepultaram com seus pais na cidade de Davi", "Jorão fugiu vivo para Ramote-Gileade"], "ans": [0, 1, 2], "ref": "2 Rs 9:21–28", "exp": "Jorão morreu imediatamente no próprio carro (v. 24) e teve o corpo lançado no campo de Nabote." },
  { "id": "Q178", "cap": 9, "tipo": "MS", "q": "Quem aparece corretamente associado à família ou título de Jeú em 2 Reis 9?", "opts": ["Filho de Josafá", "Neto de Ninsi (chamado 'filho de Ninsi' no v. 20)", "Apoio de Bidcar como seu capitão", "Irmão de Acazias de Judá"], "ans": [0, 1, 2], "ref": "2 Rs 9:2,14,20,25", "exp": "Jeú não era irmão de Acazias de Judá; era comandante do exército de Israel (filho de Josafá, filho de Ninsi)." }
];

const SHORT_ANSWERS = [
  { "id": "S01", "cap": 2, "q": "De qual cidade Elias e Eliseu partiram antes de ir a Betel?", "answers": ["gilgal"], "hint": "Começa com G", "ref": "2 Rs 2:1" },
  { "id": "S02", "cap": 2, "q": "Quantos filhos dos profetas viram de longe junto ao Jordão?", "answers": ["50", "cinquenta"], "hint": "Número exato", "ref": "2 Rs 2:7" },
  { "id": "S03", "cap": 2, "q": "O que Eliseu lançou na fonte de Jericó para sarar as águas?", "answers": ["sal"], "hint": "Numa tigela nova", "ref": "2 Rs 2:20–21" },
  { "id": "S04", "cap": 2, "q": "Quantos rapazes foram despedaçados pelas ursas em Betel?", "answers": ["42", "quarenta e dois"], "hint": "Número exato", "ref": "2 Rs 2:24" },
  { "id": "S05", "cap": 3, "q": "Quem Eliseu pediu antes de profetizar na campanha contra Moabe?", "answers": ["tangedor", "um tangedor", "musico", "músico"], "hint": "Instrumentista", "ref": "2 Rs 3:15" },
  { "id": "S06", "cap": 3, "q": "Qual era o nome do rei de Moabe que se rebelou?", "answers": ["mesa"], "hint": "4 letras", "ref": "2 Rs 3:4" },
  { "id": "S07", "cap": 4, "q": "O que a viúva ainda tinha numa botija em casa?", "answers": ["azeite", "oleo", "óleo"], "hint": "Multiplicado nas vasilhas", "ref": "2 Rs 4:2" },
  { "id": "S08", "cap": 4, "q": "Quantas vezes o menino de Suném espirrou ao reviver?", "answers": ["7", "sete"], "hint": "Número entre 1 e 10", "ref": "2 Rs 4:35" },
  { "id": "S09", "cap": 4, "q": "O que Eliseu lançou na panela em Gilgal para tirar o veneno?", "answers": ["farinha"], "hint": "Ingrediente de pão", "ref": "2 Rs 4:41" },
  { "id": "S10", "cap": 4, "q": "Quantos pães de cevada alimentaram 100 homens?", "answers": ["20", "vinte"], "hint": "Número exato", "ref": "2 Rs 4:42" },
  { "id": "S11", "cap": 5, "q": "Quantas vezes Naamã teve que mergulhar no Rio Jordão?", "answers": ["7", "sete"], "hint": "Ordem de Eliseu", "ref": "2 Rs 5:10" },
  { "id": "S12", "cap": 5, "q": "Qual era o nome do servo ganancioso de Eliseu?", "answers": ["geazi"], "hint": "Começa com G", "ref": "2 Rs 5:20" },
  { "id": "S13", "cap": 6, "q": "Em qual cidade os cavalos e carros de fogo cercaram Eliseu?", "answers": ["dota", "dotã"], "hint": "4 letras", "ref": "2 Rs 6:13" },
  { "id": "S14", "cap": 6, "q": "Quantas peças de prata custava uma cabeça de jumento no cerco?", "answers": ["80", "oitenta"], "hint": "Dezena exata", "ref": "2 Rs 6:25" },
  { "id": "S15", "cap": 7, "q": "Quantos leprosos estavam à entrada da porta de Samaria?", "answers": ["4", "quatro"], "hint": "Número menor que 10", "ref": "2 Rs 7:3" },
  { "id": "S16", "cap": 7, "q": "Por quantos siclos se venderia 1 medida de farinha fina no dia seguinte?", "answers": ["1", "um", "1 siclo", "um siclo"], "hint": "Número mínimo", "ref": "2 Rs 7:1" },
  { "id": "S17", "cap": 8, "q": "Por quantos anos durou a fome anunciada à sunamita?", "answers": ["7", "sete"], "hint": "Mesmo nº dos mergulhos", "ref": "2 Rs 8:1" },
  { "id": "S18", "cap": 8, "q": "Quantos camelos carregados Hazael levou a Eliseu?", "answers": ["40", "quarenta"], "hint": "Dezena exata", "ref": "2 Rs 8:9" },
  { "id": "S19", "cap": 9, "q": "Qual cidade foi o local da unção secreta de Jeú?", "answers": ["ramote-gileade", "ramote gileade", "ramote"], "hint": "Transjordânia", "ref": "2 Rs 9:1" },
  { "id": "S20", "cap": 9, "q": "Em qual propriedade agrícola Jorão foi morto por Jeú?", "answers": ["campo de nabote", "nabote", "vinha de nabote"], "hint": "Lembra 1 Rs 21", "ref": "2 Rs 9:25–26" },
  { "id": "S21", "cap": 2, "q": "Por meio de qual fenômeno Elias subiu ao céu?", "answers": ["redemoinho", "um redemoinho"], "hint": "Não foi carro de fogo", "ref": "2 Rs 2:11" },
  { "id": "S22", "cap": 3, "q": "Por quantos dias os três reis marcharam sem água no deserto?", "answers": ["7", "sete", "7 dias", "sete dias"], "hint": "Entre 1 e 10", "ref": "2 Rs 3:9" },
  { "id": "S23", "cap": 3, "q": "Qual cidade fortificada de Moabe resistiu enquanto destruíam o restante?", "answers": ["quir-hareset", "quir haresete", "quir-haresete"], "hint": "Começa com Q", "ref": "2 Rs 3:25" },
  { "id": "S24", "cap": 3, "q": "Quantos homens de espada Mesa reuniu para romper até Edom?", "answers": ["700", "setecentos"], "hint": "Centena exata", "ref": "2 Rs 3:26" },
  { "id": "S25", "cap": 4, "q": "De qual povoado veio o homem com 20 pães de cevada?", "answers": ["baal-salisa", "baal salisa"], "hint": "Começa com B", "ref": "2 Rs 4:42" },
  { "id": "S26", "cap": 5, "q": "Qual ídolo era adorado no templo onde Naamã amparava o rei da Síria?", "answers": ["rimom"], "hint": "5 letras", "ref": "2 Rs 5:18" },
  { "id": "S27", "cap": 5, "q": "Quantos talentos de prata Naamã insistiu em dar a Geazi?", "answers": ["2", "dois", "2 talentos", "dois talentos"], "hint": "O dobro do que Geazi pediu", "ref": "2 Rs 5:23" },
  { "id": "S28", "cap": 5, "q": "Quais os dois rios de Damasco citados por Naamã (use 'e')?", "answers": ["abana e farpar", "farpar e abana", "abana/farpar"], "hint": "A... e F...", "ref": "2 Rs 5:12" },
  { "id": "S29", "cap": 6, "q": "O que Eliseu lançou no Jordão para o machado flutuar?", "answers": ["pau", "um pau", "madeira", "pedaco de madeira", "pedaço de madeira"], "hint": "Cortado ali perto", "ref": "2 Rs 6:6" },
  { "id": "S30", "cap": 6, "q": "Quantas peças de prata custava 1/4 de cab de esterco de pombas?", "answers": ["5", "cinco"], "hint": "Menor que 10", "ref": "2 Rs 6:25" },
  { "id": "S31", "cap": 6, "q": "Qual rei da Síria sitiou Samaria em 2 Reis 6:24?", "answers": ["ben-hadade", "ben hadade", "ben-hadade ii", "ben hadade ii"], "hint": "Começa com B", "ref": "2 Rs 6:24" },
  { "id": "S32", "cap": 7, "q": "Quantos cavalos restavam em Samaria segundo um servo?", "answers": ["5", "cinco"], "hint": "Menor que 10", "ref": "2 Rs 7:13" },
  { "id": "S33", "cap": 7, "q": "Quantos carros com cavalos saíram para verificar o rastro sírio?", "answers": ["2", "dois", "dois carros", "2 carros"], "hint": "Menor que 5", "ref": "2 Rs 7:14" },
  { "id": "S34", "cap": 7, "q": "Até qual rio os espias encontraram vestes e armas abandonadas?", "answers": ["jordao", "jordão", "rio jordao", "rio jordão"], "hint": "Rio principal de Israel", "ref": "2 Rs 7:15" },
  { "id": "S35", "cap": 8, "q": "Para qual terra a sunamita foi nos 7 anos de fome?", "answers": ["filisteus", "terra dos filisteus", "filistia"], "hint": "Não foi o Egito", "ref": "2 Rs 8:2" },
  { "id": "S36", "cap": 8, "q": "Quem matou Ben-Hadade com um cobertor molhado?", "answers": ["hazael"], "hint": "Começa com H", "ref": "2 Rs 8:15" },
  { "id": "S37", "cap": 8, "q": "Com quem Jeorão de Judá se casou (filha de Acabe)?", "answers": ["atalia"], "hint": "Começa com A", "ref": "2 Rs 8:18,26" },
  { "id": "S38", "cap": 9, "q": "Qual capitão de Jeú lançou o corpo de Jorão no campo de Nabote?", "answers": ["bidcar"], "hint": "Começa com B", "ref": "2 Rs 9:25" },
  { "id": "S39", "cap": 9, "q": "Em qual cidade morreu Acazias, rei de Judá?", "answers": ["megido"], "hint": "Começa com M", "ref": "2 Rs 9:27" },
  { "id": "S40", "cap": 9, "q": "A qual rei assassino Jezabel comparou Jeú na janela?", "answers": ["zinri", "zimri"], "hint": "Reinou 7 dias (1 Rs 16)", "ref": "2 Rs 9:31" }
];

const FAST_CARDS = [
  { "id": "C01", "cap": 2, "front": "Ordem das cidades antes do Jordão?", "back": "Gilgal → Betel → Jericó → Rio Jordão (2 Rs 2:1–6).", "ref": "2 Rs 2:1–6" },
  { "id": "C02", "cap": 2, "front": "Como Elias subiu ao céu?", "back": "Num redemoinho, após carro e cavalos de fogo os separarem (2 Rs 2:11).", "ref": "2 Rs 2:11" },
  { "id": "C03", "cap": 2, "front": "Quantos rapazes em Betel e dias buscando Elias?", "back": "42 rapazes em Betel (v. 24) e 3 dias buscando Elias (v. 17).", "ref": "2 Rs 2:17,24" },
  { "id": "C04", "cap": 2, "front": "O que significa 'porção dobrada'?", "back": "Alusão ao direito do primogênito (Dt 21:17) — herdeiro legítimo do ministério.", "ref": "Dt 21:17" },
  { "id": "C05", "cap": 3, "front": "Quem eram os 3 reis aliados contra Moabe?", "back": "Jorão (Israel), Josafá (Judá) e o rei de Edom (2 Rs 3:6–9).", "ref": "2 Rs 3:6–9" },
  { "id": "C06", "cap": 3, "front": "Qual era o tributo anual de Mesa?", "back": "100 mil cordeiros e 100 mil carneiros com a lã (2 Rs 3:4).", "ref": "2 Rs 3:4" },
  { "id": "C07", "cap": 3, "front": "Como Eliseu era apresentado a Josafá?", "back": "'Aquele que deitava água sobre as mãos de Elias' (2 Rs 3:11).", "ref": "2 Rs 3:11" },
  { "id": "C08", "cap": 4, "front": "Quatro móveis do quarto da sunamita?", "back": "Cama, mesa, cadeira e candeeiro (2 Rs 4:10).", "ref": "2 Rs 4:10" },
  { "id": "C09", "cap": 4, "front": "Sal × Farinha: onde cada um foi usado?", "back": "Sal: águas de Jericó (2 Rs 2:21). Farinha: caldo envenenado em Gilgal (2 Rs 4:41).", "ref": "2 Rs 2:21; 4:41" },
  { "id": "C10", "cap": 4, "front": "De onde vieram os 20 pães de cevada?", "back": "De Baal-Salisa — alimentaram 100 homens e ainda sobrou (2 Rs 4:42–44).", "ref": "2 Rs 4:42–44" },
  { "id": "C11", "cap": 4, "front": "O que aconteceu ao pôr o bordão no menino?", "back": "Nada. Geazi falhou; Eliseu orou e o menino espirrou 7 vezes (2 Rs 4:31–35).", "ref": "2 Rs 4:31–35" },
  { "id": "C12", "cap": 5, "front": "Rios de Damasco citados por Naamã?", "back": "Abana e Farpar (2 Rs 5:12).", "ref": "2 Rs 5:12" },
  { "id": "C13", "cap": 5, "front": "O que Naamã pediu para levar de Israel?", "back": "A carga de duas mulas de terra (2 Rs 5:17).", "ref": "2 Rs 5:17" },
  { "id": "C14", "cap": 5, "front": "Pegadinha de Geazi: pediu × recebeu?", "back": "Pediu 1 talento e 2 vestes; recebeu 2 talentos (em 2 sacolas) e 2 vestes (2 Rs 5:22–23).", "ref": "2 Rs 5:22–23" },
  { "id": "C15", "cap": 6, "front": "O que fez o ferro do machado flutuar?", "back": "Eliseu cortou e lançou um pedaço de madeira (pau) no Jordão (2 Rs 6:6).", "ref": "2 Rs 6:6" },
  { "id": "C16", "cap": 6, "front": "Que destino tiveram os sírios cegos em Samaria?", "back": "Receberam pão e água num banquete e voltaram em paz (2 Rs 6:22–23).", "ref": "2 Rs 6:22–23" },
  { "id": "C17", "cap": 6, "front": "Preços da fome no cerco de Samaria?", "back": "Cabeça de jumento: 80 peças de prata. Um quarto de cab de esterco de pombas: 5 peças de prata (6:25).", "ref": "2 Rs 6:25" },
  { "id": "C18", "cap": 7, "front": "Preços profetizados em 2 Rs 7:1?", "back": "1 medida de farinha fina = 1 siclo; 2 medidas de cevada = 1 siclo.", "ref": "2 Rs 7:1" },
  { "id": "C19", "cap": 7, "front": "Como o capitão incrédulo morreu?", "back": "Pisoteado pelo povo à porta de Samaria (2 Rs 7:17,20).", "ref": "2 Rs 7:17,20" },
  { "id": "C20", "cap": 8, "front": "Para onde foi a sunamita nos 7 anos de fome?", "back": "Terra dos filisteus (2 Rs 8:2).", "ref": "2 Rs 8:2" },
  { "id": "C21", "cap": 8, "front": "Quantos camelos e como morreu Ben-Hadade?", "back": "40 camelos (8:9); sufocado por Hazael com cobertor molhado (8:15).", "ref": "2 Rs 8:9,15" },
  { "id": "C22", "cap": 9, "front": "Quem ungiu Jeú e em qual cidade?", "back": "Um dos filhos dos profetas, em Ramote-Gileade (2 Rs 9:1–6).", "ref": "2 Rs 9:1–6" },
  { "id": "C23", "cap": 9, "front": "Onde morreram Jorão e Acazias?", "back": "Jorão no campo de Nabote (Jezreel); Acazias em Megido (2 Rs 9:25–27).", "ref": "2 Rs 9:25–27" },
  { "id": "C24", "cap": 9, "front": "O que sobrou do corpo de Jezabel?", "back": "Apenas crânio, pés e palmas das mãos (2 Rs 9:35).", "ref": "2 Rs 9:35" },
  { "id": "C25", "cap": 2, "front": "O que Eliseu exclamou ao ver Elias subir × ao ferir o Jordão?", "back": "Subida: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!' (v. 12). Jordão: 'Onde está o Senhor, Deus de Elias?' (v. 14).", "ref": "2 Rs 2:12,14" },
  { "id": "C26", "cap": 2, "front": "Qual foi o trajeto de Eliseu após Betel (2 Rs 2:25)?", "back": "De Betel foi para o Monte Carmelo e dali voltou para Samaria.", "ref": "2 Rs 2:25" },
  { "id": "C27", "cap": 3, "front": "Jorão tirou a coluna de Baal?", "back": "Sim (2 Rs 3:2), mas continuou nos pecados de Jeroboão, filho de Nebate (v. 3).", "ref": "2 Rs 3:2–3" },
  { "id": "C28", "cap": 3, "front": "Cidade moabita que ficou de pé e nº de homens de Mesa?", "back": "Quir-Haresete (v. 25) e 700 homens de espada que tentaram romper até Edom (v. 26).", "ref": "2 Rs 3:25–26" },
  { "id": "C29", "cap": 3, "front": "Qual foi a ordem de Eliseu no vale antes de chover?", "back": "'Fazei neste vale muitas covas' (gevim gevim), pois não veriam vento nem chuva (3:16–17).", "ref": "2 Rs 3:16–17" },
  { "id": "C30", "cap": 4, "front": "O que a viúva fez quando acabou o espaço das vasilhas?", "back": "O azeite parou; Eliseu mandou vender, pagar a dívida e viver do restante (4:6–7).", "ref": "2 Rs 4:6–7" },
  { "id": "C31", "cap": 4, "front": "Por que o marido da sunamita estranhou a ida ao profeta?", "back": "Porque não era lua nova nem sábado (4:23). Ela respondeu apenas 'Tudo vai bem' (shalom).", "ref": "2 Rs 4:23" },
  { "id": "C32", "cap": 5, "front": "Presentes trazidos originalmente pelo rei da Síria?", "back": "10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes (2 Rs 5:5).", "ref": "2 Rs 5:5" },
  { "id": "C33", "cap": 5, "front": "Ídolo e casa onde Naamã pediu perdão antecipado?", "back": "Templo de Rimom, em Damasco, onde precisaria apoiar o rei (2 Rs 5:18).", "ref": "2 Rs 5:18" },
  { "id": "C34", "cap": 5, "front": "Contraste da pele: Naamã × Geazi?", "back": "Naamã: como carne de menino (5:14). Geazi: branco como a neve, leproso (5:27).", "ref": "2 Rs 5:14,27" },
  { "id": "C35", "cap": 6, "front": "Qual palavra hebraica descreve a cegueira dos sírios em Dotã?", "back": "Sanwerim (סַנְוֵרִים) — ofuscamento momentâneo, usada só em Gn 19:11 e 2 Rs 6:18.", "ref": "2 Rs 6:18" },
  { "id": "C36", "cap": 6, "front": "Qual detalhe secreto do rei de Israel o povo viu no muro?", "back": "Ele rasgou as vestes e trazia pano de saco por dentro, sobre a carne (2 Rs 6:30).", "ref": "2 Rs 6:30" },
  { "id": "C37", "cap": 6, "front": "O que Eliseu mandou os anciãos fazerem ante o mensageiro?", "back": "Fechar a porta e segurá-la firmemente (2 Rs 6:32).", "ref": "2 Rs 6:32" },
  { "id": "C38", "cap": 7, "front": "Que povos os sírios acharam que Israel contratara?", "back": "Reis dos heteus e dos egípcios (2 Rs 7:6).", "ref": "2 Rs 7:6" },
  { "id": "C39", "cap": 7, "front": "Cavalos restantes × carros enviados para espiar?", "back": "5 cavalos restantes citados pelo servo (v. 13); 2 carros enviados até o Jordão (vv. 14–15).", "ref": "2 Rs 7:13–15" },
  { "id": "C40", "cap": 7, "front": "Expressão marcante dos leprosos ao se arrependerem?", "back": "'Este dia é dia de boas novas (yom besorah), e nós nos calamos' (2 Rs 7:9).", "ref": "2 Rs 7:9" },
  { "id": "C41", "cap": 7, "front": "Horário em que os leprosos foram ao arraial sírio?", "back": "Ao crepúsculo / pôr do sol (2 Rs 7:5).", "ref": "2 Rs 7:5" },
  { "id": "C42", "cap": 8, "front": "Quem relatava ao rei quando a sunamita pediu suas terras?", "back": "Geazi, exatamente contando a ressurreição do menino (2 Rs 8:4–5).", "ref": "2 Rs 8:4–5" },
  { "id": "C43", "cap": 8, "front": "Homônimos perigosos de 2 Rs 8?", "back": "Jorão de Israel (filho de Acabe) × Jeorão de Judá (filho de Josafá, casado com Atalia).", "ref": "2 Rs 8:16–29" },
  { "id": "C44", "cap": 8, "front": "Por que Deus não destruiu Judá sob Jeorão?", "back": "Por amor a Davi, seu servo, prometendo conservar-lhe uma lâmpada (2 Rs 8:19).", "ref": "2 Rs 8:19" },
  { "id": "C45", "cap": 8, "front": "Povos que se rebelaram contra Jeorão de Judá?", "back": "Edom e Libna (2 Rs 8:20,22).", "ref": "2 Rs 8:20,22" },
  { "id": "C46", "cap": 9, "front": "Linhagem completa de Jeú?", "back": "Filho de Josafá, neto de Ninsi (chamado 'filho de Ninsi' no v. 20).", "ref": "2 Rs 9:2,14,20" },
  { "id": "C47", "cap": 9, "front": "Capitão de Jeú que jogou Jorão no campo de Nabote?", "back": "Bidcar (2 Rs 9:25).", "ref": "2 Rs 9:25" },
  { "id": "C48", "cap": 9, "front": "Rei assassino citado por Jezabel na janela?", "back": "Zinri — que matou seu senhor e reinou apenas 7 dias (2 Rs 9:31; 1 Rs 16:15).", "ref": "2 Rs 9:31" }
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
  ],
  [
    ["Redemoinho", "2 Reis 2"],
    ["Quir-Haresete", "2 Reis 3"],
    ["Baal-Salisa", "2 Reis 4"],
    ["Templo de Rimom", "2 Reis 5"],
    ["Heteus e egípcios", "2 Reis 7"],
    ["Bidcar", "2 Reis 9"]
  ],
  [
    ["3 dias buscando Elias", "2 Reis 2"],
    ["Primogênito no muro", "2 Reis 3"],
    ["Cama, mesa, cadeira", "2 Reis 4"],
    ["Pano de saco oculto", "2 Reis 6"],
    ["Choro diante de Hazael", "2 Reis 8"],
    ["Guiar loucamente", "2 Reis 9"]
  ],
  [
    ["Deitava água nas mãos", "2 Reis 3"],
    ["Bordão sem efeito", "2 Reis 4"],
    ["Menina israelita cativa", "2 Reis 5"],
    ["Esterco de pombas (5)", "2 Reis 6"],
    ["5 cavalos restantes", "2 Reis 7"],
    ["Atalia e Edom/Libna", "2 Reis 8"]
  ]
];

// Integração opcional com js/data.js (não sobrescreve globais nem quebra sem ele)
if (typeof window !== "undefined") {
  window.ARENA_QUESTOES_META = {
    version: "8.2",
    chapters: CHAPTERS.length,
    questions: QUESTIONS.length,
    shortAnswers: SHORT_ANSWERS.length,
    fastCards: FAST_CARDS.length,
    pairSets: PAIR_SETS.length,
    keyNumbers: KEY_NUMBERS.length,
    types: {
      ME: QUESTIONS.filter((q) => q.tipo === "ME").length,
      VF: QUESTIONS.filter((q) => q.tipo === "VF").length,
      MS: QUESTIONS.filter((q) => q.tipo === "MS").length
    }
  };

  if (window.ARENA_DATA && typeof window.ARENA_DATA.registerModule === "function") {
    window.ARENA_DATA.registerModule("questoes", {
      CHAPTERS,
      KEY_NUMBERS,
      SCHEDULE,
      QUESTIONS,
      SHORT_ANSWERS,
      FAST_CARDS,
      PAIR_SETS
    });
  }
}

