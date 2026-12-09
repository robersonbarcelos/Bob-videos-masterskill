# Perfil de vídeo · ABS MOTO PEÇAS E SERVIÇOS
Aprovado em 14/10/2026 no vídeo "Objeção → resposta" V3 Impacto (ABS_objecao_resposta_v3.mp4) e replicado no "Peça por peça" para Stories (ABS_peca_por_peca_v3_stories.mp4).
Pasta do cliente: `C:\ARQUIVOS\JOBS E EMPREGOS\ABS MOTOS` (memória editorial canônica: `ABS_Memoria_Editorial.md`) · Projeto de referência: `BOB-videos/abs moto/` (ANALISE-REFERENCIA.md, TESTES/, projeto/).
NÃO existe pasta em Master-social-design-system/clients: o doc editorial é a fonte.

## 1. Ideia geral
Vídeo vertical SEM FALA de antes/depois de serviço real da oficina (família editorial "Antes de Rodar de Novo"). Música carrega; texto curto em camada de motion. Posicionamento: serviço gera confiança, mostrar oficina real. Tom direto, local, sem terrorismo.
Modelos aprovados:
- **Objeção → resposta (~22 s, feed/Reels):** 3 objeções do dono sobre o ANTES (0-7 s) → cartão grafite "CALMA." → "A ABS RESOLVE." (7-9,6 s) → revelação rápida do DEPOIS no drop (9,6 s) → fechamento "CHEGOU DESACREDITADA. / SAIU PRONTA PRA RODAR." → CTA.
- **Peça por peça (~22 s, Stories):** 5 pares ANTES 1,45 s / DEPOIS 1,75 s (tanque, carenagens, motor, escapamento, frente) → moto inteira "PRONTA PRA RODAR" + modelo → CTA.
- Story seco (foto antes → foto depois, 8 s) foi testado, sem aprovação final.

## 2. Formato e cor
- 1080x1920, 30 fps, H.264 CRF 17, AAC 192k 48 kHz.
- Material de WhatsApp (478x850): `scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.9:5:5:0.0,eq=contrast=1.07:saturation=1.12:gamma=1.02`.
- **Câmera desacelerada 0,6x** (pedido do cliente: rápido demais "deixa tonto"): mesmo tempo de plano, movimento mais lento, `setpts=PTS/0.6,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1` ANTES do upscale.
- Fotos: retrato preenche; paisagem no centro com fundo desfocado escurecido; zoom lento 3-6%.
- **Cor que conta a história** (por trecho, `enable`): ANTES `eq=saturation=0.78:contrast=0.97` + `colorbalance=rs=-0.04:bs=0.05:rm=-0.02:bm=0.03` (frio, cansado) · DEPOIS `eq=contrast=1.10:saturation=1.10:gamma=0.96:brightness=0.01` + `unsharp=3:3:0.4` (preto profundo, cromado brilha).

## 3. Dinâmica de cortes
Corte seco. Antes/depois no mesmo ângulo quando o material permite. Revelação em cortes de 0,7 s no drop. Placa da moto pode aparecer (cliente autorizou neste vídeo; confirmar nos próximos).

## 4. Texto em tela (motion V3 IMPACTO, HyperFrames)
- Fontes: **Anton** (títulos, `fonts/Anton-Regular.ttf`) + **Montserrat Bold** (selos, CTA). Nunca Impact.
- Objeções / nome da peça: Anton 112-118 branco, sobre **faixa** que varre da esquerda (`scaleX 0→1`, 0,3-0,35 s, power4.out, skew -8°) e acompanha a largura do texto (inline-block + padding 60). Palavras batem `scale 1.7→1` back.out(2.2) stagger 0,08 + tremor `x -10→0` elastic. Faixa vermelha #E53935 = problema/ANTES; verde #009444 = DEPOIS.
- Máscara das palavras: `.m{overflow:hidden; padding:26px 6px 10px; margin-top:-26px}` (sem esse padding o til de NÃO é cortado).
- Selos no topo (y 250): pílula Montserrat 40, espaçamento .14em, ponto branco, entra por clip-path da esquerda (expo.out 0,4-0,6 s): CHEGOU ASSIM / ANTES vermelho, SAIU ASSIM / DEPOIS / PRONTA PRA RODAR verde.
- Etiqueta do modelo SÓ na revelação (abaixo do selo, y 370): "HONDA CG 160 FAN" Montserrat 38 branca em grafite 72% com fio amarelo #FFD100 à esquerda. Ano só se o cliente informar.
- Cartão grafite #1F1F1F: "CALMA." Anton 230 (sobe de máscara, depois sobe e encolhe 0,72) + "A ABS RESOLVE." Anton 150 grafite sobre barra amarela #FFD100 que varre.
- Fechamento: 1 linha cada (`white-space:nowrap`), Anton 84 branco + 96 amarelo, y 1300.
- Copy aprovada: objeções "Não tem mais jeito." / "Vende do jeito que está." / "Vai sair mais caro que outra moto."; virada "Calma. A ABS resolve."; fechamento "Chegou desacreditada. Saiu pronta pra rodar.". REJEITADAS: "Sua moto também pode sair assim", "A peça vende preço. O serviço vende confiança." (como copy de vídeo).
- Sem travessão; copy-qa-sms obrigatório.

