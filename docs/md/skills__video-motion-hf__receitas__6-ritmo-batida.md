# Receita 6 · Vídeo no ritmo da batida (music-to-video)

**Quando:** vitrine de produto, espaço ou imóvel (Mônaco, LABELLE, Walls Bavaria), lookbook, promo com fotos e takes curtos.

1. Trilha licenciada (perguntar a fonte). `python scripts/hf.py beats <projeto>` gera `beats/<audio>.json`.
2. Ler `referencia-hyperframes/music-to-video/SKILL.md` (só o fluxo e o modo slideshow / kinetic promo).
3. Material do cliente primeiro; B-roll extra via get-brolls (gate humano).
4. Cortes, textos e trocas caem na grade de batidas. Textos passam pelo copy-qa-sms.
5. Projeto em `projetos-motion/<cliente>-<peca>/` → `check` → `snapshot` → aprovação → render.
