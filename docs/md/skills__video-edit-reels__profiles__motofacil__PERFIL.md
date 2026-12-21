# Perfil de vídeo · MOTO FÁCIL (Sertãozinho/SP · venda e locação de motos)
Aprovado em 12/10/2026 no 1º vídeo: Honda Biz 125 EX (arquivo antigo; ver projetos/2026-10-12_biz-a).
Projeto: C:\ARQUIVOS\JOBS E EMPREGOS\MOTO FACIL\BIZ · scripts/biz.py (montagem completa) + scripts/beats.py (ritmo da trilha).
Marca: skill motofacil + Master-social-design-system/clients/motofacil. Referências de edição: clientes/motofacil/referencias/.

## 1. Regras fixas (confirmadas pelo usuário)
- **WhatsApp: SEMPRE (16) 99773-8090** (o 99147-1592 do brand-spec é antigo).
- Nunca "promissória": faixa de pagamento = **"ENTRADA" + "RESTANTE EM ATÉ 36X"**.
- Placa da moto pode aparecer.
- Todo vídeo termina com logo + barra WhatsApp. Frases de copy do banco aprovado da marca; passar no copy-qa-sms.

## 2. Formato (vitrine de moto, sem fala)
- 20 a 25 s, vertical 1080x1920, 30 fps. Takes de ~2 s cortados na batida (n batidas ≈ 2 s; 130 BPM = 4 batidas).
- Roteiro de takes (ordem usada): farol → painel → guidão/frente → roda dianteira → lateral → carenagem → logo do modelo → traseira/placa → banco → motor → lateral com a loja ao fundo.
- Vídeo de celular/WhatsApp: `hqdn3d=2:1.5:4:3` → scale lanczos 1080x1920 → `cas=0.5` → `eq=saturation=1.15:contrast=1.07:brightness=0.01`. (deshake do ffmpeg travou neste PC: não usar.)

## 3. Transições (modeladas das referências)
| Nome | Como fazer | Uso |
|---|---|---|
| Corte seco na batida | concat com duração = n × batida | base, todos os cortes |
| Chicote/borrão | `gblur=sigma=40:sigmaV=0.01` + brilho +0.12 em ±0,07 s do corte | troca de bloco (título→ficha, oferta→fechamento) |
| Flash vermelho | quadro #C0392B 75% por 0,12 s | entrada da oferta (virada da música) |
| A testar (referências): estrobo/rajada de cortes no drop, glitch/prisma RGB com flash branco, desfoque→foco, push-in liso (zoom subpixel do CTG) | | |

## 4. Motions (estilo dos cards da loja)
- **Fonte:** Impact com inclinação de itálico (affine skew 0,18), caixa alta. Contorno preto 6 px (texto vermelho) ou branco (texto preto).
- **Cores:** preto #0A0A0A, vermelho #C0392B, dourado #C9A84C, branco; verde WhatsApp só no ícone.
- **Gancho:** faixa vermelha inclinada com fio dourado "NOVIDADE NA MOTO FÁCIL" (Impact 92) no topo.
- **Modelo:** "HONDA" preto + "BIZ 125 EX" vermelho grande (120/150) embaixo.
- **Selos de ficha técnica:** ícone oficial em **círculo branco com borda dourada** (r 62) + pílula preta com borda dourada e texto Impact 64 branco; entram **um por take, na batida** (com pop/brilho, ver 6b), e ficam empilhados (y 240 + 150 por selo). Ordem: ANO → KM → COMBUSTÍVEL → REVISADA.
- **Oferta:** faixa vermelha "ENTRADA" (Impact 100) + faixa preta com fio vermelho "RESTANTE EM ATÉ 36X" (86), entrando 2 batidas depois.
- **Fechamento do conteúdo:** "ESSA <MODELO> PODE SER SUA!" (preto + vermelho).
- **Animação:** entrada deslizando com easing cúbico em 0,28 s, saída em fade 0,2 s.

