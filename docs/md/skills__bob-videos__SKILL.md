---
name: bob-videos
description: "ORQUESTRADOR e porta de entrada de todo vídeo da central BOB-videos (edição, motion, animação, colagem, vídeo gerado por IA). Usar SEMPRE que o usuário chegar com um material, ideia ou pedido de vídeo: 'quero fazer um vídeo', 'edita esse vídeo', 'faz um reels', 'motion disso', 'anima isso', 'vídeo pro cliente X'. Roda o portão de briefing (pra quem, tipo, formato, estilo com a biblioteca aberta, gancho de 3 s, roteiro com copy-qa, plano de cenas), escolhe a rota certa e liga os gates de saída. Depois entrega o trabalho para a skill da rota (video-edit-reels, video-motion-hf, bob-animacoes, broll-colagem, video-engine-gate)."
---

# BOB-videos · Orquestrador (porta de entrada + portões + rotas + gates)

Como o production-orchestrator-sms do Master, mas para vídeo: interpreta o pedido, roda os portões, chama as skills de gancho/roteiro/copy, roteia para a skill de produção certa e cobra os gates de saída. Pedidos de vídeo que chegarem pelo orquestrador do Master também caem aqui.

Central: `C:/Users/Pichau/Downloads/intus-newsletter/SKILLS/BOB-videos` (mapa completo em `CENTRAL.md`).
Nenhum vídeo começa sem passar pelos portões G0 a G8 (mais o GC quando o plano usa recorte de imagem). Cada portão termina com aprovação do usuário.

**Mapa dos gates:** `skills/bob-videos/gates.json` é a fonte única de ordem, condição (rota, pessoa falando, narração, B-roll, referência), skill, motor, comando e abas de cada gate, mais as restrições por cliente. A aba **Começar** da biblioteca desenha o trilho a partir dele. Mudou um gate aqui? Mudar também no gates.json (a auditoria confere).

## Regra de parada (inegociável)
- **Um portão por vez, e PARAR.** Ao fim de cada portão: mostrar o resultado por escrito e fazer a pergunta de aprovação. Não emendar o portão seguinte na mesma resposta, não "ir fazendo".
- "Pode gerar"/"pode fazer" aprova SÓ o portão em que o usuário está; o próximo portão volta a parar.
- Vale também quando o pedido entra por outra skill ou por um teste (engenharia reversa, teste de mascote, ajuste de versão): virou vídeo, entra aqui e segue os portões.
- Lição de 27/10/2026 (day-trader com mascote): fui direto ao código sem o orquestrador, sem biblioteca e sem parar; a v1 saiu pobre e foi reprovada. Gate completo em `GATE-MOTION-QUALIDADE.md` (nesta pasta).
Registrar as respostas em `<projeto>/BRIEFING.md` (modelo em `skills/bob-videos/BRIEFING-MODELO.md`).

## Passo 0 · Abrir a biblioteca (sempre)
```
python ferramentas/comparador/servir.py . 8770      (na pasta BOB-videos, em segundo plano; se já estiver rodando, não abrir de novo)
http://localhost:8770/catalogo/index.html           (abrir no navegador para o usuário)
```
A aba **Começar** tem o mesmo briefing em formulário: o usuário pode preencher e colar o resumo no chat.
Antes de abrir, atualizar: `python catalogo/gerar.py`.

## G0 · Pra quem (buscar, não perguntar)
Rodar `python skills/bob-videos/perfil.py <cliente>` (ou `--todos` para a tabela de cobertura). Ele junta:
- **Master** (`Master-social-design-system/clients/<cliente>/`): `CLAUDE.md`, `production-rules.md` (voz e proibições de copy), `brand-spec.md`/`DESIGN.md` (marca), `positioning-consolidado.md`, `content-system.md`, `video-style-reels.md`.
- **BOB-videos**: perfil de VÍDEO em `clientes/<cliente>/PERFIL.md` (estrutura nova, fonte oficial; clientes ainda não migrados: `skills/video-edit-reels/profiles/<cliente>/PERFIL.md`) e marca em `clientes/<cliente>/marca/` (ou `biblioteca-motion/marcas/<cliente>.css`).
Status que ele devolve:
- **PRONTO** → seguir o perfil de vídeo + regras de copy do master. Não perguntar o que já está lá.
- **SEM PERFIL DE VÍDEO** (existe no master) → ler o master, propor o perfil de vídeo a partir da marca e fazer só as perguntas que faltam (`profiles/_MODELO`); salvar o perfil depois da 1ª aprovação.
- **CLIENTE NOVO** → onboarding no master (production-orchestrator-sms / social-media-context-sms) + briefing de vídeo.
Perguntar só: público e objetivo DESTE vídeo (seguir, comentar, clicar, vender, explicar).

