# Perfil de vídeo · INTUS HUB (Diego Spanevello)
Consolidado em 15/10/2026 a partir dos vídeos aprovados (MOTION CARROSSEL ACHEI v3/v4, v5 em aprovação).
Pasta do cliente (marca, voz, regras de copy): `Master-social-design-system/clients/intus-hub/` · Marca CSS: `BOB-videos/biblioteca-motion/marcas/intus-hub.css`
Projeto de referência: `BOB-videos/clientes/intus-hub/projetos/2026-10-10_vibe-trading-hud/` (fonte/montar.py, modelo.html, logo_intus.svg, som.py)

## 1. Ideia geral
Perfil do Diego no Instagram: descoberta de ferramentas de IA/cripto ("Achei..."), tom de quem testou e mostra, sem promessa. Formato principal: **MOTION CARROSSEL ACHEI** (Reel motion narrado, sem filmagem). Vídeo gravado do Diego: seguir o padrão geral da skill até haver perfil próprio aprovado.

## 2. Formato e cor
- 1080x1920, 30 fps. Paleta: noite #050D1F / #0B1A3A, azul sóbrio #1E4D9B, azul claro #3399FF, dourado #F0B429, gelo #F0F4FF.
- Fontes: Space Grotesk (texto) e JetBrains Mono (rótulos).

## 3. Assinatura e marca
- Topo fixo: mini logo + "DIEGO SPANEVELLO · INTUS HUB" (INTUS branco, HUB dourado). "Intus HUB AI News" só na newsletter, nunca no vídeo do perfil.
- Personagem/selo: logo oficial do hexágono (SVG do site) com pulso e anel. Personagem humanizado: pendente.

## 4. Legenda
Caixa com sombra dourada, até 4 palavras por bloco, palavra-chave em destaque, sem buraco entre blocos.

## 5. Motion
Palco central que se transforma a cada frase (UI simulada: prompt, cards, gráfico, perfil real). Arsenal ONE TAKE obrigatório (cena vira a próxima, câmera operador); gate continuidade ≥ 0,75. Nada de número/resultado inventado: selo "ilustrativo".

## 6. Som
- Voz: ElevenLabs do Diego (voz em `BOB-videos/.env`, speed 1.2, stability .4, similarity .85, style .3).
- Trilha gerada (pacote "Músicas sem direitos" proibido). Gate da música entrega 2 mixes; **preferida: atual**.

## 7. Gancho e CTA
- Capa/gancho com tom de descoberta ("Achei", "Encontrei", "Esse repo"), headline = 1 ideia; subtítulo em trio (número + credibilidade + acesso).
- CTA: cartão do perfil real @diego.spanevello com cursor clicando em Seguir + "comenta PALAVRA que eu te mando o link na DM".

## Formatos aprovados do perfil (04/11/2026)
- **MOTION CARROSSEL ACHEI**: `PERFIL-VIDEO-ACHEI.md` (estilos 04/05 da biblioteca).
- **DOSSIÊ INTUS** (storytelling de caso real, narrador VOZ NARRACAO DOSSIE1): `PERFIL-VIDEO-DOSSIE.md`. Modelo: `projetos/2026-11-04_dossie-vaga-dos-sonhos/` (fonte/dossie.py + fonte/som_v3.py FINAL B). Estilo na biblioteca: `biblioteca-motion/estilos/06-dossie-intus/`. Legenda aprovada do #01 em `projetos/2026-11-04_dossie-vaga-dos-sonhos/LEGENDA.md`.

