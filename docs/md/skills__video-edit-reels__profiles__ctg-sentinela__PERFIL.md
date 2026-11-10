# Perfil de vídeo · CTG SENTINELA DA QUERÊNCIA (Santa Maria/RS)
Aprovado em 12/10/2026 no Reel "Dia da Criança" (30 s, montagem de fotos e vídeos de evento; projeto pontual, arquivos apagados em 28/10).
Obs.: os scripts trilha.py e zoom_liso.py citados abaixo foram apagados junto com o projeto; as regras continuam valendo.
Marca: Master-social-design-system/clients/ctg-sentinela (visual-system.md manda). Regra-mãe: "primeiro parecer Sentinela, depois lembrar o RS".

## 1. Cores (hex oficiais, nada fora disso)
- Azul institucional #0D47A1 e Verde institucional #1B8F4A (predominantes), Off-white #F7F7F4 (fundo dos cartões).
- Vermelho #C62828 e Amarelo #F2C330 só em detalhe. Texto corrido grafite #333333.
- Assinatura gráfica: faixa fina na base do cartão, metade azul, metade verde (40 px).

## 2. Fontes e textos na tela
- Títulos: **Montserrat Bold** caixa alta (fonts/), 76 px. Apoio: Montserrat Bold 44 px grafite.
- Gancho: texto em **pílulas** (retângulo arredondado 18 px) alternando azul e verde, off-white dentro, empilhadas em y≈1430/1550 (ex.: "DIA DA CRIANÇA" azul / "NO SENTINELA" verde) — assets/pilulas_gancho_exemplo.png.
- Cartão final: off-white, **logo oficial no topo** (assets/logo_ctg_sentinela.jpg, 620 px de largura), mensagem em 3 linhas alternando azul/verde/azul, "CTG Sentinela da Querência" em grafite embaixo, faixa azul/verde na base — assets/cartao_final_exemplo.png.
- Copy: "tu/teu", sempre "no Sentinela"/"do Sentinela", sem travessão; passar no copy-qa-sms.

## 3. Montagem de evento (fotos + vídeos de celular)
- Cortes **na batida** (0,5 s a 120 BPM): fotos 1 batida dupla (1 s), vídeos 2–3 s, gancho 3 s.
- Gancho = vídeo com ação de criança/gente em movimento + pílulas; áudio original do gancho por baixo da trilha a -8 dB nos 3 primeiros segundos (aprovado).
- Vídeos horizontais: recorte 9:16 no centro da ação (cx); evitar zoom extra em vídeo de baixa resolução (ficou "zoom demais").
- **Filtro de qualidade** (vídeos de WhatsApp): `hqdn3d=2:1.5:4:3` antes do scale, `cas=0.55` depois, + `eq=saturation=1.12:contrast=1.04`.
- **Zoom lento sem tremer**: nunca zoompan do ffmpeg em cartão liso; usar scripts/zoom_liso.py (render 2x + transform subpixel + easing).
- Música: depende do evento (Dia da Criança = trilha gerada em código, scripts/trilha.py, ukulele/palmas/glockenspiel 120 BPM). Nada do pacote "músicas sem direitos".
- Mix: loudnorm -15/-16 LUFS, limiter 0.66 level=false.

## 4. Linha "Impacto / agradecimento" (Festxiru, aprovado 21/10/2026)
Vídeo aprovado: **FESTXIRU_agradecimento_v3_g1_emocao.mp4** (54,6 s, 1080x1920, 30 q/s). Projeto: clientes/ctg-sentinela/projetos/2026-10-21_festxiru-agradecimento (final em entregas/, scripts em fonte/). Cópia do gerador de assets em marca/festxiru_assets_v2.py; exemplos em marca/exemplos/.
- **Gancho**: vídeo em tela cheia, sem moldura, texto em Montserrat/Anton sobre degradê escura vinda de baixo (y≈1150 em diante), última palavra em tarja azul. Ex.: "TEM EMOÇÃO QUE / SÓ QUEM VIVE / O SENTINELA / ENTENDE." Áudio do gancho a 0,85 de velocidade.
- **Moldura do corpo**: faixa off-white em cima (0-285 px) com nome do evento + data em Montserrat 25 grafite; faixa off-white embaixo (1635-1920) com faixa tricolor fina na divisa (azul/verde/branco em terços, 20 px) e logo do CTG no canto inferior direito (200 px).
- **Fontes**: **Anton** para impacto (tarjas e cartão final) + Montserrat Bold para apoio (marca/).
- **Legendas**: tarjas azul #0D47A1 ou verde #1B8F4A em Anton 74, inclinação -1,6°, alinhadas à esquerda, alternando com texto grafite sem tarja ("ORGULHO" verde / "QUE SE VÊ.").
- **Logo sem fundo**: a logo .jpg tem fundo claro; remover por distância de cor (logo_rgba em festxiru_assets_v2.py). Sobre fundo escuro a logo tem letra preta: usar fundo claro ou card.
- **Cartão final**: off-white #F7F7F4 liso, logo 470 px no topo, "OBRIGADO" tarja azul Anton 230, texto grafite Anton 92, "SENTINELA" tarja verde, faixa tricolor na base.
- **Montagem**: fusão de 0,4 s entre cenas, cenas de 2,6 a 4,8 s, rostos reenquadrados no recorte 9:16.
- Papel envelhecido #F2ECD8 é dos carrosséis (Memórias / Tradição Explicada), não foi usado em vídeo.

