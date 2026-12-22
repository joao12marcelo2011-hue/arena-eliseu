/* =====================================================================
   Arena Eliseu — Dados de Leitura Bíblica & Roteiro Guiado (2 Reis 2–9)
   Global exposta: window.BIBLIA_2REIS
   Versão: 1.0 (compatível com v8.0 / v8.2 — zero conflito com CHAPTERS)

   COMO ADICIONAR O TEXTO BÍBLICO (sem mexer em JSON nem quebrar vírgulas):
   1. Escolha uma tradução em domínio público (ex.: Almeida 1911 / Bíblia Livre)
      ou com autorização expressa para publicação.
   2. Cole os versículos dentro das crases de textoBruto: `` do capítulo,
      um versículo por linha, começando pelo número:
        1 Texto do primeiro versículo...
        2 Texto do segundo versículo...
   3. O leitor converte automaticamente (aceita "1 ", "1. ", "1) ", "1 - ",
      "1: " e números sobrescritos "¹ ") e avisa no console se faltar versículo.
   4. Evite crases (`) e o padrão "${" dentro de textoBruto.

   COMO ADICIONAR ÁUDIOS E VÍDEOS (quando estiverem prontos):
   - MP3 local (pasta ./media/): url: "./media/2rs-02-leitura.mp3"
   - YouTube (link normal ou encurtado): url: "https://youtu.be/SEU_ID"
   - Deixe url: "" enquanto o arquivo não existir (nada é baixado à toa).
   ===================================================================== */

