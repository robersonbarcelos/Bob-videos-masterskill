---
name: video-motion-hf
description: "Rota da central BOB-videos: o pedido de vídeo entra pelo orquestrador bob-videos (briefing G0-G6) e chega aqui já com BRIEFING.md; se chamada direto, rodar antes os portões da bob-videos. Camada de motion e acabamento premium da central BOB-videos, usando o motor HyperFrames (HTML/GSAP para vídeo): legenda atrás da pessoa no gancho, cards e B-roll animados (número que sobe, gráfico, citação, lower-third, PiP), overlays transparentes (botões, selos, transições), vídeos sem filmagem (explainer, motion de anúncio, notícia animada), música com carve na voz e vídeo no ritmo da batida. Usar quando o pedido envolver animação, motion, card animado, legenda cinematográfica ou atrás do sujeito, vídeo sem gravação, vídeo de vitrine com música ou overlay transparente. NÃO corta nem monta filmagem: isso é da video-edit-reels, que roda antes."
metadata:
  version: 1.0.0
---

# Motion e acabamento premium (HyperFrames)

Central: `C:/Users/Pichau/Downloads/intus-newsletter/SKILLS/BOB-videos/CENTRAL.md` (mapa de qual fluxo usar).
Motor: `BOB-videos/motor-hyperframes` (CLI 0.8.145 fixado). Projetos: `BOB-videos/projetos-motion/<cliente>-<peca>/`. Peças aprovadas reutilizáveis: `BOB-videos/biblioteca-motion/`.
**Fonte oficial desta skill:** `BOB-videos/skills/video-motion-hf/` (SKILL.md, receitas, scripts, referência). Todo caminho relativo abaixo (`receitas/`, `scripts/`, `referencia-hyperframes/`) é relativo a essa pasta. A cópia em `~/.claude/skills/video-motion-hf` tem só este SKILL.md; depois de editar, rodar `python scripts/sincronizar.py`.

## Regra de ouro
1. **video-edit-reels corta e monta primeiro** (takes, silêncio, closes, legenda do perfil, música). Esta skill só entra em cima do vídeo já montado ou em peças sem filmagem.
2. **Perfil do cliente manda** (cores, fontes, posição, sons). Nunca usar a estética padrão da HyperFrames num cliente com perfil. Cliente novo: gate de briefing da video-edit-reels.
3. **Economia de tokens:** NÃO ler o router `referencia-hyperframes/hyperframes/SKILL.md` inteiro. Ler só a receita daqui e, dentro dela, só o trecho de referência que ela aponta.
4. Rodar o CLI sempre por `python scripts/hf.py ...` (desliga telemetria e impede o `init` de instalar skills globais no ~/.claude).
5. Aprovação humana igual ao resto: 3 variações nos primeiros ~10 s, travar só o aprovado, salvar no PERFIL.md do cliente (seção "Motion").
6. Copy na tela passa pelo copy-qa-sms (sem travessão).

## Qual receita usar
| Pedido | Receita | Entra onde |
|---|---|---|
| Gancho mais forte, palavra atrás da pessoa, legenda cinematográfica | `receitas/1-legenda-atras.md` | depois do `reels.py render` |
| Card animado, número que sobe, gráfico, citação, lower-third, PiP | `receitas/2-cards-animados.md` | overlay sobre o vídeo montado |
| Botão, selo, transição, qualquer overlay transparente novo | `receitas/3-overlay-transparente.md` | substitui huashu → Playwright → WebM |
| Vídeo sem gravação: explainer, motion de anúncio, notícia animada | `receitas/4-sem-filmagem.md` | peça independente |
| Música mais presente sem brigar com a voz | `receitas/5-musica-carve.md` | em validação |
| Vitrine, produto, imóvel no ritmo da música | `receitas/6-ritmo-batida.md` | peça independente |
| **Arsenal ONE TAKE** (sempre disponível, comercial ok): transformar, atravessar, câmera operador, dividir/juntar, cursor causa + gate `scripts/continuidade.py` | `biblioteca-motion/arsenal-one-take/DINAMICAS.md` | camada em qualquer motion |
| **Talking Head Effects**: efeito pronto que segue o rosto de quem fala (palavra de fundo, gráfico de vidro, checklist, punch-in, comentário, órbita). Não é HyperFrames: motor Python próprio. Efeito que o motor não tem (3D, marca muito específica) se recria aqui pela receita 2 ou 3 | `ferramentas/talking-head-effects/LEIA-ME-CENTRAL.md` + gate GT em `biblioteca-motion/talking-head-effects/GUIA.md` | depois do `reels.py render`, trecho sem legenda queimada |
| **Lançamento de site ou produto** (15-25 s, interface real, tons, batidas, capa no quadro 0, texto do post) | `receitas/8-lancamento.md` | peça independente |
| **ONE TAKE**: plano-sequência, cada cena nasce da anterior, câmera operador (estudo, sem publicação) | `receitas/7-one-take.md` | peça independente |