## G1 · Tipo de vídeo (define a rota)
| Tipo | Rota | Gates próprios |
|---|---|---|
| A · Edição de vídeo gravado | **video-edit-reels** | erros/takes, legenda, plano de B-roll, música 2 mixes, `reels.py qa` |
| B · Edição + motion (cards, legenda atrás, overlays, **Talking Head Effects**) | video-edit-reels → **video-motion-hf** e/ou `ferramentas/talking-head-effects` | A + 3 variações de motion + `hf.py check` + **gate GT** quando houver efeito sobre a pessoa |
| C · Motion do zero (sem filmagem): MOTION CARROSSEL ACHEI, explainer, anúncio, notícia | **video-motion-hf** (receita 4) | voz, legenda, `look.py`, **continuidade.py ≥ 0,75**, música 2 mixes |
| D · Animação ilustrada / personagem | **bob-animacoes** (animate · opuscar · hand-drawn · personagens) | folha de quadros, trilha, `verificar_som` |
| E · B-roll de colagem (metáfora de 5 s) | `broll-colagem/LEIA-ME.md` (IA, pago) | 3 portões próprios (metáfora → imagem → vídeo) |
| F · Vídeo gerado por IA (Seedance, Omni, Flow) | **video-engine-gate** (gravado → takes + prompts Omni: `motion-takes`; personagem fixo entre cenas: `motion-scenes`) | gates da skill |
| G · Cortar vídeo longo em Shorts | **shorts** → acabamento A/B | |
| I · **Lançamento de site ou produto** (15-25 s, interface real, música no ritmo) | **video-motion-hf** receita 8 (+ modelos e método huashu-motion no G3) | plano + tom aprovados, trilha com marcas por cena, legibilidade 0,3 s/palavra, continuidade, capa no quadro 0, texto do post |
| H · ONE TAKE (estudo, NÃO publica) | receita 7 | só quando o usuário escrever "ONE TAKE" |

**Preparo da filmagem (rotas A e B, só quando o `ferramentas/ffmpeg-skill` estiver instalado; ver `ferramentas/ffmpeg-skill/LEIA-ME.md`):** antes do `reels.py`, `probe.py` para conhecer a filmagem; se vier em HDR ou Dolby Vision, `color.py --to-sdr`; imagem trepidada, `stabilize.py`; cena noturna com ruído, `denoise.py`. Sempre `--dry-run` antes. O fluxo editorial continua no `reels.py`.

Formato do vídeo (ranking, podcast a dois, entrevista de rua, talking-head, explicação com apresentador, demonstração narrada, short-drama): ler o roteiro do formato em `biblioteca-motion/referencia-hypit/formatos/` antes do plano de cenas.

Em C, D e B o **Arsenal ONE TAKE** (`biblioteca-motion/arsenal-one-take/DINAMICAS.md`) entra sempre: cena vira a próxima, câmera operador.

## G2 · Formato
**Classe de qualidade do final (obrigatório, `ENTREGA-MODELO.md` §2):** A Leve (Reels rápido, WhatsApp) · B Alta (YouTube, institucional, portfólio, anúncio, Reels elaborado ou longo) · C Master (aula/plataforma, arquivo de guarda, fonte em taxa alta). Perguntar junto da plataforma; o padrão é A para Reels curto e B para o resto. Prévia no chat pode ser leve, o final aprovado sai na classe escolhida. **Regra geral (02/12/2026): todo vídeo para postar em Reels sai em 1080x1920, um único arquivo final, sem versão extra em outra resolução.** No cartoon3d isso é `render_final.mjs --scale 1`.
Proporção (9:16 padrão Reels · 1:1 · 4:5 · 16:9) · duração alvo · plataforma · narração (gravada / voz do Diego no ElevenLabs / sem) ·
legenda na tela (estilo do perfil) · CTA · legenda do POST · prazo. O que o perfil já define, não perguntar.

**Skills de copy conectadas (quem faz o quê):**
| Parte | Skill | Observação |
|---|---|---|
| Ângulo / framework narrativo | `bob-angulos` | 5 frameworks; roda quando o ângulo está em aberto |
| Gancho 3 s | `bob-gancho` + `bob-viral` | 11 padrões + contraste/contradição/loop de curiosidade |
| Roteiro (fala, cenas, CTA falado) | `bob-roteiro` | estrutura de Reel/Short/VSL |
| Texto na tela e legenda queimada | regras do perfil de vídeo + `bob-copy-qa` | palavra-chave em destaque, sem travessão |
| CTA | perfil de vídeo + `production-rules.md` do cliente | ex.: Intus "comenta PALAVRA", BNB WhatsApp, Moto Fácil telefone fixo |
| Legenda do post (caption) | `bob-legenda` | entregue junto com o vídeo |
| Referência de outro criador | `bob-referencia` · `ref-video-concepts` | copiar mecanismo, nunca a copy |
| Gate final de toda copy | **`bob-copy-qa`** | obrigatório, sempre |

## GN · Narrativa: como contar a história (obrigatório antes do G3)
**Acionar a skill `bob-storytelling` pelo Skill tool** (fases F1-F7: pesquisa, funil de ângulos, formato e virada, gancho, roteiro com tempos, teste de retenção + bob-copy-qa, legenda). Ela chama as skills de narrativa da central (`skills/narrativa/`: bob-angulos, bob-viral, bob-gancho, bob-roteiro, bob-copy-qa, bob-legenda, bob-referencia) e usa os métodos em `skills/narrativa/bob-storytelling/referencias/`. Resumo:
Antes de escolher qualquer estilo visual, decidir junto com o usuário COMO a história será contada. Abrir a aba **Narrativa (antes do estilo) → Formatos de narrativa** da biblioteca (dados em `biblioteca-narrativa/formatos-narrativos.json`).
0. **Categoria (A achado · B história surpreendente · C aprendizado · D tese · E "E se" · F parábola · G construção peça por peça · H mundo com regra)**, confirmada com o usuário (`biblioteca-narrativa/PADROES-VENCEDORES.md`). A **G** tem subtipos: **G2 anatomia de sintoma** e **G3 orçamento com placar de custo** (receitas em `BOB-ANIMACOES/modelos-externos/reel-mascote-*.md`).
1. **Pergunta dramática** que o vídeo inteiro responde (1 frase).
2. **Funil de ângulos** (cinecode): 10 ângulos → 3 finalistas → teste de previsão (se o fim é adivinhável, cai). Gerar os ângulos com `bob-angulos` (pela bob-storytelling).
3. **Formato narrativo** N1 a N22 + **tipo de virada** (reversão, revelação, transformação, limiar, espelho, contraste), escrita como antes/depois.
4. **Pesquisa em camadas** por marco: o quê, como, por quê, o que custou, detalhe humano (mínimo 3 com fonte; tabela de checagem).
5. Apresentar ao usuário: pergunta + 3 ângulos + formato + virada + esqueleto com % de tempo. Só seguir com aprovação.
O formato aprovado define a lista de estilos que o G3 oferece (campo "Estilos que combinam"). Gancho (G4) e roteiro (G5) seguem o esqueleto aprovado aqui. Método completo: `skills/narrativa/bob-storytelling/SKILL.md`.
**Vídeo vencedor novo para treinar o storytelling:** padrão único em `ferramentas/analisar-video/LEIA-ME.md` (script local + leitura com imagem + ficha completa); a análise entra em `biblioteca-narrativa/PADROES-VENCEDORES.md`, sem arquivo paralelo.