(() => {
  "use strict";

  window.BIBLIA_2REIS = {
    meta: {
      livro: "2 Reis",
      intervalo: "2–9",
      totalCapitulos: 8,
      totalVersiculos: 242,
      versaoTexto: "Tradução pendente — insira versão de domínio público ou autorizada (ex.: Almeida 1911 / Bíblia Livre)",
      avisoDireitos: "Para publicar online na Área 19, prefira tradução em domínio público ou com permissão da editora."
    },
    chapters: [
      {
        cap: 2,
        ref: "2 Rs 2:1–25",
        titulo: "Sucessão e Betel",
        totalVersos: 25,
        resumo: "Despedida de Elias, pedido da porção dobrada, travessia do Jordão, subida no redemoinho, cura das águas em Jericó e o episódio de Betel.",
        numeros: ["3 pedidos", "50 profetas", "3 dias de busca", "42 rapazes"],
        hebraico: {
          termo: "פִּי שְׁנַיִם",
          translit: "pi shnayim",
          nota: "Expressão do direito do primogênito (Dt 21:17): 'porção dobrada', legitimando Eliseu como sucessor espiritual de Elias."
        },
        pegadinha: "Não confunda o ponto de partida (Gilgal) com a cidade das águas curadas (Jericó) nem com o local das duas ursas (Betel). Elias subiu num redemoinho depois que o carro e os cavalos de fogo os separaram (v. 11).",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 2", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 2", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 2", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 10, titulo: "A rota final e a porção dobrada", foco: "Gilgal → Betel → Jericó → Jordão. Elias pede 3 vezes para Eliseu ficar (vv. 2, 4, 6); 50 filhos dos profetas observam de longe (v. 7)." },
          { de: 11, ate: 18, titulo: "Redemoinho, capa e travessia", foco: "Carro e cavalos de fogo separam mestre e discípulo; Elias sobe num redemoinho (v. 11). Eliseu fere o Jordão e 50 profetas procuram Elias por 3 dias (vv. 16–17)." },
          { de: 19, ate: 22, titulo: "Cura das águas em Jericó", foco: "Com um prato novo e sal lançado na nascente, as águas ruins e a esterilidade da terra são sanadas." },
          { de: 23, ate: 25, titulo: "Zombaria em Betel", foco: "Duas ursas saem do bosque e despedaçam 42 rapazes; em seguida, Eliseu segue ao Monte Carmelo e retorna a Samaria." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 3,
        ref: "2 Rs 3:1–27",
        titulo: "Aliança dos 3 Reis",
        totalVersos: 27,
        resumo: "Jorão de Israel, Josafá de Judá e o rei de Edom marcham contra Mesa de Moabe; falta de água no deserto, covas no vale e vitória parcial.",
        numeros: ["3 reis", "7 dias", "100 mil cordeiros", "100 mil carneiros"],
        hebraico: {
          termo: "גֵּבִים גֵּבִים",
          translit: "gevim gevim",
          nota: "'Muitas covas' abertas no vale seco em obediência pela fé antes que a água chegasse (v. 16)."
        },
        pegadinha: "O tributo anual de Moabe incluía 100 mil cordeiros E 100 mil carneiros com a lã. Quem pediu um tangedor antes de profetizar foi Eliseu (v. 15). Jorão tirou a coluna de Baal, mas manteve os pecados de Jeroboão (vv. 2–3).",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 3", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 3", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 3", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 3, titulo: "Avaliação do reinado de Jorão", foco: "Jorão (filho de Acabe) remove a coluna de Baal, mas não abandona os pecados de Jeroboão." },
          { de: 4, ate: 10, titulo: "Revolta de Mesa e sede no deserto", foco: "Mesa deixa de pagar 100 mil cordeiros e 100 mil carneiros com lã. Os 3 reis marcham 7 dias sem água pelo deserto de Edom." },
          { de: 11, ate: 20, titulo: "O tangedor e as covas no vale", foco: "Eliseu atende por respeito a Josafá, pede um tangedor (v. 15) e anuncia água sem vento nem chuva; a água vem do caminho de Edom pela manhã." },
          { de: 21, ate: 27, titulo: "Águas vermelhas ao sol e Quir-Haresete", foco: "Os moabitas confundem o reflexo do sol com sangue; derrotados e cercados, Mesa sacrifica o filho primogênito sobre o muro." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 4,
        ref: "2 Rs 4:1–44",
        titulo: "Azeite, Suném e Pães",
        totalVersos: 44,
        resumo: "Quatro milagres de provisão e vida: azeite da viúva, filho da sunamita (promessa e ressurreição), caldo purificado e 20 pães multiplicados.",
        numeros: ["2 filhos", "7 espirros", "20 pães", "100 homens"],
        hebraico: {
          termo: "שָׁלוֹם",
          translit: "shalom",
          nota: "'Está tudo bem' — resposta serena e confiante da mulher sunamita mesmo diante da perda do filho (vv. 23, 26)."
        },
        pegadinha: "O caldo envenenado e a multiplicação dos 20 pães ocorrem em Gilgal (vv. 38–44), mas o homem que trouxe os pães veio de Baal-Salisa. O bordão levado por Geazi não ressuscitou o menino.",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 4", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 4", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 4", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 7, titulo: "Azeite da viúva", foco: "Com apenas uma botija de azeite e vasilhas emprestadas, a viúva paga o credor e livra seus 2 filhos da servidão." },
          { de: 8, ate: 17, titulo: "Hospitalidade da sunamita", foco: "A mulher prepara um quarto com cama, mesa, cadeira e candeeiro; Eliseu promete um filho no prazo de um ano." },
          { de: 18, ate: 37, titulo: "Ressurreição do menino", foco: "A sunamita responde 'shalom' e busca Eliseu no Monte Carmelo. O bordão de Geazi falha; Eliseu ora e o menino espirra 7 vezes (v. 35)." },
          { de: 38, ate: 41, titulo: "Caldo purificado em Gilgal", foco: "Em tempo de fome, ervas/frutos silvestres venenosos geram 'morte na panela'; Eliseu joga farinha e torna a comida própria." },
          { de: 42, ate: 44, titulo: "20 pães para 100 homens", foco: "Homem de Baal-Salisa traz 20 pães de cevada das primícias e espigas verdes; todos comem e ainda sobra." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 5,
        ref: "2 Rs 5:1–27",
        titulo: "Naamã e Geazi",
        totalVersos: 27,
        resumo: "Cura do general sírio Naamã por meio de 7 mergulhos no Jordão, fé de uma menina cativa e juízo sobre a ganância de Geazi.",
        numeros: ["7 mergulhos", "10 talentos", "6.000 siclos", "2 mulas / 2 sacolas"],
        hebraico: {
          termo: "צָרַעַת",
          translit: "tzara'at",
          nota: "Termo amplo para afecções de pele e impureza ritual na narrativa bíblica, mais abrangente que apenas a hanseníase moderna."
        },
        pegadinha: "Geazi pediu 1 talento de prata e 2 mudas de vestes, mas Naamã insistiu em dar 2 talentos de prata em 2 sacolas (v. 23). A lepra passou a Geazi e à sua descendência (v. 27).",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 5", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 5", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 5", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 8, titulo: "A menina cativa e a carta real", foco: "Naamã traz 10 talentos de prata, 6.000 siclos de ouro e 10 mudas de vestes. O rei de Israel rasga as vestes, e Eliseu chama Naamã." },
          { de: 9, ate: 14, titulo: "Os 7 mergulhos no Jordão", foco: "Eliseu envia mensageiro sem sair à porta. Naamã compara o Jordão com Abana e Farpar, mas cede ao conselho dos servos e é curado." },
          { de: 15, ate: 19, titulo: "Gratidão e carga de terra", foco: "Eliseu recusa presentes; Naamã pede terra equivalente à carga de 2 mulas e perdão ao acompanhar o rei no templo de Rimom ('Vai em paz')." },
          { de: 20, ate: 27, titulo: "Ganância e juízo de Geazi", foco: "Geazi corre atrás de Naamã, mente ao pedir presentes e recebe 2 talentos em 2 sacolas e 2 vestes; ao voltar, é atingido pela lepra." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 6,
        ref: "2 Rs 6:1–33",
        titulo: "Machado, Dotã e Cerco",
        totalVersos: 33,
        resumo: "Ferro de machado que flutua no Jordão, exército invisível de fogo em Dotã, banquete aos sírios cegos e fome extrema no cerco de Samaria.",
        numeros: ["Dotã", "80 peças de prata", "5 peças de prata", "1/4 de cab"],
        hebraico: {
          termo: "סַנְוֵרִים",
          translit: "sanwerim",
          nota: "Ofuscamento / cegueira momentânea aplicada aos sírios (ocorre apenas aqui e em Gn 19:11)."
        },
        pegadinha: "Em Dotã, Eliseu não matou os sírios cegos: levou-os a Samaria e mandou servir banquete e soltá-los (vv. 22–23). Na fome, cabeça de jumento = 80 peças de prata e 1/4 de cab de esterco de pombas = 5 peças de prata.",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 6", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 6", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 6", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 7, titulo: "O ferro do machado flutua", foco: "Ao ampliar a casa dos profetas junto ao Jordão, o ferro emprestado cai na água; Eliseu lança um pedaço de madeira e ele flutua." },
          { de: 8, ate: 14, titulo: "Emboscadas descobertas e cerco em Dotã", foco: "Eliseu alerta o rei de Israel sobre os planos do rei da Síria, que envia cavalos e carros para cercar Eliseu em Dotã." },
          { de: 15, ate: 23, titulo: "Carros de fogo e banquete em Samaria", foco: "O servo tem os olhos abertos e vê o monte cheio de cavalos e carros de fogo; os sírios sofrem sanwerim, são levados a Samaria e liberados após banquete." },
          { de: 24, ate: 33, titulo: "Cerco de Ben-Hadade e fome severa", foco: "Preços absurdos em Samaria (80 e 5 pratas), drama das duas mulheres e ameaça do rei de Israel contra Eliseu." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 7,
        ref: "2 Rs 7:1–20",
        titulo: "Libertação de Samaria",
        totalVersos: 20,
        resumo: "Profecia de fartura em 24 horas, incredulidade do capitão, descoberta do acampamento sírio vazio pelos 4 leprosos e cumprimento do juízo na porta.",
        numeros: ["1 siclo", "2 medidas", "4 leprosos", "5 cavalos / 2 carros"],
        hebraico: {
          termo: "יוֹם בְּשׂוֹרָה",
          translit: "yom besorah",
          nota: "'Dia de boas novas' — proclamação dos quatro leprosos ao perceberem que não podiam calar a notícia da libertação (v. 9)."
        },
        pegadinha: "No v. 1, 1 medida de farinha fina custaria 1 siclo e 2 medidas de cevada também custariam 1 siclo. O capitão não morreu em batalha, mas pisoteado pelo povo à porta da cidade.",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 7", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 7", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 7", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 2, titulo: "Promessa de fartura e incredulidade", foco: "Eliseu anuncia preços normais para o dia seguinte à porta de Samaria; o capitão duvida ('janelas no céu') e ouve a sentença." },
          { de: 3, ate: 11, titulo: "Os 4 leprosos e o 'dia de boas novas'", foco: "Deus fez os sírios ouvirem ruído de carros e cavalos (temeram heteus e egípcios) e fugirem. Os 4 leprosos entram, comem e decidem avisar a cidade." },
          { de: 12, ate: 16, titulo: "Verificação e saque do arraial", foco: "Dos 5 cavalos restantes citados, o rei manda enviar 2 carros; a trilha de objetos até o Jordão confirma a fuga, cumprindo o preço profetizado." },
          { de: 17, ate: 20, titulo: "Fim do capitão na porta", foco: "Encarregado da porta da cidade, o capitão incrédulo é atropelado pela multidão: viu a fartura, mas não comeu dela." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 8,
        ref: "2 Rs 8:1–29",
        titulo: "Sunamita e Hazael",
        totalVersos: 29,
        resumo: "Aviso de 7 anos de fome e restituição das terras da sunamita, encontro dramático com Hazael em Damasco e panorama dos reis Jeorão e Acazias em Judá.",
        numeros: ["7 anos de fome", "40 camelos", "Damasco", "Atalia (v. 18)"],
        hebraico: {
          termo: "וַיֵּבְךְּ",
          translit: "vayyevk",
          nota: "'E chorou' (v. 11) — reação humana e compassiva de Eliseu diante dos males que Hazael infligiria a Israel."
        },
        pegadinha: "A sunamita foi para a terra dos filisteus (não para o Egito). Quem sufocou Ben-Hadade com pano grosso/cobertor molhado foi Hazael (v. 15). Não confunda Jorão de Israel (filho de Acabe) com Jeorão de Judá (filho de Josafá, casado com Atalia, v. 18).",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 8", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 8", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 8", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 6, titulo: "Fome de 7 anos e restituição", foco: "A sunamita vive na terra dos filisteus. Ao voltar, chega exatamente enquanto Geazi relata ao rei a ressurreição do seu filho, e recupera casa e terras." },
          { de: 7, ate: 15, titulo: "Eliseu em Damasco e Hazael", foco: "Ben-Hadade envia Hazael com carga de 40 camelos. Eliseu fita Hazael e chora (v. 11); ao voltar, Hazael sufoca o rei com um pano grosso molhado." },
          { de: 16, ate: 24, titulo: "Jeorão de Judá", foco: "Filho de Josafá e marido de Atalia (linhagem de Acabe, v. 18). Durante seu reinado, Edom e Libna se revoltam." },
          { de: 25, ate: 29, titulo: "Acazias de Judá e Ramote-Gileade", foco: "Acazias alia-se a Jorão de Israel contra Hazael; Jorão é ferido em Ramote-Gileade e retorna a Jezreel." }
        ],
        textoBruto: "",
        versos: []
      },
      {
        cap: 9,
        ref: "2 Rs 9:1–37",
        titulo: "Unção de Jeú e Jezabel",
        totalVersos: 37,
        resumo: "Eliseu envia um discípulo para ungir Jeú em Ramote-Gileade; execução do juízo sobre Jorão, Acazias e Jezabel no contexto de Jezreel.",
        numeros: ["Ramote-Gileade", "Campo de Nabote", "2 ou 3 eunucos", "Megido"],
        hebraico: {
          termo: "חֶלְקַת נָבוֹת",
          translit: "chelqat Nabot",
          nota: "O 'campo de Nabote' — cenário simbólico da retribuição justa sobre Jorão pela injustiça cometida por Acabe (vv. 25–26)."
        },
        pegadinha: "Eliseu não foi pessoalmente a Ramote-Gileade: enviou um dos filhos dos profetas (v. 1). Jeú era filho de Josafá e neto de Ninsi (vv. 2, 14), chamado 'filho de Ninsi' no v. 20. De Jezabel restaram apenas crânio, pés e palmas das mãos (v. 35).",
        media: {
          audioLeitura: { url: "", titulo: "Leitura bíblica — 2 Reis 9", duracao: "" },
          audioGuia: { url: "", titulo: "Áudio explicativo e pegadinhas — Cap. 9", duracao: "" },
          videoResumo: { url: "", titulo: "Resumo em vídeo (NotebookLM) — Cap. 9", duracao: "" }
        },
        secoes: [
          { de: 1, ate: 13, titulo: "Unção secreta e proclamação de Jeú", foco: "Eliseu envia um jovem profeta a Ramote-Gileade para ungir Jeú (filho de Josafá, neto de Ninsi) e ordena fuga imediata; os oficiais o proclamam rei." },
          { de: 14, ate: 26, titulo: "Cavalgada furiosa e campo de Nabote", foco: "O atalaia reconhece o jeito de conduzir de Jeú ('filho de Ninsi', v. 20). Jorão morre flechado e é lançado no campo de Nabote." },
          { de: 27, ate: 29, titulo: "Morte de Acazias de Judá", foco: "Acazias foge, é ferido mortalmente, morre em Megido e é levado pelos servos para sepultamento em Jerusalém." },
          { de: 30, ate: 37, titulo: "Queda e fim de Jezabel", foco: "Em Jezreel, 2 ou 3 eunucos obedecem a Jeú e lançam Jezabel da janela. Os cães a devoram, restando crânio, pés e palmas das mãos (v. 35)." }
        ],
        textoBruto: "",
        versos: []
      }
    ]
  };
})();