## 5. Ícones oficiais (assets/icones, PNG transparente)
whatsapp.png · ano.png (calendário) · km.png (velocímetro colorido) · combustivel.png (pin com bomba) · revisao.png (lupa com check).

## 6. ENCERRAMENTO PADRÃO (sempre igual em todo vídeo · aprovado 12/10/2026 na Biz A v4)
Script de referência: scripts/modelo_moto_v4.py (bloco "3) encerramento"). Duração = 8 batidas (~3,9 s a 123 BPM).
1. Fundo = **mesmo preto da logo** (pixel do canto da logo).
2. **Logo se desenhando:** o traço da moto aparece girando ao redor do desenho (varredura angular a partir do topo, 1,0 s) com brilho dourado; "MOTOFÁCIL" revela da esquerda para a direita logo depois (0,4 s).
3. **Som de ignição da moto** no início do encerramento: sons/ignicao_fechamento.wav (corte de 4 s de moto_ignicao01_original.mp3 a partir de 0,8 s, fade final, -16 LUFS), entra a -4 dB.
4. **Barra WhatsApp** sobe aos 1,15 s (whoosh -10 dB): ícone oficial + "FALE COM NOSSA EQUIPE" + "(16) 99773-8090".
5. **Cursor (seta branca com contorno preto) entra e toca no ícone do WhatsApp** aos 2,05 s: barra afunda 6% e volta, onda verde expande do ícone, som clique (tic +2 dB) + pop de mensagem (-6 dB); depois a barra fica pulsando até o fim.

## 6b. Efeitos dos motions (aprovados na A v4)
- **Gancho de 3 s (6 batidas), modelo DR4x:** plano aberto da moto inteira com aproximação lenta (3 batidas, scale por quadro eval=frame, nunca zoompan) → close do painel (1 batida) → **3 faixas horizontais** (farol / meio com glitch de prisma rgbashift+noise / logo do modelo) entrando escalonadas com fios brancos, terminando em flash branco (1 batida) → sai do branco no take seguinte (1 batida). A rajada de 8 cortes (v3) foi trocada por este gancho.
- **Selos:** pop de escala (60%→110%→100%) + brilho dourado diagonal passando + som "tic" a cada selo; **KM com contador** de 0 até o valor; os outros selos são fixos.
- **Oferta:** riser antes, flash vermelho + whoosh em "ENTRADA", "RESTANTE EM ATÉ" (faixa preta) 2 batidas depois com tic, e **36X de impacto** na batida seguinte: cai de 3x com rebote, tremor de tela 0,35 s, 2º flash vermelho, onda dourada, impacto grave.
- **Sons dos motions:** whoosh na faixa NOVIDADE, impacto no nome do modelo, tic nos selos, riser+impacto no 36X, whoosh na troca para o fechamento do conteúdo. Biblioteca BOB-videos/sons e SONS E FEITOS.

## 7. Música
- Trilhas de referência na pasta musicas (Epidemic, ES_). beats.py acha BPM, fase e o trecho de 26 s de maior energia; a música começa nesse trecho, loudnorm -14 LUFS.
- Biz: Higher (Siine) escolhida; testadas também Just Don't Care (123 BPM) e never stop (92 BPM).

## 8. Como fazer o próximo modelo de moto
1. Copiar **scripts/modelo_moto_v4.py** (versão atual; biz.py é a v1), trocar SRC (vídeo da moto), TAKES (tempos dos detalhes), textos do modelo/ficha.
2. Hoje o caminho é o kit novo: `kit/overlay_build.py` + `kit/titan_kit.py` (seção de 28/10); `scripts/` guarda os vídeos antigos.
3. Exemplos visuais aprovados: assets/exemplos/quadro_*.jpg.