## 5. B-roll
Só material real do cliente (fotos e vídeos do serviço). Sem stock.

## 6. Som
- Músicas (Epidemic Sound, pasta `BOB-videos/abs moto/musicas`): **LEGENDS (MXRPHEUS)** para Objeção (offset 4,4 s: explosão da faixa ~14 s cai na revelação 9,6 s) · **Sports Rocker (Taelimb)** para Peça por peça (offset 8 s, já na energia) · Sayonara No Toki (Usnow) para Story seco (offset 8,7 s).
- Efeitos (pico alvo dBFS, normalizados por volumedetect): impacto grave sintetizado `assets/impacto_grave.wav` em cada faixa vermelha (-12) · whoosh preferido quando "CALMA." sobe (-16) · swipe horizontal na barra amarela / em cada DEPOIS (-16/-17) · slide-in na etiqueta do modelo (-20) · clique_mouse no clique do WhatsApp (-10). Revelação no drop SEM efeito extra.
- Final ~-14,5 LUFS, pico ≤ -2 dBFS (`amix normalize=0` + `alimiter=limit=0.7:level=false`). Música -2 dB na LEGENDS, 0 dB na Sports Rocker.

## 7. CTA (obrigatório, fundo off-white #FAFAF8, ~4 s)
Logo ABS real (`assets/logo_abs_transparente.png`, 860 px, y 430) · "🔧 ABS Moto Peças e Serviços" (Montserrat 54, centro) · "📍 Av. Nossa Senhora Aparecida 560" (44) · botão verde WhatsApp #25D366 com ícone oficial e "WhatsApp (16) 99182-9495" · cursor desliza até o ícone, botão afunda no clique (+2,35 s do início do CTA) com som de mouse. **SEM @abspecas.** (O endereço Rua Braz Paschoal do doc editorial NÃO é o do vídeo.)

## 7b. Motion
HyperFrames (skill video-motion-hf) por cima de uma BASE SEM TEXTO. Geradores: `scripts/gerar.py v3 <dur>` (Objeção) e `scripts/gerar_peca.py` (Peça por peça) → `hf.py render <pasta> --format webm`. 3 variações testadas: V1 máscara, V2 cinema, **V3 impacto aprovada**.

## 8. Fluxo e arquivos
1. `python scripts/build.py base|pecabase` → base sem texto com câmera 0,6x, filtro e música (`out/ABS_*_BASE.mp4`).
2. `python scripts/gerar.py v3 21.8` / `python scripts/gerar_peca.py` → `hf.py render` → webm alpha.
3. `python scripts/finalizar.py [peca]` → cor por trecho + overlay + sons + mix final.
Scripts usam caminhos do projeto `BOB-videos/abs moto` (ajustar MAT/MUS para material novo).
Pendências: checar audibilidade do impacto grave sob a música (não medida); Story seco no padrão V3 não feito.

