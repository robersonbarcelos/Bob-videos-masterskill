# Perfil de vídeo · CTG SENTINELA DA QUERÊNCIA (Santa Maria/RS)
Aprovado em 12/10/2026 no Reel "Dia da Criança" (BOB-videos/ctg-sentinela/CTG_CRIANCA_modelo1_A3.mp4, 30 s, montagem de fotos e vídeos de evento).
Projeto de referência: C:\ARQUIVOS\JOBS E EMPREGOS\CTG SENTINELA\12-10 - dia da criança\PROJETO (montar.py + versaoA2.py).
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

## 4. Pendências conhecidas
- Pedir os vídeos originais do celular (WhatsApp derruba a resolução).
- Modelo 3 "Polaroids do Sentinela" foi testado (montar.py) e ficou como alternativa para álbum de evento.