## G3 · Estilo (escolher NA biblioteca: obrigatório abrir o HTML)
**Prova de consulta (obrigatória, registrar no BRIEFING.md em "Consultado na biblioteca"):** antes de propor qualquer estilo ou cena, listar o que foi olhado e o que serve:
peças/estilos aprovados (`biblioteca-motion/CATALOGO.md`, aba Estilos aprovados, `clientes/<cliente>/` ou pasta do cliente como `intus-hub/`) ·
jogadas (`python biblioteca-motion/jogadas/consultar.py --momento <hook|proof|turn|cta> --conteudo <...>`, citar os IDs) ·
cards do `02-vidro-escuro`/`01-papel-explicativo` · `arsenal-one-take/DINAMICAS.md` · `curvas/CURVAS.md` · sons (`sons/arsenal/arsenal.json`, `sons/cc0-kenney/`).
Sem essa lista, o G3 não está feito.
**Sempre** abrir a biblioteca HTML para o usuário (servidor 8770 + navegador na aba indicada pela rota, ou `SendUserFile` do `catalogo/index.html` se o navegador não estiver disponível) e só então sugerir.
Sugerir 3 opções (nome do item + aba + motivo), mas a escolha final é do usuário olhando o HTML. A biblioteca tem 5 seções (reorganizada 13/11/2026): **Começar** (formulário + rotas e gates) · **Nosso** (Estilos aprovados, Peças aprovadas, Clientes, Testes) · **Peças para o vídeo** (Legendas, Talking Head Effects, Cards e blocos, Transições, Sons) · **Animação** (Estilos por motor, Inspirações) · **Como mover** (Curvas, Jogadas, Dicionário de movimentos). Cada item tem selo de origem (aprovado nosso, testado nosso, referência externa, estudo): referência externa nunca vai para cliente sem virar peça nossa. Abas por rota (sempre olhar **Nosso** primeiro):
- Edição: perfil do cliente (aba **Clientes**) + **Peças aprovadas** + **Legendas** (perfis e legenda atrás da pessoa). Vídeo com pessoa falando para a câmera: mostrar também a aba **Talking Head Effects** (51 efeitos que seguem o rosto; os "testado nosso" primeiro) e seguir o gate GT.
- Motion: **Estilos aprovados**, **Peças aprovadas**, **Cards e blocos** (vistas: Cards da biblioteca, Blocos HyperFrames, Componentes Hypit), **Transições**, e na seção Como mover **Curvas**, **Jogadas** e **Dicionário de movimentos**.
- Animação: **12 famílias** (3D diorama; Desenho e quadro; Cartoon; Papel; Gráfico e tipografia; Infográfico e dados; Interface e luz; Pixel e jogo; Blender 3D (precisa do Blender); Documentário e notícia; Outros; Gerador externo). Cada cartão tem título, resumo, 'serve para', estado testado e como acionar em PT-BR; 3 s e 12 s de quadro já testados nas famílias revisadas (09/12/2026). Estilo é só o motor visual, a história vem do GN. Regras: voz só ElevenLabs **v4** (receita do GV) ou VoiceStudio; imagem só OpenAI gpt-image-2; fonte nunca chinesa (usar `BOB-ANIMACOES/fontes-nossas`). Aba **Estilos por motor** (filtro por motor) e **Inspirações** (703 vídeos com prompt). Estética retrô/gamer: filtro **pixelfx** na aba Estilos por motor (244 efeitos em pixel art, `BOB-ANIMACOES/pixelfx`, render `node tools/render.mjs <id> --gif`).
- **Lançamento de produto (rota I):** além das abas de Motion, mostrar o filtro **huashu-motion** na aba Estilos por motor e o grupo **Site e interface (rota I)** do Dicionário de movimentos (12 modelos: keynote-ui, ui-space, object-3d, kinetic-type, finance-chart, vox-collage...). Oferecer o modo dele como uma das 3 opções: 3 direções propostas a partir do produto, trilha escrita como partitura com marcas por cena (corte cai na batida), e revisão no editor de apontar no quadro (`BOB-ANIMACOES/huashu-motion/skills/huashu-motion/SKILL.md`). O render final continua no HyperFrames.
- **Modelos externos (referência, a testar):** na aba Animação → Estilos por motor há os filtros `anidoodle` (desenho que se desenha, trilha em código, lançamento por dados), `papercraft` (diorama de papel), `claude-shorts` (escada "Como você inventou X" e "Neste mundo") e `reel-mascote` (mascote novo, anatomia G2, obra 3D G3). Selo "Referência externa (a testar)": **nunca vai para cliente sem virar peça nossa**; produzir no motor nosso (opuscar, hand-drawn, HyperFrames). Índice e como testar: `BOB-ANIMACOES/modelos-externos/README.md`.
Se o usuário trouxer referência: **`python ferramentas/ler-referencia/ler_referencia.py <video> <projeto>/referencia`** (grade legendada, cortes, eventos, ritmo, paleta, ficha ANALISE.md) + `video-perception` → `ref-video-concepts` (2 a 3 conceitos com identidade própria, nunca cópia) → `bob-referencia` (mecanismo da copy) + `skills/video-edit-reels/references/analise-referencia.md` (cortes, quadros, transições).

