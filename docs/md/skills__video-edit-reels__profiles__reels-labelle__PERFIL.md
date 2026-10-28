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
- **CTA (decisão do Diego, 27/10/2026):** o mesmo cartão final dos vídeos de portfólio da LA BELLE (creme, logo, "Um banheiro, como o banheiro da sua casa, *pelo tempo que você precisar*", "ATENDEMOS TODO O BRASIL · DESDE 1994", WhatsApp (11) 97695-6565, banheiroslabelle.com.br). Ver `../monaco-labelle-portfolio/MARCA-LABELLE.md`.
- **Decisões do Diego (27/10/2026):** pode citar a Porte e o Metria 624 na tela neste Reel. Música: escolha minha na pasta `MUSICAS PARA USAR/ESTILOS INSTITUCIONAL`, faixa **ES_Moving Up (Origo)**, entrando em ~74 s da faixa (build contínuo de ~40 s), ganho 2,5 e limitador. Medida por energia, não ouvida.
- **Motor:** `C:\ARQUIVOS\JOBS E EMPREGOS\BANHEIROS MONACO\PRODUZIDOS\LABELLE-REELS\PORTE-STORYTELLING
eel.py` (Python + PIL + ffmpeg). Os primeiros 3,8 s são a própria capa padrão animada; depois cenas em tela cheia, legenda em cartão creme, logo no rodapé (borda direita x=905, base y=1640) e cartão final do portfólio.

## Templates de capa para o GPT (27/10/2026, ainda não testados)
`templates/TEMPLATE-FICHA-MARCA-DAGUA-LABELLE-REELS.json` (ficha com marca d'água, estilo portfólio) e `templates/TEMPLATE-JANELA-EM-FADE-LABELLE-REELS.json` (cena nítida em cima dissolvendo no creme). Cada um pede 2 anexos: foto (imagem 1) e logo LA BELLE dourada (imagem 2). Cópia também em `clients/monaco-banheiros/labelle/templates/`.

## CTA das legendas de post (decisão do Diego, 27/10/2026)
A legenda fecha com o mesmo CTA do último cartão dos vídeos LA BELLE: "Um banheiro, como o banheiro da sua casa, pelo tempo que você precisar." + "Atendemos todo o Brasil · desde 1994" + WhatsApp (11) 97695-6565 + banheiroslabelle.com.br.
