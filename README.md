# Arena Eliseu v7.0 — Plataforma Bíblica Editorial & Vestibular 2027

Reengenharia completa da plataforma **Arena Eliseu** (2 Reis 2–9 • IEADPE Área 19), evoluindo do formato de quiz escuro para uma **plataforma bíblica editorial responsiva, acessível, instalável (PWA) e pronta para SEO orgânico**, preservando **100% da compatibilidade** com o progresso salvo (`localStorage`: `arena_eliseu_site_v2`) e com o formato de questões já existente no GitHub.

---

## Estrutura de Diretórios

```text
arena-eliseu-v7/
├── index.html                   # HTML5 semântico, CSP, Open Graph, Twitter Card, JSON-LD
├── manifest.webmanifest         # Manifesto PWA (ícones SVG + PNG maskable + shortcuts)
├── sw.js                        # Service Worker v7.0 (cache offline seguro + update banner)
├── icon.svg                     # Emblema vetorial (chama dupla + águas do Jordão)
├── robots.txt                   # Diretrizes de indexação
├── sitemap.xml                  # Sitemap XML (ajuste o slug do repositório!)
├── README.md                    # Este guia de deploy, migração e SEO
├── assets/
│   ├── icon-192.png             # Ícone PWA Android 192×192
│   ├── icon-512.png             # Ícone PWA Android maskable 512×512
│   ├── apple-touch-icon.png     # Ícone iOS 180×180
│   └── og-image.png             # Card social 1200×630 (WhatsApp / X / Facebook)
├── css/
│   └── estilo.css               # Design System v7.0 (Obsidiana & Ouro + Pergaminho Claro + @media print)
└── js/
    ├── utils.js                 # Helpers puros (escapeHtml, busca sem acento, Levenshtein, data BR, áudio, share)
    ├── dados-eliseu.js          # Banco editorial (Linha do Tempo, Mapa, Milagres, Elias×Eliseu, Personagens, Glossário, Hebraico, Contexto)
    ├── questoes.js              # Banco de questões compatível (60 questões, 20 curtas, 24 cards, 5 rodadas)
    ├── storage.js               # Validação e migração automática schema v6 → v7
    └── app.js                   # Controlador principal (Atlas, Quiz, Jogo, Prova, Erros, Plano, PWA)
```

---

## Como Atualizar no GitHub Pages Sem Perder Seus Dados

1. **Preserve seu `js/questoes.js` original se desejar manter exatamente suas 58 questões personalizadas:**
   - Copie todos os arquivos e pastas deste pacote **exceto** `js/questoes.js` (ou compare antes via `git diff`).
   - O `js/app.js` v7.0 lê exatamente as mesmas variáveis globais (`CHAPTERS`, `QUESTIONS`, `SHORT_ANSWERS`, `FAST_CARDS`, `PAIR_SETS`, `KEY_NUMBERS`, `SCHEDULE`).
   - Os novos campos editoriais opcionais em `CHAPTERS` (`contexto`, `hebraico`) degradam com elegância caso não existam no seu arquivo antigo.
2. **Progresso dos usuários (`localStorage`):**
   - A chave `arena_eliseu_site_v2` foi **mantida**. Backups v6 ou anteriores são sanitizados e migrados automaticamente para o schema v7 em `js/storage.js`.
3. **Ajuste o slug do repositório para SEO:**
   - Em `index.html` (`<link rel="canonical">`), `robots.txt` e `sitemap.xml`, substitua `SEU-REPOSITORIO` pelo nome real do seu repositório em `https://ao12marcelo2011-hue.github.io/<repositorio>/`.
   - Em `og:image`, caso o WhatsApp/Facebook não resolva `./assets/og-image.png`, use a URL absoluta `https://ao12marcelo2011-hue.github.io/<repositorio>/assets/og-image.png`.
4. **Commit seguro:**
   ```bash
   git checkout -b v7-editorial
   # copie os arquivos desejados
   git add .
   git commit -m "feat: reengenharia editorial Arena Eliseu v7.0 (Atlas, Mapa, Milagres, SEO, PWA)"
   git push -u origin v7-editorial
   ```
   Abra o preview/branch ou faça merge para `main` e aguarde o GitHub Pages atualizar (forçando atualização em **Plano → Diagnóstico → Forçar atualização**).

---

## Principais Melhorias e Correções (v6.0 → v7.0)

- **Plataforma Editorial Completa (Atlas):** Trilha aprimorada, **Linha do Tempo (18 marcos)**, **Mapa esquemático SVG interativo (13 localidades)**, **Índice de Milagres com Estudo Individual em Modal** (separando claramente texto bíblico, contexto histórico, termo hebraico, paralelo e interpretação teológica), **Comparação Elias × Eliseu**, **Personagens**, **Glossário & Hebraico** e **Contexto Histórico** (incluindo notas sobre Estela de Mesa e Obelisco Negro).
- **Modo de Leitura & Acessibilidade (WCAG AA):** Tema duplo (**Obsidiana & Ouro Antigo** / **Pergaminho Claro**), alternância **Serif / Sans**, ajuste **A− / A+**, `skip-link`, foco visível, `prefers-reduced-motion`, `aria-live`, `Escape` nos modais e folha de impressão limpa (`@media print`).
- **Correções da auditoria v6.0:**
  - Toast movido para o **topo** (não encobre botões de Flashcards, Jogo ou Gabarito).
  - Filtro `Todos os tipos` e `Embaralhar A–D` **ocultos** fora do modo Quiz.
  - Flashcard com **reset instantâneo** (`no-anim`) evitando flash de texto espelhado.
  - Resposta curta limpa o campo ao clicar em **Revelar resposta**.
  - Jogo exibe **XP total exato** (ex.: `+90 XP = 60 pares + 30 bônus`) + novo modo **Ordem Cronológica**.
  - Simulado exibe banner explícito em **Múltipla seleção (MS)**, badges **✓ Acertou / ✗ Errou** e filtro **Todas / Só erros**.
  - Desempenho por capítulo trata **empates** corretamente.
  - Histórico exibe data brasileira (**DD/MM/AAAA**), `user-select: none` em botões/medalhas/pílulas, `Material:` separado de `Local:`, `Rio&nbsp;Doce&nbsp;Cohab` sem quebra órfã e instrução fallback de instalação PWA.

---

## Preparação para SEO, Search Console, GA4 e Google Ads

- **Google Search Console:** publique `robots.txt` e `sitemap.xml` com a URL absoluta e adicione a meta tag de verificação no `<head>`.
- **Analytics (GA4) e Google Ads futuros (não inclusos para preservar zero rastreamento e Core Web Vitals):**
  - Se futuramente desejar monetizar ou medir tráfego, implemente **Consent Mode v2** + banner de consentimento antes de carregar `gtag.js`, respeitando especialmente a LGPD (e públicos escolares/jovens).
  - Para AdSense, crie `ads.txt` na raiz e posicione anúncios **fora** de Quiz, Simulado e Caderno de Erros para nunca prejudicar a experiência de estudo.

---

## Nota Bíblica e Histórica

Os registros editoriais diferenciam explicitamente **texto bíblico** (`1–2 Reis`), **contexto histórico / arqueologia** (como Estela de Mesa e Obelisco Negro) e **interpretação teológica**. Referências externas fora de `2 Reis 2–9` (como `1 Rs 19` e `2 Rs 13:14–21`) estão sinalizadas como **contexto complementar**.
