# Perfil de vídeo · MOTO FÁCIL (Sertãozinho/SP · venda e locação de motos)
Aprovado em 12/10/2026 no 1º vídeo: Honda Biz 125 EX (BOB-videos/motofacil/MOTOFACIL_BIZ_B_higher_v2.mp4 + versões A e C).
Projeto: C:\ARQUIVOS\JOBS E EMPREGOS\MOTO FACIL\BIZ · scripts/biz.py (montagem completa) + scripts/beats.py (ritmo da trilha).
Marca: skill motofacil + Master-social-design-system/clients/motofacil. Referências de edição: BOB-videos/Moto Facil - Referencias.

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
2. `python biz.py <trilha> <nome>` → sai em BOB-videos/motofacil.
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