## G4 · Gancho de 3 segundos (conferir o que o GN entregou)
Pergunta-mestra: **"Nos 3 primeiros segundos a pessoa está convencida a ver até o fim? Onde o vídeo paga essa promessa?"**
O gancho é escrito no GN (bob-storytelling F4: `bob-viral` para o 1º frame + `bob-gancho` para a fala). Aqui só se confere e aprova; não gerar de novo com outra skill.
1. Cada gancho tem **3 camadas**: o que se FALA · o que está ESCRITO na tela · o que se VÊ/OUVE no 1º segundo. Marcar o recomendado e o momento em que o vídeo paga.
2. Intus "Achei": seguir `feedback_hook_structure` e `feedback_carousel_repo_pattern` (tom de descoberta, subtítulo em trio).
3. `bob-copy-qa` aprovado em todos. Usuário escolhe 1 (ou 2 para teste A/B). Se nenhum servir, voltar ao GN F4.
Sem GN (vídeo curto sem história, ex.: vitrine de produto): rodar `bob-gancho` + `bob-viral` direto.

## G5 · Roteiro e copy (conferir o que o GN entregou)
Roteiro com tempos (bob-storytelling F5 → `bob-roteiro`), teste de retenção ≥ 16/20 e `bob-copy-qa` (F6), legenda do post (F7 → `bob-legenda`). Aqui só se confere: fala, texto na tela, legenda e CTA com **`bob-copy-qa` aprovado** (sem travessão, sem padrão de IA). Roteiro trazido pelo usuário: passa direto pela `bob-copy-qa`.
Afirmações sobre produto/ferramenta: conferir na fonte (fact-check) antes de gravar voz. Preço/telefone/nome: conferir na memória do cliente.

## G6 · Plano de cenas (aprovar antes de produzir)
Tabela: `tempo · fala · o que aparece · dinâmica do arsenal (o que carrega para a próxima) · peça da biblioteca · som`.
Para edição: mapa cena → take + plano de B-roll por minutagem. **B-roll de banco/internet:** `get-brolls` (`get-brolls/SKILL.md`, `.venv/Scripts/python scripts/gb.py ... --project <projeto>/projeto_brolls`): busca em YouTube, NASA, Wikimedia (sem chave) e Pexels/Pixabay/Freepik (com chave em `get-brolls/.env`), prévia, aprovação humana e ORIGEM.md (direitos) por clipe.

**Tom (motion e lançamento):** padrão · polido · paródia de startup · caótico · seco · cinematográfico · app-store (ritmo e transições em `skills/video-motion-hf/receitas/8-lancamento.md`). Escolher no G3 junto com o estilo.

**Checklist de composição criativa (antes de aprovar o plano):**
1. O 1º segundo já se move ou soa (nada de tela parada esperando).
2. Algo acontece em TODA cena (nenhuma cena só "mostra").
3. Ritmo variado: planos curtos (0,3 s) ao lado de descansos (1,5 a 2,5 s); pelo menos 1 descanso PARADO.
4. Toda passagem diz o que carrega para a próxima (Arsenal ONE TAKE); dissolve só se justificado.
5. A causa aparece: cursor/mão/fala provoca cada reação.
6. Um destaque por vez: o olho sabe onde olhar (contraste, cor de destaque da marca).
7. Prova antes da promessa final: número, tela real, resultado.
8. Final com CTA claro e 0,6 a 1,4 s de respiro.
9. **Legível:** texto que é para ler fica inteiro e parado ~0,3 s por palavra (a partir de quando a linha inteira está na tela).
10. **Nunca dissolve simples entre dois layouts cheios:** o antigo sai, depois o novo entra (ou passa pelo fundo).
11. **Capa:** melhor quadro parado gravado como quadro 0 do MP4 (miniatura certa em toda plataforma).
12. Música com batidas: `scripts/batidas.py`; momentos principais nos pontos fortes. Efeitos CC0 em `sons/cc0-kenney/`.
13. **Pessoa falando para a câmera:** cada efeito sobre ela tem a frase que o justifica e o que o espectador passa a acreditar; um efeito por frase; nada cobre o rosto nem cai nas zonas proibidas do Reels (gate GT).