## 9. Acabamento Glossy ABS (aprovado 25/11/2026, Black Friday Biz v2)
Projeto: `BOB-videos/clientes/abs-motos/projetos/2026-11-25_black-friday-biz/` (scripts em `fonte/`: tempos_bf.py, build_bf.py, gerar_bf.py, finalizar_bf.py). O cliente reprovou os cards chapados em Anton ("lixo de baixa qualidade"): para vídeos com serviço mostrado, usar este acabamento.
- **Pílula vermelha com brilho** (igual ao card do cliente): gradiente #FF6A5E, #E53935, #C62828, #951818, borda branca 30%, reflexo que passa (animar `x`, nunca `left`), skew -8°, texto Montserrat 900 itálico (o compilador da HyperFrames embute). Variações: escura (ponte), verde (virada, contraste com texto branco), branca (placa da logo), dourada (etiqueta).
- **Saindo da peça:** mira amarela na peça, linha de chamada, pílula com o nome da peça, selo metálico "FEITO n/8", etiqueta dourada. Âncora medida por quadro com grade de coordenadas; clipe em movimento usa a posição do meio do corte.
- **Texto dos passos:** etiqueta = nome do serviço (TROCA, LIMPEZA, REGULAGEM, AJUSTE), pílula = peça. Nunca "LIMPO" nem "REGULADAS" (reprovado). Palavras do mecânico: limpeza de bico, regulagem de válvula, troca de vela.
- **Fechamento aprovado:** "CHEGOU PRECISANDO DE REVISÃO. / SAIU PRONTA PRA RODAR." ("SUJA" soa como se só tivesse sido lavada).
- **Gancho:** primeiro quadro já com título; logo ABS (transparente 265x64, ampliada com Lanczos) numa placa branca acima da pílula; sem selo "ANTES".
- **Material:** clipes "revisao suja completa" e "completa2" têm barras gravadas de 280 px (conteúdo 720x720: `crop=720:720:0:280`, depois fundo desfocado); fotos de story: 653 `crop=720:1032:0:200`, 657 `crop=720:1081:0:96`. Medir barras por desvio padrão de linhas, não por cropdetect.
- **Som:** Racing Hard Driving (pasta "mais rock") editada na batida (batida 0,3569 s; trechos 64,17 / 83,08 pausa sob a fala / 105,24 volta forte); efeitos só do arsenal real (swoosh_whoosh, swoosh_08, rise_cinematico_19, clique_mouse); falas reais cortadas no silêncio entre palavras (medir energia e transcrever cada corte), loudnorm das falas fora do grafo, final -14,2 LUFS.
- **Oferta (card do cliente):** Revisão Geral de R$ 280 por R$ 220, válido para Fan, Titan 150, Biz 100/125 e YBR 150, selo "R$ 60 A MENOS", "PARA DEIXAR SUA MOTO EM DIA.", sem data de validade.
- **Gate:** `hf.py check` com 0 erros (shine por transform; `data-layout-allow-occlusion` no contorno do preço; título no quadro 0; nada parado 3 s). Avisos de zona segura são só aviso: as pílulas ficam na faixa baixa onde o Reels pode pôr a legenda.
- **Cuidados:** não afirmar cor nem ano da moto; placa SUN 1B86 aparece no "revisao suja completa" a ~16 s (não usar); clipes da pasta `outros` (Freitas Express) são de outra oficina.
- **Pendências:** mira de "PNEU E RELAÇÃO" cai na base do amortecedor; pílula do passo 1 cobre parte do filtro novo; falas conferidas por transcrição, não de ouvido.

## Reel "Reforma da Bizinha" (aprovado 04/12/2026) — melhorias a repetir
- Projeto: `clientes/abs-motos/projetos/2026-12-04_biz-reforma/` (final `entregas/ABS_reforma_bizinha_v3.mp4`, 50 s, Racing Hard Driving, grade 166,7 BPM, 140 batidas).
- Gancho B com REWIND: abre na moto pronta + fala real, música baixa, "◀◀ REW" + contador + "VAMOS VOLTAR LÁ PRO INÍCIO…". Usar a peça `rewind-vhs-canonico` e o som `rewind_fita_cassete` (canônicos).
- Pares antes e depois: mínimo 6 batidas (~2,1 s) de ANTES e 6 de DEPOIS; menos que isso não dá para ver.
- Card de revelação no TOPO (y≈250), nunca sobre a moto. Marca d'água da ABS no canto inferior esquerdo depois do gancho, até o CTA.
- Final com a moto pronta: incluir vídeo dos detalhes (frente, escapamento, rodas), não só a foto.
- Blur na placa; não afirmar cor/ano; CTA com os 2 endereços + WhatsApp (16) 99182-9495. Texto "BIZ 2006 / COM CARA DE 2027." com etiqueta REFORMA GERAL.
