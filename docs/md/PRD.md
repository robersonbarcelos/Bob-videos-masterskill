# PRD · Central de vídeo BOB-videos

Versão 2 · 15/10/2026 · Dono: Roberson/Diego (Intus) · Operação: Claude Code no PC Windows (RTX 2060 6 GB)
Uso diário: `README.md` · Mapa de rotas: `CENTRAL.md` · Saúde: `auditoria/RELATORIO.md`

---

## 1. Problema
A produção de vídeo cresceu em pedaços: skill de edição, motor de motion, animação, B-roll, ferramentas de recorte, dezenas de repositórios estudados. Faltava:
- uma **porta de entrada única** que fizesse as perguntas certas antes de produzir (pra quem, que tipo, formato, estilo, gancho);
- **conexão** com as skills de copy e gancho do Master;
- uma **biblioteca visual** que servisse para escolher, não só para guardar;
- **gates** que reprovam vídeo ruim antes de ele chegar ao cliente (inclusive o vídeo com cara de PPT).

## 2. Objetivo
Todo vídeo, de qualquer cliente, sai pelo mesmo fluxo: **briefing com portões → rota certa → produção → gates de saída → entrega para aprovação**, com a biblioteca aberta para escolha e tudo verificável por auditoria automática.

**Não objetivos:** publicar em redes; substituir o julgamento do usuário; gerar vídeo por IA dentro desta central (isso é da `video-engine-gate`, rota F).

## 3. Usuários e papéis
| Papel | Quem | Faz |
|---|---|---|
| Diretor | Diego/Roberson | traz o pedido, aprova portões e entregas, escolhe na biblioteca |
| Orquestrador | skill `bob-videos` | conduz os portões, roteia, cobra gates |
| Produtoras | `video-edit-reels`, `video-motion-hf`, `bob-animacoes`, `broll-colagem`, `get-brolls`, `video-engine-gate`, `shorts` | executam a rota |
| Copy | skills do Master (`hook-writer-sms`, `narrative-framework-sms`, `video-script-sms`, `caption-writer-sms`, `copy-qa-sms`, `reference-analyzer-sms`) + `protocolo-viral` | gancho, roteiro, legenda do post, QA de copy |
| Cliente | cliente final | aprova pelo comparador antes × depois |

## 4. Arquitetura
```
                    production-orchestrator-sms (Master) ──┐ pedidos de vídeo
                                                            ▼
Usuário ──► bob-videos (ORQUESTRADOR) ◄──► Biblioteca HTML (catalogo/)
              │  perfil.py ◄── Master/clients/<cliente> + profiles/<cliente>/PERFIL.md + marcas/<cliente>.css
              │  G4/G5 ──► hook-writer · narrative-framework · protocolo-viral · video-script · caption-writer · copy-qa
              │  GB ──► broll_plano.py ──► get-brolls (YouTube, NASA, Wikimedia, Pixabay) + freepik_busca.py
              ▼
   ┌──────────┬───────────────┬──────────────┬──────────────┬──────────────┬─────────┬──────────┐
   A/B edição  B/C motion      D animação     E colagem      F IA           G shorts  H ONE TAKE
   video-edit  video-motion-hf bob-animacoes  broll-colagem  video-engine   shorts    receita 7
   -reels      + HyperFrames   4 motores      (Gemini Omni)  -gate                    (estudo)
               + Arsenal ONE TAKE
              │
              ▼
   Gates de saída: reels.py qa · verificar_som · 2 mixes · continuidade.py · look.py · hf.py check · copy-qa · comparador
```

