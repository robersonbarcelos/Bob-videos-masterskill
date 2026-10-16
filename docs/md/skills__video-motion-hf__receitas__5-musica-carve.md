# Receita 5 · Música com carve na voz · IMPLEMENTADA (gate da música)

**O que é:** em vez de música num nível fixo, a música abaixa SÓ a faixa de frequência da voz (200 a 4.500 Hz) e SÓ enquanto a pessoa fala. Graves e agudos seguem cheios e a música toda sobe +4 dB.

**v2 · curadoria de momentos (10/10/2026, pedido do usuário):** a 1ª versão usava compressor que reagia a cada sílaba e a música bombeava (subia e descia o tempo todo): REPROVADO. Agora a curva é calculada pelas pausas reais da voz (`carve_envelope` no reels.py):
- durante a fala a faixa da voz na música fica abaixada e PARADA (`musica.carve_profundidade_db`, padrão 10 dB);
- só sobe em pausa >= `musica.carve_pausa_min` (padrão 1,0 s): sobe em `carve_subida` 0,6 s e desce `carve_descida` 0,3 s ANTES da fala voltar;
- nos Reels editados as pausas viram 0,24 s (maior medida: 0,68 s), então na prática a música só sobe em abertura sem fala, B-roll em tela cheia sem voz e final após o CTA;
- `<nome>_carve_curva.json` lista os momentos de subida (conferir antes de entregar).

**Onde vive:** não usa HyperFrames. Foi portada para FFmpeg dentro do `reels.py` (`mixar(..., carve=True)`): crossover em 3 bandas + curva de volume por pausas (amultiply). Roda em ~6 s num Reel de 2,5 min.

**Gate:** todo `reels.py render` (e `remix`) com `musica:` gera `<nome>.mp4` (atual) e `<nome>_carve.mp4`. Entregar as duas às cegas (A/B) e o usuário escolhe; registrar no PERFIL.md do cliente.

**Medição (BNB Reels 01, 10/10/2026, mesma loudness -15,5 LUFS):**
| | atual | carve |
|---|---|---|
| música nas pausas | -31,2 dB | -28,3 dB |
| música durante a fala | -30,8 dB | -29,1 dB |
| voz acima da música na faixa da fala | 18,5 dB | 30,1 dB |

**Ajustes:** `musica.carve_extra_db` (padrão 4.0; subir para 6 se a música estiver tímida). Parâmetros de curadoria em `musica:` (carve_pausa_min, carve_profundidade_db, carve_subida, carve_descida).