## G7 · Plano visual por escrito (motion, animação, lançamento: obrigatório)
Antes de escrever qualquer código de cena: para **cada cena**, 2 ou 3 ideias de motion no modelo de `GATE-MOTION-QUALIDADE.md`
(o que aparece · dado real usado · câmera · palavra que dispara · som do arsenal · referência da biblioteca), marcar a recomendada
e pontuar no checklist das 10 alavancas (profundidade, dado real como herói, objeto certo, um herói por momento, ação na palavra,
câmera viva, hierarquia, camadas de vida, som casado, respiro da fala 3,0-3,4 pal/s). PARAR e pedir aprovação.
**Vocabulário de movimento (obrigatório):** cada ideia de motion nomeia o movimento, nesta ordem de prioridade: (1) o que já é nosso: dinâmica do Arsenal ONE TAKE para a passagem (`arsenal-one-take/DINAMICAS.md`, 11: Transformar, Abrir do sujeito, Atravessar, Câmera operador, Chicote, Cursor causa, Aperto, Dividir/juntar, Chegar/sair, Digitar, Respirar), ID da jogada (`jogadas/consultar.py`), curva (`curvas/CURVAS.md`) e transição (`transicoes/referencia/`); (2) o dicionário motion-prompt, para o movimento DENTRO da cena que nossa biblioteca não nomeia (aba **Movimentos, enquadramento e transições** da biblioteca, 192 nomes em pt-BR, `BOB-ANIMACOES/motion-prompt-ptbr.json`: mask reveal, stagger, pop-in, whip pan, dolly zoom...), sempre com duração e intensidade no formato do "Como pedir" (ex.: "Chicote para a cena 3 + mask reveal de baixo, 0,6 s, linha a linha, curva pousoSuave"). Cena sem nenhum nome de movimento = cena parada; reescrever.

## GC · Recortes: prévia aprovada antes de montar e renderizar (obrigatório quando o plano usa recorte de imagem)
Vale para produto, máquina, placa, selo ou bloco recortado de uma arte do cliente, ou qualquer elemento tirado do fundo. O recorte é a parte do vídeo em que o usuário mais reprova (filete dourado solto, cunha clara, mancha, dente na borda, produto cortado), então ele é aprovado ANTES de entrar na composição.
1. **Escolher a ferramenta pelo tipo de peça:**
   | Peça | Ferramenta |
   |---|---|
   | Bloco com borda colorida e formato repetido (painel de preço, placa, barra de condição) | `skills/bob-videos/ferramentas/recortar_bloco_borda.py` (recorte pela geometria da borda + auditoria automática; `--ref-contorno`/`--recuo` quando um produto cobre a borda) |
   | Produto ou objeto solto numa arte | SAM 2 com pontos positivos (`ferramentas/separacao-objetos`, ver `clientes/servitec/projetos/2026-11-24_ofertas-black-friday/fonte/recorta_oferta.py`): caixa de busca, vários pontos sobre o objeto, manter todos os componentes grandes |
   | Máquina de folha de catálogo de fundo claro | `skills/bob-videos/ferramentas/recortar_catalogo.py` |
   | Selo octogonal ou metálico | medir a borda do metal por saturação (sombra do cartão é cinza quente, o metal é neutro) |
2. **Conferir como o usuário vai conferir:** folha ampliada (2x ou mais) de cada recorte sobre magenta E sobre a cor real do fundo do vídeo, olhando cantos, pontas, topo e base. Rodar a auditoria automática (`recortar_bloco_borda.py` já gera `_auditoria.png`); a checagem de "pixel claro" é só informativa, então a conferência visual continua obrigatória. Nunca retocar com inpaint perto de texto. Peça com defeito que não dá para corrigir sai (ou vira cartão branco, se o usuário aceitar).
3. **PARAR e mostrar a folha dos recortes ampliados ao usuário** (SendUserFile). Só com "aprovo o recorte" segue para a composição. Correção pedida → refazer, mostrar de novo, não reaproveitar aprovação anterior.
4. Aprovado: salvar as peças em `assets/` do projeto e registrar o método e as armadilhas no `PERFIL.md` do cliente. Os quadros do G8 e o render só usam peças aprovadas aqui.

## G8 · Quadros-chave antes do render (obrigatório)
`hf.py snapshot` (ou folha do motor) com 1 quadro por cena, já com personagem/legenda compostos, em uma folha. PARAR e pedir aprovação.
Só depois: render completo, som e gates de saída.

## GT · Gate Talking Head Effects (obrigatório quando o vídeo tem pessoa falando para a câmera e vai levar efeito)
Efeitos que seguem o rosto e passam atrás da cabeça (palavra de fundo, gráfico de vidro, checklist, punch-in, caixa de comentário, órbita de reels). Motor: `ferramentas/talking-head-effects/` (51 efeitos, uso em `LEIA-ME-CENTRAL.md`). Regras completas: `biblioteca-motion/talking-head-effects/GUIA.md`. Vitrine: aba **Talking Head Effects**. Vale nas rotas A e B; não vale em vitrine sem pessoa, portfólio nem motion do zero.
1. **Plano de efeitos** junto do G6, uma linha por efeito: `tempo · frase · efeito · na palavra · o espectador passa a acreditar que ___ · dado real · evento de ênfase`. Um efeito por frase no máximo; linha sem "passa a acreditar" = efeito sai. Tipo de frase define o efeito: prova pede número, opinião pede palavra atrás da cabeça, lista pede estrutura, virada pede câmera.
2. **Teste da ideia genérica:** tampar o nome do cliente; se qualquer criador usaria o mesmo efeito na mesma frase, trocar a ideia.
3. **Tempo:** o efeito pousa 2 quadros antes da palavra ser ouvida; um evento de ênfase por efeito; punch-in sutil 1 → 1,06 a 1,08 em 5 quadros; zoom nunca passa de 2x; nada parado, sem flash.
4. **Zonas do Reels (1080x1920):** nada em y 0 a 250, y 1536 a 1920 nem x > 940 entre y 864 e 1536; herói entre y 400 e 1300; nunca cobrir o rosto (card abaixo do queixo ou ao lado, texto alto vai atrás da cabeça).
5. **Marca:** `color` do PERFIL.md, texto PT-BR com copy-qa, número real do cliente. Efeito com interface em inglês ou de outra marca (campo `ajuste` em `efeitos.json`) só vai para entrega depois de ajustado.
6. **Ordem:** quadros de conferência (`fx.py --still`) do efeito mais difícil primeiro, sozinho → PARAR → folha com todos (vale como G8) → PARAR → render → som do arsenal e legenda do perfil (o motor não põe) → auto-revisão do GUIA §6 → gates de saída.
Registrar no BRIEFING.md (seção GT). Efeito aprovado: seção "Motion" do PERFIL.md do cliente e status "testado nosso" em `efeitos.json`.

