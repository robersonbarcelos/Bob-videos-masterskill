# Perfil · REELS da LA BELLE (em construção)
Criado em 27/10/2026. Ainda não existe nenhum Reel da LA BELLE pronto. Base: o perfil de Reels da Mônaco (`../reels-monaco/PERFIL.md`) e as regras de marca da LA BELLE (`../monaco-labelle-portfolio/MARCA-LABELLE.md`).

## Regras fixas
- Sem narração. Só vídeo, motion, legendas e música de fundo (licenciada, pois replica em Reels, TikTok e Shorts).
- Marca: LA BELLE chega e fica. Nunca prometer ar-condicionado, festa de 1 dia, citar Mônaco, usar travessão ou "a gente". Voz "nós", sereno e prático.
- Identidade: creme e dourado, Cormorant + Jakarta. **Logo LA BELLE sempre visível no rodapé desde o 1º quadro** (padrão do portfólio, nunca remover).
- 1080x1920, safe zone 250 px, 30 a 45 s, mesmo arquivo para as 3 redes.

## Diferença para o portfólio
O portfólio abre com a ficha (véu creme, moldura, pílula). O Reel abre direto no gancho: cena em tela cheia com a headline grande e cortes mais rápidos (2 a 3 s). A forma exata da capa ainda precisa ser conciliada com a regra de capa 9:16 da Mônaco (template 4:5 centralizado sobre foto desfocada, copy curta sem rodapé). **CAPA ESCOLHIDA pelo Diego (27/10/2026): PADRÃO.** Card 4:5 (1080x1350) centralizado sobre a mesma foto desfocada e escurecida, moldura dourada fina, eyebrow dourado, headline em Cormorant alinhada à esquerda (fora da borda direita onde ficam os botões), logo LA BELLE no rodapé do card. Modelo: `capas-teste/CAPA_REELS_LABELLE_2_PADRAO.png`, gerado por `capas-teste/capas_reels.py`. A capa de gancho foi descartada.

## Primeiro Reel: storytelling da entrega Porte (rascunho, não aprovado)
Fontes: pastas 09 Içamento, 10 Evento da Porte e 11 Escada. Linha do tempo: chegada, subida pela escada, evento, saída por içamento.
- **Headline do gancho (aprovada):** "Subiu pela escada. Desceu pelo ar."
- **Legendas aprovadas:** "Da rua até o evento, no braço" e "Para desmobilizar, pelo ar". Usar "desmobilização" como termo técnico do cliente.
- **Estrutura proposta (~40 s):** gancho com o módulo suspenso na fachada (0 a 3 s) · chegada: caminhão cintado, paleteira, porta de vidro (3 a 10 s) · subida: equipe com o módulo, câmera na escada a até 3x, módulo inclinado no patamar (10 a 22 s) · evento: laje, cabines com LED, interior (22 a 30 s) · saída: guincho no terraço, içamento completo, carga no caminhão (30 a 38 s) · cartão final (38 a 41 s).
- **CTA (decisão do Diego, 27/10/2026):** o mesmo cartão final dos vídeos de portfólio da LA BELLE (creme, logo, "Um banheiro, como o banheiro da sua casa, *pelo tempo que você precisar*", "ATENDEMOS TODO O BRASIL", WhatsApp (11) 95223-2818, banheiroslabelle.com.br). Ver `../monaco-labelle-portfolio/MARCA-LABELLE.md`.
- **Decisões do Diego (27/10/2026):** pode citar a Porte e o Metria 624 na tela neste Reel. Música: escolha minha na pasta `MUSICAS PARA USAR/ESTILOS INSTITUCIONAL`, faixa **ES_Moving Up (Origo)**, entrando em ~74 s da faixa (build contínuo de ~40 s), ganho 2,5 e limitador. Medida por energia, não ouvida.
- **Motor:** `C:\ARQUIVOS\JOBS E EMPREGOS\BANHEIROS MONACO\PRODUZIDOS\LABELLE-REELS\PORTE-STORYTELLING
eel.py` (Python + PIL + ffmpeg). Os primeiros 3,8 s são a própria capa padrão animada; depois cenas em tela cheia, legenda em cartão creme, logo no rodapé (borda direita x=905, base y=1640) e cartão final do portfólio.

