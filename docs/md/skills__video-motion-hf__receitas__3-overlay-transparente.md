# Receita 3 · Overlay transparente (botões, selos, transições)

**Substitui** o caminho antigo `huashu-design → render_alpha.py (Playwright) → WebM`. O botão CTA canônico (variação 3) continua valendo como está; peças novas nascem aqui.

1. Direção visual continua passando pelo gate de design da video-edit-reels (huashu-design, 3 a 4 variações).
2. O HTML aprovado vira composição HyperFrames: raiz com `data-composition-id`, elementos com `class="clip"` + `data-start`/`data-duration`, timeline GSAP pausada em `window.__timelines["main"]`. Contrato completo: `referencia-hyperframes/hyperframes-core/SKILL.md`.
3. `hf.py render <pasta> --format webm` (VP9 com alpha) ou `--format mov` (ProRes 4444, para editor humano).
4. Aplicar com `aplicar_overlay.py` (decodificador libvpx-vp9 obrigatório, igual ao botão).
5. Peça aprovada vai para `BOB-videos/biblioteca-motion/<botoes|selos|transicoes>/<nome>/` (HTML + webm + 1 PNG de prévia) e é registrada no PERFIL.md do cliente.
