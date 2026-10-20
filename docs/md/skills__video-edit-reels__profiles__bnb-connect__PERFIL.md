# Perfil de vídeo · BNB CONNECT (Reels com a Glauce)
Aprovado em 08/10/2026 no Reels 01 (versão final REELS01_v15, 2:35). Inspiração: Reels da Tay (Vinci): DdBhfqGAAQv.mp4, DWG5Z9_DdzF.mp4, DVR5redDdo1.mp4 em C:\Users\Pichau\Downloads.
Usar SEMPRE em vídeo da BNB, salvo pedido contrário. Projeto de referência completo: C:\ARQUIVOS\JOBS E EMPREGOS\BNB CONNECT\PRODUZIDOS\07-10 - REELS 01 (BASES, BROLL, EDICAO). B-rolls do cliente: C:\ARQUIVOS\JOBS E EMPREGOS\BNB CONNECT\BROLSS.

## 1. Ideia geral
Depoimento da Glauce no sofá, ritmo de Reels editorial: legenda tipográfica viva no peito, closes nas ênfases, cards de prova no topo, 1 ou 2 telas cheias, música contínua e cliques sutis. A pessoa fica sempre presente nos momentos de confiança e emoção; B-roll só onde ela descreve processo.

## 2. Formato e cor
- 1080x1920, 30 fps, H.264 CRF ~21, AAC 192k 48 kHz.
- Filtro "B" (quente, âmbar, pretos densos), aplicado ANTES de cards, legenda e botão:
  `eq=saturation=1.5:contrast=1.10:brightness=-0.03:gamma=0.93,colorbalance=rs=0.05:rm=0.08:bm=-0.09:bs=-0.05,vignette=angle=PI/6`
- B-roll (cards e tela cheia) fica com a cor original.

## 3. Dinâmica de cortes
- O roteiro manda na ordem. Escolher o melhor take por cena (transcrição Whisper medium com prompt de nomes + mapa cena→take aprovado pelo usuário).
- Pausas internas > 0,35 s encurtadas para ~0,24 s (silencedetect -35 dB, KEEP 0,12 s de cada lado). A respiração natural fica.
- Início de cena = min(palavra do Whisper, fim do silêncio IMEDIATAMENTE anterior na janela a-0,6..a+0,5) - 0,15 s. Nunca começar no gesto de ajeitar o cabelo; terminar antes de ela se inclinar para a câmera.
- Troca de take/cena: dissolução de 0,3 s (xfade + acrossfade, com 0,3 s de pré-rolagem do take novo), SEM som. Dentro da fala: corte seco.
- Close simulado 1,4x (crop 770x1370 em x=145 y=338) nas ênfases emocionais: credencial falada, "não perde o controle", "não é só pra ficar bonito", "não tratamos de forma massificada", "Você escolhe, a gente se adapta" e a cena intimista antes do CTA. Plano aberto no gancho, nas viradas, no CTA e SEMPRE durante card no topo (no close a cabeça começa em y≈300 e o card cobriria o rosto). Enquadramento aplicado por take antes da dissolução.
- Scripts (scripts/): assemble_v5.py (cortes + dissoluções → timeline.json) · full5.py (PLAN de closes) · base_framed.py (render final: closes + filtro + cards + legenda + botão; env CARDS, SUBS, OUT, DUR) · remap.py (remapeia o PLAN para uma nova linha do tempo; CUIDADO: regrava full5.py a partir de full.py).

## 3b. Transições de impacto (em teste desde 20/10/2026)
Usar no GANCHO e quando o roteiro TROCA DE SITUAÇÃO (ex.: do problema para a solução, do "antes" para o "como eu faria", de um passo para o outro). No resto, segue a dissolução de 0,3 s.
Script: `scripts/efeitos_transicao.py` (funções `flash_foto`, `whip_pan`, `bokeh`; teste: `python scripts/efeitos_transicao.py VIDEO.mp4 FIM_A INICIO_B pasta [efeito]`). Exemplos no gancho do vídeo "Se eu fosse anunciar": `exemplos_transicao/`.
- **flash_foto** (ref. DbL2tHmuz68 0:02): a pessoa vira silhueta branca (2 quadros), estoura exposta, tremor, 2 quadros brancos e corta. Som: `camera_foto_shutter_4` + `camera_foto_flash_1`. Combina com o tema fotos do anúncio.
- **whip_pan** (ref. DbL2tHmuz68 0:31): giro de câmera simulado, A sai para a esquerda com desfoque horizontal e B entra pela direita (4+4 quadros). Som: `swoosh_whoosh_3`. O mais dinâmico; ideal em troca de situação.
- **bokeh** (ref. DXL9nodDevc 0:31): clarão dourado com bolhas de bokeh e arco de luz, estoura e abre na cena seguinte. Som: `swoosh_15` + `sino_acerto_small_bell`. O mais acolhedor, no tom quente da marca.
Sons vêm do arsenal real (`sons/arsenal`); o pico do som é alinhado ao corte automaticamente. Música Rising entra no corte do gancho.

