# Receita 2 · Cards e B-roll animados (talking-head-recut + registry)

**Quando:** dado numérico (número que sobe, barra, gráfico), passo a passo, citação, nome e cargo (lower-third), print com destaque, PiP. Substitui o card estático quando a frase pede movimento.

## Fluxo
1. No plano de B-roll aprovado (regra da video-edit-reels), marcar quais itens viram "card animado" e a frase-âncora de cada um.
2. Para cada card: `python scripts/hf.py init projetos-motion/<cliente>-<card> --example blank --resolution portrait`, com `html, body { background: transparent }`.
3. Antes de desenhar do zero, nesta ordem: (a) `biblioteca-motion/pecas/` (nossas aprovadas); (b) `biblioteca-motion/CATALOGO.md` (406 cards por tipo; ver na vitrine) → `scripts/card_reels.py` com `--marca` e `--slot`; (c) registry da HyperFrames (`hf.py catalog`).
4. Animar com GSAP. Modelo validado: `projetos-motion/exemplo-card-vpe/index.html`. Regras de movimento: `referencia-hyperframes/hyperframes-animation/SKILL.md` (só a parte necessária).
5. Cores, fontes e posição do PERFIL.md do cliente (VPE: azul-marinho #0E2148 + dourado #F5C542, no topo; BNB: azul #6BB8D4).
6. `hf.py check <pasta>` → `hf.py render <pasta> --format webm --output card.webm`.
7. Aplicar com `scripts/aplicar_overlay.py`, T0 = início da frase-âncora no vídeo final (tirar de `reels.py palavras`).
8. Card no topo só com plano aberto; nunca cobrir rosto; som do card segue a tabela da video-edit-reels (logo/vídeo = mouse, imagem = obturador).
9. Card aprovado e reutilizável: copiar fonte HTML + webm para `BOB-videos/biblioteca-motion/cards/<cliente>-<nome>/`.

## Aprendido no 1º teste (BNB, 10/10/2026)
- Vários cards do mesmo vídeo cabem numa composição só de 30 s (um `clip` por card, `data-track-index` diferente): 1 render de ~85 s, 1 overlay aplicado em T0=0. Modelo: `projetos-motion/bnb-legendas/overlays/index.html` (lower-third, card de destaque, citação).
- Fontes do perfil: copiar para `<projeto>/fonts/` e usar `@font-face` com caminho relativo.
- Texto de cor clara sobre parede clara some: usar faixa sólida atrás da palavra de destaque (citação BNB).

## Padrões aprovados (usar antes de desenhar do zero)
- **Apresentação de pessoa** → `biblioteca-motion/lower-third-apresentacao/` (editar só o bloco CONFIG: nome, cargo, cor, topo). Padrão para TODO cliente quando a pessoa se apresenta.
- **Card de destaque** → compacto, só palavras-chave, nunca frase inteira (feedback: card grande ocupa a cena).
- **Citação** → uma linha, aspas junto do texto, palavra-chave em faixa sólida.
