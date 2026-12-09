---
name: bob-animacoes
description: "Rota da central BOB-videos: o pedido de vídeo entra pelo orquestrador bob-videos (briefing G0-G6) e chega aqui já com BRIEFING.md; se chamada direto, rodar antes os portões da bob-videos. BOB-ANIMAÇÕES: animações ILUSTRADAS desenhadas em código (canvas/WebGL), sem filmagem: explainer, 'história de X', lista, missão, notícia animada, filme curto. Dois motores: animate (7 estilos: pixel, isométrico, papel, nanquim, risografia, esboço, matemática) e opuscar (66 estilos de cinema, atualizado 10/11/2026: HD-2D 3D, infográfico isométrico, pixel RPG, keynote escura, dataviz, quadro branco, produto em vidro 3D, aquarela, anime 80, xilogravura...), ou num estilo novo criado a partir de referências. Trilha sonora gerada em código, narração opcional sincronizada palavra a palavra, exporta 9:16, 1:1, 4:5 e 16:9 da mesma peça. Usar quando pedirem animação ilustrada, desenho animado explicativo, vídeo da Intus HUB AI News em pixel/isométrico, ou vídeo sem pessoa com cara de ilustração. NÃO é para editar filmagem (video-edit-reels) nem para cards/motion sobre vídeo gravado (video-motion-hf)."
metadata:
  version: 1.0.0
---

# BOB-ANIMAÇÕES (animação ilustrada em código)

Pasta: `C:/Users/Pichau/Downloads/intus-newsletter/SKILLS/BOB-videos/BOB-ANIMACOES/` (sem acento no nome da pasta para não quebrar ffmpeg/scripts no Windows).
Motor: skill `animate` (github.com/cth9191/animate, MIT) copiada em `skill-animate/`. **Ler `skill-animate/SKILL.md` ao começar uma peça** (é o fluxo completo); este arquivo só adapta ao nosso trabalho.

## ⛔ Gate zero (antes de qualquer código)
Incidente 16/10/2026: 3 testes feitos "à mão" em canvas/three.js, fora dos motores e sem quadros aprovados, saíram com qualidade muito abaixo das referências. Nunca mais:
- [ ] Motor escolhido na tabela abaixo e guia LIDO (`skill-animate/SKILL.md`, `opuscar/DIRECTOR.md` + `styles/<estilo>/STYLE.md`, `hand-drawn/SKILL.md`, `personagens/ANIMATION_GUIDE.md`). Dizer ao usuário: motor + estilo + guia.
- [ ] Peça criada em `pieces/<cliente>-<peca>/` com a estrutura do motor (nada de HTML avulso em outra pasta).
- [ ] Referência estudada quadro a quadro (luz, material, textura, composição, acting) e anotada.
- [ ] **2 a 3 quadros parados** em 1080x1920, lado a lado com a referência, aprovados pelo usuário ANTES de animar. Teste também passa por aqui.
- [ ] Se o estilo pedido não existe em nenhum motor: criar estilo novo pelo `skill-animate/new-style.md` (ou STYLE.md no opuscar) com as referências, não improvisar.

## Imagem gerada por IA: sempre pela chave OpenAI (regra de 09/12/2026)
Todo estilo ou motor que precise DESENHAR imagem (personagens, painéis, fundos, folhas de peças) usa a chave OpenAI, modelo `gpt-image-2`. Nunca desenhar personagem substituto em código e não depender do Codex CLI.
- **Opuscar (estilos ✦: Comic History, Manga Panels, Text Flash Cuts):** `python core/image/gen_image.py ...` (dentro de `opuscar/`). Com o Codex ausente ele entra sozinho no backend OpenAI (`core/image/gen_image_openai.py`, patch nosso; original guardado em `gen_image.py.orig`). Mesmos argumentos do motor: `"<prompt>" --aspect 9:16 --ref <ficha> --edit --out <pasta> --name <base>`, mais `--quality low|medium|high` (padrão medium).
- `python core/image/gen_image.py --check` confere chave, CLI `gpt-image` e acesso ao modelo (sem gerar nem cobrar).
- Chave: `OPENAI_API_KEY` em `SKILLS/gpt-image2-skill/.env`; entra só no processo do comando, nunca é exibida.
- **Antes de gerar:** dizer ao usuário quantas imagens, de quê e em qual qualidade (cobra por chamada; high custa cerca de 10x o low). Rascunho em `low`, arte final em `high`.
- Os outros motores (animate, hand-drawn, HyperFrames, motion de cards) que precisarem de imagem chamam o CLI `gpt-image` (skill `gpt-image`) do mesmo jeito.
- **Fora desta regra:** estilos que dependem de **gerador de VÍDEO externo** (Kling, Higgsfield, Seedance, Omni/Flow, colagem IA da rota E) são outra sistemática (`video-engine-gate`, `broll-colagem`, skills 01-15 Seedance). Na biblioteca ficam na família "Gerador de vídeo externo".

