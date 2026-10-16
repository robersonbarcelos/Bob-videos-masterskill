# Receita 1 · Legenda atrás da pessoa (embedded-captions)

**Quando:** gancho (0 a 3 s) e 1 ou 2 frases-chave por vídeo. O resto continua com a legenda do perfil (amarela, tipográfica BNB, caixa alta VPE).

## Fluxo
1. Vídeo montado pelo `reels.py render`, **sem a legenda do perfil no trecho** que vai ganhar o efeito.
2. Recortar o trecho: `ffmpeg -ss A -to B -i final.mp4 -c:v libx264 -crf 16 -c:a copy projetos-motion/<cliente>-gancho/source.mp4`.
3. `python scripts/hf_transcrever.py source.mp4 projetos-motion/<cliente>-gancho --prompt "<nomes próprios>"` e corrigir nomes no `transcript.json`.
4. Ler **só** `referencia-hyperframes/embedded-captions/SKILL.md` (Operational flow, Caption model, Step 0) e `CATALOG.md`. Propor 3 identidades que combinem com as cores do perfil.
5. `bash referencia-hyperframes/embedded-captions/scripts/prepare.sh <projeto>` (recorte da pessoa e safe zones; a transcrição é pulada porque já existe).
6. `theme.json` ou `cinematic.json` com cores e fontes do perfil → `node .../scripts/preview-frames.cjs <projeto>` → aprovação → `render-and-composite.sh`.
7. Devolver o trecho ao vídeo (concat com reencode, regra 5 da video-edit-reels) e rodar `reels.py qa`.

## Atenção
- Recorte da pessoa (matting) roda na CPU e é pesado: começar com trechos de até 5 s.
- Câmera fixa e um sujeito só. Multi-take: aplicar por take.
- Dependências do projeto (uma vez por projeto): `npm install --prefix <projeto> --save-dev --save-exact sharp@0.35.3 puppeteer@25.8.0 gsap@3.15.0`.

## Aprendido no 1º teste (BNB Reels 01, 10/10/2026)
- Antes dos scripts: `export HYPERFRAMES_ROOT=C:/Users/Pichau/Downloads/intus-newsletter/SKILLS/BOB-videos/motor-hyperframes/raiz HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_NO_TELEMETRY=1` (a pasta `raiz` é um atalho para o CLI instalado; sem ela os scripts não acham o motor).
- Vertical: usar só o modo cinematográfico (`cinematic.json` com `"width":1080,"height":1920`). Os temas (`theme.json`, ex. anchor) são calibrados para 16:9.
- Fonte sem legenda gravada é obrigatória. Se só houver testes legendados, montar a base dos `trabalho/chunks` do projeto ou dos originais em `BASES/`.
- Herói = 1 palavra só (ex.: "BNB"); o resto da marca vai na linha seguinte (ex.: "CONNECT.") com `"layer":"fg"` para não sumir atrás do corpo. Não usar `"text"` em herói com mais de uma palavra.
- Blocos curtos: 2 linhas de contexto + herói, ou 3 linhas. Plano `narr` em `top: 5%; left: 5%; width: 90%`.
- Tempos medidos: matting 8 s = 5 min na 1ª vez (inclui download de 168 MB do modelo); compilar + prévia = segundos; render final 8 s = ~85 s.
- Trava de oclusão: herói até 55% coberto. Passou por pouco e o efeito está bom na prévia → `OCCLUSION_SKIP=1` só naquele render.
- Cenário claro (parede bege, luma ~170): `loud` (herói na cor de destaque) foi o mais forte; `ink` e `keynote` mais discretos.

## Texto atrás de OBJETO (não pessoa)
Produto, trailer, tenda, mão, carro: o matting desta receita só reconhece pessoa. Usar `BOB-videos/ferramentas/separacao-objetos/` (SAM 2 na GPU, 0,45 s/quadro, aponta o objeto por cliques). Ver `ferramentas/LEIA-ME.md`. Teste de referência: Mônaco, "MÔNACO" atrás da tenda.
