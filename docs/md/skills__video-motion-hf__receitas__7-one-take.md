# Receita 7 · Modalidade ONE TAKE (plano-sequência, cada cena nasce da anterior)

Criada em 15/10/2026 a partir do estudo do **onetake** (github.com/feitangyuan/onetake, cópia em `BOB-videos/estudos/onetake/`).

## Regra de licença (obrigatória)
O onetake é **PolyForm Noncommercial** (livre só para uso não comercial).
- **ONE TAKE (estudo) · padrão desta modalidade:** decisão do usuário em 15/10/2026: todo vídeo ONE TAKE gerado com o código do onetake (`estudos/onetake/`: `lib/motion.js`, `scripts/*`, `templates/*`, `looks/*`) é **só estudo**: o usuário NÃO publica e NÃO usa comercialmente. Pode usar o motor dele livremente nesse caso. Marcar todo arquivo de saída com `_ESTUDO` no nome.
- **ONE TAKE (publicável):** se algum vídeo precisar ir para cliente/rede, refazer com o NOSSO código (HyperFrames + `biblioteca-motion/curvas` + `look.py` + modelo do MOTION CARROSSEL ACHEI, aplicando os princípios abaixo) ou adquirir o onetake Pro com licença comercial. Nunca entregar para publicação um vídeo saído do código do onetake.

## Gatilho
Só roda quando o usuário pedir **ONE TAKE** explicitamente. Nunca escolher o motor do onetake por conta própria (nem no MOTION CARROSSEL ACHEI, que é publicado). Se o pedido combinar com plano-sequência, sugerir o ONE TAKE como estudo e seguir no formato publicável.

## O que é
Filme curto (10-60 s) de produto, ferramenta ou serviço em que **não existe troca de cena**: em cada passagem, algo que está na tela sobrevive e vira a próxima cena. Uma câmera só, que nunca corta.

## Princípios (estudados no onetake)
1. **Carregar, nunca trocar.** Em toda fronteira de cena, nomear o que sobrevive e se transforma: o recipiente vira a próxima cena (a caixa vira janela, a janela vira celular), o palco abre a partir do personagem, a câmera entra num card até ele ser a cena, o elenco se dobra na assinatura final. Se nada sobrevive, é troca de slide, por melhor que seja o ritmo.
2. **Ritmo variado.** Duração dos planos variando pelo menos 4x (palavras de 0,25 s ao lado de pausas de 2,5 s). Pelo menos um trecho de quase silêncio em imagem e som. Elementos pequenos, fundo grande.
3. **A câmera é um operador.** Persegue o assunto um passo à frente, chicoteia para onde a próxima coisa vai cair, balança de leve como câmera na mão, treme no impacto e **fica totalmente parada** nos descansos (são as pausas que fazem o movimento funcionar).
4. **A causa aparece.** Uma mão/cursor provoca cada reação; o espectador vê o motivo, não só o efeito.
5. **Interface real reconstruída** em HTML a partir de prints, no plano da câmera, para dar zoom e "voar dentro" em qualquer escala (sem gravação de tela).
6. **Três conceitos antes do roteiro:** um elemento que se transforma em tudo · um movimento de câmera atravessando escalas · antes/depois · reação em cadeia (cada cena é a colisão que começa a próxima). Mostrar os 3, o usuário escolhe.
7. **Roteiro = ritmo + carga:** `tempo · cena · o que se move · o que fica parado · o que carrega para a próxima`.
8. **Desfoque de movimento real** nos movimentos rápidos (média de várias capturas por quadro).
9. **Continuidade medida:** nota 0-1 do quanto cada fronteira carregou algo (no onetake: 0,00 = PPT reprovado; 0,75+ = aprovado).

## Rodar o motor do onetake (estudo)
Ler `estudos/onetake/SKILL.md` (protocolo de 9 passos: desconstruir referência com `scripts/analyze_ref.py` → 3 conceitos → roteiro ritmo+carga → interface reconstruída → composição em `templates/comp.html` + `lib/motion.js` → `scripts/probe.py` (carga por fronteira) → render → `scripts/verify_promo.py` (oráculo)). Saída com `_ESTUDO` no nome.

## Comandos (atalho da central, testado 15/10/2026)
```
python skills/video-motion-hf/scripts/onetake.py novo <nome>             # projetos-motion/<nome>-onetake
python skills/video-motion-hf/scripts/onetake.py analisar ref.mp4 <nome>  # desconstruir referência
python skills/video-motion-hf/scripts/onetake.py sonda <nome>             # continuidade por fronteira
python skills/video-motion-hf/scripts/onetake.py render <nome> [--final]  # 1080p30 / 4K60, saída _ESTUDO
python skills/video-motion-hf/scripts/onetake.py verificar <nome>         # oráculo anti-PPT
```
Formato 9:16: usar `html,body{width:1080px;height:1920px}` no comp.html; o atalho detecta e renderiza em pé. Folha de quadros: `stills.py ... --width 1080 --height 1920`. Exemplo completo aprovado no oráculo: `clientes/intus-hub/projetos/2026-10-10_vibe-trading-onetake/` (continuidade 1,00).

## Versão publicável com as nossas ferramentas (a construir quando precisar)
- Base: modelo do MOTION CARROSSEL ACHEI (`clientes/intus-hub/projetos/2026-10-10_vibe-trading-hud/fonte/`), voz ElevenLabs, âncoras por palavra, curvas medidas.
- Trocar o par "sai cena / entra cena" por **transformações** (GSAP Flip/morph de retângulo, `clip-path` abrindo a partir de um elemento, zoom através de um card), ancoradas na palavra.
- Câmera: um contêiner `#camera` com `x/y/scale/rotation` animados por cena (perseguir, chicotear com curva `whip`, parar com `softLand` e segurar).
- Desfoque de movimento: renderizar a 60 q/s e mesclar quadros (FFmpeg `tmix`) só nos trechos rápidos, ou CSS `filter: blur` direcional proporcional à velocidade.
- **Gate novo (nosso):** medidor de continuidade a escrever em `skills/video-motion-hf/scripts/continuidade.py` (por fronteira de cena: quanto da imagem do fim da cena N continua presente/deslocada no início da cena N+1). Até existir, conferir na folha de quadros cada fronteira e declarar "o que carregou".

## Quando usar
Lançamento, teaser, demo de produto ou ferramenta, "carrossel Achei" premium. Não serve para talking-head nem edição de filmagem.