## Ajuste fixo do encerramento (13/10/2026)
- Música cai para 25% do volume (~-12 dB) do início do encerramento (logo + ignição + WhatsApp) até o fim: volume='if(gte(t,DV-0.1),0.25,1)':eval=frame. Pedido do usuário: música e ignição estavam se anulando.
- Vídeo temático: Titan 150 EX Edição Capitão América (EDITORIAL/TITAN/titan.py): escudo autorizado (edição oficial da moto) girando e encaixando ao lado do texto 'EDIÇÃO / CAPITÃO AMÉRICA'; fios das 3 faixas e flash em vermelho+azul; música começa na batida para a virada (~28 s da trilha) cair no fim do gancho.

## Sons e música (atualização 13/10/2026, Titan v3)
- Música no fim: DESCER AOS POUCOS nos 2,5 s antes do encerramento (100% -> 28%), nunca corte brusco: volume='if(lt(t,DV-2.5),1,if(lt(t,DV),1-0.72*(t-(DV-2.5))/2.5,0.28))'.
- Textos dos motions: 'ES_Designed, Stinger, Light, Metallic, Magic, Whoosh, Transition' (pico em 0,80 s; adiantar o arquivo para o pico cair na entrada do texto); selos a -11 dB, faixas -6 dB.
- Impacto de elemento gráfico forte (escudo/emblema): 'ES_Designed, Stinger, Stinger Impact, Metal Hit' (pico em 1,29 s), -2 dB.
- Ritmo aprovado: takes de 6 batidas (~2,8 s), vídeo ~31 s, um elemento por take (o de 4 batidas ficou frenético).
- Arquivos dos stingers: C:\ARQUIVOS\JOBS E EMPREGOS\MOTO FACIL\EDITORIAL\videos fazer.

# ===== ATUALIZAÇÃO 26/10/2026: vídeos aprovados e regras (refeito após a pasta ser revertida) =====
## Regras fixas novas
- Selo REVISADA entra SEMPRE. Ordem: ANO > KM (contador) > FLEX > REVISADA. ANO e KM só quando o dado existir (nunca inventar).
- Painel feio: sem takes de painel (nem no gancho); trocar por tanque, banco, rodas, escapamento, placa, lanterna. Painel só para mostrar o hodômetro quando o KM está legível e o painel é apresentável.
- Título longo em 3 linhas: HONDA 100 preto / modelo 135 vermelho / "ESDI 150 FLEX" 120-125 vermelho. Escrever o modelo exatamente como o usuário digitou (ESDI x ESI).
- Takes de 4 batidas quando a trilha é lenta (82-99 BPM), 6 batidas quando ~130 BPM. Gancho = 6 batidas.
- Trilha: trocar de faixa a cada vídeo (não repetir a anterior). Usar a que o usuário indicar; a queda da música deve cair no fim do gancho (T0 = batida mais próxima de queda - 6 batidas).

## Padrão de arquivos
(Substituído em 28/10/2026: ver ESTRUTURA CANÔNICA e REGRA DE FECHAMENTO no fim deste perfil. Não existe mais SAIDA no job nem pasta BOB-videos\motofacil.)

## Ganchos (variar a cada vídeo; usuário pediu mudança de efeito)
| Gancho | Estado |
|---|---|
| 3 faixas horizontais + glitch RGB + flash branco (v4) | Aprovado: CG Fan 150 (20/10), Titan 2010, Titan 2014 |
| Chicote encadeado: plano aberto > borrão > close do logo Honda no tanque > borrão > farol (scripts/titan_2012.py) | Aprovado: Titan 2012 (26/10) |
| Persianas verticais (4 colunas alternando) | REJEITADO pelo usuário em 26/10. Script em scripts/titan_2012_persianas_REJEITADO.py. Não usar. |
| Rajada de 8 cortes (v3) | Substituído pelo das 3 faixas |
| A testar: desfoque > foco; push-in liso; rajada curta de 4-5 cortes na batida | Opções propostas |