## Montagem 16:9 com mascote (18/11/2026, CALCULADORA reforma tributária, aprovado)
- Vídeos verticais em 16:9: centralizados sobre fundo noite da marca, bordas com fade (120 px lados, 70 px topo/base). Sirenes piscando em volta (sirene da polícia baixa, -17 dB, só ao aparecer).
- Entrada do mascote: glitch (fatias + RGB split no vídeo, mascote revelado por linhas), sons glitch_scifi_06 e glitch_transicao_01. Alternativas testadas: A explosão de luz, S chicote.
- Mascote falando à esquerda, cards (imagem + logo) à direita, painel "ilustrativo" em dinheiro com caixa registradora. Motor: projetos/2026-11-18_calculadora-reforma-tributaria/fonte (compor.py, mix.py).
- Cuidado: voz do mascote com adelay de 7 s na mixagem (esquecer isso sobrepõe a voz ao orador).

## TEMPLATE POST X + VÍDEO (23/11/2026, aprovado: meme Claude)
- Formato: 1080x1350 (4:5), post estilo X: header fixo (avatar, "Diego Spanevello | Inteligência Artificial" com selo azul, @diego.spanevello), headline com **negrito**, SLOT de mídia fixo (x32 y452 1016x740, cantos 34 px, sempre par), frase de baixo em PRETO (nunca cinza), sem promessa de prompt.
- Mídia: vídeo/animação com o áudio e a música originais do meme. Base: meme já pronto, recorte da janela do vídeo e troca do gancho.
- Logo do Claude (assets/claude-logo.svg) sobre o rosto do personagem, SEM fundo branco (círculo branco reprovado). Rastreio pela gola e pela pele, com correção por frame em logo_rosto.py (vale só para o meme DcoRcX2RB6e).
- Gancho: "POV: você pede pro Claude simular 10 mil versões da sua vida e escolher a que termina com R$ 100 milhões". Frase de baixo: "Bora logo que 2027 tá chegando." Legenda do post em tom de meme ("Quem nunca...? Hein?"): projetos/2026-11-23_meme-claude-10mil-versoes/LEGENDA.md
- Pasta: templates/post-x-video/ (post_x.py, logo_rosto.py, rastrear_rosto.py, rastrear_pele.py, LEIA-ME.md, final em projetos/2026-11-23_meme-claude-10mil-versoes/entregas/MEME-CLAUDE_v4.mp4). Uso: python post_x.py --hook "..." --foot "..." --media video.mp4 --crop W:H:X:Y --out saida.mp4
- Cuidados: overlay yuv420 exige posição par (posição ímpar gera linha fina na borda); recorte do meme tem 720x560, não 561; headline em até 3 linhas sem encostar no slot.

## ACHEI com mascote · "Base de dados grátis do Brasil" (24/11/2026, aprovado v2)
- Projeto/modelo: projetos/2026-11-24_base-dados-brasil/ (final em entregas/INTUS_base_dados_v2.mp4, 9:16, 66,8 s). Fluxo: voz.py -> montar.py (HyperFrames) -> mascote_livre.py -> eventos.py -> final.sh (overlay + som2.py + corte).
- Abertura de humor: gancho com a piada ("dado de graça num só lugar"), ?s e 👀, Diego pensando grande; "Calma! Calma!" com poses boca_coberta e facepalm; claquete TAKE 2; só depois a bandeira/mapa e os logos.
- Voz: Diego (ElevenLabs multilingual v2), tom C "descoberta/segredo": estabilidade .40, estilo .60, velocidade 1.05, pausas 0,5-0,7 s nas revelações. O tom padrão (estilo .30) foi reprovado como "sem vontade".
- Dois públicos no roteiro: pesquisa (TCC, artigo) e negócio. Palavra "organização", nunca "ONG".
- CTA: COMENTA DADOS e eu te mando o link da plataforma no direct. NUNCA link nem nome da plataforma na tela, na fala ou na legenda.
- Visual: palco em tela cheia (esteira de fábrica, soterrado de planilhas, editor rodando, cidade isométrica); bandeira em vetor (a imagem de 225 px ficava borrada).
- Cuidados: classe CSS ".st" colide com ".ig .st" (cartão do Instagram), usei ".stn"; olhos espelhados via wrapper (GSAP não aceita scaleX(-1) no CSS); gate de continuidade fechou em 0,75 só com as transições carregando (claquete é corte seco intencional).