## 4b. Linha TBT "Recortes da nossa história" (aprovado 29/10/2026 no TBT ENART 2008 v4)
Vídeo-modelo: **TBT_ENART_2008_9x16_v4.mp4** (52,4 s, 1080x1920, 30 q/s). Feitos e aprovados com o mesmo modelo (29/10/2026): ENART 2008, Chula 2001, FEGART 1988, Luiz André ENART 2024, Pau de Fita 2001; verticais: JuvENART 2025, 21 de abril 2025 (projetos/2026-10-29_tbt-*).
Quando usar: vídeo antigo do CTG (apresentação de invernada, ENART, rodeio, festa) ou montagem de fotos/vídeos de época. Postar como #TBT.

**Visual**
- **Fundo**: template "Template TBT em pergaminho gaúcho.png" (pasta do cliente), em 1080x1920.
- **Título fixo** (canto superior esquerdo, ao lado da logo do template), centrado em x=400, topo y=150, Anton verde #1B8F4A com sombra verde-escura (14,82,42) deslocada 4/6 px: "RECORTES DA" 92 px / "NOSSA" 172 px / "HISTÓRIA" 172 px, entrelinha apertada (+16 px; +40 depois de NOSSA por causa do acento do Ó).
- **Subtítulo** = referência do evento, Montserrat Bold 30 grafite #333, centralizado sob o título. Ex.: "CTG Sentinela da Querência · ENART 2008".
- **Moldura de álbum (variação A · cantoneiras)**: cartão off-white #F7F7F4, janela de 900x660 px, borda de 26 px, 4 cantoneiras pretas triangulares de 70 px, inclinação -1,5°, sombra suave (10/18 px, desfoque 36), posição topo-esquerdo x=64, y=734.
- **Vídeo antigo**: recortar só a área útil do quadro (tirar tarjas/textos queimados do original), limpeza leve (hqdn3d), escala lanczos, nitidez cas 0,5, saturação 0,92, contraste 1,04 e leve calor (rr 1,04 / bb 0,94). Nada de esticar para tela cheia: o vídeo vive dentro da moldura.

**Estrutura e tempos**
1. **Capa / gancho (0 a 3 s)**: moldura vazia com papel envelhecido (236,229,211) e o gancho em 3 linhas Anton centralizadas: linha 1 grafite 52, linha 2 azul #0D47A1 78, linha 3 verde 110 (ex.: "SENTINELA DA QUERÊNCIA / 8° COLOCADO NO / ENART DE 2008"). O cartão respira (escala 1 a 1,015). Quadro 0 = capa completa (miniatura).
2. **A foto pousa (2,4 a 3,0 s)**: o cartão sobe (y -40, escala 1,06, rotação -3,2°) e pousa de volta já com o vídeo (power3.out); o gancho some em 0,25 s.
3. **Corpo**: abertura do locutor SEMPRE inteira (nunca cortar a apresentação do CTG; no ENART, de "Senhoras" até "futuro"), depois 3 a 4 trechos de 6 s dos melhores momentos. Deriva lenta do cartão durante o vídeo. Duração total alvo 45 a 60 s.
4. **Trocas**: desfoque cruzado de 0,8 s (sine.inOut): o trecho que sai vai a blur 14 px + brilho 0,85 enquanto o próximo entra de opacidade 0 e blur 14 para 0. Áudio cruza no mesmo tempo (acrossfade qsin). Nunca corte seco.
5. **Final**: o último trecho escurece dentro da moldura (brilho 0,12 em 1,5 s), o papel da capa volta com "#TBTNOCTG" (Anton 150 verde com sombra) e "COMPARTILHE COM SEUS AMIGOS" (Montserrat 44 grafite). Respiro final 1,3 s.

