# CENTRAL DE VÍDEO · BOB-videos

Central única de **criação, edição e motion** de vídeo. **Todo pedido de vídeo começa pela skill `bob-videos` (porta de entrada: portões G0 a G6 em `skills/bob-videos/SKILL.md`) com a biblioteca aberta** (`catalogo/`, aba Começar). Visão completa: `README.md` (uso) e `PRD.md` (requisitos, fluxos, gates, riscos). Saúde: `python auditoria/auditar.py`.
Atualizado em 15/10/2026.

## 1. Qual fluxo usar
| Pedido | Skill / fluxo | Onde vive |
|---|---|---|
| Editar vídeo gravado (Reels/Shorts): takes, silêncio, closes, legenda, B-roll, música, CTA | **video-edit-reels** | `skills/video-edit-reels/` |
| B-roll real que não temos (gate GB: origem por ideia; busca YouTube, NASA, Wikimedia, Pixabay, Freepik) | **get-brolls** + `skills/bob-videos/broll_plano.py` + `freepik_busca.py` | `get-brolls/` |
| Link ou vídeo de terceiro no template thread preto do Diego (Intus) | **pipeline Bob** (roda na VPS do Bob/Hermes, caminhos `/home/bob`; NÃO executa neste PC: aqui é só a especificação) | `docs-pipeline-bob/01-bob-video-to-thread-template-publishing-pipeline-SKILL.md` + `02`, `03`, `04` |
| Cortar um vídeo LONGO (live, podcast, aula) em vários Shorts | **shorts** (skill global, Remotion) · depois acabamento com video-edit-reels/video-motion-hf | `~/.claude/skills/shorts` |
| Vídeo GERADO por IA (Seedance/Higgsfield, Gemini Omni, Google Flow) | **video-engine-gate** → skills de `SKILLS/SKILLS-DE-VIDEOS` | fora desta central |
| Legenda atrás da pessoa, cards animados, overlays, motion | **video-motion-hf** | `skills/video-motion-hf/` |
| **Talking Head Effects**: efeito que segue o rosto de quem fala (palavra atrás da cabeça, gráfico de vidro, checklist, punch-in, caixa de comentário, órbita de reels) | gate **GT** da bob-videos + motor `fx.py` (51 efeitos) | `ferramentas/talking-head-effects/` + regras em `biblioteca-motion/talking-head-effects/GUIA.md` |
| Vídeo sem filmagem (explainer, motion de anúncio, notícia animada) | **video-motion-hf** receita 4 | idem |
| Carrossel "Achei..." da Intus virando Reel narrado pelo Diego | **MOTION CARROSSEL ACHEI** (video-motion-hf receita 4) | modelo em `clientes/intus-hub/projetos/2026-10-10_vibe-trading-hud/` |
| Vitrine no ritmo da música | **video-motion-hf** receita 6 | idem |
| Deixar qualquer motion contínuo (cena vira a próxima, câmera operador) · **Arsenal ONE TAKE**, comercial ok | **video-motion-hf** + `biblioteca-motion/arsenal-one-take/` + gate `continuidade.py` | `biblioteca-motion/arsenal-one-take/` |
| Filme de produto em plano-sequência (cada cena nasce da anterior) · **ONE TAKE** (só estudo, não publicar) | **video-motion-hf** receita 7 + `estudos/onetake/` | `estudos/onetake/` |
| Foto, logo ou ilustração PARADA virando loop de ~5 s com profundidade; imagem em camadas (PSD) · **só teste interno (ESTUDO, não publica, não entrega)** | plugin **lemo-wake** (desligado por padrão; ligar só no teste: `claude plugin enable lemo-wake@lemo-wake --scope local`) | `estudos/lemo-wake/LEIA-ME.md` |
| Vídeos personalizados **em lote a partir de uma tabela** (relatório mensal por proprietário/cliente, retrospectiva do ano, números por pessoa), 9:16 | **wrapped-video** (método e gramática de cenas; o motor original é Remotion, na central renderizar com HyperFrames via **video-motion-hf**). Número sempre real, vindo da tabela | `skills/wrapped-video/` (origem MIT em `UPSTREAM.md`) |
| **Som específico** (efeito, ambiente, foley, clique, notificação, whoosh, impacto) | **bob-sons**: arsenal primeiro; se não tem, gera com o earshot (3 takes, pedido em inglês) como candidato, **só entra no arsenal depois de aprovado de ouvido** | `skills/bob-sons/` · `sons/earshot/` · `ferramentas/earshot/` |
| B-roll de COLAGEM de papel (frase de 5 s vira metáfora que se monta peça por peça; vídeo gerado por IA, pago) | `broll-colagem/LEIA-ME.md` (motor gbro) | `broll-colagem/` |
| PERSONAGEM animado (mascote, personagem humanizado da Intus) | **bob-animacoes** motor 4 | `BOB-ANIMACOES/personagens/` |
| Animação ILUSTRADA (pixel, isométrico, papel, nanquim, risografia, esboço, matemática), explainer, "história de X", Intus HUB AI News em vídeo | **bob-animacoes** | `BOB-ANIMACOES/` |
| Roteiro | gate GN: bob-storytelling → bob-roteiro + bob-copy-qa | `skills/narrativa/` |

