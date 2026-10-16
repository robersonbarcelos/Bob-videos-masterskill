# Motor 4 · PERSONAGENS (animação de personagem pintado à mão)

Origem: JohnHeibel/ClaudeAnimationBase (MIT, uso comercial ok). p5.js + p5.brush, quadros = função pura do tempo,
render headless (`render.mjs`) com folha de quadros, tira de quadros, recorte e MP4. Testado no PC em 15/10/2026 (~0,7 s/quadro).

## Para que serve na central
Base do **personagem humanizado da Intus** (e de mascotes de clientes): sistema de vistas (frente, 3/4, perfil, costas),
emoções (olhos, bocas, sobrancelhas), chapéus/figurinos, emotes, danças, câmera, luz, papel, transição de pincel.

## Regra de marca
O personagem do kit (Clawd) é mascote da Anthropic: **não usar em vídeo de cliente nem publicado**. Uso: estudo e molde.
Para produção, desenhar o NOSSO personagem em `src/` (ex.: `src/intus.js`) reaproveitando o sistema de emoções/movimento.

## Como usar
- Ler `ANIMATION_GUIDE.md` (regras: meio sólido de pincel, sem texto, algo acontece em toda cena, transição sempre, storyboard antes).
- Cena nova em `src/scenes/<nome>.js`; prévia: abrir `studio.html` (`?loop=emotions`, `?loop=views`).
- `node render.mjs --sheet=0,1,2 --out=out/sheet.jpg` (conferência) · `node render.mjs --clip --out=out/video.mp4` (vídeo).
- Sem placa de vídeo dedicada as aguadas de aquarela são lentas: preferir preenchimento chapado nas cenas longas.
- Formato 9:16 e som: ajustar `src/config.js`; som pela central (`fonte/som.py` do ACHEI ou ElevenLabs).