**Áudio**
- O áudio original do vídeo antigo tem prioridade. Música de fundo só em TBT de montagem de fotos/vídeos.
- **Vinheta de silêncio (aprovada 29/10)**: capa e final nunca ficam mudos. Usar uma das 2 vinhetas de marca/vinhetas-tbt/ (tbt_violao_nostalgico, tbt_milonga_patio), alternando entre os TBTs (ordem: ENART 2008 violão, Chula 2001 milonga, FEGART 1988 violão, Luiz André 2024 milonga, Pau de Fita 2001 violão, JuvENART 2025 milonga, 21 de abril 2025 violão; o próximo é a milonga). Entrada baixa (I=-20) que some antes da fala, com um respiro curto; no final o original some primeiro e o violão entra com o MESMO trecho da capa (nunca o fim da faixa). Nunca tocar música por cima da música da dança. Receita completa no LEIA-ME.md da pasta.
- **Novas variações de vinheta**: mesma linha (violão acústico nostálgico dedilhado ou milonga suave com violão, calmo, sem bateria), só banco com licença comercial clara. Nunca música gaúcha comercial.

**Layout vertical (vídeo original 9:16, aprovado 30/10/2026 · variação C)**
- Título compacto: "RECORTES DA" 62 / "NOSSA" 112 / "HISTÓRIA" 112, centrado em x=390, topo y=130; subtítulo Mont até 26 px (máx. 720 px).
- Foto em pé: janela 640x1138, borda 22, cantoneiras 64, inclinação -2,5°, centralizada com 40 px para a esquerda, topo = base do subtítulo + 48 px (não encostar no subtítulo).
- Gancho 3 linhas 64/96/136; final "#TBTNOCTG" + "COMPARTILHE COM / SEUS AMIGOS" em 2 linhas.
- Pouso contido (y -14, escala 1,025) e sem zoom no final: na foto alta o movimento do horizontal cobria o subtítulo.
- Código: projetos/2026-10-29_tbt-juvenart-2025/fonte (quadros.titulo_v). Montagem já editada com clipes deitados mostra tarja preta dentro da moldura (aceito no 21 de abril).

**Processo de produção (cada TBT novo, ~15 min de máquina)**
1. **Fonte**: vídeo em bases/tbts/ + .txt com a legenda original do post (traz o contexto, nomes, colocação, música). Ler o .txt antes de tudo.
2. **Análise**: folha de quadros (1 a cada 4-10 s), cropdetect + checagem do quadro recortado (tirar o título queimado e barras de patrocinador; vídeos 480x854 do acervo usam crop=480:352:0:252; vídeo de celular 720x1280 do ENART 2024 usou crop=720:528:0:308), Whisper para achar locutor/cantores na abertura.
3. **Proposta antes de montar (parar e aprovar)**: prévia das capas + gancho + abertura sem corte + trechos de 6 s com minutagem + vinheta da vez. O gancho final é sempre o do usuário (ele reescreve; manter as palavras dele, só tirar travessão).
4. **Projeto**: copiar fonte/quadros.py e fonte/montar.py do último TBT para projetos/AAAA-MM-DD_tbt-<evento>/ e trocar só: SUB e GANCHO (quadros.py, ajustam o tamanho sozinhos para caber), VIDEO, CROP, TRECHOS e VINHETA (montar.py).
5. **Comandos**: `python fonte/montar.py prep` → `html` → `hf.py check` + `snapshot` → `hf.py render fonte/hf -o _intermediarios/render.mp4 --fps 30 --quality delivery --video-frame-format png` → `python fonte/montar.py mix` (vinheta + nível do original em ~-14,5 LUFS automático) → entregas/TBT_<EVENTO>_9x16_v1.mp4.
6. **Trechos**: abertura inteira (locutor, cantores ou entrada com música: é o "apresentando o CTG"), depois 3 a 5 trechos de 6 s escolhidos pela folha (closes de solo/casal, formação cheia, final). Vídeo curto (≤ 35 s) entra inteiro, sem trocas.
7. **Fechamento na aprovação**: fechar_projeto.py, apagar _intermediarios e a cópia da sessão (só fica o final + fonte/), mover vídeo e .txt de origem para bases/tbts/feitos/ (e apontar VIDEO para feitos/), anotar a vinheta usada na ordem acima.
8. **Legenda**: 2 ideias no chat; a escolhida (o usuário costuma editar) vai para `entregas/legenda_<nome do vídeo sem .mp4>.txt`, ao lado do MP4.

