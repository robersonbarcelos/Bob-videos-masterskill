# Perfil de vídeo · VEM PRA EUROPA (@vem.pra.europa)
Aprovado em 09/10/2026 no Reel 3 Hotelaria e Restauração (versão final VPE_REEL3_teste19_velocidade_variavel, ~38 s; projeto_referencia.yaml = render sem música com filtro B).
Projeto de referência: C:\ARQUIVOS\JOBS E EMPREGOS\VEM PRA EUROPA\TESTE REELS\PROJETO (projeto.yaml = projeto_referencia.yaml desta pasta). Entrega: BOB-videos/vem-pra-europa.
Usar SEMPRE em vídeo da Vem pra Europa, salvo pedido contrário.

## 1. Ideia geral (briefing da cliente)
Edição moderna, dinâmica, limpa e sofisticada. Cortes sem pausas, legenda dinâmica com palavras-chave em destaque, elementos gráficos discretos, transições suaves, música discreta, NADA sobrecarregado. Cores da marca: azul-marinho, dourado, branco, tons claros. Recrutamento de brasileiros para empresas em Portugal.
- Copy: sem promessa de emprego/visto garantido; sem travessão.
- CTA final obrigatório: "QUER PARTICIPAR? 👇 COMENTE: <PALAVRA>" + disclaimer menor "Os perfis compatíveis poderão ser encaminhados às empresas para avaliação."

## 2. Formato e cor
- 1080x1920, 30 fps, pipeline reels.py (perfil padrao + legenda ass própria).
- **Filtro de pele "B" (pedido da cliente: amenizar linhas de expressão, aprovado no teste 19):** cor natural + suavização bilateral 85% e leve brilho. No projeto.yaml:
  `filtro: split[po][ps];[ps]bilateral=sigmaS=10:sigmaR=0.08[pb];[po][pb]blend=all_mode=normal:all_opacity=0.85,eq=brightness=0.015`
  (variação A, mais suave, rejeitada: sigmaS=5 sigmaR=0.06 opacidade 0.55). Gráficos e legenda entram por cima, nítidos.

## 2b. Velocidade da fala (aprovado no teste 19)
- A cliente quer a fala acelerada. Render SEM música → `scripts/velocidade.py <render> <saida> --musica "<Let's Go!>" --ganho -19 --fixo gostaria=1.05` (velocidade variável por frase 1,0–1,25x, CTA 1,1x; música em velocidade normal). Reel 3: 45,6 s → 38,3 s.
- Trecho principal do gancho (pergunta "...gostaria de trabalhar em Portugal?") fica em ~1,05x: é o mais importante e ela já fala rápido ali. Em vídeo novo, marcar o equivalente com --fixo.

## 3. Cortes e transições
- Um take por cena (roteiro em blocos). Pausas > 0,35 s encurtadas (respiro 0,12).
- Troca de take: `transicao: dissolucao`, `efeito: fadeblack`, `dissolucao: 0.4`, `respiro_fade: 0.15`. Fade pelo escuro (NÃO crossfade: crossfade entre takes gera rosto duplo).
- A troca de enquadramento (close/aberto) fica ESCONDIDA no preto do fade; nunca mudar o enquadramento antes do fade.
- Fim de cena = início real do silêncio seguinte (não cortar a última palavra, ex.: "Portugal?"); fala nova começa depois do fade.
- Cortar silêncio + movimento de braço/ajeite entre frases.

## 4. Enquadramento
- close zoom 1.25 (x=108 y=0), 4 closes por vídeo de ~45 s, nas segundas metades das cenas (âncoras por frase: `de: <frase>`, `ate: <primeira frase da cena seguinte>`, ajuste_ate -0,02). Plano aberto no início de cada cena.

## 5. Legenda (scripts/vpe_legenda_final.py → legenda_final.ass)
- "Modelo 1 Clean" em CAIXA ALTA: Montserrat Bold 84, branca, palavras-chave em dourado vivo #F5C542 (`&H0042C5F5&`), contorno azul-marinho suave (bord 4, shadow 2, blur 3), centro `\pos(540,1300)`, 1 a 3 palavras, pop 90→100% em 110 ms.
- Expressões-chave juntas e sozinhas (ex.: "SERVIÇO DE" branco → "MESA E COPA." dourado).
- A palavra do CTA no meio do vídeo sai da legenda e vira card; a legenda termina quando o painel CTA final entra.
- NÃO renderizar teste de legenda em preview (540px fica borrado): sempre 1080x1920.

## 6. B-roll = gráficos da marca (scripts/vpe_graficos_topo.py)
Estilo único: painel azul-marinho translúcido (2,21,46,225), fio dourado 3 px, cantos 38, sombra suave, círculo dourado à esquerda, linha branca 33 + linha dourada 38–41 em Montserrat Bold. Topo (y=10), entra com slide -30 + fade 0,4, clique de mouse.
- **Gancho de abertura** (0,15 s até a 1ª fala da cena 2): bandeira oficial de Portugal no círculo + "TEM EXPERIÊNCIA EM HOTELARIA? / PORTUGAL ESTÁ CHAMANDO" (graficos/abertura_v1_bandeira.png).
- **Selo** (ex.: "PARTICIPE DA / ✓ PRÉ-SELEÇÃO DE CANDIDATOS"): na fala correspondente, sai antes do pedido de comentário.
- **Passo a passo** (3 PNGs passos_1..3): mesmo painel, 3 colunas; passo da vez dourado, feitos com ✓, seguintes apagados; troca sem slide (fade 0,1 / saída 0,04), clique a cada passo. Dar RESPIRO: o painel entra no início da frase ("Nós vamos te enviar…") e cada passo fica ≥ 2,5 s; não trocar a cada palavra.
- **Card da palavra do CTA** (card_hotelaria.png): caixa azul com borda dourada, palavra em dourado 86, y=1260 (no lugar da legenda), clique +8 dB.
- **Painel CTA final** (cta_final.png): caixa com "QUER PARTICIPAR? / 👇 COMENTE: / PALAVRA"; disclaimer FORA da caixa, embaixo, branco com brilho azul; y=1110, plano aberto, segura 2,5 s no final.
- Uma inserção por vez, nunca duas. Sem tela cheia de stock: o vídeo do garçom (stock) foi rejeitado ("ficou ruim"); preferir gráficos.

## 7. Som
- Música: "Let's Go!" (Speedy The Spider, Epidemic Sound) a -19 dB, discreta.
- Clique de mouse (sons/usados) em todo gráfico; ajustar som_ganho_db até o QA marcar "claro" (+3 a +10 dB quando cai em cima da fala).
- Final ~-15,7 LUFS, pico ~-2,4 dBFS.

## 8. Fluxo
1. Transcrever → cenas por take → montar. 2. Closes. 3. Legenda (vpe_legenda_final.py, trocar CHAVE e palavra do CTA). 4. Gráficos (vpe_graficos_topo.py, trocar textos; gerar gancho/card/CTA com a palavra do vídeo). 5. broll no projeto.yaml por âncoras de frase. 6. render → QA (cliques, quadros) → enviar de BOB-videos.
7. Capa: pendente (direções propostas: A cartão de embarque, B editorial com selo da bandeira [recomendada], C azulejo).