## 4. Legenda tipográfica
Ver legenda_tipografica.py + exemplo_marcacao_reels01_completa.txt (vídeo inteiro: 47 blocos, 423 palavras).
- Montserrat Bold/ExtraBold + **Dancing Script Bold** (script, `fonts/DancingScript-Bold.ttf`, família "Dancing Script Bold BNB"; aprovada em 20/10/2026 no teste do vídeo "Se eu fosse", substitui a Gabriola). Pequena 72 · grande 150 · script 180 (a Dancing é maior por em que a Gabriola; a 260 antiga só vale para a Gabriola). No projeto.yaml: `legenda: {fonte_script: DancingScript-Bold.ttf, tamanho_script: 180}`. A Gabriola continua em fonts/ para refazer vídeos antigos.
- Modos @empilha (linhas acumulam até o fim da ideia) e @troca (uma expressão por vez); ~25 a 30% dos blocos em troca (listas e viradas).
- Linhas mistas ("s: no seu | b: anúncio,"); linha mista acima de 940 px quebra em duas (nunca encolher a pequena). Margem irregular por bloco. Entrelinha apertada.
- Cor de destaque: azul claro da família Petróleo `&H00D4B86B` (#6BB8D4), em ~1 a cada 2 ou 3 blocos (BNB CONNECT, primeiras, o controle, diagnóstico, inteligência, 2 mil, conversão, gestão completa, tempo real...). Texto branco, sombra suave, sem contorno.
- Posição: topo do bloco em y=1120, base mais baixa ≤ 1650. Entrada: fade 60 ms + escala 88→100% em 120 ms.
- "BNB" e "BNB CONNECT" sempre em caixa alta; "Airbnb" intacto. Mostrar a marcação ao usuário antes do render final.
- Da revisão do v15: a script em AZUL (X) perde contraste sobre fundo claro (ex.: "você escolhe" na frente da parede). Preferir a script branca (x) quando o fundo atrás for claro.

## 5. B-roll (sistema de cards)
Estratégia: ~15 inserções em 2:35. Nada de B-roll no gancho falado, nos closes de ênfase, na cena intimista e no CTA. Cards = prova ou ilustração do que ela diz; tela cheia = momentos de "imagine / viva" (no máximo 2 por vídeo, 3 a 5 s).
Todos ficam no topo, centralizados, acima da cabeça; entram deslizando 40 px + fade 0,25 s e saem com fade 0,2 s.
- **Card de logo:** logo da BNB no próprio fundo petróleo, cantos 40, sombra, largura 620, y=90, na primeira menção a "BNB CONNECT" no gancho (assets_cards/c_logo.png).
- **Card de print/foto com moldura branca:** raio 40, padding 26, sombra; largura 540 a 720; y=70. Prints com texto entram INTEIROS (sem recorte).
- **Card de vídeo/foto 16:9:** moldura assets_cards/frame_video.png (680 px; conteúdo 628x352 com cantos 22 via mask_video.png); y=55. Vídeo exportado em .mov qtrle com alpha (função vcard); pode acelerar (ex.: 1,5x) e cortar a duração.
- **Sequência:** várias imagens trocando NO MESMO LUGAR (a anterior sai com fade 0,04 s, a próxima entra sem deslizar com fade 0,08 a 0,12 s), de ~0,9 a 3,5 s cada, sincronizadas com as palavras (ex.: "dados históricos" → imagem 2, "inteligência artificial" → imagem 3).
- **Tela cheia:** vídeo vertical 1080x1920, fade 0,2 s; voz e legenda continuam por cima; sem som de entrada.
- Formato da variável CARDS: [arquivo, t0, t1, y, (fade_in), (fade_out), (slide)]. Arquivos .mov/.mp4 entram com -itsoffset t0; imagens com -loop.
- Prints pequenos (<500 px) ficam suaves: pedir prints do celular em tela cheia.

## 6. Som
- Música: "Rising" (Origo, Epidemic Sound; licença do usuário cobre cliente) a -17,4 dB (~12 dB abaixo da voz), fade in 0,4 s e out 2,5 s.
- Cliques (sfx/; biblioteca completa em BOB-videos/sons): **clique_mouse** = card de logo, pessoa, vídeo e botão LINK NA BIO; **obturador_foto** = cada imagem estática (prints, fotos e cada troca de sequência). Pico -18 dBFS, ~0,18 s após o início do card (0,05 s nas trocas de sequência; 0,30 s no botão).
- Final: alimiter 0.75 → ~-15,4 LUFS, pico ~-2,2 dBFS.

## 7. CTA
Botão "LINK NA BIO" variação 3 (gradiente IG, em ../../assets/button) no topo, y=110, entra na palavra "link", com clique de mouse no pouso. A legenda tipográfica do CTA termina em "render." grande.

## 8. Fluxo de produção
1. Transcrever os takes → mapa cena/take → aprovação.
2. assemble_v5 → timeline.
3. Plano de closes (full5).
4. Marcação da legenda (aprovação).
5. Plano de B-roll por minutagem (aprovação; material real do cliente primeiro).
6. Render (base_framed) + mix de música e cliques.
7. QA: decode, LUFS/pico, folha de quadros, legenda sem cobrir rosto, cards sem cobrir a cabeça.
8. Enviar SEMPRE a partir de BOB-videos/ (arquivo em C:\ARQUIVOS aparece "Indisponível" no app).

## Motion (skill video-motion-hf, aprovado 10/10/2026 no Reels 01)
- **Lower-third de apresentação da pessoa (PADRÃO, usar sempre que ela se apresenta):** `BOB-videos/biblioteca-motion/lower-third-apresentacao/` · "Glauce Terra" + "COANFITRIÃ · BNB CONNECT", barra e cargo azul #6BB8D4, caixa rgba(10,32,44,.78), Montserrat Bold, y=1440, 4,2 s, entra ~0,5 s antes do nome.
- **Card de destaque compacto:** só palavras-chave (ex.: "uma das primeiras" em Dancing Script 80 (antes Gabriola 92) azul #2E8FB3 + "COANFITRIÃS AIRBNB · BRASIL" Montserrat 30), cartão branco pequeno centralizado no topo (y=120). NÃO usar card grande com frase inteira (ocupa a cena).
- **Citação:** UMA linha, aspas coladas no texto ("Você não perde o controle de nada"), Montserrat 44 branca com sombra, palavra-chave em faixa azul #2E8FB3 (azul solto some na parede clara), palavra a palavra no ritmo da fala, y=190.
- Fonte das peças: `BOB-videos/biblioteca-motion/cards/bnb-destaque-e-citacao/index.html`.
- Legenda atrás da pessoa (gancho): 3 variações testadas (ink, loud, keynote) em `projetos-motion/bnb-legendas/`; escolha pendente.

## Voz de narração (aprovada em 16/10/2026)
**PADRÃO / TOP 1: `Glauce acolhedora`** (a própria Glauce preferiu esta). Amostra de referência do resultado: `BOB-videos/testes-voz/glauce-clonagem/testes/Glauce_acolhedora-pausa_blocos.mp3`. Usar sempre que o vídeo precisar de narração na voz dela; `Glauce completa` é a 2ª opção e as BNB Voz 1/2/3 ficam para quando não for falar como a Glauce.
Usar quando o vídeo pedir narração que não foi gravada pela Glauce (gate GV do orquestrador bob-videos).
| Voz | Motor | Como chamar | Amostra aprovada |
|---|---|---|---|
| **BNB Voz 1** · feminina adulta, tom grave | VoiceStudio (grátis, local) | `python ferramentas/voicestudio/narrar.py texto.txt saida.wav --voz "BNB Voz 1"` | `BOB-videos/testes-voz/bnb-5-coisas/I3_voicestudio_br_adulta_grave_NATURAL.wav` |
| **BNB Voz 2** · feminina jovem, tom médio | VoiceStudio | `--voz "BNB Voz 2"` | `.../J3_voicestudio_br_jovem_media_NATURAL.wav` |
| **BNB Voz 3** · feminina adulta, tom grave, pt-BR | VoiceStudio | `--voz "BNB Voz 3"` | `.../K3_voicestudio_ptBR_adulta_grave_NATURAL.wav` |
| Alternativas pagas | ElevenLabs | vozes Ana, Livia, Marianne adicionadas à conta como "(BNB teste)" | `.../F_elevenlabs_ana.mp3`, `G_..._livia.mp3`, `H_..._marianne.mp3` |
Receitas e perfis: `BOB-videos/ferramentas/voicestudio/vozes.json` (os 3 também estão salvos como perfis dentro do VoiceStudio).
**Modelagem do texto para a voz:** seguir `BOB-videos/ferramentas/voicestudio/ESTILO-MODELAGEM.md` (texto inteiro numa chamada; lista com ponto final em cada item; linha em branco entre blocos; velocidade 0.92; nunca cortar e colar silêncio).
**Voz clonada da Glauce (APROVADA em 16/10/2026; autorização confirmada pelo usuário):** `Glauce acolhedora` e `Glauce completa` (perfis no VoiceStudio "BNB Glauce · acolhedora-pausa" e "· completa-pausa"). Chamar: `python ferramentas/voicestudio/narrar.py texto.txt saida.mp3 --voz "Glauce acolhedora"` (gera por bloco com respiro, velocidade 0.88; entrega em MP3). Amostras aprovadas: `BOB-videos/testes-voz/glauce-clonagem/testes/Glauce_*-pausa_blocos.mp3`. Narrar em nome da Glauce só o que ela aprovaria dizer; registrar no BRIEFING.