## Vídeos aprovados (script > saída em BOB-videos\motofacil\)
- CG Fan ESDI 150 Flex (20/10): scripts/cg_fan.py, trilha He Got Away (130 BPM), selos KM 19.343, FLEX, REVISADA > MOTOFACIL_CGFAN_v1.mp4 (31,4 s).
- Titan CG Fan ESDI 150 Flex ANO 2010 (21/10): scripts/titan_mix.py, trilha Divergent (92 BPM), selos ANO 2010, FLEX, REVISADA > MOTOFACIL_TITAN_CGFAN_v2.mp4 (31,2 s; cópia também como _2010_v2).
- Titan CG Fan ESDI Flex 2014, 60 mil km (21/10): scripts/titan_60k.py, trilha Rush Hour (82,6 BPM), 4 selos, painel feio evitado > MOTOFACIL_TITAN_CGFAN_60K_v2.mp4 (34,9 s).
- Titan CG Fan ESI 150 2012, Flex, 56.700 km (26/10): scripts/titan_2012.py, trilha Success Story (99 BPM, pasta MUSICAS PARA USAR\ESTILOS INSTITUCIONAL), 4 selos, gancho chicote > MOTOFACIL_TITAN_CGFAN_2012_v2.mp4 (29,1 s).
- Como rodar: python <script> <trilha.mp3> <nome>. Caminhos do vídeo bruto e da saída ficam no topo de cada script (SRC, OUTD). Fonte costuma ser vídeo de celular ~478x850 (fica um pouco suave).
- Quadros: assets/exemplos/quadro_titan*_selos.jpg e quadro_titan2012_gancho_chicote.jpg.
- Obs.: reels.py qa exige projeto.yaml (não usado neste fluxo); QA feito com ffmpeg (loudness/pico) e contact sheet de quadros.

## ATUALIZAÇÃO 28/10/2026: KIT VISUAL HYPERFRAMES + CAPA C3 (Titan Fan 2012 · 51 mil km, aprovado v3)
- Kit visual novo (materiais dos cards do feed: ouro, laca vermelha, preto piano, chanfro): `BOB-videos/clientes/motofacil/kit/` e `biblioteca-motion/marcas/motofacil.css`. Peças em `biblioteca-motion/pecas/motofacil-*`.
- Botões/selos = variação C (chip branco inclinado + ícone colorido + pílula vidro preto com filete ouro). A (clássico) e B (joias) foram descartadas. Ícones em SVG (`scripts/icons.py`).
- CAPA PADRÃO C3 no frame 0 (0 a 0,7 s, dissolve): NOVIDADE NA MOTO FÁCIL, logo, janela chanfrada com a moto inteira, HONDA/modelo/versão, selos ano/km/original/revisada, ENTRADA + RESTANTE EM ATÉ 36X. Usar em todas as motos.
- Gancho B: tanque desfocado que abre; entradas do gancho começam em ~0,85 s depois da capa. Takes 3 s com chicote; painel evitado.
- Música: damhall-biker-trail (120 BPM), queda em 16,5 s cai no fim do gancho. Trocar faixa a cada vídeo.
- Scripts: `kit/overlay_build.py <batida>` gera o overlay (hf.py check/render --format webm), `kit/titan_kit.py <musica> <nome> <overlay.webm>` monta o vídeo. Trocar modelo/ano/km/TAKES/frames.
- BUG evitado: tween com fromTo de opacity:1 num elemento oculto precisa `immediateRender:false` (o anel verde do clique ficou o vídeo todo na v2).
- Vídeo aprovado: `clientes/motofacil/projetos/2026-10-28_titan-fan-2012-51k/entregas/`; quadros em `assets/exemplos/`.