## GV · Gate de voz e dublagem (obrigatório)
Pergunta: **o vídeo precisa de voz que não foi gravada, ou de outro idioma?** Antes, olhar a seção "Voz de narração" do PERFIL.md do cliente: se já tem voz aprovada, usar a dele.
| Situação | Caminho | Custo |
|---|---|---|
| Fala gravada pela pessoa | nada a fazer | - |
| Narração com voz do Diego | ElevenLabs (`BOB-videos/.env`; voz e ajustes em `reference_elevenlabs_voz_diego`) | ~1 crédito por caractere |
| Narração para cliente com voz salva | **VoiceStudio**: `python ferramentas/voicestudio/narrar.py texto.txt saida.wav --voz "<Cliente> Voz N"` (vozes em `ferramentas/voicestudio/vozes.json`) | grátis |
| Cliente sem voz salva | testar 2 a 3 vozes no VoiceStudio (descritor + seed, idioma `pt`, nunca "portuguese accent") e no ElevenLabs (biblioteca pública, amostras grátis); o usuário escolhe; salvar em `vozes.json` + perfil no VoiceStudio + seção "Voz de narração" do PERFIL.md | grátis / créditos |
| Voz NOVA (mascote novo ou cliente sem voz) | **ElevenLabs Voice Design**: descrição da voz em inglês, 3 amostras, o usuário escolhe, salvar o `voice_id`; sotaque como prefixo em português. O mascote **nunca** fala com a voz do dono. Depois de criada, narrar no **v4** como todas as outras | dentro do plano |
| Candidatos em estudo (não usar em cliente ainda) | **voicebox** (local, MIT, já instalado, v0.7.0 disponível): Qwen3-TTS com português, VoiceDesign (voz nova por descrição, grátis) e CustomVoice; tags de emoção só no Chatterbox Turbo, que é só inglês; teste A/B pendente; **fish-speech** só pela API hospedada (PT-BR, tags `[whisper]` e `[excited]`, preço estimado ~10x menor, a confirmar; licença dos pesos a esclarecer); **CosyVoice descartado** (sem português). Teste A/B pendente. Ver `estudos/AUDITORIA-VOZ-E-MUSICA-2026-11-29.md` | - |
| Velocidade (medir SEMPRE) | palavras ÷ duração = 3,0 a 3,4 pal/s (Diego ElevenLabs: speed 1.1). Acima de 4 atropela (reprovado 27/10) | - |
| Ritmo e respiro | **modelagem do texto** (`ferramentas/voicestudio/ESTILO-MODELAGEM.md`): texto inteiro numa chamada, lista com ponto final, linha em branco entre blocos, velocidade 0.92. No ElevenLabs também dá `<break time="0.6s"/>`. **Nunca cortar e colar silêncio** (troca a voz e deixa emenda) | - |
| Dublagem para outro idioma (só áudio) | ElevenLabs ou VoiceStudio + legenda no idioma novo + copy-qa | - |
### Padrão ElevenLabs: v4 sempre (decidido 13/12/2026)
Toda voz gerada no ElevenLabs (Diego, cliente, mascote) usa `model_id: eleven_v4` com a receita aprovada no Muse:
- stability **0.45**, similarity **0.80**, style **0.20**, speaker boost ligado; texto inteiro numa chamada só.
- Tag de emoção a cada frase ou virada: `[calm] [serious] [curious] [excited] [laughs] [sighs] [playful] [warm] [mischievously] [sheepish] [conversational]`.
- Pausas por tag antes dos momentos-chave: `[short pause]` `[pause]` `[long pause]`.
- **Sem CAIXA ALTA** para ênfase (no v4 vira grito). **Não abrir com exclamação** (sobe o tom e afina a voz). Curva emocional: começo contido, energia guardada para a virada e o CTA.
- Gerar **2 takes** e o usuário escolhe. Conferir pitch do início (Diego: 130 a 180 Hz; acima disso afinou) e Whisper.
- Exceção única: texto íntimo/sussurro (v4 reprovado). Usar a receita v2 T3d: `ferramentas/voz-diego/voz_receita.py`.
- v3 proibido em voz salva (muda o timbre). v2 só na exceção acima.

### Voz por cliente (13/12/2026: caminho atual)
| Cliente | Motor | Voz (ver PERFIL do cliente) |
|---|---|---|
| Intus Hub · Diego | ElevenLabs v4 | voz do Diego `p1jF93HG00JVm1SKPTw6` (íntimo/sussurro: receita v2 T3d) |
| Intus Hub · Dossiê | ElevenLabs v4 | VOZ DOSSIE INTUS `5v0osv1nStj7kPM5EEdy` |
| BNB Connect · Glauce | ElevenLabs v4 (tudo) | Glauce BNB (clone) `2UtjeN9K7Y2xHkmGfmp4` |
| Carol Staggemeier | ElevenLabs v4 | Carol Staggemeier (so 2min) `s9yVMPA6ZoMlHpawD2tF` |
| Servitec | ElevenLabs v4 | Alex Pinhol `xSg25W5Mu4ofKLjuHVJj` |
| Mônaco | ElevenLabs v4 | MONACO narrador `xFpEqCMYPKVA6dSVc3Tn` |
| CTG Sentinela | VoiceStudio (por enquanto) | CTG Locutor grave / ênfase / animado ênfase (vozes.json) |
| Vozes por descrição (BNB Voz 1-3, Intus M1/M2, Animadores) | VoiceStudio | só migrar se um vídeo pedir |

