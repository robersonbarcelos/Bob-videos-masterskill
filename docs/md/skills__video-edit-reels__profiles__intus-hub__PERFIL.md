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