## 2. Ordem de produção de um Reel com acabamento premium
```
bob-videos G0-G6 (pra quem · tipo · formato · estilo na biblioteca · gancho 3 s · roteiro+copy-qa · plano de cenas)  →  roteiro aprovado  →  video-edit-reels: transcrever → erros (aprovar cortes) → montar → preview
  →  plano de B-roll aprovado (marca quais itens viram card animado)
  →  video-motion-hf: cards animados / gancho com legenda atrás (3 variações, aprovação)
  →  reels.py render (com overlays) → QA da edição + QA do motion → entrega em BOB-videos/<projeto>/
```
Regra: **edição corta e monta; motion só acabamento.** Nunca o contrário.

## 3. Pastas
### Mapa da central (atualizado em 29/10/2026)
A raiz tem três tipos de pasta. Para saber onde algo vive, ache o tipo primeiro.

| Tipo | Pastas | Regra |
|---|---|---|
| **CLIENTE** (tudo de um cliente, uma pasta só) | `clientes/<cliente>/` | `PERFIL.md`, `marca/`, `kit/`, `referencias/`, `sons/`, `fonte/` (material bruto que o cliente mandou), `vozes/`, `projetos/AAAA-MM-DD_<peca>/{entregas, assets, fonte, BRIEFING.md, ENTREGA.md}`. Clientes: motofacil, bnb-connect, carol-staggemeier, intus-hub, ctg-sentinela, servitec, abs-motos, rancho-taura, monaco, martin |
| **MOTOR** (código que gera vídeo; não editar à mão sem motivo) | `motor-hyperframes/`, `BOB-ANIMACOES/`, `broll-colagem/`, `get-brolls/`, `engenharia-reversa-video/`, `ferramentas/`, `estudos/onetake/`, `publicar/` (site online) | Skills e scripts apontam para estes nomes. Não renomear |
| **BIBLIOTECA** (material reutilizável, sem cliente) | `biblioteca-motion/`, `catalogo/`, `referencias-motion/`, `sons/` (curado), `SONS E FEITOS/` (acervo bruto), `MUSICAS PARA USAR/` | Aprovado entra aqui via `indexar.py`; o catálogo é gerado por `catalogo/gerar.py` (publica no GitHub privado ao terminar) |
| **SKILLS** | `skills/bob-videos` (entrada), `skills/video-edit-reels`, `skills/video-motion-hf` | Perfis dos clientes: fonte em `clientes/<cliente>/PERFIL.md`, copiar com `skills/bob-videos/sincronizar_perfis.py <cliente>` |
| **Apoio** | `projetos-motion/` (área de trabalho temporária da skill de motion; só ficam `exemplo-card-vpe` e `dossie-teste`), `auditoria/`, `docs-pipeline-bob/` (especificação do pipeline do Bob, não executa aqui), `_quarentena/` (a apagar depois de conferir) | |

**Regra de fechamento:** depois da aprovação, apagar versões e intermediários, guardar só o final em `clientes/<cliente>/projetos/.../entregas/` e gravar as melhorias no `PERFIL.md`. Material bruto de cliente fica em `C:\ARQUIVOS\JOBS E EMPREGOS\<cliente>` ou em `clientes/<cliente>/fonte/`. Nunca criar pasta de cliente fora de `clientes/`.

