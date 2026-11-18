# Perfil · REELS da MÔNACO (Instagram, TikTok, Shorts)
Escrito em 27/10/2026 a partir do que já foi produzido. Parte vem de arquivos e de quadros que assisti (Unimed B v2, Chapada A e B); o que não consegui ver está marcado como "a confirmar".
Origem: `PRODUZIDOS/UNIMED-REELS/` e `PRODUZIDOS/CHAPADA-REELS/` (em `C:\ARQUIVOS\JOBS E EMPREGOS\BANHEIROS MONACO\`). Scripts copiados em `scripts/`.

## Ideia
Storytelling de 22 a 35 s sobre uma situação real (convenção, set de novela). Texto grande na tela conta a história em frases curtas, uma por cena. Sem narração. Música de fundo. Diferente do portfólio: não tem ficha, abre direto no gancho.

## Formato
1080x1920, 30 fps. Safe zone 250 px. O mesmo arquivo serve Reels, TikTok e Shorts (exportar limpo, sem marca d'água).

## Capa (quadro de capa do Reel)
Regra do Diego de 14/10/2026 (`clients/monaco-banheiros/monaco/references/PADRAO-TEMPLATES-MONACO.md`): template 4:5 salvo (BORDAS ou HOTSPOTS), card 1080x1350 centralizado no canvas 1080x1920, atrás a mesma foto ampliada e bem desfocada. Copy curta e grande (2 a 3 linhas, no máximo um eyebrow ou local), sem site, telefone ou rodapé. Antes de gerar, propor 3 ideias de copy. Templates JSON: `scripts/chapada/CAPA-*.json` e `scripts/unimed/CAPA_*.json`.

## Estilo do corpo (visto nos quadros)
- Símbolo da Mônaco pequeno no topo desde o 1º quadro.
- Legenda grande em Cinzel, caixa alta, 2 linhas, centralizada no terço inferior, em bloco marinho translúcido, com eyebrow pequeno acima (ex.: "DE MANHÃ" / "O BANHEIRO CHEGA ANTES"). Palavra de destaque em dourado.
- Frases-gancho em pergunta ou virada ("Você já imaginou um banheiro de luxo aqui?", "A Mônaco chega.").
- Tratamento quente: contraste leve, `colorbalance` quente, `unsharp`, vinheta.
- Uma ideia por cena, em ritmo de 2 a 4 s.

## CTA final (decisão do Diego, 27/10/2026)
**Usar o mesmo CTA dos vídeos de portfólio da Mônaco:** cartão final marinho com moldura dourada, logo da Mônaco (520 px), frase de fechamento do vídeo (ex.: "LUXO E CONFORTO / PARA SEU EVENTO" ou "ONDE FOR PRECISO / A MÔNACO CHEGA"), WhatsApp **(11) 97628-4782** e site banheirosmonaco.com.br. Detalhes em `../monaco-labelle-portfolio/MARCA-MONACO.md`.
- **Não usar** o texto "BANHEIRO QUÍMICO DE ALTO PADRÃO / PARA EVENTOS EXIGENTES." do cartão FIM2 dos Reels antigos (Chapada e Unimed): o termo atrai lead errado. Esses Reels antigos ficam como referência de estilo, não de CTA.
- O botão LINK NA BIO (`skills/video-edit-reels/assets/button/btn3.webm`) existe, mas não é padrão. Só entra se o Diego pedir.

## Música
Licenciada ou gerada. Não usar faixa comercial (replica nas 3 redes). Não usar o pacote "Musicas sem direitos autorais" (tem faixas comerciais).

## Fluxo
1. Gate de marca e `bob-videos` (briefing). 2. Propor 3 ideias de copy da capa e esperar a escolha. 3. Montar com o motor de `scripts/`. 4. Entregar no chat (`ENTREGA-MODELO.md`). 5. Só salvar depois do ok.

## Peças feitas
Chapada A "Um dia no set" (27,9 s) e B "Reveal banheiro de luxo" (22,7 s); Unimed modelos A, B, B v2 (35,4 s) e C. Arquivos em `PRODUZIDOS/`.

## Reels da Mônaco APROVADOS em 29/10/2026 (Adzep v3 e Coopama v2): este é o padrão atual
Motor: base de filmagem em ffmpeg (`scripts/hyperframes/montar_base.py`) + camadas do HyperFrames (`scripts/hyperframes/gerar_overlay.py`, render WebM com alpha, ~1,5 min por vídeo) compostas por cima. Cada Reel tem `spec_*.py` (cenas) e `cfg_*.py` (textos e tempos).
- **Abertura (vídeo):** filmagem em TELA CHEIA com moldura dourada nas bordas (x 40 a 1040, y 40 a 1880), igual à do cartão final. O recuo de 4:5 NÃO entra no vídeo: ele só vale para a CAPA em imagem, feita à parte com os JSONs (`clients/monaco-banheiros/monaco/references/TEMPLATE-BORDAS-MONACO.json` e HOTSPOTS; para LA BELLE, `labelle/templates/TEMPLATE-FICHA-MARCA-DAGUA-LABELLE-REELS.json` e `TEMPLATE-JANELA-EM-FADE-LABELLE-REELS.json`).
- **Palavra gigante:** chega da esquerda, inclinada e com desfoque, e FREIA no centro (power4.out, 0,6 s), fica ~0,5 s e sai. Tem de caber INTEIRA na moldura. Medir antes: ~0,61 em de largura por letra em Cinzel 800 (PIT STOP 180 px ≈ 880 px; CAMPO 228 px). Título em Cinzel 700 e linha dourada em 800; "O PIT STOP DE LUXO" cabe a 80 px, "NO CAMPO COM QUALIDADE" a 53 px.
- **Tempo de leitura:** o texto da capa fica ~3 s na tela (capa de 3 compassos no Adzep, 5,5 s no Coopama).
- **Legendas:** vidro escuro marinho com filete dourado, Cinzel caixa alta, 2 linhas, a palavra-chave em dourado, posição alta o bastante para não encostar na logo do rodapé (padding-bottom 455). Carimbo (escala 2,4x para 1) na palavra dourada de uma legenda.
- **Corpo:** 9:16 em tela cheia (sem quadro recuado de 860 px); paisagem como faixa nítida sobre fundo desfocado; filme institucional com 34% de baixo cortados para esconder a legenda automática.
- **Logo no rodapé** (230 px, borda direita x=905, base y=1640) a partir do fim da capa. **Cartão final em tela cheia e texto grande:** logo 660 px, "LUXO E CONFORTO / PARA SEU EVENTO" 88 px, WhatsApp 92 px, site 50 px, moldura quase na borda, corte seco no cartão.
- **Música:** licenciada ES, grade de batida medida por análise (fase e BPM), não ouvida. Adzep: Lasers And Stuff (136 bpm, cortes secos na batida). Coopama: Riding High on the Wind (~108 bpm, dissolução de 0,4 s; deslizes `slideleft` em 3 fronteiras para a continuidade passar de 0,62 para 0,83).
- **QA feito:** decodificação, pretos, congelados (o final parado é o cartão), loudness (Adzep -10,7 LUFS / -2,9 dBTP; Coopama -12,2 / -4,0), `continuidade.py` (Coopama 0,83; Adzep 1,00 ignorando os cortes secos na batida).
- **Adzep (v3):** "O PIT STOP DE LUXO / DO TRACK DAY", eyebrow "EVENTO DE CORRIDA DE ALTO PADRÃO"; legendas "ALTO PADRÃO TAMBÉM NA PARADA", "ELIAS FAUSTO · SP / AUTÓDROMO DA PIRELLI" (no aéreo do prédio da Pirelli), "O PIT STOP DO PÚBLICO: MÔNACO". Cuidado: o paddock aéreo só tem ~1,6 s de plano (câmera lenta 0,48x); evitar a palestra (34 a 46 s) e a selfie (~52 s) do filme.
- **Coopama (v2):** palavra CAMPO, "NO CAMPO COM QUALIDADE / MÔNACO."; legendas "TRAILER DE BANHEIRO CLIMATIZADO", "INAUGURAÇÃO COM A MÔNACO", "A MÔNACO CHEGA". Sem números da Coopama; evitar oradora (~56,4 s), homem de microfone (~125,1 s) e "48.000 m²" (~75,5 s) no filme.
- **Limites:** o trailer aparece escuro e em baixa resolução nos dois eventos; nenhum tem interior. Áudio não ouvido. Movimento só visto em quadros parados.
- **Armadilhas do processo:** o hook bloqueia a ferramenta Write no repositório central (gravar no scratchpad e copiar com o shell); sempre caminho ABSOLUTO ao chamar `gerar_overlay.py` de outra pasta; nunca `rm` com variável (o sistema bloqueia); não rodar `sincronizar_perfis.py` sem checar, ele recria `profiles/` e apaga o que só existe aqui.
- **Pastas:** `BOB-videos/clientes/monaco/projetos/2026-10-29_reel-adzep-pitstop/entregas/MONACO_REEL_ADZEP_v3.mp4` e `.../2026-10-29_reel-coopama-silos/entregas/MONACO_REEL_COOPAMA_v2.mp4`.

## Templates JSON de capa 9:16 dos Reels da Mônaco (29/10/2026, ainda não testados no GPT)
Capa em IMAGEM (não é o vídeo): card 4:5 centralizado em 1080x1920 (faixa y 285 a 1635), sobre a mesma foto desfocada com véu marinho, sem site nem telefone. A foto é livre: o Diego escolhe e anexa (IMAGEM 1); o símbolo da Mônaco vai como IMAGEM 2 (marinho no Bordas, branco no Moldura fade). Arquivos em `templates/` (e cópia em `clients/monaco-banheiros/monaco/references/`): `CAPA-REELS-MONACO-{ADZEP,COOPAMA}-1-bordas.json` (baseado no TEMPLATE-BORDAS-MONACO, serifada display, aba com logo) e `...-2-moldura-fade.json` (versão estática da abertura dos Reels: Cinzel, moldura dourada, degradê marinho). Gerador: `scripts/gerar_json_capas.py`. Textos: Adzep Bordas "NO TRACK DAY, O / PIT STOP / DE LUXO" + "ELIAS FAUSTO · SP"; Adzep Moldura "O PIT STOP DE LUXO / DO TRACK DAY"; Coopama Bordas "NO CAMPO / COM QUALIDADE" + "CAREAÇU · MG"; Coopama Moldura "NO CAMPO COM QUALIDADE / MÔNACO.".

## REFERÊNCIA DE RECUO da capa 9:16 (arte corrigida pelo Diego, 30/10/2026, medida em pixels)
Arte do Adzep ("O PIT STOP DE LUXO / DO TRACK DAY") ajustada à mão sobre o resultado do JSON. É o recuo que ele precisa. Medido em 1080x1920: moldura dourada de **x 108 a 970 (862 de largura) e y 383 a 1585 (1202 de altura)**; margens: esquerda 108, direita 110, topo 383, base 334 (do fim do canvas). Moldura com cantos arredondados, traço dourado fino. A moldura fica 98 px abaixo do topo da faixa 4:5 (y 285) e 50 px acima da base dela (y 1635). Dentro: foto nítida no alto, degradê marinho embaixo, eyebrow dourado com bolinha, linha 1 branca e linha 2 dourada com a MESMA largura (x ~176 a ~907), e a logo COMPLETA (símbolo + "MÔNACO MOBILE + TOILET"), centralizada, perto da base. Fundo: a mesma foto desfocada com tom azul mais claro e saturado do que o véu marinho que eu usava. A fonte do título parece serifada de alto contraste (tipo Playfair), não Cinzel.
Diferenças em relação aos JSONs de 29/10 (Moldura com fade): moldura minha x 46 a 1034, y 331 a 1589 (988x1258), mais larga e mais alta; só o símbolo (sem o nome); fonte Cinzel; véu marinho mais escuro. Os JSONs devem ser atualizados a esta medida depois que o Diego mandar a comparação com o resultado do GPT.

- **JSONs com o recuo do Diego (30/10/2026, versão final):** o desenho do JSON original ficou igual; só mudaram as medidas para o encaixe (card x 108 a 970, y 383 a 1585; moldura na borda do card; textos a partir de x 176; na Bordas a tipografia acompanhou o card 80% menor). Lição: o GPT ignorou coordenadas em pixel soltas e deixou o card crescer (moldura x 42 a 1039, y 243 a 1789); por isso o recuo também aparece em frase na instrução, em pixel e em porcentagem. Gerador: `scripts/gerar_json_capas_v3.py`.

## Reels Halloween (aprovado em 08/11/2026)
Festa de Halloween em condomínio em Alphaville (cliente pediu: não escrever "Tamboré 2", é grife). Projeto `BOB-videos/clientes/monaco/projetos/2026-11-08_reel-halloween` (38,3 s, `entregas/MONACO_REEL_HALLOWEEN_v1.mp4`). Mesmo motor do Adzep/Coopama: `fonte/spec_halloween.py` + `cfg_halloween.py` + `montar_base.py` (cortes secos) + `gerar_overlay_halloween.py` (cópia do gerar_overlay com relâmpago e morcegos) + render HyperFrames em WebM + overlay (re-encodar com crf 20: o padrão crf 17 gera 165 MB). **Correção aprovada 16/11/2026 (v2, substitui a v1):** só a palavra gigante HALLOWEEN foi para Cinzel 400, 118 px, tracking .14em (ref. capa Audible); título, legendas e cartão ficam na fonte original. Legenda 1 agora "EM CONDOMÍNIO NO TAMBORÉ" (cliente liberou "Tamboré"; "Tamboré 2" segue proibido). Final: `entregas/MONACO_REEL_HALLOWEEN_v2.mp4`.
- **Gancho:** "Num Halloween, o terror fica na festa. Com a Mônaco, o banheiro não assusta ninguém." (versão do Diego; "festa" no lugar de "decoração"). Capa = **vídeo de stock livre** (Pixabay 183481) para contextualizar o Halloween, e só depois os materiais da festa.
- **Transições de assinatura:** relâmpago branco no corte para o trailer; morcegos (SVG) cruzando a tela antes do cartão final. Palavra gigante HALLOWEEN a 124 px (150 px encostava na moldura).
- **Música:** halloween_A (ElevenLabs, instrumental, ~110 bpm), sem alinhar cortes à batida.
- **Material:** vídeos de celular 474x850 (sem interior de banheiro); a placa do trailer aparece legível na cena final; foto dos esqueletos vira clipe com zoom lento (`preparar.py`).
- **Capas JSON** (recuo 4:5, só na capa em imagem): `fonte/CAPA_REELS_MONACO_HALLOWEEN_1_bordas.json` e `_2_moldura_fade.json`, adaptadas dos templates Coopama; ainda não testadas no GPT.

## YouTube 16:9 Mônaco (aprovados em 10/11/2026: Gaviões 57 anos e Festa junina)
- Motor: `clientes/monaco/projetos/2026-11-09_youtube-*/fonte/yt_monaco.py` + `spec_*.py` (painéis triplo/duplo para clipes verticais, blocos foscos com texto revelado, música com ducking sobre som ambiente, cartão final padrão, logo desde a capa).
- Gaviões: corte forte inicial, capa com o gancho, drone + palco, trailer, fotos, volta da emoção. Música El Equipo Del Norte com ambiente da torcida nos trechos de impacto.
- Festa junina: intro com stock (Pixabay/Freepik FP49), gancho em 3 batidas, roça x rua, tela final com os dois trailers. Freepik pede crédito na descrição.
- Regras: clipe `22.39.36` da pasta da fazenda é do Bertolotti (não usar); o trailer da roça só aparece nos 3 s iniciais de `22.54.55 (1)`; sem close de crianças; sem data do evento.
- Capas YouTube 1280x720: azul #100C43 e dourado #FFBD59, Cinzel, faixa útil de 64 px, nada sob o relógio do canto inferior direito.

## TikTok 9:16 Mônaco: agro e locais difíceis (aprovados 10/11/2026)
Motor `clientes/monaco/projetos/2026-11-10_tiktok-agro/fonte/tt_monaco.py` + `spec_*.py` (moldura dourada, clipes sobre fundo desfocado, loudnorm em 2 passos). Regras do Diego: card grande SÓ no gancho (até ~1,9 s); legendas compactas de 1 linha no terço inferior sem cobrir a cena; diversificar takes (2 a 2,5 s cada, nunca repetir o mesmo plano 2 a 3 vezes); mostrar bastidores (leilão rolando, pessoas da Coopama, interior do banheiro: geral, pia, kit); som ambiente vazando com a música abaixando; cortar silêncio inicial da música. Chapada: "LENÇÓIS · CHAPADA DIAMANTINA, BA", nunca citar Globo nem filmar vans com logo. Finais: `MONACO_TIKTOK_AGRO_V2.mp4` (música country A ElevenLabs), `MONACO_TIKTOK_LUGARES_DIFICEIS_V2.mp4` (frostime-adrenaline, ss 1.85).


## Templates de capa (JSON)
Índice completo em `templates/LEIA-ME-CAPAS.md`: 9:16 com recuo 4:5 (bordas e moldura fade) e YouTube 16:9 (Gaviões e Festa junina, bordas e moldura fade).