## Voz de qualquer filme: sempre ElevenLabs ou VoiceStudio (regra de 09/12/2026)
Todo estilo, motor ou demo que precise de VOZ (narração, falas de personagem, chamados) usa um destes dois caminhos, com a voz que o cliente ou o projeto definir (não é só a voz do Diego). Nunca depender do Kokoro nem do edge-tts como voz final.
- **ElevenLabs:** voz salva em `core/tts/vozes_externas.json` (Diego, Dossie, LaBelle, Servitec) ou um `voice_id`. Sempre `eleven_multilingual_v2` (o v3 distorce voz salva). Chave `ELEVENLABS_API_KEY` em `BOB-videos/.env`.
- **VoiceStudio:** clone ou receita de `ferramentas/voicestudio/vozes.json`, via `narrar.py` (liga o motor sozinho; sussurro não vem de clone).
- **Opuscar:** `OPUSCAR_VOZ_MOTOR=elevenlabs|voicestudio OPUSCAR_VOZ=<voz> python core/tts/tts.py lines.json out_dir`. Com a variável, `tts.py` e `tts_zh.py` chamam `core/tts/tts_externo.py`, que grava `out_dir/<id>.wav` (24 kHz mono) e o `dur.json` com as durações reais; os tempos das cenas vêm desse arquivo. Uma linha pode trazer `"voz"` próprio (personagens diferentes).
- Outros motores (animate, hand-drawn, HyperFrames, mg-styles): gerar o áudio por estes caminhos e ajustar as cenas à duração real.
- **Entrega:** mais de um modelo para escolher de ouvido (`narrar_multi.py`); voz do Diego em blocos contínuos, não frase por frase; avisar o custo de créditos do ElevenLabs antes de gerar muito.
- Teste de 09/12/2026: uma linha pelos dois caminhos gerou wav 24 kHz e `dur.json` corretos.

## Fontes: nunca chinesas, só as nossas (regra de 09/12/2026)
Nossos vídeos são em pt-BR ou inglês. Não baixar nem usar fonte chinesa/japonesa/coreana, nem em teste. As fontes canônicas ficam em `BOB-ANIMACOES/fontes-nossas/` (Inter para texto, Anton para título pesado, Cormorant Garamond para serifada, Caveat para manuscrita; todas OFL; LEIA-ME.md traz a tabela).
- Demo que pede fonte que não temos (CJK ou outra): `python BOB-ANIMACOES/fontes-nossas/fontes_nossas.py --opuscar <slug>` (roda o quadro, vê o que falta e cria o arquivo com a fonte nossa equivalente) ou `--mg` (mg-styles-15). Só preenche o que não existe; nunca baixa nada.
- No filme real a copy é pt-BR ou inglês e a fonte vem da marca do cliente (ex.: Intus HUB: Syne, Space Grotesk, JetBrains Mono); as fontes nossas são o padrão de teste.
- Demo cujo texto é só chinês e sem versão nossa: candidato a sair da biblioteca.