### 4.1 Componentes
| Componente | Pasta | Estado |
|---|---|---|
| Orquestrador `bob-videos` | `skills/bob-videos/` (SKILL.md, BRIEFING-MODELO.md, perfil.py, broll_plano.py, freepik_busca.py, sincronizar.py) | novo, testado |
| Edição | `skills/video-edit-reels/` (fonte oficial em `~/.claude/skills`) | estável; 7 perfis de cliente |
| Motion | `skills/video-motion-hf/` (7 receitas, hf.py, card_reels, aplicar_overlay, look, continuidade, onetake) + `motor-hyperframes/` 0.8.145 | estável |
| Arsenal ONE TAKE | `biblioteca-motion/arsenal-one-take/` (dinamicas.js com 11 dinâmicas, DINAMICAS.md) | novo, usado no ACHEI v5 |
| Biblioteca de motion | `biblioteca-motion/` (406 cards, peças, marcas, legendas, transições, curvas, jogadas) | estável |
| Animação | `BOB-ANIMACOES/` (animate, opuscar, hand-drawn, personagens) | 4 motores testados |
| Colagem | `broll-colagem/` (motor gbro + referência VOX) | instalado; falta chave Gemini |
| B-roll real | `get-brolls/` + `skills/bob-videos/freepik_busca.py` | ativo (sem Pexels) |
| ONE TAKE (estudo) | `estudos/onetake/` | licença não comercial |
| Ferramentas | `ferramentas/` (SAM 2, comparador) | estável |
| Biblioteca HTML | `catalogo/` (gerar.py, index.html, dados.js) | 13 abas |
| Auditoria | `auditoria/` (auditar.py, RELATORIO.md, fixtures/) | 103 testes |

## 5. Workflow detalhado

### 5.1 Portões de entrada
| Portão | Entrada | Processo | Saída | Aprovação |
|---|---|---|---|---|
| **G0 Pra quem** | nome do cliente | `perfil.py <cliente>`: lê `Master/clients/<cliente>/` (CLAUDE.md, production-rules.md, brand-spec.md, DESIGN.md, positioning-consolidado.md, content-system.md, video-style-reels.md) e `profiles/<cliente>/PERFIL.md` + `marcas/<cliente>.css` | status PRONTO / SEM PERFIL DE VÍDEO / CLIENTE NOVO | público e objetivo |
| **G1 Tipo** | pedido | mostra as 8 rotas | rota escolhida | sim |
| **G2 Formato** | perfil + pedido | completa o que o perfil não define | proporção, duração, narração, legenda, CTA, prazo | sim |
| **G3 Estilo** | rota | abre o HTML da biblioteca na aba da rota; 3 sugestões; com referência: video-perception → ref-video-concepts → reference-analyzer-sms | item da biblioteca | **escolha do usuário no HTML** |
| **G4 Gancho** | ângulo, público | narrative-framework (se ângulo aberto) → hook-writer (5 a 7, 11 padrões) × protocolo-viral → 3 camadas (fala, texto, 1º segundo) → copy-qa | gancho + onde o vídeo paga | sim |
| **G5 Roteiro** | gancho | video-script-sms + caption-writer-sms → copy-qa-sms → checagem de fatos | roteiro, texto na tela, CTA, legenda do post | sim |
| **G6 Plano** | roteiro | tabela cena a cena + checklist de composição (8 itens) | plano de cenas | sim |
| **GV Voz** | roteiro | gravada / ElevenLabs / VoiceStudio / dublagem só áudio | caminho da voz, idioma, autorização de clonagem | sim |
| **GB B-roll** | plano | `PLANO-BROLL.md` com origem por ideia; `broll_plano.py brief` gera o BRIEF do get-brolls | lista do que o usuário manda e do que será buscado | origem por ideia + cada clipe |

### 5.2 Rotas de produção
| Rota | Fluxo |
|---|---|
| **A Edição** | transcrever → `reels.py erros` (aprovar cortes) → mapa cena → take (aprovar) → montar → prévia 30 s → legenda (aprovar) → B-roll (GB) → render com música (2 mixes) → QA |
| **B Edição + motion** | A até a montagem → peças de motion (3 variações, aprovar) → overlays WebM alpha → render → QA + hf check + look |
| **C Motion do zero** | roteiro aprovado → voz (ElevenLabs, voz do cliente) com tempos por palavra → `montar.py` (cenas ancoradas na fala, Arsenal ONE TAKE) → `hf.py check` → render → som (2 mixes) → continuidade + look |
| **D Animação** | história → visual → storyboard (aprovar) → motor escolhido (animate, opuscar, hand-drawn, personagens) → folha de quadros → render → trilha → QA |
| **E Colagem** | metáfora (aprovar) → imagem parada (aprovar) → vídeo Gemini Omni (quadro inicial vazio + final aprovado) → QA sem letra falsa |
| **F IA** | video-engine-gate e skills de SKILLS-DE-VIDEOS |
| **G Shorts** | shorts → acabamento A/B |
| **I Lançamento** | inspecionar site/produto → plano + tom (aprovar) → batidas.py → HyperFrames com interface real → quadros de todas as cenas e transições → render → capa no quadro 0 → texto do post (caption-writer + copy-qa) |
| **H ONE TAKE** | só a pedido; `onetake.py novo/sonda/render/verificar`; saída `_ESTUDO`, não publicar |

