# Receita 4 · Vídeo sem filmagem (faceless-explainer / motion-graphics)

**Quando:** Intus HUB AI News em vídeo, explainer de conceito, criativo de anúncio motion (até ~10 s), notícia ou tweet animado, peça de cliente que não grava.

1. Roteiro primeiro: video-script-sms + copy-qa-sms (obrigatório, sem travessão). Para Intus: intus-newsletter e brand guide.
2. Até 10 s sem narração: ler `referencia-hyperframes/motion-graphics/SKILL.md`. De 30 a 90 s com narração: `referencia-hyperframes/faceless-explainer/SKILL.md`.
3. A identidade da marca vira o `frame.md`/`design.md` do projeto (`referencia-hyperframes/hyperframes-creative/SKILL.md`). Nunca usar a paleta padrão dele.
4. Narração: voz do Diego só gravada ou autorizada; voz sintética só em peça sem pessoa real (perguntar antes).
5. Projeto em `projetos-motion/<cliente>-<peca>/` → `hf.py check` → `hf.py snapshot` → aprovação → `hf.py render <pasta> --quality delivery`.
6. QA de áudio da video-edit-reels no MP4 final (voz -16 LUFS, pico ≤ -2 dBFS).

## 1º teste real: carrossel → vídeo (Intus Vibe-Trading, 10/10/2026)
Projeto: `clientes/intus-hub/projetos/2026-10-10_vibe-trading-carrossel/` (index.html reutilizável: trocar o array `S` com a copy aprovada de outro carrossel).
- **Copy:** usar a copy aprovada SEM alterar (alterar = nova rodada de copy-qa). Marcar destaque com `{g:...}` dourado e `{b:...}` azul; `big` = linha de impacto; `gap` = respiro.
- **Ritmo de leitura:** 0,32 s + 0,22 s por palavra por linha, 1,0 s no fim do slide. Carrossel de 9 slides com copy integral = ~82 s. Para Reel de até 45 s, pedir uma versão enxuta da copy (e rodar copy-qa nela).
- **ARMADILHA:** o motor lê `data-duration` do HTML ANTES do script rodar. Duração calculada em JS não vale: escrever a duração final no HTML (senão o vídeo corta no número provisório).
- **Layout:** texto no topo (`justify-content: flex-start`, y≈300) e elemento de marca (hexágono) na metade de baixo; elemento centralizado atrás do texto atrapalha a leitura.
- **Trilha:** gerada em código (numpy, pasta do projeto `trilha.wav`), mux com `loudnorm I=-14 TP=-1.5` (vídeo sem voz). NÃO usar o pacote `SONS E FEITOS/Musicas sem direitos autorais`: contém faixas comerciais com direitos (Rihanna, Billie Eilish, Hans Zimmer...).
- **Fontes Intus locais:** Space Grotesk e JetBrains Mono em `Downloads/LP-INTUS-HUB/fonts` (Syne não existe local).
- Tempos: snapshot ~10 s; render 81,7 s em 55 s.

## FORMATO "MOTION CARROSSEL ACHEI" (Intus Hub · nome oficial) · estilo Explainer HUD narrado (10/10/2026, estudo de referências em `referencias-motion/estudo-01/ANALISE.md`)
Projeto modelo: `clientes/intus-hub/projetos/2026-10-10_vibe-trading-hud/` · reutilizar `fonte/montar.py` + `fonte/modelo.html`.
1. **Roteiro em 5 blocos** (gancho · "não é só isso" · prova · virada · limites/CTA) a partir de copy aprovada, só com fatos verificados → copy-qa-sms → aprovação.
2. **Voz:** ElevenLabs, voz do Diego `p1jF93HG00JVm1SKPTw6`, speed 1.2 (padrão aprovado), endpoint `with-timestamps` → `audio/voz_palavras.json` (tempo de cada palavra). Texto inteiro numa chamada só (fala contínua). Resultado: 3,2 pal/s.
3. **Cenas ancoradas na fala:** em `montar.py`, cada cena começa na palavra-âncora (`t('frase', n)`; cuidado com palavras repetidas: usar a ocorrência certa). Gera `index.html` com duração FIXA no HTML (armadilha conhecida) e `audio/eventos.json`.
4. **Elementos fixos:** moldura de topo (marca, título, barra de progresso, checklist que acende), palco central que troca por transformação, legenda em caixa (grupos de até 4 palavras, palavra-chave em destaque), personagem (Intus: hexágono que reage), CTA em 2 tempos (perfil +1 seguidor, COMENTA PALAVRA letra a letra).
5. **Verdade:** nada de número/resultado inventado; telas ilustrativas levam o selo "ilustrativo".
6. **Som:** efeitos sintetizados nos eventos (whoosh na troca de cena, clique, selo, pop, tique de digitação, sino), trilha gerada; mix voz -16 LUFS → final -14 LUFS; gate da música: versões atual e carve.
7. **Tempos medidos:** voz 48 s gerada em segundos; snapshot de 11 quadros ~20 s; render 50 s em 1min32 (o motor cai sozinho para captura por screenshot se a rápida falhar).
8. **Marca Diego/Intus (aprovado):** topo "DIEGO SPANEVELLO · INTUS HUB"; personagem = logo oficial (`fonte/logo_intus.svg`, do site) com pulso e anel; CTA "me segue" = perfil real do Instagram (`img/avatar_diego.png`) com cursor clicando em Seguir. Som e mix: `fonte/som.py <nome>` (efeitos + trilha + 2 mixagens).
9. **v3 (aprovado em ajustes):** palco centralizado (`.stage` flex) e elementos maiores; legenda de cada bloco vai até o início EXATO do próximo (sem quadro vazio); microeventos = pop da legenda a cada bloco + zoom curto (3,5%) do `.inner` da cena em cada palavra-chave + destaques específicos por fala + grade de fundo derivando o vídeo todo. Medir ritmo SÓ no recorte do palco (a logo pulsando mascara a métrica do quadro inteiro): v2 → v3 movimento nas palavras-chave 0,86 → 2,49.
10. **v4 · curvas medidas + deriva (14/10/2026):** `curvas.js` (12 curvas do motionmaxxing registradas no GSAP; regras em `biblioteca-motion/curvas/CURVAS.md`): entradas softLand/snapSettle, saídas accelExit, selos crashIn, contadores/fades cruise; NADA nasce de escala 0 (entra 1,05-1,8x e encolhe). Deriva linear contínua em cada cena (`.inner` y 18→-18 px) e final em movimento; cauda do vídeo = fala + 1,1 s.
11. **QA obrigatório:** `python scripts/look.py <video.mp4> --out look` → gates G2 (nada parado > 3 quadros) e G3 (final parado 0,6-1,4 s). Calibração para este formato (referências do Gabriel): movimento médio 0,5-1,7, maior trecho parado <= 1,6 s; o "6,8" do relatório é de filme de marca, não deste formato. v3 → v4: dezenas de trechos parados → 11 (todos < 1 s), final 2,07 s (reprovado) → 1,37 s (aprovado).
12. **Estilos visuais** (pixel, pixel-rpg, sketchbook, hd2d): `python fonte/temas.py <estilo> 10` gera os 10 s iniciais com a pele do estilo (tema CSS + pós FFmpeg: paleta indexada e pontilhado nos pixel; tilt/bloom no HD-2D, que é aproximação). Depois rodar `fonte/montar.py` de novo para voltar ao index normal.
13. **Jogadas por cena:** antes de desenhar uma cena, consultar `biblioteca-motion/jogadas/consultar.py --momento <hook|proof|turn|cta> --conteudo <type|ui|logo|number>`.
