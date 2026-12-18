/* =====================================================================
   Arena Eliseu v7.0 — Banco Editorial Bíblico & Histórico
   Princípio editorial rigoroso:
   Cada registro separa claramente:
   - textoBiblico (o que o texto de 1–2 Reis efetivamente narra)
   - contextoHistorico (cenário político, geográfico e arqueológico)
   - interpretacaoTeologica (leitura reflexiva/comparativa, sem inventar fatos)
   ===================================================================== */

window.ArenaData = {
  CONTEXTO_HISTORICO: [
    {
      id: "ctx-reinos",
      titulo: "Reino Dividido: Israel (Norte) e Judá (Sul)",
      periodo: "c. 852–797 a.C. (datas aproximadas)",
      tag: "Contexto histórico",
      resumo: "O ministério de Eliseu se desenrola sobretudo no Reino do Norte (Israel), cuja capital era Samaria, atravessando os reinados de Jorão (Jeorão), Jeú, Jeoacaz e Joás (também chamado Jeoás), enquanto em Judá governavam Josafá, Jeorão, Acazias, Atalia e Joás.",
      detalhes: "Após a morte de Salomão (c. 931 a.C.), as tribos se dividiram. O Norte, sob Jeroboão I, instalou bezerros de ouro em Betel e Dã para desviar o culto de Jerusalém (1 Rs 12:26–33). Na geração de Elias e Eliseu, a dinastia de Onri/Acabe intensificou o sincretismo ao promover o culto fenício a Baal e Aserá em Samaria.",
      refs: ["1 Rs 16:29–33", "2 Rs 3:1–3", "2 Rs 9:14–16"]
    },
    {
      id: "ctx-politica",
      titulo: "Arã-Damasco, Moabe e o Império Neoassírio",
      periodo: "Século IX a.C.",
      tag: "Contexto histórico / arqueologia",
      resumo: "No plano internacional, Israel enfrentava pressões constantes da Síria (Arã-Damasco, com Ben-Hadade II e Hazael), revoltas tributárias de Moabe (rei Mesa) e a ascensão distante da Assíria (Salmaneser III).",
      detalhes: "Fora do texto bíblico, dois monumentos arqueológicos famosos iluminam essa época: a Estela de Mesa (descoberta em 1868 em Dibom, Jordânia), na qual o rei moabita narra sua revolta contra a casa de Onri em perspectiva própria, e o Obelisco Negro de Salmaneser III (c. 841 a.C.), que registra o tributo pago por Jeú. Essas fontes ajudam a situar o período, embora expressem a propaganda política de seus respectivos reis.",
      refs: ["2 Rs 3:4–5", "2 Rs 8:7–15", "2 Rs 9:1–13"]
    },
    {
      id: "ctx-profetas",
      titulo: "Os 'Filhos dos Profetas' e o Papel de Eliseu",
      periodo: "Gilgal, Betel, Jericó e Jordão",
      tag: "Contexto cultural",
      resumo: "Diferentemente de Elias — frequentemente solitário e itinerante no deserto —, Eliseu atuou muito próximo das comunidades de discípulos proféticos (b'nei ha-nevi'im), de famílias comuns e até de conselheiros e reis.",
      detalhes: "A expressão 'filhos dos profetas' (heb. בְּנֵי הַנְּבִיאִים) não indica filiação biológica, mas uma guilda ou escola de discípulos que viviam em comunidade, estudavam a palavra do Senhor e serviam sob a orientação de um profeta mestre (2 Rs 2:3–5; 4:38; 6:1–7). Eliseu é chamado de 'pai' por discípulos e pelo rei Joás (2 Rs 2:12; 13:14).",
      refs: ["2 Rs 2:3–7", "2 Rs 4:38–44", "2 Rs 6:1–7"]
    },
    {
      id: "ctx-chamado",
      titulo: "O Chamado Profético em Abel-Meolá",
      periodo: "Antes de 2 Reis 2",
      tag: "Texto bíblico",
      resumo: "Eliseu, filho de Safate, era natural de Abel-Meolá, no vale do Jordão. Quando Elias lançou sua capa sobre ele, Eliseu lavrava com doze juntas de bois — sinal de uma família com recursos significativos.",
      detalhes: "Ao sacrificar a junta de bois e queimar os aparelhos do arado para oferecer um banquete de despedida (1 Rs 19:21), Eliseu rompeu de forma definitiva com sua vida anterior. Em 2 Rs 3:11, ele já é reconhecido como 'aquele que deitava água sobre as mãos de Elias' — expressão que descreve serviço fiel e discipulado cotidiano antes de assumir a liderança profética.",
      refs: ["1 Rs 19:16–21", "2 Rs 3:11"]
    }
  ],

  LINHA_DO_TEMPO: [
    {
      id: "tl-01",
      ordem: 1,
      fase: "Preparação",
      periodo: "Reinado de Acabe",
      inScope: false,
      ref: "1 Rs 19:16–21",
      local: "Abel-Meolá",
      titulo: "Chamado de Eliseu pelo manto de Elias",
      resumo: "Enquanto lavrava com doze juntas de bois, Eliseu recebe a capa de Elias, sacrifica os bois, queima o arado e passa a servi-lo.",
      nota: "Contexto anterior essencial para compreender o pedido de sucessão em 2 Reis 2."
    },
    {
      id: "tl-02",
      ordem: 2,
      fase: "Sucessão",
      periodo: "Início de 2 Rs 2",
      inScope: true,
      ref: "2 Rs 2:1–8",
      local: "Gilgal → Betel → Jericó → Jordão",
      titulo: "Última caminhada com Elias e travessia do Jordão",
      resumo: "Eliseu recusa deixar Elias três vezes. Diante de cinquenta filhos dos profetas, Elias fere o Jordão com sua capa e ambos passam em seco.",
      nota: "A expressão 'Gilgal' aqui é geralmente situada por estudiosos nas montanhas perto de Betel (não a Gilgal junto a Jericó)."
    },
    {
      id: "tl-03",
      ordem: 3,
      fase: "Sucessão",
      periodo: "2 Reis 2",
      inScope: true,
      ref: "2 Rs 2:9–18",
      local: "Margem oriental do Jordão",
      titulo: "Porção dobrada, ascensão de Elias e busca de 3 dias",
      resumo: "Eliseu pede 'porção dobrada' (direito de primogênito espiritual). Elias sobe em redemoinho com carruagem e cavalos de fogo. Eliseu rasga o próprio manto, recolhe a capa de Elias e reabre o Jordão. Cinquenta homens buscam Elias por 3 dias sem êxito.",
      nota: "A herança 'porção dobrada' (heb. pi shnayim) ecoa Dt 21:17."
    },
    {
      id: "tl-04",
      ordem: 4,
      fase: "Início do Ministério",
      periodo: "2 Reis 2",
      inScope: true,
      ref: "2 Rs 2:19–22",
      local: "Jericó",
      titulo: "Saneamento das águas más com sal",
      resumo: "Os homens de Jericó relatam águas más e terra estéril. Eliseu pede uma tigela nova com sal, lança-o na fonte e anuncia cura definitiva.",
      nota: "Jericó carregava a maldição de Josué 6:26 desde sua reconstrução."
    },
    {
      id: "tl-05",
      ordem: 5,
      fase: "Início do Ministério",
      periodo: "2 Reis 2",
      inScope: true,
      ref: "2 Rs 2:23–25",
      local: "Betel",
      titulo: "Zombaria dos 42 rapazes em Betel",
      resumo: "Jovens saem da cidade zombando ('Sobe, calvo!'). Eliseu os amaldiçoa em nome do Senhor; duas ursas saem do bosque e despedaçam 42 deles.",
      nota: "O episódio ocorre em Betel, centro do culto idólatra do bezerro de ouro."
    },
    {
      id: "tl-06",
      ordem: 6,
      fase: "Campanhas e Reis",
      periodo: "Reinado de Jorão",
      inScope: true,
      ref: "2 Rs 3:1–27",
      local: "Deserto de Edom / Moabe",
      titulo: "Aliança dos três reis contra Moabe e águas no vale",
      resumo: "Jorão (Israel), Josafá (Judá) e o rei de Edom ficam sem água após 7 dias. Eliseu pede um tangedor, ordena cavar covas; águas enchem o vale sem chuva e parecem sangue aos moabitas. Mesa sacrifica o primogênito no muro.",
      nota: "A revolta de Mesa dialoga historicamente com a Estela de Mesa."
    },
    {
      id: "tl-07",
      ordem: 7,
      fase: "Sinais de Provisão",
      periodo: "2 Reis 4",
      inScope: true,
      ref: "2 Rs 4:1–7",
      local: "Israel (local não nomeado)",
      titulo: "Multiplicação do azeite da viúva",
      resumo: "Uma viúva de um filho dos profetas, ameaçada de perder os dois filhos para o credor, enche vasilhas emprestadas a partir de uma única botija de azeite.",
      nota: "O azeite cessa somente quando não há mais vasilhas vazias."
    },
    {
      id: "tl-08",
      ordem: 8,
      fase: "Sinais de Vida",
      periodo: "2 Reis 4",
      inScope: true,
      ref: "2 Rs 4:8–37",
      local: "Suném ↔ Monte Carmelo",
      titulo: "Hospitalidade da sunamita e ressurreição do menino",
      resumo: "Uma mulher notável prepara um quarto no terraço. Eliseu promete um filho; anos depois, o menino morre. Após a falha do bordão com Geazi, Eliseu ora e se deita sobre o menino; ele espirra 7 vezes e revive.",
      nota: "O texto destaca a fé perseverante da mãe ('Tudo vai bem')."
    },
    {
      id: "tl-09",
      ordem: 9,
      fase: "Sinais de Provisão",
      periodo: "Fome na terra",
      inScope: true,
      ref: "2 Rs 4:38–44",
      local: "Gilgal",
      titulo: "Caldo purificado e 20 pães para 100 homens",
      resumo: "Em meio à fome, farinha neutraliza coloquíntidas tóxicas na panela. Depois, 20 pães de cevada trazidos de Baal-Salisa alimentam 100 homens e ainda sobra.",
      nota: "Antecipação clássica das multiplicações de pães no Novo Testamento."
    },
    {
      id: "tl-10",
      ordem: 10,
      fase: "Alcance Internacional",
      periodo: "2 Reis 5",
      inScope: true,
      ref: "2 Rs 5:1–27",
      local: "Damasco → Samaria → Rio Jordão",
      titulo: "Cura de Naamã e sentença sobre Geazi",
      resumo: "Orientado por uma menina israelita cativa, o general sírio Naamã mergulha 7 vezes no Jordão e é curado da lepra. Eliseu recusa presentes; Geazi mente, toma 2 talentos e 2 vestes e herda a lepra para si e sua descendência.",
      nota: "Naamã leva carga de duas mulas de terra israelita para adorar ao Senhor."
    },
    {
      id: "tl-11",
      ordem: 11,
      fase: "Proteção e Guerra",
      periodo: "2 Reis 6",
      inScope: true,
      ref: "2 Rs 6:1–7",
      local: "Rio Jordão",
      titulo: "O ferro do machado flutua",
      resumo: "Ao cortar madeira para ampliar a habitação dos discípulos, o ferro de um machado emprestado cai na água. Eliseu joga um pau e o ferro vem à tona.",
      nota: "Mostra o cuidado do profeta também em perdas cotidianas dos humildes."
    },
    {
      id: "tl-12",
      ordem: 12,
      fase: "Proteção e Guerra",
      periodo: "2 Reis 6",
      inScope: true,
      ref: "2 Rs 6:8–23",
      local: "Dotã → Samaria",
      titulo: "Cavalos e carros de fogo em Dotã e banquete aos sírios",
      resumo: "Cercado em Dotã pelo exército sírio, Eliseu ora para abrir os olhos do moço, que vê o monte cheio de carros de fogo. Os sírios ficam feridos de cegueira momentânea, são levados a Samaria, alimentados e libertados.",
      nota: "Os bandos sírios deixaram temporariamente de invadir a terra."
    },
    {
      id: "tl-13",
      ordem: 13,
      fase: "Proteção e Guerra",
      periodo: "Cerco de Ben-Hadade",
      inScope: true,
      ref: "2 Rs 6:24–7:20",
      local: "Samaria",
      titulo: "Fome extrema, 4 leprosos e libertação de Samaria",
      resumo: "Durante cerco terrível (cabeça de jumento a 80 pratas), Eliseu anuncia fartura para o dia seguinte. Quatro leprosos encontram o acampamento sírio abandonado. O capitão incrédulo vê a promessa, mas morre pisoteado na porta.",
      nota: "A incredulidade do oficial contrasta com a coragem dos marginalizados."
    },
    {
      id: "tl-14",
      ordem: 14,
      fase: "Providência e Julgamento",
      periodo: "2 Reis 8",
      inScope: true,
      ref: "2 Rs 8:1–6",
      local: "Suném / Samaria",
      titulo: "Restituição das terras da sunamita após 7 anos de fome",
      resumo: "Prevenida por Eliseu, a sunamita vive sete anos entre os filisteus. Ao retornar, sua petição ao rei coincide exatamente com o relato de Geazi sobre a ressurreição de seu filho, e tudo lhe é devolvido.",
      nota: "Exemplo marcante de providência divina nas coincidências narrativas."
    },
    {
      id: "tl-15",
      ordem: 15,
      fase: "Alcance Internacional",
      periodo: "2 Reis 8",
      inScope: true,
      ref: "2 Rs 8:7–15",
      local: "Damasco",
      titulo: "Eliseu chora diante de Hazael",
      resumo: "O doente Ben-Hadade envia Hazael com 40 camelos carregados de presentes. Eliseu olha fixamente para Hazael e chora prevendo o mal que causaria a Israel. Hazael sufoca o rei com um cobertor molhado e assume o trono.",
      nota: "Eliseu exerce autoridade profética também sobre governantes estrangeiros."
    },
    {
      id: "tl-16",
      ordem: 16,
      fase: "Juízo sobre Acabe",
      periodo: "2 Reis 9",
      inScope: true,
      ref: "2 Rs 9:1–37",
      local: "Ramote-Gileade → Jezreel",
      titulo: "Unção de Jeú e fim de Jorão, Acazias e Jezabel",
      resumo: "Eliseu envia um discípulo para ungir Jeú secretamente. Jeú executa Jorão no campo de Nabote, persegue Acazias (que morre em Megido) e ordena a queda de Jezabel da janela, cumprindo a profecia de Elias.",
      nota: "Cumpre o encargo dado a Elias lá atrás em 1 Reis 19:16–17."
    },
    {
      id: "tl-17",
      ordem: 17,
      fase: "Transição Política",
      periodo: "Reinado de Jeú",
      inScope: false,
      ref: "2 Rs 10–12",
      local: "Samaria e Jerusalém",
      titulo: "Queda total da casa de Acabe e reinado de Joás em Judá",
      resumo: "Fora do recorte principal do vestibular (2 Rs 2–9), a narrativa relata o fim do culto oficial a Baal em Samaria e o longo reinado de Joás em Judá.",
      nota: "Contexto histórico posterior ao capítulo 9."
    },
    {
      id: "tl-18",
      ordem: 18,
      fase: "Desfecho",
      periodo: "Reinado de Joás de Israel (c. 797 a.C.)",
      inScope: false,
      ref: "2 Rs 13:14–21",
      local: "Samaria / sepultura de Eliseu",
      titulo: "Flechas do livramento, morte e milagre junto aos ossos",
      resumo: "Enfermo, Eliseu profetiza três vitórias contra a Síria após o rei Joás bater na terra apenas três vezes. Depois da morte do profeta, um cadáver lançado na sepultura de Eliseu toca seus ossos e revive.",
      nota: "Registro bíblico fora de 2 Rs 2–9, fundamental para a visão completa da vida do profeta."
    }
  ],

  MAPA_LOCAIS: [
    {
      id: "damasco",
      nome: "Damasco",
      regiao: "Arã (Síria)",
      x: 245, y: 50,
      tipo: "ext",
      refs: ["2 Rs 5:1–12", "2 Rs 8:7–15"],
      resumo: "Capital do reino de Arã (Síria), lar de Naamã e dos reis Ben-Hadade II e Hazael.",
      nota: "Seus rios famosos — Abana e Farpar — eram citados por Naamã como superiores ao barrento Jordão."
    },
    {
      id: "carmelo",
      nome: "Monte Carmelo",
      regiao: "Costa / Noroeste de Israel",
      x: 102, y: 122,
      tipo: "key",
      refs: ["2 Rs 2:25", "2 Rs 4:25"],
      resumo: "Refúgio profético ligado a Elias e local onde a sunamita foi buscar Eliseu desesperada pela morte do filho.",
      nota: "Cadeia montanhosa costeira fértil acima do vale de Jezreel."
    },
    {
      id: "sunem",
      nome: "Suném",
      regiao: "Vale de Jezreel",
      x: 162, y: 132,
      tipo: "key",
      refs: ["2 Rs 4:8–37", "2 Rs 8:1–6"],
      resumo: "Cidade agrícola onde a mulher notável preparou um quarto no terraço para Eliseu e viu seu filho ressuscitado.",
      nota: "Localizada estrategicamente no vale fértil próximo a Jezreel."
    },
    {
      id: "jezreel",
      nome: "Jezreel",
      regiao: "Vale de Jezreel",
      x: 170, y: 160,
      tipo: "key",
      refs: ["2 Rs 8:29", "2 Rs 9:14–37"],
      resumo: "Residência real secundária dos reis de Israel. Palco da morte de Jorão no campo de Nabote e da queda de Jezabel.",
      nota: "Dava acesso fácil à estrada internacional do vale."
    },
    {
      id: "abel-meola",
      nome: "Abel-Meolá",
      regiao: "Vale do Jordão",
      x: 204, y: 184,
      tipo: "ctx",
      refs: ["1 Rs 19:16–21"],
      resumo: "Cidade natal de Eliseu, filho de Safate, onde ele foi chamado enquanto arava a terra.",
      nota: "Situada ao sul de Bete-Seã, próxima ao rio Jordão."
    },
    {
      id: "ramote",
      nome: "Ramote-Gileade",
      regiao: "Transjordânia",
      x: 274, y: 174,
      tipo: "key",
      refs: ["2 Rs 8:28–29", "2 Rs 9:1–14"],
      resumo: "Fortaleza disputada entre Israel e Síria. Lá um jovem profeta ungiu Jeú como rei de Israel.",
      nota: "Jorão foi ferido nessa campanha militar antes de voltar a Jezreel."
    },
    {
      id: "dota",
      nome: "Dotã",
      regiao: "Montanhas de Efraim",
      x: 146, y: 188,
      tipo: "key",
      refs: ["2 Rs 6:13–20"],
      resumo: "Cidade em colina onde o exército sírio cercou Eliseu e seu moço viu cavalos e carros de fogo nos montes.",
      nota: "Situada ao norte de Samaria, vigiando rotas de caravanas."
    },
    {
      id: "samaria",
      nome: "Samaria",
      regiao: "Capital de Israel",
      x: 142, y: 218,
      tipo: "capital",
      refs: ["2 Rs 5:3", "2 Rs 6:20–33", "2 Rs 7:1–20"],
      resumo: "Capital fortificada do Reino do Norte. Palco do cerco de Ben-Hadade, da fome extrema e da libertação pelos 4 leprosos.",
      nota: "Construída por Onri sobre uma colina isolada, muito difícil de conquistar sem cerco longo."
    },
    {
      id: "betel",
      nome: "Betel",
      regiao: "Sul de Israel",
      x: 162, y: 268,
      tipo: "key",
      refs: ["2 Rs 2:2–3", "2 Rs 2:23–24"],
      resumo: "Sede de uma escola profética e, ao mesmo tempo, centro do culto ao bezerro de ouro. Palco do episódio dos 42 rapazes.",
      nota: "Na fronteira próxima a Judá."
    },
    {
      id: "gilgal",
      nome: "Gilgal (montanhas)",
      regiao: "Sul de Israel",
      x: 182, y: 246,
      tipo: "key",
      refs: ["2 Rs 2:1", "2 Rs 4:38–41"],
      resumo: "Ponto de partida da jornada final de Elias e Eliseu e local do milagre do caldo purificado.",
      nota: "Muitos comentaristas apontam uma Gilgal nas terras altas perto de Betel (distinta da Gilgal junto a Jericó)."
    },
    {
      id: "jerico",
      nome: "Jericó",
      regiao: "Vale do Jordão",
      x: 202, y: 282,
      tipo: "key",
      refs: ["2 Rs 2:4–5", "2 Rs 2:15–22"],
      resumo: "Cidade-oásis próxima ao Jordão cujas águas más e estéreis foram curadas por Eliseu com sal numa tigela nova.",
      nota: "Sede de outra comunidade dos filhos dos profetas."
    },
    {
      id: "jordao",
      nome: "Rio Jordão (vau)",
      regiao: "Vale do Jordão",
      x: 228, y: 274,
      tipo: "river",
      refs: ["2 Rs 2:6–14", "2 Rs 5:10–14", "2 Rs 6:1–7"],
      resumo: "Cenário de três episódios centrais: travessia de Elias/Eliseu, cura de Naamã (7 mergulhos) e machado flutuante.",
      nota: "O rio corre do Mar da Galileia ao Mar Morto."
    },
    {
      id: "moabe",
      nome: "Moabe / Deserto de Edom",
      regiao: "Sudeste do Mar Morto",
      x: 258, y: 356,
      tipo: "ext",
      refs: ["2 Rs 3:4–27"],
      resumo: "Cenário da campanha dos três reis contra Mesa, rei de Moabe, e do vale enchido de água sem chuva.",
      nota: "Reino vizinho tributário de Israel até a revolta após a morte de Acabe."
    }
  ],

  MILAGRES: [
    {
      id: "m01",
      num: "01",
      title: "Divisão das águas do Rio Jordão",
      ref: "2 Rs 2:13–14",
      cap: 2,
      categoria: "Natureza / Águas",
      inScope: true,
      textoBiblico: "Eliseu recolhe a capa que caiu de Elias, retorna à margem do Jordão, fere as águas e clama: 'Onde está o Senhor, Deus de Elias?'. As águas se dividem e ele atravessa em seco.",
      contextoHistorico: "O ato é observado pelos cinquenta filhos dos profetas de Jericó (v. 15), servindo de autenticação pública imediata de que o mesmo Espírito que operava em Elias repousava agora sobre Eliseu.",
      hebraico: { termo: "אַדֶּרֶת", translit: "'adderet", significado: "Manto / capa de pelos — símbolo visível da autoridade profética (1 Rs 19:19; 2 Rs 2:8,13)." },
      paralelo: "Travessia do Mar Vermelho (Êx 14), travessia sob Josué (Js 3) e Elias em 2 Rs 2:8.",
      interpretacaoTeologica: "Sinal de continuidade: o profeta parte, mas o Deus da aliança permanece fiel e presente com o novo líder.",
      refsCruzadas: ["Js 3:14–17", "2 Rs 2:8", "2 Rs 2:15"]
    },
    {
      id: "m02",
      num: "02",
      title: "Saneamento das águas de Jericó",
      ref: "2 Rs 2:19–22",
      cap: 2,
      categoria: "Natureza / Águas",
      inScope: true,
      textoBiblico: "Os homens de Jericó dizem que a cidade é bem situada, mas as águas são más e a terra é estéril. Eliseu pede uma tigela nova com sal, lança-o na fonte e anuncia: 'Assim diz o Senhor: Sarei estas águas'.",
      contextoHistorico: "Jericó havia sido reconstruída no reinado de Acabe sob pesada maldição (1 Rs 16:34; Js 6:26). Na cultura do antigo Oriente, o sal normalmente tornava o solo infértil — reforçando que a cura veio do Senhor, não da substância.",
      hebraico: { termo: "מַיִם רָעִים", translit: "mayim ra'im", significado: "'Águas más/nocivas' — ligadas à morte ou improdutividade da terra." },
      paralelo: "Águas amargas de Mara tornadas doces por Moisés (Êx 15:23–25).",
      interpretacaoTeologica: "O primeiro sinal independente de Eliseu já revela um ministério marcado por restauração e vida onde antes havia esterilidade.",
      refsCruzadas: ["Êx 15:23–25", "Js 6:26", "1 Rs 16:34"]
    },
    {
      id: "m03",
      num: "03",
      title: "Juízo em Betel (duas ursas e 42 rapazes)",
      ref: "2 Rs 2:23–25",
      cap: 2,
      categoria: "Juízo / Proteção",
      inScope: true,
      textoBiblico: "Subindo de Jericó a Betel, jovens saem da cidade zombando: 'Sobe, calvo! Sobe, calvo!'. Eliseu olha para trás e os amaldiçoa em nome do Senhor; duas ursas saem do bosque e despedaçam quarenta e dois deles.",
      contextoHistorico: "Betel era sede do culto ao bezerro de ouro instituído por Jeroboão. A expressão hebraica traduzida por 'rapazes/meninos pequenos' (ne'arim qetannim) pode designar jovens ou adolescentes — um grupo hostil de pelo menos 42 pessoas enfrentando o representante oficial de YHWH.",
      hebraico: { termo: "נְעָרִים קְטַנִּים", translit: "ne'arim qetannim", significado: "Rapazes/jovens (usado também para soldados jovens ou Isaque/José adolescentes em outros textos)." },
      paralelo: "Alertas da aliança contra zombar dos mensageiros de Deus (Lv 26:22; 2 Cr 36:16).",
      interpretacaoTeologica: "O episódio contrasta diretamente com a cura em Jericó: acolher a palavra traz vida; rejeitar e escarnecer da autoridade profética acarreta juízo.",
      refsCruzadas: ["Lv 26:22", "1 Rs 12:28–29", "2 Cr 36:16"]
    },
    {
      id: "m04",
      num: "04",
      title: "Água no vale deserto e ilusão aos moabitas",
      ref: "2 Rs 3:16–24",
      cap: 3,
      categoria: "Natureza / Águas",
      inScope: true,
      textoBiblico: "Após sete dias de marcha sem água contra Moabe, Eliseu pede um tangedor e transmite a ordem: 'Fazei neste vale muitas covas'. Sem vento nem chuva, pela manhã veio água pelo caminho de Edom; ao sol nascente, os moabitas a viram vermelha como sangue e foram derrotados.",
      contextoHistorico: "Os leitos secos (wadis) do sul do Mar Morto podem encher subitamente com chuvas ocorridas em regiões altas distantes, e o reflexo do sol matinal em solos avermelhados de Edom torna a ilusão ótica compreensível no terreno — embora o texto bíblico atribua o momento e a promessa diretamente à ação do Senhor.",
      hebraico: { termo: "גֵּבִים גֵּבִים", translit: "gevim gevim", significado: "'Covas, covas' (repetição enfática) — cisternas/valas abertas para reter a água prometida." },
      paralelo: "Água tirada da rocha no deserto (Êx 17:6; Nm 20:8–11).",
      interpretacaoTeologica: "Fé exige preparo prático antes da chuva cair: cavar covas sem ver nuvens expressa confiança na palavra profética.",
      refsCruzadas: ["Êx 17:5–6", "2 Rs 3:4–5", "2 Rs 3:27"]
    },
    {
      id: "m05",
      num: "05",
      title: "Multiplicação do azeite da viúva",
      ref: "2 Rs 4:1–7",
      cap: 4,
      categoria: "Provisão",
      inScope: true,
      textoBiblico: "Uma viúva de um filho dos profetas, cujo credor queria levar seus dois filhos como servos, tinha apenas uma botija de azeite. Eliseu manda pedir muitas vasilhas emprestadas e fechar a porta. O azeite corre continuamente até que a última vasilha fica cheia.",
      contextoHistorico: "Na lei israelita (Êx 21:2; Lv 25:39–41), dívidas não pagas podiam levar pessoas à servidão temporária até o ano do jubileu. O azeite era bem valioso, usado na alimentação, iluminação e comércio.",
      hebraico: { termo: "אָסוּךְ שָׁמֶן", translit: "'asuk shemen", significado: "Pequeno frasco/botija de azeite de oliva." },
      paralelo: "A farinha e o azeite da viúva de Sarepta com Elias (1 Rs 17:8–16).",
      interpretacaoTeologica: "A provisão divina alcança o limite da disponibilidade e da fé humana: o azeite parou apenas quando acabaram as vasilhas.",
      refsCruzadas: ["Lv 25:39–41", "1 Rs 17:14–16"]
    },
    {
      id: "m06",
      num: "06",
      title: "Promessa do filho à sunamita",
      ref: "2 Rs 4:8–17",
      cap: 4,
      categoria: "Vida / Cura",
      inScope: true,
      textoBiblico: "Em gratidão pela hospitalidade de uma mulher notável de Suném (que fez um quarto equipado no terraço), Eliseu declara que no ano seguinte, naquela mesma época, ela abraçaria um filho.",
      contextoHistorico: "A esterilidade carregava grande peso social no antigo Israel, pois comprometia a continuidade do nome e da herança familiar. O quarto mobiliado (cama, mesa, cadeira e candeeiro) mostra generosidade planejada sem interesse de retribuição.",
      hebraico: { termo: "אִשָּׁה גְדוֹלָה", translit: "'ishah gedolah", significado: "'Mulher grande/notável' — influente, respeitada e financeiramente independente." },
      paralelo: "Nascimento prometido de Isaque a Sara (Gn 18:10–14) e de Samuel a Ana (1 Sm 1).",
      interpretacaoTeologica: "Deus honra a hospitalidade silenciosa e concede graça além do que o ser humano ousa pedir.",
      refsCruzadas: ["Gn 18:10–14", "1 Sm 1:19–20", "Hb 13:2"]
    },
    {
      id: "m07",
      num: "07",
      title: "Ressurreição do filho da sunamita",
      ref: "2 Rs 4:18–37",
      cap: 4,
      categoria: "Vida / Cura",
      inScope: true,
      textoBiblico: "O menino morre após forte dor na cabeça no campo de ceifa. A mãe vai até o Monte Carmelo. O bordão levado por Geazi não desperta a criança. Eliseu entra sozinho, fecha a porta, ora ao Senhor e deita-se sobre o menino; após andar pela casa e repetir o gesto, o menino espirra sete vezes e abre os olhos.",
      contextoHistorico: "Suném ficava a dezenas de quilômetros do Monte Carmelo — uma viagem urgente de jumento. A resposta de Geazi e a falha do bordão demonstram que não havia magia no objeto, mas dependência da oração e da presença do profeta.",
      hebraico: { termo: "שָׁלוֹם", translit: "shalom", significado: "'Paz / está tudo bem' — palavra repetida pela mãe (4:23,26) mesmo diante do luto." },
      paralelo: "Ressurreição do filho da viúva de Sarepta por Elias (1 Rs 17:17–24) e da filha de Jairo por Jesus (Mc 5:35–42).",
      interpretacaoTeologica: "O poder não está num amuleto (o bordão), mas no Senhor da vida que responde à oração perseverante.",
      refsCruzadas: ["1 Rs 17:17–24", "Mc 5:35–42", "Hb 11:35"]
    },
    {
      id: "m08",
      num: "08",
      title: "Purificação do caldo venenoso em Gilgal",
      ref: "2 Rs 4:38–41",
      cap: 4,
      categoria: "Provisão",
      inScope: true,
      textoBiblico: "Em período de fome, um discípulo colhe frutos silvestres desconhecidos (geralmente identificados como coloquíntidas amargas) e os mistura ao cozido. Ao provarem, clamam: 'Morte há na panela!'. Eliseu manda trazer farinha, lança-a na panela e o alimento torna-se comestível.",
      contextoHistorico: "A planta conhecida como coloquíntida (Citrullus colocynthis) cresce em regiões secas de Israel, tem aparência semelhante a uma pequena cabaça ou melancia, mas provoca forte intoxicação gastrointestinal.",
      hebraico: { termo: "מָוֶת בַּסִּיר", translit: "mavet basir", significado: "'Morte na panela' — grito literal de alarme diante do veneno." },
      paralelo: "Cura das águas de Jericó com sal (2 Rs 2:21) — um ingrediente comum usado como sinal.",
      interpretacaoTeologica: "Sinal de que o Senhor preserva a vida de seus servos mesmo diante de erros humanos e tempos de escassez.",
      refsCruzadas: ["2 Rs 2:19–22", "Sl 107:20"]
    },
    {
      id: "m09",
      num: "09",
      title: "Multiplicação dos 20 pães de cevada",
      ref: "2 Rs 4:42–44",
      cap: 4,
      categoria: "Provisão",
      inScope: true,
      textoBiblico: "Um homem de Baal-Salisa traz vinte pães de cevada e espigas verdes como primícias. Eliseu manda servir a cem homens. Diante da dúvida do servo ('Como porei isto diante de cem?'), Eliseu reafirma a palavra do Senhor: comeram e ainda sobrou.",
      contextoHistorico: "Durante a fome, oferecer as primícias (normalmente levadas aos sacerdotes) a um profeta fiel mostra devoção em Israel num tempo de crise religiosa. Pão de cevada era o alimento típico dos pobres.",
      hebraico: { termo: "לֶחֶם בִּכּוּרִים", translit: "lechem bikkurim", significado: "Pão das primícias — primeiros frutos da colheita dedicados a Deus." },
      paralelo: "Multiplicação dos cinco pães de cevada e dois peixes por Jesus (Jo 6:1–14).",
      interpretacaoTeologica: "O pequeno recurso entregue em obediência torna-se suficiente e abundante na palavra do Senhor.",
      refsCruzadas: ["Mc 6:37–44", "Jo 6:9–13"]
    },
    {
      id: "m10",
      num: "10",
      title: "Cura de Naamã e lepra de Geazi",
      ref: "2 Rs 5:1–27",
      cap: 5,
      categoria: "Vida / Cura",
      inScope: true,
      textoBiblico: "Naamã, comandante sírio, segue o conselho de uma serva israelita e vai a Samaria. Sem sair à porta, Eliseu manda que mergulhe sete vezes no Jordão. Após vencer o orgulho, Naamã obedece, é curado e confessa só haver Deus em Israel. Depois, Geazi mente para tomar prata e vestes e recebe a lepra sobre si e sua descendência.",
      contextoHistorico: "Na Antiguidade, o termo hebraico tzara'at abrangia um espectro de doenças de pele associadas à impureza ritual (mais amplo do que apenas a hanseníase clínica moderna). A carta diplomática trazia enorme riqueza: 10 talentos de prata, 6.000 siclos de ouro e 10 vestes festivas.",
      hebraico: { termo: "צָרַעַת", translit: "tzara'at", significado: "Afecção cutânea/impureza ritual; curada apenas por intervenção divina no AT." },
      paralelo: "Jesus cita exatamente Naamã em Lc 4:27 para ilustrar a graça alcançando gentios.",
      interpretacaoTeologica: "A graça é gratuita e acessível a estrangeiros humildes; tentar lucrar com o dom de Deus (Geazi) corrompe o testemunho profético.",
      refsCruzadas: ["Lc 4:27", "Mt 10:8"]
    },
    {
      id: "m11",
      num: "11",
      title: "O ferro do machado flutua no Jordão",
      ref: "2 Rs 6:1–7",
      cap: 6,
      categoria: "Natureza / Águas",
      inScope: true,
      textoBiblico: "A escola de profetas crescia e precisava ampliar o alojamento junto ao Jordão. Um discípulo perde na água o ferro de um machado emprestado e lamenta. Eliseu corta um pedaço de madeira, lança-o no local exato e o ferro flutua.",
      contextoHistorico: "Ferramentas de ferro eram raras e muito caras no século IX a.C., muitas vezes representando dívida grave caso fossem perdidas ou danificadas após empréstimo.",
      hebraico: { termo: "וַיָּצֶף הַבַּרְזֶל", translit: "vayyatsef habarzel", significado: "'E o ferro flutuou' — narrativa breve e direta de cuidado prático." },
      paralelo: "Nenhum milagre idêntico em Elias; demonstra o alcance cotidiano do ministério de Eliseu.",
      interpretacaoTeologica: "Nenhuma aflição honesta é pequena demais diante de Deus.",
      refsCruzadas: ["Sl 37:21", "1 Pe 5:7"]
    },
    {
      id: "m12",
      num: "12",
      title: "Exército invisível e cegueira dos sírios em Dotã",
      ref: "2 Rs 6:8–23",
      cap: 6,
      categoria: "Juízo / Proteção",
      inScope: true,
      textoBiblico: "Eliseu revela continuamente ao rei de Israel as emboscadas do rei sírio. Cercado em Dotã, Eliseu tranquiliza seu moço: 'Mais são os que estão conosco'. Após oração, o moço vê cavalos e carros de fogo ao redor. Os sírios são feridos de cegueira/ofuscamento (sanwerim), conduzidos a Samaria, alimentados em banquete e libertados.",
      contextoHistorico: "O substantivo raríssimo sanwerim aparece na Bíblia apenas aqui e em Gn 19:11 (em Sodoma), sugerindo confusão visual/desorientação sobrenatural em vez de perda anatômica definitiva da visão.",
      hebraico: { termo: "סַנְוֵרִים", translit: "sanwerim", significado: "Ofuscamento / cegueira momentânea que impede o reconhecimento." },
      paralelo: "Gênesis 19:11 (anjos em Sodoma) e Pv 25:21 / Rm 12:20 (dar pão ao inimigo).",
      interpretacaoTeologica: "O contraste entre medo humano e realidade espiritual visível apenas pela fé, unido à misericórdia inesperada contra inimigos rendidos.",
      refsCruzadas: ["Gn 19:11", "Rm 12:20–21", "Sl 34:7"]
    },
    {
      id: "m13",
      num: "13",
      title: "Profecia de fartura e fuga dos sírios em Samaria",
      ref: "2 Rs 7:1–20",
      cap: 7,
      categoria: "Direção Profética",
      inScope: true,
      textoBiblico: "Durante o cerco implacável de Ben-Hadade, Eliseu promete queda radical dos preços de farinha e cevada em 24 horas. O capitão do rei duvida. Ao crepúsculo, o Senhor faz os sírios ouvirem estrondo de carros e cavalos e fugirem em pânico; quatro leprosos descobrem o arraial vazio. O capitão incrédulo é pisoteado na porta exatamente como predito.",
      contextoHistorico: "A diferença de preços entre 2 Rs 6:25 (cabeça de jumento a 80 siclos de prata) e 2 Rs 7:1 (1 seá de flor de farinha a 1 siclo) ilustra uma reversão econômica e militar humanamente impossível de um dia para o outro.",
      hebraico: { termo: "יוֹם בְּשׂוֹרָה", translit: "yom besorah", significado: "'Dia de boas novas' — fala dos quatro leprosos (2 Rs 7:9) ao decidirem compartilhar o achado." },
      paralelo: "Livramento milagroso de Jerusalém nos dias de Ezequias (2 Rs 19:35).",
      interpretacaoTeologica: "Quem recebe boas notícias não pode retê-las em silêncio; e zombar da promessa de Deus impede de desfrutá-la.",
      refsCruzadas: ["2 Rs 6:25", "2 Rs 19:35", "Rm 10:15"]
    },
    {
      id: "m14",
      num: "14",
      title: "Fome de 7 anos e profecia a Hazael",
      ref: "2 Rs 8:1–15",
      cap: 8,
      categoria: "Direção Profética",
      inScope: true,
      textoBiblico: "Eliseu antecipa sete anos de fome para proteger a sunamita, cujas terras são restituídas no retorno em sincronia exata com o testemunho de Geazi ao rei. Em Damasco, prevê a morte de Ben-Hadade e chora ao vislumbrar as crueldades de Hazael contra Israel.",
      contextoHistorico: "Inscrições assírias de Salmaneser III confirmam Hazael como usurpador no trono de Damasco — chamando-o em linguagem pejorativa de 'filho de ninguém' (não pertencente à linhagem real).",
      hebraico: { termo: "וַיֵּבְךְּ אִישׁ הָאֱלֹהִים", translit: "vayyevk 'ish ha-'Elohim", significado: "'E chorou o homem de Deus' (2 Rs 8:11) — emoção rara e comovente no livro de Reis." },
      paralelo: "Jesus chorando sobre Jerusalém (Lc 19:41).",
      interpretacaoTeologica: "Conhecer o futuro e anunciar juízos nunca endureceu o coração do profeta; ele sofria genuinamente com a dor do seu povo.",
      refsCruzadas: ["2 Rs 8:11–12", "Lc 19:41"]
    },
    {
      id: "m15",
      num: "15",
      title: "Flechas do livramento e ressurreição junto aos ossos (contexto final)",
      ref: "2 Rs 13:14–21",
      cap: 13,
      categoria: "Vida / Cura",
      inScope: false,
      textoBiblico: "No leito de morte, Eliseu manda o rei Joás atirar uma flecha ao oriente e golpear o chão; o rei bate apenas três vezes e recebe promessa de três vitórias contra Arã. Após a morte de Eliseu, um homem morto é lançado em sua sepultura devido a salteadores moabitas; ao tocar os ossos de Eliseu, revive.",
      contextoHistorico: "Episódio posterior ao recorte principal do vestibular (2 Rs 2–9), incluído aqui para mostrar o arco completo da vida de Eliseu. A longa carreira abrange cerca de meio século sob quatro reis de Israel.",
      hebraico: { termo: "חֵץ תְּשׁוּעָה", translit: "chets teshu'ah", significado: "'Flecha do livramento/vitória' (2 Rs 13:17)." },
      paralelo: "A vitória final sobre a morte e a eficácia permanente do poder de Deus além da vida terrena.",
      interpretacaoTeologica: "Nota editorial: comentaristas frequentemente agrupam ou separam esses episódios ao falar no famoso contraste '7 milagres de Elias × 14 de Eliseu'. A Bíblia não apresenta essa tabela numérica fixa — a contagem exata varia conforme o critério adotado (profecias, juízos e o sinal póstumo).",
      refsCruzadas: ["2 Rs 13:14–25", "1 Co 15:26"]
    }
  ],

  NOTA_CONTAGEM_MILAGRES: "A tradição popular costuma dizer que 'Elias fez 7 milagres e Eliseu fez 14' (literalmente o dobro). Na leitura rigorosa das Escrituras, porém, não há lista numerada fixa: o número varia entre 14 e 20+ dependendo se incluímos sinais proféticos (como a fome de 7 anos, o choro diante de Hazael, a unção de Jeú e a flecha de Joás) ou apenas ações miraculosas diretas (incluindo ou não o episódio póstumo de 2 Rs 13:21). O sentido teológico de 'porção dobrada' vem do direito de herança do primogênito (Dt 21:17), não de uma meta aritmética.",

  ELIAS_VS_ELISEU: [
    { criterio: "Origem e Perfil", elias: "Tisbita (Gileade), vindo do deserto; aparência austera (cinto de couro, manto de pelos).", eliseu: "Filho de Safate, natural de Abel-Meolá; proprietário rural abastado (12 juntas de bois)." },
    { criterio: "Chamado", elias: "Surge subitamente diante de Acabe anunciando seca (1 Rs 17:1).", eliseu: "Recebe a capa de Elias enquanto ara a terra e o serve fielmente (1 Rs 19:16–21; 2 Rs 3:11)." },
    { criterio: "Estilo de Ministério", elias: "Mais solitário, confrontacional e retirado em montes/desertos.", eliseu: "Mais urbano, acessível a viúvas, famílias, escolas de profetas e reis." },
    { criterio: "Reis Enfrentados", elias: "Acabe, Jezabel e Acazias (casa de Onri).", eliseu: "Jorão, Jeú, Jeoacaz e Joás (Israel); contato com Josafá (Judá), Ben-Hadade e Hazael (Síria)." },
    { criterio: "Relação com os Milagres", elias: "Ênfase em fogo do céu, seca, juízo contra Baal e confronto no Carmelo.", eliseu: "Ênfase em cura, provisão, ressurreição, restauração e graça alcançando estrangeiros (Naamã)." },
    { criterio: "Água e Provisão", elias: "Seca de 3,5 anos; azeite/farinha da viúva de Sarepta; travessia do Jordão.", eliseu: "Águas sadias em Jericó; água no vale; azeite da viúva; caldo curado; 20 pães; machado flutuante." },
    { criterio: "Ressurreição", elias: "Filho da viúva de Sarepta (1 Rs 17:17–24).", eliseu: "Filho da sunamita (2 Rs 4:32–37) e homem revivido ao tocar seus ossos (2 Rs 13:21)." },
    { criterio: "Partida / Desfecho", elias: "Translado em redemoinho com carruagem e cavalos de fogo (2 Rs 2:11).", eliseu: "Morreu de enfermidade natural, chorado pelo rei Joás (2 Rs 13:14,20)." },
    { criterio: "Legado Bíblico", elias: "Associado no AT/NT ao retorno profético precursor (Ml 4:5; Mt 17:10–13).", eliseu: "Lembrado por Jesus em Lc 4:27 (cura do sírio Naamã) como retrato da graça universal." }
  ],

  PERSONAGENS: [
    { nome: "Eliseu", papel: "Profeta sucessor de Elias", caps: "2 Rs 2–9; 13", resumo: "Filho de Safate, de Abel-Meolá. Seu nome (אֱלִישָׁע) significa 'Meu Deus é salvação'. Exerceu ministério por cerca de cinco décadas em Israel.", tipo: "central" },
    { nome: "Elias", papel: "Profeta mestre / predecessor", caps: "1 Rs 17–19; 2 Rs 2", resumo: "Seu nome significa 'Meu Deus é YHWH'. Chamou Eliseu, abriu o Jordão e foi tomado aos céus em redemoinho com carruagem e cavalos de fogo.", tipo: "central" },
    { nome: "Geazi", papel: "Servo de Eliseu", caps: "2 Rs 4–5; 8", resumo: "Acompanhou Eliseu com a sunamita, mas falhou ao tentar lucrar com a cura de Naamã, recebendo lepra sobre si e sua descendência (5:27). Mais tarde relata ao rei os feitos de Eliseu (8:4–5).", tipo: "discipulo" },
    { nome: "Naamã", papel: "Comandante do exército sírio", caps: "2 Rs 5", resumo: "Homem respeitado pelo rei da Síria, mas leproso. Vence o orgulho ao mergulhar 7 vezes no Jordão e torna-se adorador de YHWH.", tipo: "nacoes" },
    { nome: "Menina israelita cativa", papel: "Serva anônima na casa de Naamã", caps: "2 Rs 5:2–3", resumo: "Capturada em incursões sírias, manteve fé no profeta em Samaria e deu o primeiro passo para a cura do general inimigo.", tipo: "fe" },
    { nome: "A Sunamita", papel: "Benfeitora notável de Suném", caps: "2 Rs 4:8–37; 8:1–6", resumo: "Anônima no texto, mas descrita como 'mulher grande'. Demonstrou hospitalidade planejada, fé serena diante da perda e teve terras restituídas.", tipo: "fe" },
    { nome: "Viúva do profeta", papel: "Mãe em risco de escravidão por dívida", caps: "2 Rs 4:1–7", resumo: "Esposa de um discípulo temente ao Senhor. Sua obediência ao reunir vasilhas resultou na multiplicação do azeite que livrou seus dois filhos.", tipo: "fe" },
    { nome: "Jorão (Jeorão) de Israel", papel: "Rei de Israel (filho de Acabe)", caps: "2 Rs 3; 6–9", resumo: "Removeu a coluna de Baal, mas manteve os pecados de Jeroboão. Aliou-se a Josafá contra Moabe e foi morto por Jeú no campo de Nabote.", tipo: "reis" },
    { nome: "Josafá de Judá", papel: "Rei de Judá (Sul)", caps: "2 Rs 3:7–14", resumo: "Buscou a palavra profética antes da batalha contra Moabe. Eliseu declara que só o atendeu por respeito à presença de Josafá.", tipo: "reis" },
    { nome: "Mesa de Moabe", papel: "Rei de Moabe", caps: "2 Rs 3:4–27", resumo: "Revoltou-se contra o pesado tributo anual (100 mil cordeiros e 100 mil carneiros com lã). Citado também na Estela de Mesa (descoberta em 1868).", tipo: "nacoes" },
    { nome: "Ben-Hadade II", papel: "Rei de Arã (Damasco)", caps: "2 Rs 6–8", resumo: "Cercou Samaria provocando fome extrema. Adoeceu e foi sufocado por Hazael com um cobertor molhado (8:15).", tipo: "nacoes" },
    { nome: "Hazael", papel: "Oficial e rei usurpador da Síria", caps: "2 Rs 8:7–15", resumo: "Fez Eliseu chorar diante da violência que causaria a Israel. Seu reinado hostil é mencionado tanto em 2 Reis quanto em anais assírios.", tipo: "nacoes" },
    { nome: "Jeú", papel: "General e rei ungido por ordem de Eliseu", caps: "2 Rs 9–10", resumo: "Ungido em Ramote-Gileade para julgar a casa de Acabe. Conduzia seu carro 'loucamente'; executou Jorão, Acazias e Jezabel. Citado no Obelisco Negro.", tipo: "reis" },
    { nome: "Joás de Israel", papel: "Rei de Israel no fim da vida de Eliseu", caps: "2 Rs 13:14–19", resumo: "Fora de 2 Rs 2–9: chorou junto ao leito de Eliseu ('Meu pai, carros e cavaleiros!'), mas feriu a terra com as flechas apenas três vezes.", tipo: "reis" }
  ],

  GLOSSARIO: [
    { termo: "Eliseu", hebraico: "אֱלִישָׁע ('Ĕlîšā‘)", categoria: "Hebraico", def: "Nome teofórico que significa 'Meu Deus é salvação'. Resumo teológico de todo o seu ministério restaurador." },
    { termo: "Porção dobrada", hebraico: "פִּי שְׁנַיִם (pi shnayim)", categoria: "Hebraico", def: "Expressão jurídica de Deuteronômio 21:17 referente à parte dupla do filho primogênito na herança. Em 2 Rs 2:9, Eliseu pede ser reconhecido como sucessor espiritual legítimo de Elias, e não simplesmente realizar o dobro aritmético de sinais." },
    { termo: "Filhos dos profetas", hebraico: "בְּנֵי הַנְּבִיאִים (b'nei ha-nevi'im)", categoria: "Cultura", def: "Comunidades/escolas de discípulos reunidas sob um profeta mestre (Gilgal, Betel, Jericó, Jordão). Não se trata de parentesco sanguíneo." },
    { termo: "Deitar água nas mãos", hebraico: "יָצַק מַיִם עַל־יְדֵי", categoria: "Cultura", def: "Expressão idiomática de serviço pessoal e discipulado humilde (2 Rs 3:11) — lavar as mãos do mestre antes das refeições ou rituais." },
    { termo: "Lepra (no AT)", hebraico: "צָרַעַת (tzara'at)", categoria: "Hebraico", def: "Termo amplo para doenças de pele e certas impurezas rituais (Lv 13–14). Na Bíblia, inclui mas não se limita à hanseníase moderna." },
    { termo: "Cegueira momentânea", hebraico: "סַנְוֵרִים (sanwerim)", categoria: "Hebraico", def: "Desorientação/ofuscamento visual repentino, termo raríssimo usado somente em Gn 19:11 e 2 Rs 6:18." },
    { termo: "Carros e cavaleiros de Israel", hebraico: "רֶכֶב יִשְׂרָאֵל וּפָרָשָׁיו", categoria: "Teologia", def: "Aclamação dirigida a Elias (2 Rs 2:12) e a Eliseu (2 Rs 13:14): reconhece que a verdadeira defesa militar de Israel era a presença de Deus via seu profeta, não apenas carruagens humanas." },
    { termo: "Rapazes de Betel", hebraico: "נְעָרִים קְטַנִּים (ne'arim qetannim)", categoria: "Hebraico", def: "Pode indicar meninos ou jovens/adolescentes. Em 2 Rs 2:23, tratava-se de um bando hostil de pelo menos 42 indivíduos em Betel, centro do culto idólatra." },
    { termo: "Capitão (escudeiro do rei)", hebraico: "שָׁלִישׁ (shalish)", categoria: "Hebraico", def: "Oficial de confiança no qual o rei se apoiava fisicamente e administrativamente (2 Rs 7:2,17). Traduzido como 'capitão' ou 'oficial'." },
    { termo: "Talento e Siclo", hebraico: "כִּכָּר / שֶׁקֶל", categoria: "Medidas", def: "Unidades antigas de peso/moeda: 1 talento equivalia a cerca de 3.000 siclos (~34 kg de metal em estimativa padrão). Mostra o valor fabuloso levado por Naamã (10 talentos de prata e 6.000 siclos de ouro)." },
    { termo: "Seá e Cab (Cabo)", hebraico: "סְאָה / קַב", categoria: "Medidas", def: "Medidas de volume para secos. 1 seá (~7 litros) de farinha fina ou 2 seás de cevada a 1 siclo (2 Rs 7:1) contrastam com 1/4 de cab (~0,3 litro) de esterco de pombas a 5 siclos no cerco (2 Rs 6:25)." },
    { termo: "Rimom", hebraico: "רִמּוֹן (Rimmon)", categoria: "História", def: "Título/divindade adorada pelos arameus em Damasco (associada ao deus da tempestade Hadade). Naamã pede perdão antecipado por amparar o rei ao entrar nesse templo (2 Rs 5:18)." },
    { termo: "Estela de Mesa", hebraico: "Fonte extrabíblica (1868)", categoria: "Arqueologia", def: "Inscrição moabita em basalto negro encontrada em Dibom. O rei Mesa relata sua rebelião contra Israel (c. 840 a.C.), iluminando o pano de fundo de 2 Reis 3 sob a ótica de Moabe." },
    { termo: "Obelisco Negro", hebraico: "Fonte extrabíblica (~841 a.C.)", categoria: "Arqueologia", def: "Monumento do rei assírio Salmaneser III exibindo Jeú ('filho de Onri' na inscrição assíria) curvado pagando tributo — única imagem conhecida de um rei israelita." },
    { termo: "Campo de Nabote", hebraico: "חֶלְקַת נָבוֹת", categoria: "História", def: "Vinhedo tomado injustamente por Acabe e Jezabel (1 Rs 21). É exatamente ali que Jorão morre pela flecha de Jeú (2 Rs 9:25–26), cumprindo o juízo anunciado." },
    { termo: "Baal-Salisa", hebraico: "בַּעַל שָׁלִשָׁה", categoria: "Geografia", def: "Povoado nas colinas de Efraim de onde veio o homem com 20 pães de cevada das primícias para Eliseu (2 Rs 4:42)." },
    { termo: "Coloquíntida", hebraico: "פַּקֻּעֹת שָׂדֶה", categoria: "Botânica", def: "Planta rasteira silvestre de frutos amargos e tóxicos (Citrullus colocynthis), confundida com legumes no caldo de Gilgal (2 Rs 4:39)." },
    { termo: "Boas novas", hebraico: "בְּשׂוֹרָה (besorah)", categoria: "Hebraico", def: "Anúncio de vitória militar ou livramento (2 Rs 7:9). É o equivalente veterotestamentário conceitual do termo grego evangelion." }
  ],

  ORDEM_CRONOLOGICA_ROUNDS: [
    {
      titulo: "Sucessão e Início (2 Reis 2–3)",
      desc: "Coloque os episódios na ordem em que acontecem nas Escrituras (do 1º ao 5º).",
      items: [
        { label: "Eliseu parte com Elias de Gilgal rumo ao Jordão", ref: "2 Rs 2:1–6" },
        { label: "Elias é elevado em redemoinho e Eliseu recebe a capa", ref: "2 Rs 2:11–13" },
        { label: "Eliseu cura as águas más de Jericó com sal", ref: "2 Rs 2:19–22" },
        { label: "Duas ursas saem do bosque em Betel (42 rapazes)", ref: "2 Rs 2:23–24" },
        { label: "Aliança de Jorão, Josafá e Edom contra Moabe", ref: "2 Rs 3:6–20" }
      ]
    },
    {
      titulo: "Milagres de Provisão e Cura (2 Reis 4–5)",
      desc: "Organize a sequência de 2 Reis 4 e 5 em ordem narrativa.",
      items: [
        { label: "Multiplicação do azeite da viúva com vasilhas emprestadas", ref: "2 Rs 4:1–7" },
        { label: "Ressurreição do filho da sunamita (espirra 7 vezes)", ref: "2 Rs 4:32–35" },
        { label: "Purificação do caldo com farinha em Gilgal", ref: "2 Rs 4:38–41" },
        { label: "20 pães de cevada alimentam 100 homens", ref: "2 Rs 4:42–44" },
        { label: "Cura de Naamã no Jordão e lepra de Geazi", ref: "2 Rs 5:14–27" }
      ]
    },
    {
      titulo: "Guerras, Síria e Casa de Acabe (2 Reis 6–9)",
      desc: "Ordene os momentos finais do recorte principal (2 Rs 6–9).",
      items: [
        { label: "Ferro do machado flutua junto ao Jordão", ref: "2 Rs 6:1–7" },
        { label: "Cavalos e carros de fogo em Dotã", ref: "2 Rs 6:15–17" },
        { label: "Quatro leprosos encontram o arraial sírio vazio", ref: "2 Rs 7:3–9" },
        { label: "Eliseu chora diante de Hazael em Damasco", ref: "2 Rs 8:11–12" },
        { label: "Unção de Jeú e queda de Jorão e Jezabel", ref: "2 Rs 9:1–37" }
      ]
    }
  ],

  BIBLIA_REFS: {
    "1 Rs 19:16–21": { titulo: "Vocação de Eliseu", resumo: "Deus manda Elias ungir Hazael, Jeú e Eliseu (filho de Safate, de Abel-Meolá). Elias lança sua capa sobre Eliseu, que sacrifica a junta de bois e o segue.", tipo: "Texto bíblico" },
    "1 Rs 16:29–33": { titulo: "Reinado de Acabe em Samaria", resumo: "Acabe casa-se com Jezabel e erige altar a Baal em Samaria, agravando a apostasia do Reino do Norte.", tipo: "Texto bíblico" },
    "1 Rs 17:14–16": { titulo: "Azeite e farinha em Sarepta", resumo: "Durante seca anunciada por Elias, a farinha da panela e o azeite da botija não faltam até voltar a chuva.", tipo: "Paralelo AT" },
    "1 Rs 17:17–24": { titulo: "Ressurreição em Sarepta", resumo: "Elias ora e devolve a vida ao filho da viúva que o acolhera.", tipo: "Paralelo AT" },
    "Dt 21:17": { titulo: "Direito de Primogenitura", resumo: "A lei estipula 'porção dobrada' (pi shnayim) ao filho primogênito como herdeiro principal da casa — chave para ler 2 Rs 2:9.", tipo: "Base lexical" },
    "Js 3:14–17": { titulo: "Travessia do Jordão sob Josué", resumo: "As águas do Jordão param diante da arca e Israel atravessa em seco rumo à Terra Prometida.", tipo: "Paralelo AT" },
    "Js 6:26": { titulo: "Maldição sobre a reconstrução de Jericó", resumo: "Josué pronuncia sentença sobre quem reedificasse Jericó — cumprida em 1 Rs 16:34.", tipo: "Referência cruzada" },
    "Êx 15:23–25": { titulo: "Águas de Mara", resumo: "Moisés lança um lenho nas águas amargas e elas se tornam doces — paralelo à cura da fonte de Jericó.", tipo: "Paralelo AT" },
    "2 Rs 2:1–6": { titulo: "De Gilgal ao Jordão", resumo: "Elias tenta deixar Eliseu para trás em Gilgal, Betel e Jericó; Eliseu jura acompanhá-lo até o fim.", tipo: "Texto bíblico" },
    "2 Rs 2:1–8": { titulo: "Última caminhada de Elias", resumo: "Cinquenta filhos dos profetas observam de longe enquanto Elias divide o Jordão com sua capa.", tipo: "Texto bíblico" },
    "2 Rs 2:8": { titulo: "Elias divide o Jordão", resumo: "Elias enrola sua capa e fere as águas, que se repartem para os dois passarem em seco.", tipo: "Texto bíblico" },
    "2 Rs 2:9–18": { titulo: "Porção dobrada e ascensão", resumo: "Eliseu vê Elias subir em redemoinho com carruagem e cavalos de fogo, recolhe sua capa e reabre o Jordão. Cinquenta homens procuram Elias por 3 dias.", tipo: "Texto bíblico" },
    "2 Rs 2:11–13": { titulo: "Ascensão de Elias", resumo: "Separação entre Elias e Eliseu por carros e cavalos de fogo; Eliseu toma a capa caída.", tipo: "Texto bíblico" },
    "2 Rs 2:13–14": { titulo: "Eliseu divide o Jordão", resumo: "Primeiro ato público com a capa de Elias: 'Onde está o Senhor, Deus de Elias?'.", tipo: "Texto bíblico" },
    "2 Rs 2:19–22": { titulo: "Águas de Jericó curadas", resumo: "Eliseu lança sal de uma tigela nova na nascente e declara curadas as águas nocivas.", tipo: "Texto bíblico" },
    "2 Rs 2:23–25": { titulo: "Os 42 rapazes em Betel", resumo: "Jovens zombam do profeta em Betel; duas ursas saem do bosque e despedaçam 42 deles.", tipo: "Texto bíblico" },
    "2 Rs 3:1–27": { titulo: "Aliança dos três reis contra Moabe", resumo: "Jorão, Josafá e o rei de Edom recebem água no vale após Eliseu pedir um tangedor e ordenar covas.", tipo: "Texto bíblico" },
    "2 Rs 3:4–5": { titulo: "Tributo de Mesa", resumo: "Mesa, rei de Moabe, entregava 100 mil cordeiros e 100 mil carneiros com lã antes de rebelar-se após a morte de Acabe.", tipo: "Texto bíblico" },
    "2 Rs 3:11": { titulo: "'Deitava água sobre as mãos'", resumo: "Um servo apresenta Eliseu a Josafá destacando sua humildade e serviço fiel a Elias.", tipo: "Texto bíblico" },
    "2 Rs 3:16–24": { titulo: "Covas e águas no deserto", resumo: "Água enche o vale pela manhã sem chuva nem vento, confundindo os moabitas ao sol.", tipo: "Texto bíblico" },
    "2 Rs 4:1–7": { titulo: "Azeite da viúva", resumo: "Uma botija de azeite enche todas as vasilhas emprestadas e quita a dívida para salvar os dois filhos.", tipo: "Texto bíblico" },
    "2 Rs 4:8–17": { titulo: "Promessa à sunamita", resumo: "A mulher notável de Suném constrói um quarto no terraço e recebe a promessa de um filho.", tipo: "Texto bíblico" },
    "2 Rs 4:18–37": { titulo: "Ressurreição do menino de Suném", resumo: "Após falha do bordão com Geazi, Eliseu ora, deita-se sobre o menino e ele espirra sete vezes.", tipo: "Texto bíblico" },
    "2 Rs 4:38–41": { titulo: "Caldo purificado em Gilgal", resumo: "Ervas silvestres tóxicas são neutralizadas com farinha na panela dos discípulos.", tipo: "Texto bíblico" },
    "2 Rs 4:42–44": { titulo: "20 pães para 100 homens", resumo: "Pães de cevada vindos de Baal-Salisa saciam cem homens e sobram.", tipo: "Texto bíblico" },
    "2 Rs 5:1–27": { titulo: "Naamã e Geazi", resumo: "A menina cativa aponta o profeta; Naamã mergulha 7 vezes no Jordão e é curado. Geazi mente por prata e vestes e herda a lepra.", tipo: "Texto bíblico" },
    "2 Rs 6:1–7": { titulo: "Ferro do machado flutua", resumo: "Machado emprestado cai no Jordão; Eliseu lança um pedaço de madeira e o ferro vem à superfície.", tipo: "Texto bíblico" },
    "2 Rs 6:8–23": { titulo: "Dotã e os carros de fogo", resumo: "O moço vê o exército celestial; sírios ficam ofuscados (sanwerim), recebem banquete em Samaria e voltam em paz.", tipo: "Texto bíblico" },
    "2 Rs 6:24–7:20": { titulo: "Cerco de Samaria e 4 leprosos", resumo: "Fome extrema seguida por promessa de fartura em 24h; quatro leprosos encontram o acampamento sírio vazio.", tipo: "Texto bíblico" },
    "2 Rs 7:1–20": { titulo: "Libertação de Samaria", resumo: "Preços desabam em um dia; o capitão incrédulo morre pisoteado na porta exatamente como profetizado.", tipo: "Texto bíblico" },
    "2 Rs 8:1–6": { titulo: "Restituição à sunamita", resumo: "Após 7 anos de fome na terra dos filisteus, ela recebe de volta casa e terras durante o relato de Geazi.", tipo: "Texto bíblico" },
    "2 Rs 8:7–15": { titulo: "Eliseu e Hazael", resumo: "Ben-Hadade envia 40 camelos; Eliseu chora prevendo as crueldades de Hazael, que sufoca o rei com cobertor molhado.", tipo: "Texto bíblico" },
    "2 Rs 9:1–37": { titulo: "Unção de Jeú e fim de Jezabel", resumo: "Jeú é ungido em Ramote-Gileade, mata Jorão no campo de Nabote, fere Acazias e executa Jezabel em Jezreel.", tipo: "Texto bíblico" },
    "2 Rs 13:14–21": { titulo: "Morte de Eliseu e ossos", resumo: "Fora de 2 Rs 2–9: flecha do livramento com Joás e homem revivido ao tocar os ossos do profeta.", tipo: "Contexto final" },
    "Lc 4:27": { titulo: "Citação de Jesus em Nazaré", resumo: "Jesus destaca que muitos leprosos havia em Israel nos dias de Eliseu, mas apenas Naamã, o sírio, foi purificado.", tipo: "Paralelo NT" },
    "Jo 6:9–13": { titulo: "Pães de cevada no NT", resumo: "Cinco pães de cevada e dois peixes alimentam cinco mil homens e sobram doze cestos — eco claro de 2 Rs 4:42–44.", tipo: "Paralelo NT" }
  },

  FAQ_EDITORIAL: [
    { q: "Quem foi o profeta Eliseu?", a: "Eliseu, filho de Safate, natural de Abel-Meolá, foi o discípulo e sucessor escolhido por Deus para substituir Elias no Reino do Norte (Israel) no século IX a.C. Seu nome em hebraico (אֱלִישָׁע) significa 'Meu Deus é salvação'." },
    { q: "O que significa a 'porção dobrada' pedida por Eliseu em 2 Reis 2:9?", a: "Na cultura e lei bíblica (Deuteronômio 21:17), 'porção dobrada' (pi shnayim) designava a parte dupla da herança dada ao filho primogênito. Eliseu não pediu necessariamente realizar o dobro exato de milagres, mas ser o legítimo herdeiro espiritual do ministério de Elias." },
    { q: "Quantos milagres Eliseu realizou?", a: "Embora a tradição popular mencione 14 milagres (contra 7 de Elias), a Bíblia não apresenta uma lista numerada fixa. A contagem varia entre cerca de 14 e 20+ sinais conforme o critério utilizado (se inclui profecias, juízos e o sinal póstumo em 2 Reis 13:21)." },
    { q: "Quais capítulos caem no Vestibular Bíblico 2027 (IEADPE Área 19)?", a: "O foco principal do projeto abrange 2 Reis 2 a 9 (prova prevista para 23/01/2027 às 14h, em Rio Doce Cohab, duração de 1 hora). Eventos de 1 Reis 19 e 2 Reis 10–13 aparecem sinalizados como contexto complementar." }
  ]
};
