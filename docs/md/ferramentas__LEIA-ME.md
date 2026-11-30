# Ferramentas da central de vídeo

## separacao-objetos/ · recorte de QUALQUER objeto com SAM 2 (GPU)
Base: object-separation do Barty-Bart/motion-graphics (MIT), adaptado para Windows.
- **Para quê:** texto, card ou efeito ATRÁS de um objeto (produto, trailer, tenda, mão, carro, prédio). O recorte da HyperFrames (receita 1 da video-motion-hf) só reconhece pessoa e roda na CPU.
- **Velocidade medida:** 0,45 s/quadro na RTX 2060 (modelo sam2.1-hiera-base-plus). 2,5 s de vídeo = ~34 s.
- **Ambiente isolado:** `.venv` desta pasta (PyTorch 2.11 + CUDA 12.8, transformers, torchvision, opencv). Apagar a pasta `.venv` remove tudo.
- **Uso** (rodar com `.venv/Scripts/python`):
  1. `separar.py grade <video> <quadro> grade.jpg` → olhar a grade e escolher pontos
  2. `separar.py mascara <video> <ini> <fim> "x,y,1;x,y,1;x,y,0" mascaras` (1 = objeto, 0 = não é o objeto: céu, chão, pessoa ao lado)
  3. `separar.py verde <video> <ini> <fim> mascaras prova.mp4` → mostrar a prova ao usuário ANTES de compor
  4. Compor: desenhar o texto no quadro e colar por cima os pixels da máscara (exemplo completo em `teste-monaco/`)
- **Regras:** começar por ~20 quadros; vídeo com fps constante; objeto precisa aparecer no quadro inicial; se a máscara "vazar", adicionar ponto 0 no que vazou.
- **Teste aprovado de referência:** `teste-monaco/texto_atras_da_tenda.mp4` (MÔNACO no céu atrás da tenda, câmera em movimento).

## talking-head-effects/ · 51 efeitos sobre pessoa falando (absorvido 12/11/2026)
Base: claude-video-effects de Vibha Ramprakash (MIT). Segue o rosto (YuNet) e recorta a pessoa (MediaPipe) para pôr palavra, card ou reels atrás da cabeça.
- **Para quê:** vídeo com fala para a câmera (BNB, Carol, Servitec, Intus): palavra de fundo, gráfico de vidro com número subindo, checklist, punch-in, holofote, caixa de comentário, órbita de reels.
- **Ambiente isolado:** `.venv` desta pasta (Python 3.13 + numpy, opencv, pillow, mediapipe). Apagar `.venv` remove tudo.
- **Uso:** `PYTHONUTF8=1 .venv/Scripts/python scripts/fx.py --plan plano.json base.mp4 check.png --still 1.4,3.6` (conferência) e depois o mesmo com `saida.mp4` (render). Detalhe em `talking-head-effects/LEIA-ME-CENTRAL.md`.
- **Velocidade medida:** 8 s de vídeo 1080x1920 com 5 efeitos = 88 s.
- **Regras e gate GT:** `biblioteca-motion/talking-head-effects/GUIA.md` (qual efeito para qual frase, zonas do Reels, marca do cliente). Lista em `biblioteca-motion/talking-head-effects/efeitos.json`, vitrine na aba Talking Head Effects.
- **Teste de referência:** `talking-head-effects/teste-bnb/teste_bnb_5_efeitos.mp4` (gancho da BNB, cor #6BB8D4).

## comparador/ · antes e depois para aprovação
Base: compare.html do Barty-Bart (MIT), traduzido.
- `python gerar.py <antes.mp4> <depois.mp4> <pasta> ["rótulo antes"] ["rótulo depois"] --titulo "..." --sub "..." --marcas '[[ini,fim,"nome","descrição"],...]'`
- `python servir.py <pasta> 8766` → `http://localhost:8766/comparar.html` (servidor com suporte a avançar no vídeo; o `http.server` comum NÃO serve, o vídeo trava em 0:00).
- Modos: lado a lado, empilhado, cortina (arrasta para comparar). Marcas na linha do tempo levam a cada animação.
- Uso: revisão interna e aprovação com cliente (compartilhar tela ou publicar como página).

## analisar-video/ · pacote de análise de storytelling de um vídeo (local, sem API)
- **Para quê:** medir de um vídeo de referência a fala com tempo, palavras por segundo, cortes fortes e volume, para preencher a ficha de storytelling sem depender do Gemini (cota de 20 chamadas/dia).
- **Uso:** `python analisar_video.py --pasta <categorias> --lote N --tamanho 10 --saida <pacotes>` e depois `python agregar.py --pacotes <pacotes> --saida biblioteca-narrativa/METRICAS-VIDEOS.md`. Detalhe em `analisar-video/LEIA-ME.md`.
- **Velocidade:** ~2 s de processamento por segundo de vídeo (modelo `medium` em CPU).

## ffmpeg-skill/ · caixa de ferramentas FFmpeg (INSTALADO em 29/11/2026; teste de aceite pendente)
- **Para quê:** HDR para SDR, estabilizar, reduzir ruído, alinhar câmeras, conferir o final por plataforma (PASS/WARN/FAIL) e presets de exportação. Complementa o `reels.py`, não o substitui.
- **Estado:** auditado por leitura em 29/11/2026 (sem rede, sem `shell=True`); versão fixada `v4.35.0`; instalação isolada, comandos em `ffmpeg-skill/LEIA-ME.md`. Não instalar como skill global.

## Auditoria de voz e música (29/11/2026)
- CosyVoice, fish-speech e ACE-Step comparados com o que temos: `estudos/AUDITORIA-VOZ-E-MUSICA-2026-11-29.md`. Resumo: CosyVoice não tem português; fish-speech é candidato só pela API (local pede GPU de 24 GB). **Decisão do usuário (29/11/2026): ACE-Step e Real-ESRGAN não serão instalados.** Nada instalado.