## ESTRUTURA CANÔNICA (28/10/2026) · fonte oficial deste perfil = BOB-videos/clientes/motofacil/PERFIL.md
Uma pasta só por cliente: `BOB-videos/clientes/motofacil/`
- `PERFIL.md` (este) · `marca/` (logo, whatsapp, ícones, quadros-exemplo, capa C3) · `sons/` (ignição) · `kit/` (motor vivo: overlay_build.py, titan_kit.py, build.py, icons.py, kit.css, beats.py, fonts) · `scripts/` (scripts dos vídeos antigos) · `referencias/` (referências, cards, músicas) · `projetos/AAAA-MM-DD_peca/` (`entregas/` só o final aprovado, `assets/`, `BRIEFING.md`, `ENTREGA.md`, `_intermediarios/` só durante a produção).
- `skills/video-edit-reels/profiles/motofacil/` guarda SÓ uma cópia do PERFIL.md (gerada por `skills/bob-videos/sincronizar_perfis.py motofacil`). Não salvar scripts/assets lá: a pasta profiles é recriada pelo sincronizar.py e o conteúdo some.
- Vídeo bruto do cliente fica em `C:\ARQUIVOS\JOBS E EMPREGOS\MOTO FACIL\EDITORIAL\<data>\` (entrada do cliente, não é nosso). Nada que produzimos fica lá (sem SAIDA, sem _producao).

## REGRA DE FECHAMENTO (substitui a anterior)
1. Aprovou: apagar TODAS as versões anteriores e renders de teste (SAIDA, _intermediarios, pasta temporária da sessão, frames, overlay/, seg/).
2. Final em `projetos/<data>_<peca>/entregas/` (única cópia). Sem cópia em outra pasta.
3. Melhorias da rodada entram no PERFIL e em `kit/` (um lugar só).
4. Rodar `sincronizar_perfis.py motofacil` e entregar ao usuário o caminho exato.

## ATUALIZAÇÃO 02/11/2026: KIT PARAMETRIZADO + BIZ 125 ES 2008 (aprovado v2)
- O kit agora lê um `projeto.json` por vídeo (guardado na pasta do projeto): textos (l1/l2/l3, ano, km, selo 3 e ícone, frase final), takes, cut_beats, queda, gancho_ss, src, ampla. Sem o json, o comportamento é o da Titan.
- Rodar: `cd kit; python overlay_build.py <batida> <projeto.json>` → `python ../../../skills/video-motion-hf/scripts/hf.py render overlay --format webm` → `python titan_kit.py "<musica.mp3>" <nome> renders/overlay_*.webm <projeto.json>`. Apagar `kit/renders/overlay_*.webm` ao fechar.
- Ícone novo `raio` (partida elétrica). Selo ORIGINAL só quando o cliente disser que é original.
- Trilha lenta (~93 BPM, frostime-adrenaline): cortes de 4 batidas, queda ~17 s. Trilha ~130 BPM: 6 batidas. Não repetir faixa do vídeo anterior.
- CAPA: a janela é larga (966x506) e o bruto é vertical. Gerar a imagem da janela 1932x1012 com a moto inteira (crop vertical da moto escalado à altura toda) sobre fundo desfocado do próprio quadro, moto centralizada. Receita ffmpeg no projeto Biz (`assets/ampla_biz_larga.jpg`). Nunca usar o quadro vertical direto: corta a moto.
- Card jpeg do cliente = só fonte de dados, nunca aparece no vídeo.
- Vídeo aprovado: `clientes/motofacil/projetos/2026-11-02_biz-125-es-2008/entregas/MOTOFACIL_BIZ_125_ES_2008.mp4`.

## REGRA TRAVADA (04/11/2026): CAPA SEMPRE COM A MOTO INTEIRA E CENTRALIZADA
- Na capa C3 (janela do frame 0) a moto aparece INTEIRA e CENTRADA na janela, com folga dos dois lados. Nunca deixar a moto encostada num lado, cortada ou pequena.
- Se o cliente mandar uma foto da moto de lado, usar a foto na capa (melhor que quadro de vídeo). Montar a imagem 1932x1012 com o recorte da moto à altura toda, centrada, sobre fundo desfocado do próprio quadro (receita ffmpeg no projeto 2026-11-04_biz-125-ex-2014, assets/ampla_biz_ex.jpg).
- Vídeo-base horizontal (854x480): projeto.json com "paisagem": true; takes [ss, "ampla"|"detalhe"|"giro", cx]. "giro" = trecho gravado com o celular girado (transpose=1), tela cheia.

## 04/11/2026 (2): PADRÃO DE CAPA PARADA + painel ligado
- **Capa C3 fica 2,4 s parada** (chave `capa_hold`, padrão 2,4) antes de fazer fade para o gancho; o gancho passou a 8 batidas (`gancho_beats`, padrão 8) e todas as entradas do gancho (NOVIDADE, título, selos ANO/KM, tics) deslocam por `OFF = capa_hold - 0.7`. Vale para todo vídeo novo da Moto Fácil. Pedido do Diego: "dados da capa precisam de mais tempo".
- **Take de painel**: usar o trecho em que a moto está ligada e o hodômetro aparece (painel estável, luzes acesas), nunca só a aproximação do painel.
- Ícone novo `alarme` (sino) em `kit/icons.py`.

## 05/11/2026: Titan CG 150 JOB KS 2008 aprovada
- km decimal: `"km":"82.7"` vira "82,7 MIL KM" (contador e capa). Ícone novo `bomba` (gasolina). Música alexguz-heavy-machine-indie já usada.

## 09/11/2026: Twister 250 preta 2020 aprovada
- Música alexguz-discovery-western já usada. Sem dado para o 3º selo: usar cilindrada (250 CC, ícone raio). km 51.880 arredondado para 51,9.

## 09/11/2026: Elite 125 automática 2020 aprovada
- Música alexguz-bikersx27-stories já usada; só azianmaddoxx (150 BPM) resta sem uso na pasta mais rock.

## 09/11/2026: Titan Fan 160 2017 aprovada
- Música azianmaddoxx (150 BPM): usar cut_beats 7, gancho_beats 14 e fim_beats 14 (novo parâmetro do kit, padrão 8). Pasta mais rock esgotada: todas as faixas já usadas.

## 11/11/2026: TEMA CLARO + LOGO NOVA (padrão do template)
- Capa C3 e fecho (logo + barra WhatsApp) agora em fundo claro: off-white #F6F2EC com pontilhado, cantos vermelho #B0121C com filete ouro #C9A84C (referência: posts estáticos Novidade/Veja todos os detalhes). Título: HONDA preto, modelo vermelho #C0161F. Selos e faixas ENTRADA/36X seguem pretos/vermelho+ouro.
- Logo nova (fundo claro, PNG transparente): `marca/logo_motofacil_claro.png` (capa 350 px no canto direito; fecho com desenho animado). A logo antiga (.jpeg) só no tema escuro.
- Chave `"tema": "claro"` (padrão) ou `"escuro"` no projeto.json. Backups do kit pré-tema: `kit/overlay_build.bak.py`, `kit/titan_kit.bak.py`.
- Testado com os dados da Twister (prévia descartada). Ainda não aplicado em nenhum vídeo final.

## 11/11/2026: Elite 125 prata 2025/2025 aprovada (1º vídeo no tema claro)
- Template claro aprovado em uso. Música damhall-biker-trail reaproveitada (pasta mais rock esgotada). Selo 3 = NA GARANTIA (ícone orig). Foto do cliente pode vir em .jfif: converter com ffmpeg.

## 11/11/2026: TEMPLATE CLARO SALVO (congelado)
- Snapshot em `kit/templates/tema_claro/` (overlay_build, titan_kit, icons, kit.css, logo clara, projeto_exemplo.json, LEIA-ME.md). É o padrão de todo vídeo novo Moto Fácil (`"tema":"claro"`); `"escuro"` só se o Diego pedir.

## 16/11/2026: Yamaha Factor 150 preta 2018 aprovada (v1, tema claro)
- Pedido do cliente: placa não pode aparecer. Solução: escolher takes fora dos trechos com placa (conferir 1 quadro/s da fonte antes de fixar os takes). Música ES New York City Punks (145 BPM: cut 7, gancho/fim 14). Painel desta moto não mostra km (só teste 88/0): km só no selo.

## 16/11/2026: Titan Fan 160 Flex 2022 aprovada (v1) + SELOS EM GRADE (novo padrão)
- Selos ANO/KM/selo3/REVISADA em 2 colunas na parte inferior (mesma grade da capa: x 56 e 552, y 1390 e 1510, escala .86), título desce só até y+200 (acima da grade). Ativar com `"selos":"grade"` no projeto.json; `pilha` (centro) é o modo antigo. Diego não gostou dos dados empilhados no meio da tela: usar GRADE como padrão.

## Biz 125 ES preta 2013 aprovada (v2, tema claro, selos em grade)
- Música ES Torpedo (140 BPM: cortes 7 batidas, gancho/fecho 14, batida 0,428), queda 27,5 s.
- Evitar na fonte trechos de close do painel com giro/tremida (20-23 s); trocar por take estável em vez de remover take (remover quebra a sincronia do fecho: manter sempre 8 takes).

## Titan Fan ESDI 150 Flex 2014 aprovada (v1, tema claro, selos em grade)
- Sem foto do cliente: capa = primeiro quadro do vídeo (crop 576x420 do quadro, fundo desfocado); fica mais suave que foto.
- Música damhall-biker-trail (120 BPM), queda 16,5 s. Selo 3 = FLEX (bomba); "toda revisada" já é coberto pelo selo REVISADA.

## Yamaha Fazer 250 2008 aprovada (v1, tema claro, selos em grade)
- Pedido era música GERADA (rock leve, batidas acompanhando transições); entreguei faixa existente (Riding High) por interpretação errada e o Diego manteve assim. Quando pedirem "música estilo X" sem citar arquivo, perguntar/gerar pela ElevenLabs /v1/music (chave no .env) antes de usar a biblioteca.
- Sem cor informada: l3 = "250 CC" (cilindrada); legendas salvas em LEGENDAS.md na pasta do projeto.

## Biz 125 ES flex 2015 aprovada (v2, tema claro, selos em grade)
- Música escolhida pelo Diego: NYC Punks (145 BPM, queda 26,0). Selo 3 = ÚNICO DONO (ícone orig); "pneus novos" só em legenda.
- Regra global: todo pedido de vídeo começa perguntando se passa pelos portões da bob-videos ou se é template; Moto Fácil = template.

## Titan Fan 150 ESI flex 2010 aprovada (v1, tema claro, selos em grade)
- Música ES Lasers And Stuff (135 BPM, queda 13,5). Selo 3 = FLEX; l3 = 150 ESI. Pedido tratado como template (sem portões).

## CB Twister 250 2008 aprovada (v1, tema claro, selos em grade, fonte horizontal 1024x576)
- Novo no kit: textos.km_custom {"txt","icone"} troca o selo do km por outro dado quando não há km (usar km "0"); overlay_build.pre_kmcustom.py é o backup.
- titan_kit: recorte "detalhe" agora proporcional à altura (serve 854x480 e 1024x576); backup titan_kit.pre_proporcional.py.
- Capa a partir do primeiro quadro do vídeo (crop 860x450 + fundo desfocado). Música ES LEGENDS (86 BPM, cut 4/gancho 8, queda 13,0).

## Biz 125 ES flex 2014 aprovada (21/12/2026, tema claro, selos em grade)
- Capa: nunca esfumar as bordas da foto da moto (apagou as rodas e foi reprovado). Usar o recorte nítido da foto na maior resolução disponível, moto inteira; completar as laterais fora da moto.