## Biblioteca (consultar ANTES de desenhar)
`BOB-videos/biblioteca-motion/` · regras em `GUIA.md`, lista em `CATALOGO.md` (gerado por `indexar.py`).
- `pecas/`: nossas peças aprovadas (lower-third de apresentação PADRÃO, cards BNB, botão CTA). Usar primeiro.
- `estilos/`: 406 cards prontos em 2 estilos (01-papel-explicativo, 02-vidro-escuro), com slots de texto e cores por token.
- `marcas/<cliente>.css`: troca a paleta de qualquer card para o cliente.
- `legendas/CATALOGO.md` e `transicoes/CATALOGO.md`: o que já existe e o que foi aprovado.
- Vitrine animada: `python -m http.server 8765` em `biblioteca-motion/` → `/estilos/<estilo>/_preview/contact-sheet.html`.

## Scripts (`scripts/`)
- `hf.py <comando>`: CLI HyperFrames (`init`, `lint`, `check`, `snapshot`, `render`, `add`, `catalog`, `beats`).
- `hf_transcrever.py <video> <projeto> [--prompt "nomes"]`: nosso Whisper PT (GPU) no formato do embedded-captions.
- `aplicar_overlay.py <base> <overlay.webm> <T0> <saida> [x] [y]`: compõe overlay com alpha sobre o vídeo.
- `card_reels.py <card.html> <saida.webm> --marca <cliente> --slot nome="texto" [--escala 2] [--pos topo|centro|baixo]`: card da biblioteca (16:9) vira overlay 9:16 com a cor do cliente, sem editar HTML (~1 min por card).

## Fatos medidos (10/10/2026, i5-10400F + RTX 2060)
- Overlay 1080x1920 de 4 s em WebM com alpha: cerca de 1 min de render (uns 20 s são preparação fixa). Alpha preservado (`ALPHA_MODE=1`). Composição sobre Reel do VEM PRA EUROPA validada (`projetos-motion/exemplo-card-vpe`).
- Render é Chrome quadro a quadro: usar em trechos curtos (overlays, gancho). Vídeo inteiro só em peça sem filmagem.
- `init` sempre com `--resolution portrait`; `render` não aceita `--non-interactive`.
- Transcrição nativa dele precisa de whisper-cpp (não instalado): usar `hf_transcrever.py`.
- Lint avisa `nested_structure_needs_subcomposition` em card com filhos: é só aviso de organização do timeline, render funciona.

## QA (além do QA da video-edit-reels)
`python scripts/look.py <video> --out look` em todo motion: gates G2 (nada parado > 3 quadros) e G3 (final 0,6-1,4 s), folha de quadros, loudness (motionmaxxing, Apache-2.0). Curvas: sempre `biblioteca-motion/curvas/curvas.js` (nunca power2/back genéricos).
`hf.py check <projeto>` (lint, runtime, layout, contraste) → `hf.py snapshot` dos quadros-chave → depois de compor, folha de quadros com o tempo do vídeo final provando que nada cobre o rosto nem sai da safe zone (1080x1440 central, base acima de y≈1680).

## Quando o render sai estranho
Branco, mudo, tremendo, piscando, fonte errada, cursor errando o alvo: consultar `referencia-product-launch/LEIA-ME.md` (34 armadilhas com causa e correção, do product-launch-motion) ANTES de depurar. Vídeo de LP/produto com interface: câmera e cursor prontos em `referencia-product-launch/frame-skeleton.html`.

## Referência original (ler só o necessário)
`referencia-hyperframes/` = 14 skills copiadas de github.com/heygen-com/hyperframes (versão em `VERSAO.txt`). Para atualizar: clonar de novo e copiar as mesmas pastas; motor com `npm install --save-exact hyperframes@<versão>` dentro de `motor-hyperframes`.
