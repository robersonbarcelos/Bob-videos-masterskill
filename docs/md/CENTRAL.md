# CENTRAL DE VÍDEO · BOB-videos

Central única de **criação, edição e motion** de vídeo. **Todo pedido de vídeo começa pela skill `bob-videos` (porta de entrada: portões G0 a G6 em `skills/bob-videos/SKILL.md`) com a biblioteca aberta** (`catalogo/`, aba Começar). Visão completa: `README.md` (uso) e `PRD.md` (requisitos, fluxos, gates, riscos). Saúde: `python auditoria/auditar.py`.
Atualizado em 15/10/2026.

## 1. Qual fluxo usar
| Pedido | Skill / fluxo | Onde vive |
|---|---|---|
| Editar vídeo gravado (Reels/Shorts): takes, silêncio, closes, legenda, B-roll, música, CTA | **video-edit-reels** | `skills/video-edit-reels/` |
| B-roll real que não temos (gate GB: origem por ideia; busca YouTube, NASA, Wikimedia, Pixabay, Freepik) | **get-brolls** + `skills/bob-videos/broll_plano.py` + `freepik_busca.py` | `get-brolls/` |
| Link ou vídeo de terceiro no template thread preto do Diego (Intus) | **pipeline Bob** (roda na VPS do Bob/Hermes, caminhos `/home/bob`; NÃO executa neste PC: aqui é só a especificação) | `01-bob-video-to-thread-template-publishing-pipeline-SKILL.md` + `02`, `03`, `04` |
| Cortar um vídeo LONGO (live, podcast, aula) em vários Shorts | **shorts** (skill global, Remotion) · depois acabamento com video-edit-reels/video-motion-hf | `~/.claude/skills/shorts` |
| Vídeo GERADO por IA (Seedance/Higgsfield, Gemini Omni, Google Flow) | **video-engine-gate** → skills de `SKILLS/SKILLS-DE-VIDEOS` | fora desta central |
| Legenda atrás da pessoa, cards animados, overlays, motion | **video-motion-hf** | `skills/video-motion-hf/` |
| Vídeo sem filmagem (explainer, motion de anúncio, notícia animada) | **video-motion-hf** receita 4 | idem |
| Carrossel "Achei..." da Intus virando Reel narrado pelo Diego | **MOTION CARROSSEL ACHEI** (video-motion-hf receita 4) | modelo em `clientes/intus-hub/projetos/2026-10-10_vibe-trading-hud/` |
| Vitrine no ritmo da música | **video-motion-hf** receita 6 | idem |
| Deixar qualquer motion contínuo (cena vira a próxima, câmera operador) · **Arsenal ONE TAKE**, comercial ok | **video-motion-hf** + `biblioteca-motion/arsenal-one-take/` + gate `continuidade.py` | `biblioteca-motion/arsenal-one-take/` |
| Filme de produto em plano-sequência (cada cena nasce da anterior) · **ONE TAKE** (só estudo, não publicar) | **video-motion-hf** receita 7 + `estudos/onetake/` | `estudos/onetake/` |
| B-roll de COLAGEM de papel (frase de 5 s vira metáfora que se monta peça por peça; vídeo gerado por IA, pago) | `broll-colagem/LEIA-ME.md` (motor gbro) | `broll-colagem/` |
| PERSONAGEM animado (mascote, personagem humanizado da Intus) | **bob-animacoes** motor 4 | `BOB-ANIMACOES/personagens/` |
| Animação ILUSTRADA (pixel, isométrico, papel, nanquim, risografia, esboço, matemática), explainer, "história de X", Intus HUB AI News em vídeo | **bob-animacoes** | `BOB-ANIMACOES/` |
| Roteiro | video-script-sms + copy-qa-sms | skills globais |

## 2. Ordem de produção de um Reel com acabamento premium
```
bob-videos G0-G6 (pra quem · tipo · formato · estilo na biblioteca · gancho 3 s · roteiro+copy-qa · plano de cenas)  →  roteiro aprovado  →  video-edit-reels: transcrever → erros (aprovar cortes) → montar → preview
  →  plano de B-roll aprovado (marca quais itens viram card animado)
  →  video-motion-hf: cards animados / gancho com legenda atrás (3 variações, aprovação)
  →  reels.py render (com overlays) → QA da edição + QA do motion → entrega em BOB-videos/<projeto>/
```
Regra: **edição corta e monta; motion só acabamento.** Nunca o contrário.

