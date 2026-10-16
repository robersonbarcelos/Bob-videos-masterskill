# B-roll de COLAGEM (papel recortado com retícula) · vídeo gerado por IA

Uma frase de ~5 s vira uma metáfora visual em colagem de papel (fundo de cor chapada, recortes de foto P&B com retícula,
cartões coloridos, bordas creme, sombra suave, grão de papel) que **se monta do vazio, peça por peça** (stop-motion). 9:16, 5 s.

Origem: `motor-gbro/` (pyang5166/gbro-collage-broll, MIT) = motor escolhido. `referencia-vox/` (MegaTroll222/VOX-COLLAGE-BROLL, MIT)
= versão em inglês do mesmo método, usada só como leitura (SKILL.md legível + correções de erros + exemplos com narração).

## Fluxo (3 portões, obrigatórios: nada gasta crédito sem aprovação)
1. **Portão 1 · Metáfora:** para cada frase: sentido central, emoção, proposta visual em 1 frase, 3 a 6 objetos, cor de fundo e
   de destaque, ordem de montagem. PARAR e esperar o "aprovado".
2. **Portão 2 · Imagem parada:** gerar a imagem final (Gemini imagem ou Freepik, prompt do modelo em `referencia-vox/SKILL.md`
   §"Image prompt template"). Folha numerada. PARAR e esperar o "aprovado".
3. **Portão 3 · Vídeo:** preparar 1º quadro (fundo vazio na mesma cor, ffmpeg) e último quadro (a imagem aprovada) e rodar
   `motor-gbro/scripts/generate_video.py` (Gemini Omni Flash, quadro inicial + final). Entrega sem áudio; QA por folha de quadros.
4. **Narração (opcional):** voz do Diego/cliente pelo ElevenLabs da central (não o MaxFusion do VOX), cortar silêncio, caber em 4-5 s.

## Regras que valem (das duas fontes)
- 1 frase = 1 metáfora; 3 a 6 objetos; nunca o texto do roteiro dentro da imagem.
- Cor de fundo muda por sentido (laranja queimado = urgência, roxo = regras, verde-azulado = julgamento...).
- **Proibido letra falsa:** nada de palavras, números, algarismos romanos em relógio, "Zzz". Se a imagem parada tiver letra:
  gerar outra imagem. Se só o vídeo inventou letra: rodar o vídeo 1 vez de novo com a proibição explícita no prompt.
- Montagem fraca: menos objetos e prompt com ordem explícita "desliza e encaixa peça por peça".
- Último quadro fugindo da imagem aprovada: reforçar "a imagem 2 é o último quadro exato; terminar segurando essa composição".
- Uma geração falhou: rodar só aquela, no mesmo modelo.

## Quando usar / não usar
- Usar: B-roll de opinião/conceito por cima da fala (talking-head), explicar ideia abstrata em 5 s.
- Não usar: quando precisa de camadas editáveis, câmera precisa, texto na tela ou pessoa real (aí é HyperFrames/arsenal).

## Pendências para rodar
- `GEMINI_API_KEY` em `BOB-videos/.env` (não existe ainda). Custo por vídeo no Google (pago por uso).
- venv com `google-genai>=2.10.0` (pip, criar em `broll-colagem/.venv` quando for usar).
