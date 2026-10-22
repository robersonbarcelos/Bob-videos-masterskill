# Receita 6 · Vídeo no ritmo da batida (music-to-video)

**Quando:** vitrine de produto, espaço ou imóvel (Mônaco, LABELLE, Walls Bavaria), lookbook, promo com fotos e takes curtos.

1. Trilha licenciada (perguntar a fonte). **Batidas:** `python scripts/batidas.py <musica> --output-json beats.json --output-md beats.md` (padrão desde 22/10/2026: andamento, cada batida, **pontos fortes** e candidatos a revelação). Teste numa trilha de 96 BPM: batidas.py achou 95,7 BPM; o `hf.py beats` achou 112,6 (errado, com batidas falsas). Momentos principais (gancho, revelação, CTA) em pontos fortes; detalhes em batidas comuns.
2. Ler `referencia-hyperframes/music-to-video/SKILL.md` (só o fluxo e o modo slideshow / kinetic promo).
3. Material do cliente primeiro; B-roll extra via get-brolls (gate humano).
4. Cortes, textos e trocas caem na grade de batidas. Textos passam pelo copy-qa-sms.
5. Projeto em `projetos-motion/<cliente>-<peca>/` → `check` → `snapshot` → aprovação → render.