## 3. Pastas
**Estrutura nova (em migração, piloto Servitec 23/10/2026):** `clientes/<cliente>/` com `PERFIL.md` (fonte oficial), `marca/`, `vozes/`, `referencias/` e `projetos/AAAA-MM-DD_<peca>/` (`fonte/ assets/ audio/ entregas/ _intermediarios/` + `BRIEFING.md COPY.md ENTREGA.md`). Fechar projeto: `skills/bob-videos/fechar_projeto.py`. Perfis: `skills/bob-videos/sincronizar_perfis.py`. Nomes: minúsculo, hífen, sem acento; projeto `AAAA-MM-DD_peca`; final `CLIENTE_PECA_versao.mp4`.
| Pasta | O que guarda |
|---|---|
| `skills/video-edit-reels/` | Cópia da skill de edição (fonte oficial em `~/.claude/skills/video-edit-reels`, sincronizar com `scripts/sincronizar.py`) |
| `skills/video-motion-hf/` | Skill de motion: `SKILL.md`, `receitas/`, `scripts/`, `referencia-hyperframes/` (14 skills originais, só leitura) |
| `motor-hyperframes/` | Motor HyperFrames instalado (Node, versão fixada). Não editar à mão |
| `BOB-ANIMACOES/` | Subdivisão de animação ilustrada em código: motor `skill-animate/`, peças em `pieces/`, estilos nossos em `styles/`, `SKILL.md` próprio |
| `ferramentas/` | `separacao-objetos/` (SAM 2: recorta qualquer objeto na GPU, para texto atrás de produto/trailer) e `comparador/` (antes e depois com cortina, para aprovação). Ver `ferramentas/LEIA-ME.md` |
| `projetos-motion/` | Um projeto de motion por pasta: `<cliente>-<peca>/` |
| `biblioteca-motion/` | **Biblioteca visual (prioridade):** `pecas/` aprovadas, `estilos/` (406 cards), `marcas/` (cores por cliente), `legendas/`, `transicoes/`. Regras em `GUIA.md`, índice em `CATALOGO.md` |
| `get-brolls/` | Coleta de B-roll |
| `sons/` | Biblioteca de sons CURADA (usados x não usados, níveis) · `SONS E FEITOS/` = acervo bruto (zips de efeitos e músicas sem direitos): tirar daqui, testar, e só o aprovado vai para `sons/` |
| `vem-pra-europa/`, `video01bnb/`, `reels01/`, `carol/` | Entregas e testes por cliente |
| `estudos/` | Material SÓ de estudo (licença não comercial): `onetake/` (modalidade ONE TAKE) |
| `skills/bob-videos/` | **Porta de entrada**: portão de briefing (pra quem, tipo, formato, estilo, gancho, roteiro, plano de cenas) + gates de saída + `BRIEFING-MODELO.md`. Fonte oficial; instalar com `sincronizar.py` |
| `catalogo/` | **Biblioteca (catálogo visual)**: abas Começar (briefing em formulário) e Fluxos e gates + de tudo (testes nossos, 392 blocos HyperFrames, 406 cards, 50 estilos de animação, 35 legendas, transições). Atualizar: `python catalogo/gerar.py` (`--atualizar` relê o registro online). Abrir: `python ferramentas/comparador/servir.py . 8770` → http://localhost:8770/catalogo/index.html |
| `auditoria/` | `auditar.py` (testes automáticos de toda a central) + relatório + backups das descrições alteradas |

## 4. Perfis de cliente
Ficam em `skills/video-edit-reels/profiles/<cliente>/PERFIL.md` e valem para edição **e** motion. Quando um estilo de motion for aprovado, adicionar a seção "Motion" no PERFIL.md do cliente (cores, fontes, posição, identidade de legenda, peças da biblioteca).

## 5. Regras que valem para tudo
- Nunca publicar. Copy pública sem travessão (copy-qa-sms).
- Aprovação humana: mapa de takes, legenda, plano de B-roll, cada peça de motion.
- 3 variações quando o usuário não souber escolher; testar nos primeiros ~30 s.
- Aprovação com cliente: comparador antes/depois (`ferramentas/comparador`).
- Entrega dentro de `BOB-videos/<projeto>/` (o app só exibe arquivos das pastas da sessão).
- Instalação de programa novo só com permissão.

| `engenharia-reversa-video/` | **Skill**: engenharia reversa de vídeo de referência (estrutura, câmera medida, voz clonada, remontagem, checagem visual, registro em Estilos aprovados). `SKILL.md`, `README.md`, `PRD.md`, `FLUXO.md`, `ARMADILHAS.md`, `scripts/` |


## Regra de fechamento (28/10/2026)
Uma pasta por cliente em `clientes/<cliente>/`. Ao aprovar: apagar versões, SAIDA, renders de teste e pastas temporárias; manter só o final em `projetos/<data>_<peca>/entregas/`; gravar melhorias no PERFIL e no `kit/`; rodar `sincronizar_perfis.py`; entregar o caminho exato. Proposta geral: PROPOSTA-REORGANIZACAO.md.