## Qual motor usar
| Pedido | Motor | Por quê |
|---|---|---|
| Peça curta (até ~30 s), estilos simples, vários formatos (9:16, 1:1, 16:9) da mesma peça | **animate** (`skill-animate/`) | fluxo com gates e exportação multi-formato prontos |
| Qualidade de cinema, 3D, infográfico, filme de 30 s a vários minutos, narração e trilha elaboradas | **opuscar** (`opuscar/`) | 66 estilos com guia de direção cada (novos em 10/11/2026: visual-investigation, briefing-board, caption-news, news-package, countdown, satellite-briefing, circuit-board, data-physical, desktop-flythrough, kino-montage e outros); render mais rápido que tempo real |
| Desenho à mão (nanquim, lápis, risografia, serigrafia), personagem com poses, **rabiscos animados sobre FOTO REAL de produto/objeto do cliente** | **hand-drawn** (`hand-drawn/`) | doodle sobre foto testado com o trailer da Mônaco (`pieces/monaco-doodle`) |
| Intus HUB AI News | opuscar `hd-2d` (pixel em diorama 3D) ou `iso-infographic` como base do estilo Intus | mais próximos do pixel art isométrico aprovado |

## Onde fica cada coisa
| Pasta | O que é |
|---|---|
| `skill-animate/` | motor original: SKILL.md, grammar/ (histórias), kit/, tools/, styles/ (7 estilos) |
| `pieces/<cliente>-<peca>/` | cada animação (piece.json, src/, renders/) |
| `styles/` | estilos NOSSOS criados a partir de referências (ex.: `intus-pixel-isometrico`) |
| `node_modules/` | Playwright 1.58.0 (usa o Chromium já instalado no PC, sem download) |
| `opuscar/` | motor 2 (github.com/lemomo-ai/lemo-opuscar, MIT): `styles/<estilo>/STYLE.md` (guia), `DIRECTOR.md`, `TECHNIQUE.md`, `core/` (render, áudio, TTS). Atualizar com `git pull --ff-only` + `pip install -r requirements.txt` + `npm install` |
| `mg-styles-15/` | referência (github.com/Vincentwei1021/mg-styles-15, MIT): 15 estilos de motion (pixel art, HUD cyberpunk, synthwave/VHS, variety captions 9:16, sticker explainer, liquid, bauhaus...), cada um com filme de 10 s (`videos/`), prompt (`prompts/`, em chinês), código (`demos/`, contrato `window.renderAt(t)`) e `rubric.md` (régua de avaliação por IA). Usar como referência e ponto de partida, renderizando no contrato do opuscar |
| `testes-opuscar/` | renders de teste (infográfico isométrico, HD-2D) |

## opuscar no Windows (testado 10/10/2026, roda nativo, SEM WSL)
- NÃO usar `setup.sh` (só conhece `.venv/bin`). Já instalado à mão: `npm install` + Chromium headless do Playwright + `.venv` com `requirements.txt`. Python do motor: `opuscar/.venv/Scripts/python`.
- Comandos (rodar dentro de `opuscar/`): `node core/render/still.mjs <peca> 3 12` (quadros) · `node core/render/video.mjs <peca> --fps 24 --workers 4 --out <mp4>` · `--size 1080x1920` para vertical · mix/mux em `core/README.md` (mux.sh é shell: no Windows rodar os passos de ffmpeg dele direto ou pelo Git Bash).
- Os `styles/*/demo/` vêm SEM fontes e áudio (são para ler). Peça nossa = nova pasta em `pieces/`, seguindo `DIRECTOR.md` + o `STYLE.md` do estilo, com fontes locais em `fonts/`.
- Velocidade medida: infográfico isométrico 59 s de filme em 46 s; HD-2D (3D, GPU RTX 2060) 76 s em 69 s.
- Narração do motor é TTS em inglês/chinês (Kokoro/edge-tts). Para PT: voz gravada, ou TTS só com autorização e em peça sem pessoa real.


Rodar tudo a partir de `BOB-ANIMACOES/`: `node skill-animate/tools/<tool>.mjs pieces/<nome> ...`