### GV-C · Narração ajustada às cenas (obrigatório antes de gerar qualquer voz)
A voz é escrita para as cenas, não o contrário. Depois do G6 aprovado:
1. Ler o plano de cenas (e o vídeo, se já existir): o que aparece em cada trecho, onde entra meme, corte, figurinha, número, virada e CTA.
2. Montar a **tabela de emoção por cena**: `cena · tempo · frase · o que está na tela · emoção (tag) · pausa antes/depois · por quê`. Pausa onde a imagem precisa respirar (meme, revelação), energia sobe na virada, CTA quente e calmo.
3. Reescrever a narração com as tags e pausas da tabela (a copy aprovada no G5 não muda de sentido; só ganha marcação). Palavras que a voz lê errado viram grafia fonética só no áudio (ex.: "Tôlquem" e a legenda mostra "TOKEN").
4. Mostrar a tabela + o texto marcado ao usuário e esperar o ok. Só então gerar os 2 takes no v4.
5. Depois do take escolhido: alinhar palavras (Whisper + difflib, ver `clientes/intus-hub/projetos/2026-12-07_muse-codigo_teste-v4/fonte/voz_v4.py`), recalcular os tempos das cenas pela voz nova e conferir que nenhuma legenda fica com início depois do fim.

Conferência obrigatória: transcrever a narração com o Whisper (texto inteiro, sem repetição nem falta). Clonagem de voz de pessoa real só com autorização.
**Clonagem: a referência termina em fim de frase com 0,45 s de silêncio**, nunca cortada no meio da fala (senão o clone solta um "ah" no fim de toda frase; caso CTG 08/11/2026). Testar o fim de 3 ou 4 frases antes da narração inteira e cortar cada frase pelo som, não pelo horário do Whisper. Detalhes em `ferramentas/voicestudio/ESTILO-MODELAGEM.md` (itens 5 e 6).
Registrar no BRIEFING.md: voz escolhida, motor, idioma(s), autorização de clonagem.

## GB · Gate do B-roll (obrigatório quando o plano tem B-roll)
1. Listar as ideias de B-roll do plano em `<projeto>/PLANO-BROLL.md` (`python skills/bob-videos/broll_plano.py modelo <projeto>`): `id · tempo · fala · o que mostrar · origem · tipo · buscas`.
2. **Para cada ideia, perguntar a origem:**
   - **voce**: o usuário fornece o arquivo.
   - **banco**: a central procura (YouTube, NASA, Wikimedia sem chave; Pexels, Pixabay com chave em `get-brolls/.env`; **Freepik** com `skills/bob-videos/freepik_busca.py <projeto>`, chave em `BOB-videos/.env`).
   - **ambos**: o usuário manda 1 opção e a central busca outra nos bancos para comparar.
   - **produzido**: card, motion, colagem ou animação da central (sem busca).
   Tipo: **literal** (coisa com nome: empresa, lugar, evento; banco genérico não serve) ou **ilustrativo** (ideia genérica; Pexels/Pixabay servem).
3. As ideias são a **base da busca**: `broll_plano.py brief <projeto>` gera `projeto_brolls/BRIEF.md` do get-brolls só com as ideias banco/ambos e valida. `broll_plano.py status <projeto>` mostra o que falta do usuário.
4. Busca e aprovação pelo get-brolls (`get-brolls/SKILL.md`): `gb.py brief` (comandos prontos por ideia) → `search` → `preview` → `review` (página de aprovação) → `fetch` (só o trecho aprovado) → `deliver` (com `ORIGEM.md` de direitos por clipe). Nada entra no vídeo sem aprovação.
5. Uso em cliente: conferir a licença no `ORIGEM.md`; YouTube só com permissão clara.

## Produção
Entregar para a skill da rota com o BRIEFING.md. **Projeto em `BOB-videos/clientes/<cliente>/projetos/AAAA-MM-DD_<peca>/`** (estrutura nova, piloto Servitec 23/10/2026):
`BRIEFING.md · COPY.md · ENTREGA.md · fonte/ (código, scripts) · assets/ · audio/ (narração aprovada) · entregas/ (finais) · _intermediarios/ (testes de voz, quadros, renders)`.
Marca do cliente (logo, fontes, cores.css, ícones aprovados) em `clientes/<cliente>/marca/`, voz em `clientes/<cliente>/vozes/VOZ.md`.
Na sessão (worktree) fica só a prévia para mostrar no chat. **Fechamento obrigatório na aprovação (regra do Diego, 27/11/2026):** o final fica na pasta `entregas/` DENTRO do projeto do cliente (`clientes/<cliente>/projetos/<projeto>/entregas/`) e os INTERMEDIÁRIOS SÃO APAGADOS: renders antigos, versões rejeitadas, prévias, snapshots, testes, músicas descartadas, cópia da sessão (`_entregas`). Não arquivar em `_intermediarios/`. Comando: `python skills/bob-videos/fechar_projeto.py <projeto> --final <arquivos> --sessao <pasta da sessão> --aplicar` (só mantém intermediários com `--manter-intermediarios`, se o Diego pedir). Ficam: o final, a legenda, e o que permite refazer (código, assets, narração aprovada, música usada). Uma versão só: nada de cópia extra do final fora do projeto.

