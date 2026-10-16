# Arsenal ONE TAKE · dinâmicas de continuidade (código próprio, uso comercial liberado)

Camada que entra em QUALQUER motion da central (MOTION CARROSSEL ACHEI, cards, anúncios, vídeos sem filmagem).
Ideias estudadas no onetake (receita 7); código escrito do zero em `dinamicas.js` (window.DIN). Nada do onetake é usado aqui.

## Regra de ouro
Em toda passagem de cena, dizer **o que sobrevive e vira a próxima**. Se nada sobrevive, é troca de slide.
Dissolve (sai um, entra outro) é o último recurso, não o padrão.

## As 11 dinâmicas
| # | Dinâmica | Chamada | Quando usar |
|---|---|---|---|
| 1 | Transformar | `DIN.transformar(t,t0,de,para)` | card vira painel, botão vira tela, caixa vira gráfico |
| 2 | Abrir do sujeito | `DIN.abrirDe(t,t0,cx,cy).clip` | a próxima cena nasce de um ícone/pessoa (clip-path círculo) |
| 3 | Atravessar | `DIN.atravessar(t,t0,alvo).matriz` | a câmera entra num item até ele ser a cena |
| 4 | Câmera operador | `DIN.camera(t,chaves,{balanco,impactos})` | persegue o assunto, para nos descansos, treme no impacto |
| 5 | Chicote | `DIN.chicote(t,t0,dur,dist)` | trocar de assunto rápido sem corte (pede desfoque) |
| 6 | Cursor causa | `DIN.cursor(t,pontos,cliques)` | mostrar o motivo de cada reação |
| 7 | Aperto | `DIN.aperto(t,tc)` | o elemento clicado responde |
| 8 | Dividir / juntar | `DIN.dividir(t,t0,origem,destinos)` | 1 vira N (equipes, itens) ou N viram 1 (selo, logo) |
| 9 | Chegar / sair | `DIN.chegar` / `DIN.sair` | entrada com movimento, nunca de escala 0 |
| 10 | Digitar | `DIN.digitar(t,t0,texto)` | prompt, busca, comando |
| 11 | Respirar | `DIN.respirar(t,t0,t1)` | pausa parada com leve empurrão |

## Ritmo (junto com curvas medidas em `biblioteca-motion/curvas`)
- Durações de plano variando 4x ou mais; pelo menos um descanso parado.
- Câmera **totalmente parada** nos descansos: é a pausa que faz o movimento valer.
- Movimentos rápidos com desfoque (render a 60 q/s + `tmix`, ou `filter: blur` proporcional à velocidade).

## Gate (obrigatório em motion com mais de uma cena)
`python skills/video-motion-hf/scripts/continuidade.py video.mp4 [--ignorar 18.3,19.0]`
Mede se cada fronteira se explica por MOVIMENTO (transformação) ou por esmaecer (dissolve/corte).
Calibração 15/10/2026: PPT com dissolves 0,00 · estudo ONE TAKE 1,00 · ACHEI v4 0,62. Aprovado ≥ 0,75.
Cortes secos intencionais (staccato, batida) vão em `--ignorar`.
