# Biblioteca-motion · guia

Tudo que é visual e reaproveitável em vídeo mora aqui: estilos de card, peças aprovadas, legendas, transições, botões e as cores de cada cliente.
**Regra:** antes de desenhar qualquer coisa do zero, procurar aqui (`CATALOGO.md`). Peça nova aprovada volta para cá.

## Estrutura
```
biblioteca-motion/
├── GUIA.md            ← este arquivo (as regras)
├── CATALOGO.md        ← lista de tudo (GERADO por indexar.py)
├── registro.json      ← o mesmo em JSON, para o agente consultar (GERADO)
├── indexar.py         ← regenera CATALOGO.md e registro.json
├── marcas/            ← cores e fontes por cliente (bnb-connect.css, vem-pra-europa.css, intus-hub.css, carol-staggemeier.css)
├── estilos/           ← famílias visuais completas, com dezenas de cards cada
│   ├── 01-papel-explicativo/   (106 cards, colagem de papel, tipo explicativo; importado do student-kit)
│   ├── 02-vidro-escuro/        (300 cards, fundo escuro, vidro e brilho; importado do student-kit)
│   └── _modelo/                (esqueleto para criar um estilo novo)
├── pecas/             ← peças NOSSAS aprovadas, prontas (lower-third de apresentação, cards BNB, botão CTA)
├── legendas/          ← catálogo de estilos de legenda (perfis + identidades testadas)
└── transicoes/        ← catálogo de transições (referencia/ = 14 famílias CSS: blur, 3D, luz, grade, distorção...)
```

## Como um card funciona
- Cada card é uma composição HyperFrames independente (`.html`) com uma timeline GSAP.
- **Nível:** `tier1` = tela cheia (substitui o vídeo por alguns segundos) · `tier2` = apoio (fica por cima, a pessoa continua visível).
- **Tipo:** abertura de seção, número/estatística, visão geral, lower-third, rótulo.
- **Slots:** os textos editáveis têm `data-slot="nome"` (ex.: `term`, `detail`, `headline`). O agente troca o texto, nunca o layout.
- **Cores:** vêm de `tokens.css` do estilo. Para um cliente, carregar `marcas/<cliente>.css` por cima: troca a paleta de todos os cards de uma vez.

## Usar um card num Reel (9:16)
Os cards importados nasceram em 1920x1080. Não precisa redesenhar:
```
python skills/video-motion-hf/scripts/card_reels.py <card.html> <saida.webm> --marca bnb-connect \
       --slot term="2 mil" --slot detail="anúncios analisados" --escala 2 --pos topo
python skills/video-motion-hf/scripts/aplicar_overlay.py <video.mp4> <saida.webm> <T0> <final.mp4>
```
O script renderiza com fundo transparente, acha a área do card, amplia e posiciona em 1080x1920 (topo, centro, baixo ou `--y`).
Funciona direto para `tier2`. Para `tier1` (tela cheia) o resultado fica pequeno: adaptar o layout para 1080x1920 e salvar a versão vertical em `pecas/`.

## Ver os cards
Cada estilo tem `_preview/contact-sheet.html` (todos os cards animados numa página). Abrir com servidor local:
`python -m http.server 8765` dentro de `biblioteca-motion/` → `http://localhost:8765/estilos/02-vidro-escuro/_preview/contact-sheet.html`.

## Peça nova aprovada
1. Pasta em `pecas/<nome>/` com o `index.html` fonte, fontes locais, o `.webm` aprovado e `previa.png`.
2. `peca.json`: `{"nome", "tipo", "cliente", "formato", "slots", "como_usar", "aprovado_em"}`.
3. `python indexar.py`.
4. Registrar no PERFIL.md do cliente (seção Motion) se for específica dele.

## Direitos
- Cards de `estilos/01` e `02`: hyperframes-student-kit (MIT + permissão de uso do kit, inclusive comercial). Textos de exemplo da marca AIS foram neutralizados; **logos e marca AIS não podem ser usados**.
- Os nomes originais dos estilos (inspirados em Vox e Kallaway) foram trocados por nomes descritivos.