### 5.3 Gates de saída
| Gate | Critério de aprovação |
|---|---|
| `reels.py qa` | sem tela preta, sem quadro congelado, áudio presente, duração certa |
| `verificar_som.py` | 0 problemas de pico/clique/nível |
| Música | 2 mixagens entregues; preferência registrada no perfil (Intus: atual) |
| `continuidade.py` | nota ≥ 0,75 (calibração: PPT 0,00 · ONE TAKE 1,00 · ACHEI v4 0,62 · ACHEI v5 0,90) |
| `look.py` | G2/G3: sem tela vazia longa, deriva presente, final parado 0,6 a 1,4 s |
| `hf.py check` | 0 erros de layout (sobreposições intencionais marcadas) |
| `copy-qa-sms` | sem Tier 1, sem travessão, voz do cliente |
| Comparador | aprovação do cliente quando houver versão anterior |

### 5.4 Cliente novo
G0 retorna CLIENTE NOVO → onboarding no Master (`social-media-context-sms` / `production-orchestrator-sms`) → briefing de vídeo (`profiles/_MODELO`) → 3 variações por elemento nos 30 s iniciais → perfil de vídeo salvo + `marcas/<cliente>.css`.

### 5.5 Avaliar repositório/skill externo
Clonar fora da central → ler → comparar com o que existe → agregar só com ganho real (qualidade, velocidade, tokens, capacidade nova) → conferir licença → testar no PC → integrar sem mudar etapas existentes → registrar no catálogo, na auditoria e na memória.

## 6. Requisitos funcionais
| ID | Requisito | Atendido por |
|---|---|---|
| RF1 | Porta de entrada única para todo pedido de vídeo | `bob-videos` + descrições das skills de rota apontando para ele + orquestrador do Master |
| RF2 | Buscar o cliente sem perguntar o que já existe | `perfil.py` (Master + perfil de vídeo + marca) |
| RF3 | Escolha de estilo visual pela biblioteca | catálogo HTML, abas por rota, aba Começar |
| RF4 | Gancho de 3 s em 3 camadas com QA de copy | G4 (hook-writer, protocolo-viral, copy-qa) |
| RF5 | Roteiro, texto na tela, CTA e legenda do post com QA | G5 (video-script, caption-writer, copy-qa) |
| RF6 | Origem decidida para cada B-roll e busca pelas ideias | GB (`broll_plano.py`, get-brolls, `freepik_busca.py`) |
| RF7 | Editar Reel com âncoras por frase e cortes aprovados | `reels.py`, `erros.py` |
| RF8 | Motion e overlays com cor do cliente | HyperFrames, card_reels, aplicar_overlay, marcas |
| RF9 | Passagens de cena que carregam (anti-PPT) | Arsenal ONE TAKE + `continuidade.py` |
| RF10 | Animação ilustrada e personagem | bob-animacoes (4 motores) |
| RF11 | QA automático de entrega | gates de saída (seção 5.3) |
| RF12 | Saúde da central verificável | `auditoria/auditar.py` |

## 7. Requisitos não funcionais
- Windows nativo; caminhos relativos em filtros FFmpeg; sem acento em pasta de motor.
- GPU RTX 2060 6 GB para Whisper, SAM 2, opuscar 3D; CPU como reserva.
- Dependências pesadas isoladas (`.venv`, `node_modules` locais).
- Telemetria do HyperFrames desligada; nenhum upload de mídia de cliente.
- Chaves só em `.env` fora do git: `BOB-videos/.env` (ElevenLabs, Freepik), `get-brolls/.env` (Pixabay).
- Versões fixadas: HyperFrames 0.8.145, Playwright 1.58.0, torch 2.11 cu128.
- Tokens: receitas curtas; referências lidas só no trecho apontado.

## 8. Métricas medidas
| Operação | Tempo |
|---|---|
| Overlay 1080x1920 4 s (HyperFrames) | ~1 min |
| Motion do zero 50 s (ACHEI v5) | ~6 min de render + ~1 min de som |
| ONE TAKE 20 s 9:16 com desfoque | ~3 min |
| SAM 2 objeto (GPU) | 0,45 s/quadro |
| Personagem (p5.brush) | ~0,7 s/quadro |
| Gate de continuidade (50 s) | ~40 s |
| Auditoria completa | ~6 min |