**Gancho (exemplos aprovados)**: "SENTINELA DA QUERÊNCIA / 8° COLOCADO NO / ENART DE 2008" · "TEM #TBT DE / CHULA DO SENTINELA / DE 2001" · "A PRIMEIRA PARTICIPAÇÃO DO / SENTINELA NO FEGART EM 1988 / 3° LUGAR" · "TEM #TBT DO / LUIZ ANDRÉ @luizdedee / NO ENART 2024" · "PAU DE FITA DO SENTINELA / ESPETÁCULO DANÇA RIO GRANDE / NO ANO DE 2001". Pessoa citada: nome + @ do Instagram.

**Lições do processo**
- Volume do acervo varia muito (Chula saiu -11,6 LUFS sem ajuste): o mix nivela o original sozinho, nunca pular.
- Vinheta no final: usar o mesmo trecho da capa; o fim da faixa soa "desafinado" e música sobre a dança vira interferência (reprovado na v3/v4 do ENART).
- Nem todo vídeo tem locutor: no espetáculo Dança Rio Grande os cantores abrem; no FEGART a entrada com a música faz esse papel.
- Câmera fixa de quadra (FEGART) faz o look.py acusar plano final longo: limite da gravação, aceito.

**Gates específicos**: conferir com Whisper que a fala do locutor está inteira; look.py G2/G3 (respiro final 0,6 a 1,4 s); continuidade.py acusa "troca" nos cruzamentos e o quadro final é longo por natureza do formato (aceito).

**Legenda do post**: abre com "Hoje é dia de #TBTnoCTG 📸" + "Separamos..." (o que é o vídeo, evento e ano, colocação se houver; contexto da legenda original como figuras/músicas/personagens); fecha com convite curto ("Manda esse vídeo pra quem estava lá e mata a saudade junto" / "pra quem também é fã de chula" / "Marca aqui quem..."); 2 hashtags (#SentinelaDaQuerência + evento). O usuário prefere legendas enxutas: cortar descrição floreada. "tu", sem travessão.

## Voz de narração (aprovada 07/11/2026)
Vozes CLONADAS no VoiceStudio a partir de 2 vídeos de referência (locutor gaúcho), clonagem autorizada pelo usuário em 06/11/2026. Regra: soar inspirada, não idêntica ao original.
- **CTG Locutor ênfase** (B1a): chamada de rodeio, frases curtas com exclamação, velocidade 1.08.
- **CTG Locutor grave** (B1b): ritmo calmo, 1 semitom abaixo (tom aplicado depois de gerar).
- **CTG Locutor animado ênfase** (B2a): a mais rápida e energética.
Uso: `python ferramentas/voicestudio/narrar.py texto.txt saida.mp3 --voz "CTG Locutor ênfase"` (tom da "grave" aplicar à parte). Gerar UMA FRASE POR VEZ e conferir cada frase com Whisper (clonagem às vezes acrescenta palavra no começo, ex. "oito, dias..."); escrever números por extenso.
- **Defeito resolvido (08/11/2026):** as referências locutor-1/2 terminavam no meio da fala e o clone deixava um "ah" curto no fim de cada frase. A voz "CTG Locutor ênfase" agora usa a referência **locutor-3** (frase completa "Não pode perder. Eu espero vocês para um baita show nesse dia dezoito no Parque Internacional." + 0,45 s de silêncio), aprovada no motion do rodeio v4. **Regra para qualquer clonagem nova:** referência sempre em fim de frase com silêncio no final, nunca cortada no meio da fala. Narração: gerar frase por frase e cortar pelo som (fonte/narrar.py do projeto 2026-11-06_motion-rodeio, com varredura.py).
Arquivos: clientes/ctg-sentinela/vozes/clonagem/ (referencias/ com a voz separada da música via Demucs, aprovadas/ com as amostras, clonar.py e variar.py).

## 5. Pendências conhecidas
- Pedir os vídeos originais do celular (WhatsApp derruba a resolução).
- Modelo 3 "Polaroids do Sentinela" foi testado (montar.py) e ficou como alternativa para álbum de evento.