## Templates de capa para o GPT (27/10/2026, ainda não testados)
`templates/TEMPLATE-FICHA-MARCA-DAGUA-LABELLE-REELS.json` (ficha com marca d'água, estilo portfólio) e `templates/TEMPLATE-JANELA-EM-FADE-LABELLE-REELS.json` (cena nítida em cima dissolvendo no creme). Cada um pede 2 anexos: foto (imagem 1) e logo LA BELLE dourada (imagem 2). Cópia também em `clients/monaco-banheiros/labelle/templates/`.

## CTA das legendas de post (decisão do Diego, 27/10/2026)
A legenda fecha com o mesmo CTA do último cartão dos vídeos LA BELLE: "Um banheiro, como o banheiro da sua casa, pelo tempo que você precisar." + "Atendemos todo o Brasil" + WhatsApp (11) 95223-2818 + banheiroslabelle.com.br.

## TikTok / Reels / Shorts: Bertolotti e FIERGS (aprovados em 05/11/2026)
Projetos em `BOB-videos/clientes/labelle/projetos/2026-11-05_tiktok-bertolotti` (26,8 s, estilo 2 tipográfico rápido) e `2026-11-05_tiktok-fiergs` (33,9 s, estilo 1 capa padrão). Motor: `fonte/reel.py` (`python -X utf8 reel.py rest|fiergs [still]`), um só arquivo, mesmo para os dois estilos. Música gerada pela API do ElevenLabs (`/v1/music`, instrumental, chave em BOB-videos/.env): `rest_B` e `fiergs_C`, normalizadas (loudnorm -14) e baixadas 1,5 dB no fim (o AAC voltava a 0 dB).
- **Gancho sempre sobre card fosco** (vidro desfocado + tom petróleo, borda dourada fina): pedido do Diego nos dois vídeos, função `frost()`.
- **Legenda descreve o que a imagem mostra** e a LA BELLE nunca aparece como "os sanitários do evento": usar "LA BELLE: opção de banheiro com conforto" (o totem de sanitários é da marca do evento).
- **Citar sempre local e nome:** restaurante "Armazém Bertolotti · Extrema MG"; FIERGS abre na fachada, mostra a entrada com o nome do evento (55ª Convenção Nacional Unimed), pílula fixa "FIERGS · PORTO ALEGRE" ao lado da logo e rota SP → POA com contador até 1.100 km.
- **Evitar:** trailer Mônaco e marca Mônaco, selo Tripadvisor, rostos de criadoras, legendas queimadas de terceiros, data do celular nas fotos (cortar o rodapé).
- **Margem TikTok:** legendas acima de y 1506; logo no padrão (base y 1640).

## Porte dividida em 2 vídeos: Escada e Içamento (aprovados em 06/11/2026)
O cliente pediu para desmembrar o reel "Subiu pela escada. Desceu pelo ar." em dois posts independentes, **sem dizer que foi o mesmo evento** (evita a dúvida "por que não desceu pela escada?"; o motivo real, não divulgar: alguém do evento achou a escada perigosa e pagou pelo içamento). Projetos em `BOB-videos/clientes/labelle/projetos/2026-11-06_tiktok-porte-escada` (35,2 s) e `..._tiktok-porte-icamento` (27,1 s); motor `fonte/reel.py` (modos `escada` e `icamento`, mesma base do FIERGS). Músicas da pasta `MUSICAS PARA USAR/mais rock`: escada = alexguz-heavy-machine-indie, içamento = damhall-biker-trail.
- **Ganchos aprovados:** escada "Precisa de um banheiro e o acesso é só por escada? Nós levamos até você."; içamento "Prédio, sacada ou terraço? Nós içamos o banheiro até você." (içamento tratado como chegada e saída, não só desmobilização).
- **Regra de separação:** nenhum trecho repetido; fora do içamento a laje, o painel de cubos e as cabines com LED; fora da escada a fachada de vidro, o terraço com guincho e o caminhão; a calçada com paleteira (`23.13.30`, `17.19.03`) fica fora dos dois; sem datas, sem Metria 624.
- **Material-chave:** a subida de verdade está em `ok 11\...2026-10-24 at 17.19.02.mp4` (208 s, equipe com o módulo no vão da escada). O içamento visto de cima está em `OK 09\...23.13.32 (2).mp4`. O reel misto antigo (`LABELLE_REEL_PORTE_v2`) foi substituído por esses dois.
- **Pendente:** o cliente vai mandar outro vídeo de içamento; se mostrar um módulo subindo, o "até você" do gancho fica honesto.

## YouTube horizontal: Rei Charles, dois aniversários (aprovado em 08/11/2026)
Primeiro vídeo 16:9 (1920x1080, 1 min 40 s) da LA BELLE. Projeto `BOB-videos/clientes/labelle/projetos/2026-11-07_youtube-rei-charles`, motor `fonte/youtube.py` (Python + PIL + ffmpeg, modo `still` gera a folha de quadros). Conceito: curiosidade primeiro (matéria da CNN Brasil), virada em dois golpes ("Tá, mas onde a LA BELLE entra nessa história?" e "E a LA BELLE esteve presente"), evento no consulado britânico em SP no final. Sem narração; música realeza_A gerada no ElevenLabs (90 s, estendida por acrossfade).
- **Texto em blocos de 3 a 4 linhas** (30 a 50 palavras) em card fosco no rodapé, linhas entrando por ordem de leitura; frases soltas não contextualizam. Gancho e virada em card fosco central.
- **Só mídia livre**, sem pedir autorização: Wikimedia OGL e CC BY (evitar CC BY-SA e fotos com outras figuras fora de contexto, como o Biden) e Pixabay. Créditos NÃO vão no cartão final: vão na descrição (`CREDITOS_PARA_DESCRICAO.md`). YouTube de terceiros só com autorização.
- **Discrição do cliente:** não citar o cônsul nem a residência; dizer "consulado britânico em São Paulo". Cortar as legendas queimadas do vídeo do cliente (20 a 28% do topo). Sem içamento nesse vídeo.
- **Fato:** usar a versão da CNN (aniversário real em 14 de novembro, oficial em junho por causa do clima, tradição atribuída a George II em 1748); a explicação "quando nasce e quando é coroado" do áudio do cliente não confere.


## YouTube INSTITUCIONAL 16:9 (aprovado em 10/11/2026, V4, 1 min 11 s)
Projeto `clientes/labelle/projetos/2026-11-10_youtube-institucional` (final em `entregas/LABELLE_INSTITUCIONAL_V4.mp4`). Vídeo que apresenta a empresa para quem não conhece, ordem: marca, conceito, módulo, modelos, versões, acesso, eventos, contato. **Exceção ao "sem narração": este formato TEM narração** (pedido do Diego).
- **Estrutura (8 cenas, ~71 s):** 1 abertura tela cheia (logo oficial + slogan em 2 linhas) · 2 transição "fecha ao centro" para o painel (card claro à esquerda, fotos do interior à direita) com "Cabines de luxo / Eventos · Reformas · Gravações / Em todo o Brasil" · 3 "Cada módulo chega pronto" (Espelho, Pia, Gabinete, Iluminação com marcadores numerados na foto) · 4 quatro modelos em cartões com medidas do site (L × P × A: 1,0×1,2×2,7 · 2,0×1,2×2,7 · 1,0×1,2×2,7 com chuveiro · 2,0×1,2×2,7 PNE) · 5 duas versões (ligada à rede local x autossuficiente) com desenho VETORIAL detalhado do módulo (`fonte/diagrama_s5.py`) · 6 acesso ("Se o acesso é difícil, nós chegamos até você": calçada, escada, laje com içamento, desmobilização com segurança, clipes Porte) · 7 mosaico "Onde já atendemos" (Convenções, Feiras, Festivais, Gravações, Restaurantes (reformas), Eventos corporativos; SEM local nos rótulos) · 8 cartão final padrão.
- **Cartão final:** o padrão da LA BELLE (logo, slogan, WhatsApp (11) 95223-2818, site) com a linha "ATENDEMOS TODO O BRASIL" SEM "desde 1994", e slogan em 2 linhas ("Um banheiro, como o banheiro da sua casa," / "pelo tempo que você precisar"). Na abertura, o slogan também em 2 linhas (nunca deixar "da sua casa," sozinho).
- **Logo:** usar `_LOGOS-MONACO-LABELLE/labelle/logo_labelle_oficial_transparente.png` (do `Logo-Fundo-Branco.pdf` do cliente, estrela dourada com linha, "BANHEIROS LABELLE", gradiente metálico). Não usar `logo_labelle_dourado.png` aqui.
- **Narração:** voz clonada de IA (autorizada pelo Diego) "A2 expressiva": ElevenLabs voice_id KYZLS4j6pmVPuavyqV8T, eleven_multilingual_v2, stability 0.35, similarity 0.85, style 0.4, speaker boost, speed 0.95, pt. **Nome falado: "LáBelle" (junto, sem espaço).** As frases com a marca ("Esta é a LáBelle: cabines de luxo para eventos, reformas e gravações, em todo o Brasil." e "Somos a LáBelle. Chame a nossa equipe e peça o seu orçamento.") são TRECHOS do áudio aprovado `A2_junto1_LaBelle.mp3`, nunca regenerados (gerar o texto inteiro de uma vez distorceu o final de "LáBelle"). Demais blocos gerados um a um com `previous_text`/`next_text` e igualados em volume; PNE escrito "pêeneé" (junto, falado corrido). Receita completa em `fonte/montar_narracao_v3.py` + `audio/vozes/blocos/`.
- **Música:** M1 piano e cordas (ElevenLabs Music, 75 s, instrumental, inspirador), volume 0,27 sob a voz, fade 1,5 s e saída 2,4 s. Mix final com loudnorm de 2 passes (I=-14, TP=-1.5, linear) e -1,5 dB.
- **Motion:** HyperFrames (`fonte/gerar_video_completo.py`, uma composição 1920x1080, tempos ancorados nas palavras da narração por `NARRACAO_A2_palavras.json`). Render ~3 min. Curvas `softLand`, `accelExit`, `softInOut` da biblioteca. Paleta creme #FAF7F1, petróleo #043333, dourado #B7881D (texto pequeno #8A6410/#A47A14 para contraste). Texto sobre fundo desfocado sempre em pílula/cartão creme.
- **Nunca neste formato:** "1994" ou qualquer ano, tempo de montagem, preço, casamento/festa de 1 dia, Mônaco, material de novela/Globo, local nos rótulos do mosaico.
- **Imagens de banco** (Pexels): A1 convenção, B4 feira, C4 festival, E1 gravação; créditos em `CREDITOS_PARA_DESCRICAO.md` (conferir autor antes de publicar).
- **Armadilhas medidas:** ids duplicados no HTML quebram a animação (prefixar ids de SVG); âncora por palavra deve usar a ocorrência certa (ex.: "se" de "Se o acesso" é a 2ª); `hf.py check` acusa "content_overlap" nas camadas empilhadas de propósito (ignorável); mix com ffmpeg precisa de `-map "[a]"`.


## Templates de capa (JSON)
Índice completo em `templates/LEIA-ME-CAPAS.md`: 9:16 (ficha com marca d'água e janela em fade, ambos claros e com recuo 4:5) e YouTube 16:9 (janela com foto e moldura com logo). Fundo branco-creme sempre.

## ☎ TELEFONE OFICIAL LA BELLE (desde 12/11/2026)
Em TODA publicação, vídeo, capa, legenda e cartão final da LA BELLE o WhatsApp é **(11) 95223-2818**. O antigo (11) 97695-6565 foi aposentado: nunca usar. Site: banheiroslabelle.com.br. Nunca usar o telefone da Mônaco.
**PROIBIDO em TODO CTA, cartão final e capa da LA BELLE: "desde 1994"** (e qualquer ano ou tempo de empresa). O cartão padrão traz só "ATENDEMOS TODO O BRASIL", WhatsApp e site (regra de 12/11/2026).
