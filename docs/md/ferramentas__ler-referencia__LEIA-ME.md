# Ler vídeo de referência (`ler_referencia.py`)
Método "grade legendada pelas palavras" (inspirado no Hypit, código nosso). Usado no G3 do orquestrador sempre que houver referência.
`python ferramentas/ler-referencia/ler_referencia.py <video> <pasta_saida> [--passo 0.5]`
Entrega: `grade_*.jpg` (quadro a cada 0,5 s com a fala embaixo; corte = borda VERMELHA, evento visual = borda AZUL), `leitura.json`
(cortes, planos, eventos, energia por segundo, palavras com tempo, paleta) e `ANALISE.md` (ritmo medido, plano a plano, eventos com a
palavra que acompanham e as perguntas de leitura: como cada elemento entra, age, dura e sai; a que cada revelação responde; o que persiste
entre cortes; o que manter e o que redesenhar). Em Reel de criador sem corte seco, os eventos são o que importa.
Limite conhecido: a detecção de evento deixa passar alguns (ex.: lower-third que entra suave); a grade mostra todos, conferir nela.
Método completo: `biblioteca-motion/referencia-hypit/reference-video.md`.