**Regras de processo (aprendidas no Cloud One, 27/11/2026):**
- Antes de renderizar um vídeo baseado em referência: explicar o funcionamento total e esperar o ok do usuário.
- Nunca escrever "igual ao original" sem mostrar a tira de comparação (ver `engenharia-reversa-video`, Gate de leitura).
- JSON de imagem: colar completo no chat, um por imagem; imagem colada no chat pode não chegar como arquivo, então conferir o disco e pedir para salvar na pasta `assets`.
- **Música de fundo:** antes de gerar, perguntar qual é o tema e o que o storytelling deve passar. Montar o mapa emocional por trecho do roteiro (gancho, curiosidade, o que está em jogo, ironia, virada, caso não isolado, suspense sem resposta, CTA) e escrever o prompt com essa estrutura no tempo (entrada firme, build, quase silêncio na virada, pulso mais denso, acorde suspenso, abertura no CTA). O tom segue o tema: notícia de segurança pede suspense jornalístico de tensão média, nem sombrio nem festivo. Sem relógio, sem drone de terror, sem "hit" de trailer; baixa sob a voz com ducking. Gerar uma de cada vez (erro 429 em paralelo) e entregar 3 opções para o usuário ouvir.
- **Som de figurinha e etiqueta:** montar a trilha de efeitos pelos tempos reais da composição (script que lê os tempos do gerador), com sons do arsenal, baixos sob a voz; o usuário ouve e aprova.
- **Texto na tela sem acento em marca ("INTUS")**; o acento fica só na narração.
Perfil editado: `python skills/bob-videos/sincronizar_perfis.py` (copia para as duas pastas profiles/; o sincronizar.py da video-edit-reels recria profiles/ e apaga perfis que só existam na cópia).

## Gates de saída (antes de mostrar o vídeo)
| Gate | Comando | Vale para |
|---|---|---|
| QA técnico (pretos, congelados, áudio, legenda) | `reels.py qa <video>` | todos |
| Plataforma PASS/WARN/FAIL (só quando o ffmpeg-skill estiver instalado) | `ferramentas/ffmpeg-skill/repo/scripts/check.py <video> --platform reels --content` | rotas A e B |
| Som (picos, cliques, níveis) | `verificar_som.py` | todos com efeitos |
| Efeitos REAIS (nunca sintetizados) | `sons/arsenal` + `sons/cc0-kenney`, alinhados pelo pico; listar os arquivos usados | todos com efeitos |
| Música: 2 mixagens (atual × carve) | `reels.py render` / `fonte/som.py` | todos com música |
| Continuidade (anti-PPT) ≥ 0,75 | `skills/video-motion-hf/scripts/continuidade.py <video>` | motion/animação com 2+ cenas |
| Look (vazio, deriva, final parado) | `skills/video-motion-hf/scripts/look.py` | motion |
| Layout/contraste HyperFrames | `hf.py check <pasta>` | motion |
| Copy na tela | `bob-copy-qa` | todos |
| Talking Head Effects: rosto livre, zonas do Reels, marca do cliente, dado real | folha de `fx.py --still` + auto-revisão de `biblioteca-motion/talking-head-effects/GUIA.md` §6 | vídeo com efeito sobre a pessoa |
| **Fluidez (opcional, PERGUNTAR antes):** fps igual à fonte, quadros repetidos, velocidade dos clipes, tremor de zoom, folha de prova. Antes da entrega perguntar: "Quer que eu rode o gate de fluidez antes de te mostrar?". Se sim e der FAIL, corrigir e rodar de novo antes de mostrar. Regras fixas mesmo sem o gate: nunca esticar clipe de IA para preencher tempo (reorganizar a linha do tempo, gerar clipe mais longo ou usar imagem parada com zoom); zoom/pan em código sempre com posição em fração de pixel (transform afim, nunca crop inteiro); final no mesmo fps da fonte | `python -X utf8 ferramentas/verificar_fluidez.py <final> --fontes <clipes> --trechos 3-7 7-11 --velocidades 1 1 --folha folha.jpg` | vídeo com clipe gerado por IA, filmagem ou zoom/pan em código |
| Qualidade do final (classe A/B/C do G2) | `ffprobe` (resolução, fps, taxa, tags de cor) + `ebur128`; classe C: SSIM ≥ 0,98 e PSNR do brilho ≥ 36 dB contra a fonte (mesmo retime, média de 30 s) | todos |
| Aprovação de cliente | `ferramentas/comparador` (antes × depois) | quando houver versão anterior |
Nunca publicar. **Ao aprovar, sempre mostrar o link da pasta e do arquivo final salvo** (ENTREGA-MODELO.md §3b). Toda entrega segue `ENTREGA-MODELO.md` (vídeo dentro da conversa: copiar para a pasta da sessão, `SendUserFile` em render, título `vN`, "O que mudou", o que foi e não foi conferido).

## Saúde da central
`python auditoria/auditar.py` (todos os testes) · relatório em `auditoria/RELATORIO.md`.

## Referência para replicar (engenharia reversa)
Se o usuário trouxer um vídeo de referência para extrair e replicar o estilo ("engenharia reversa de vídeo", "absorve esse vídeo", "replica esse estilo", clonar voz), acionar a skill `engenharia-reversa-video` (pasta `engenharia-reversa-video/`, fluxo F0 a F6). Ao final ela registra o estilo na aba Estilos aprovados e o G3 passa a oferecê-lo.