## 9. Decisões registradas
| Decisão | Motivo |
|---|---|
| Orquestrador próprio de vídeo (`bob-videos`) ligado ao do Master | vídeo tem portões próprios (formato, estilo visual, B-roll, gates técnicos) |
| G3 sempre com o HTML da biblioteca aberto | escolha visual é do usuário, não de descrição em texto |
| Gancho em 3 camadas | em vídeo o gancho é fala + texto + imagem/som do 1º segundo |
| Gate do B-roll com origem por ideia | a lista de ideias vira a base de busca; nada entra sem aprovação |
| ONE TAKE: motor onetake só estudo; Arsenal reescrito em código próprio | licença PolyForm Noncommercial; as ideias são livres, o código não |
| Gate de continuidade por movimento (não por semelhança) | semelhança aprovava dissolve; movimento separa PPT (0,00) de plano-sequência (1,00) |
| HyperFrames como motor de motion | Apache 2.0, já instalado; Remotion cobra licença de empresa |
| Batidas por `batidas.py` (/brag, MIT), não `hf.py beats` | teste em trilha de 96 BPM: batidas.py 95,7 BPM; hf.py beats 112,6 BPM com batidas falsas |
| Efeitos CC0 do /brag em `sons/cc0-kenney/`; músicas do /brag não | músicas com licença não confirmada |
| Fontes de B-roll: YouTube, NASA, Wikimedia, Pixabay, Freepik | Pexels com emissão de chave pausada (15/10/2026) |
| Colagem pelo motor gbro (não VOX) | chamada direta ao Gemini, sem serviço pago intermediário |
| Personagens: kit ClaudeAnimationBase como molde | MIT; Clawd é da Anthropic, nunca em vídeo publicado |
| Absorvidos | HyperFrames, student-kit, animate, opuscar, hand-drawn, product-launch (armadilhas), Barty-Bart (SAM 2, comparador), motionmaxxing (curvas, look, jogadas), awesome-opus (inspirações), onetake (estudo + arsenal), gbro, ClaudeAnimationBase, get-brolls |
| Descartados | InfiniteTalk e IC-Light (decisão do usuário 15/10/2026), remotion, claude-remotion-skill, klik-anim, hyperframes-motion-reel, iart motion-design-skills, LottieFiles, Mort1d, motion-reel, lyric-music-video, VOX (só referência) |

## 10. Riscos e mitigação
| Risco | Mitigação |
|---|---|
| Pular os portões chamando a skill de rota direto | descrições das skills de rota mandam rodar os portões antes |
| Cópias de skill dessincronizadas | `sincronizar.py` por skill + teste de sincronia na auditoria |
| Vídeo com cara de slide | Arsenal ONE TAKE + `continuidade.py` obrigatório em 2+ cenas |
| Direito de uso de B-roll de terceiros | aprovação por clipe + `ORIGEM.md`; YouTube só com permissão clara |
| Uso comercial do motor onetake | rota H só a pedido, saída `_ESTUDO`, regra na memória |
| Chave exposta em print | trocar no painel do serviço e atualizar o `.env` |
| Motor atualizado quebrar render | versões fixadas; atualizar só com auditoria |
| Disco cheio (venvs, quadros, renders) | ferramentas isoladas; limpar quadros temporários após entrega |

## 11. Pendências e roadmap
| Prioridade | Item |
|---|---|
| Alta | Rodar um vídeo real de ponta a ponta pelo orquestrador (Intus ou BNB) |
| Alta | Aprovar o ACHEI v5 como padrão |
| Alta | Marca CSS para ABS, CTG, Moto Fácil (gerar do brand-spec do Master) |
| Média | Padrão de pastas de entrega `clientes/<cliente>/<data>-<peca>/` com BRIEFING.md (precisa de ok para mover) |
| Média | Registro de produção automático a partir dos BRIEFING.md |
| Média | Personagem humanizado da Intus (aguardando referência) |
| Média | Chave Gemini para a colagem |
| Baixa | Retorno de desempenho (performance-analyzer-sms) marcando ganchos e estilos vencedores |
| Baixa | Música licenciada; vozes de outros clientes no ElevenLabs; atualizar HyperFrames |