## Fluxo (gates do motor, nunca pular)
0. **Intake** (`skill-animate/intake.md`): tema, formato(s), voz, estilo (mostrar a galeria: `node skill-animate/tools/gallery.mjs pieces/galeria.png`), música, produto.
1. **História**: formato da `grammar/FORMATS.md` + tabela de beats. Fatos checados na web com fonte. Aprovação.
2. **Visual**: 2 a 4 quadros do estilo. Aprovação.
3. **Storyboard**: todo beat num quadro numerado. Aprovação por número.
4. **Build + export**: `build.mjs` → `export.mjs --share [--formats 9:16,1:1,16:9]` → `review.mjs`.
5. **Entrega**: copiar o MP4 para a pasta da sessão antes de enviar.

## Regras do nosso fluxo (somam às do motor)
- **Copy na tela e narração**: copy-qa-sms obrigatório, sem travessão, PT-BR com acento.
- **Intus HUB AI News**: nome oficial sempre esse; paleta do brand guide v2 (Hub Night #050D1F, azuis, dourado #F0B429); estilo visual aprovado das imagens = pixel art isométrico 32-bit → criar o estilo `styles/intus-pixel-isometrico` via `skill-animate/new-style.md` usando imagens aprovadas da newsletter como referência (os estilos `pixel` e `isometric` do motor são pontos de partida, não o visual final).
- **Narração**: voz do Diego só gravada/autorizada; voz sintética só em peça sem pessoa real, perguntando antes. Timing local com faster-whisper (já temos).
- **Música**: o motor compõe em código; trilha licenciada do cliente tem prioridade se existir.
- **Nunca publicar.** Entregar para aprovação.

## Fatos medidos (10/10/2026)
- Demo pixel 6 s 9:16: 144 quadros em 14 s + áudio e stems → MP4 em ~55 s no total. Demo isométrico: idem.
- `review.mjs` procura `renders/final.mp4`; com `--formats` o nome sai `final-1080x1920.mp4`: renomear ou exportar sem `--formats` antes do review.
- Testes em `pieces/teste-pixel` e `pieces/teste-isometrico` (`folha_testes.jpg`).

## Motor 3: hand-drawn (desenho à mão + doodle sobre foto) · instalado 15/10/2026
Fonte: github.com/alesha-pro/tools (MIT), em `hand-drawn/`. Ler `hand-drawn/SKILL.md` e, para foto, `hand-drawn/references/doodle.md`.
- **Projeto:** pasta em `pieces/<cliente>-<peca>/` com `core.js studio.js cels.js materials.js render.mjs photo.mjs package.json` copiados de `hand-drawn/assets` e `hand-drawn/scripts`; `npm i`.
- **Chrome:** `export CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"` antes de `node render.mjs` / `node photo.mjs`.
- **Foto do objeto:** recortar com fundo transparente e registrar com `node photo.mjs <png> --name <id> --keep`. Objeto "caixa com portas abertas" (trailer) confunde SAM 2 e rembg (acham que o interior é fundo): usar contorno manual do corpo + recorte automático só para rodas/escadas (exemplo em `ferramentas/separacao-objetos/teste-trailer/`). rembg instalado no .venv de `ferramentas/separacao-objetos` (`.venv/Scripts/rembg i -m isnet-general-use`).
- **Render:** `node render.mjs <film>.html --grid 12` (prévia) → `node render.mjs <film>.html` (MP4 + trilha gerada). 9:16 = `defineFilm({... format:{ar:'9:16'}})` → canvas 1080x1920.
- **Armadilha:** texto escreve na velocidade `str.length*0.05 s`; frase longa não termina antes da cena trocar e passa da borda: definir `dur` e `size` (tamanho ~80-90 em 9:16).
- **Teste Mônaco (10,4 s):** trailer real entra numa estrada desenhada (Chapada) → relógio "pronto em 90 minutos" + convidados rabiscados → noite com cabines acesas e varal de luzes, assinatura "onde a Mônaco chega, tudo funciona". Frases tiradas dos materiais do cliente.


## Motor 4 · PERSONAGENS (personagem pintado à mão com emoções)
Quando o pedido for um personagem/mascote animado (personagem humanizado da Intus, mascote de cliente): `personagens/` (p5.brush, MIT). Ler `personagens/LEIA-ME-CENTRAL.md` e `personagens/ANIMATION_GUIDE.md`. O Clawd do kit é só molde: em produção, desenhar o nosso personagem.