| Pasta | O que guarda |
|---|---|
| `skills/video-edit-reels/` | Cópia da skill de edição (fonte oficial em `~/.claude/skills/video-edit-reels`, sincronizar com `scripts/sincronizar.py`) |
| `skills/video-motion-hf/` | Skill de motion: `SKILL.md`, `receitas/`, `scripts/`, `referencia-hyperframes/` (14 skills originais, só leitura) |
| `motor-hyperframes/` | Motor HyperFrames instalado (Node, versão fixada). Não editar à mão |
| `BOB-ANIMACOES/` | Subdivisão de animação ilustrada em código: motor `skill-animate/`, peças em `pieces/`, estilos nossos em `styles/`, `SKILL.md` próprio |
| `ferramentas/` | `separacao-objetos/` (SAM 2: recorta qualquer objeto na GPU, para texto atrás de produto/trailer), `comparador/` (antes e depois com cortina, para aprovação) e `talking-head-effects/` (51 efeitos que seguem o rosto de quem fala, .venv próprio). Ver `ferramentas/LEIA-ME.md` |
| `projetos-motion/` | Área de trabalho temporária da skill video-motion-hf. Projetos de cliente fechados vão para `clientes/<cliente>/projetos/`. Fica só `exemplo-card-vpe` (modelo de card, usado pelo kit do Moto Fácil) e `dossie-teste` (base dos scripts do estilo 03-dossie-mural) |
| `biblioteca-motion/` | **Biblioteca visual (prioridade):** `pecas/` aprovadas, `estilos/` (406 cards), `marcas/` (cores por cliente), `legendas/`, `transicoes/`. Regras em `GUIA.md`, índice em `CATALOGO.md` |
| `get-brolls/` | Coleta de B-roll |
| `sons/` | Biblioteca de sons CURADA (usados x não usados, níveis) · `SONS E FEITOS/` = acervo bruto (zips de efeitos e músicas sem direitos): tirar daqui, testar, e só o aprovado vai para `sons/` |
| `estudos/` | Material SÓ de estudo (licença não comercial): `onetake/` (modalidade ONE TAKE) · `lemo-wake/` (imagem parada vira loop; plugin instalado e desligado, regra de uso interno no LEIA-ME) |
| `skills/bob-videos/` | **Porta de entrada**: portão de briefing (pra quem, tipo, formato, estilo, gancho, roteiro, plano de cenas) + gates de saída + `BRIEFING-MODELO.md`. Fonte oficial; instalar com `sincronizar.py` |
| `catalogo/` | **Biblioteca (catálogo visual)**: 5 seções (reorganizada 13/11/2026): Começar (briefing + rotas e gates) · Nosso (estilos aprovados, peças aprovadas, clientes, testes) · Peças para o vídeo (legendas, Talking Head Effects, cards e blocos, transições, sons) · Animação (estilos por motor, inspirações) · Como mover (curvas, jogadas, dicionário de movimentos). Cada item com selo de origem. Atualizar: `python catalogo/gerar.py` (`--atualizar` relê o registro online). Abrir: `python ferramentas/comparador/servir.py . 8770` → http://localhost:8770/catalogo/index.html |
| `auditoria/` | `auditar.py` (testes automáticos de toda a central) + relatório + backups das descrições alteradas |

## 4. Perfis de cliente
Ficam em `skills/video-edit-reels/profiles/<cliente>/PERFIL.md` e valem para edição **e** motion. Quando um estilo de motion for aprovado, adicionar a seção "Motion" no PERFIL.md do cliente (cores, fontes, posição, identidade de legenda, peças da biblioteca).

## 5. Regras que valem para tudo
- Nunca publicar. Copy pública sem travessão (bob-copy-qa).
- Aprovação humana: mapa de takes, legenda, plano de B-roll, cada peça de motion.
- 3 variações quando o usuário não souber escolher; testar nos primeiros ~30 s.
- Aprovação com cliente: comparador antes/depois (`ferramentas/comparador`).
- Entrega dentro de `BOB-videos/<projeto>/` (o app só exibe arquivos das pastas da sessão).
- Instalação de programa novo só com permissão.

| `engenharia-reversa-video/` | **Skill**: engenharia reversa de vídeo de referência (estrutura, câmera medida, voz clonada, remontagem, checagem visual, registro em Estilos aprovados). `SKILL.md`, `README.md`, `PRD.md`, `FLUXO.md`, `ARMADILHAS.md`, `scripts/` |


## Regra de fechamento (28/10/2026)
Uma pasta por cliente em `clientes/<cliente>/`. Ao aprovar: apagar versões, SAIDA, renders de teste e pastas temporárias; manter só o final em `projetos/<data>_<peca>/entregas/`; gravar melhorias no PERFIL e no `kit/`; rodar `sincronizar_perfis.py`; entregar o caminho exato. Proposta geral: PROPOSTA-REORGANIZACAO.md.

## Storytelling (13/11/2026)
- `skills/narrativa/`: central de skills de narrativa de vídeo (forks de VÍDEO do Master, 13/11/2026, evoluir aqui): bob-storytelling (gate GN, orquestra as demais), bob-angulos (narrative-framework), bob-viral (protocolo-viral), bob-gancho (hook-writer), bob-roteiro (video-script), bob-copy-qa (copy-qa), bob-legenda (caption-writer), bob-referencia (reference-analyzer). Todas instaladas por junction.
- `skills/narrativa/bob-storytelling/`: gate GN da bob-videos (narrativa antes do estilo). Fases F1-F7, chama as skills `bob-*` da central pelo Skill tool e guarda os métodos externos em `referencias/` (cinecode MIT, OpenMontage AGPL, hypit, huashu). Instalada por junction em ~/.claude/skills/bob-storytelling.
- `biblioteca-narrativa/formatos-narrativos.json`: formatos N1-N11 e tipos de virada (aba Narrativa do catálogo).

## Animação: biblioteca por famílias (09/12/2026)
12 famílias em `catalogo/familias_animacao.py`; fichas PT-BR em `catalogo/fichas_animacao.json` (143 cartões, 127 revisados; repetidos e técnicas só de texto ficam no conjunto OCULTOS). Fontes canônicas em `BOB-ANIMACOES/fontes-nossas/` (nunca chinesas). Voz canônica: `opuscar/core/tts/tts_externo.py` (ElevenLabs v2 ou VoiceStudio). Pendentes: famílias Outros e Gerador externo; 8 estilos de Documentário sem teste por exigirem material pesado.
