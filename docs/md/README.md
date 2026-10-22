# BOB-videos · Central de criação, edição, motion e animação de vídeo

Tudo o que produzimos em vídeo passa por aqui. Este README explica **como a central funciona no dia a dia**: por onde o pedido entra, quais perguntas são feitas, quais caminhos existem, quais gates aprovam o vídeo e como manter tudo funcionando.
O desenho completo (requisitos, decisões, riscos, roadmap) está em `PRD.md`. O mapa rápido de rotas está em `CENTRAL.md`.

Atualizado em 15/10/2026 · auditoria automática: **102/103 testes ok** (única pendência: chave do Gemini para a colagem). Relatório: `auditoria/RELATORIO.md`.

---

## 1. Como um vídeo nasce (visão rápida)
```
Você traz o material/ideia
   │
   ▼
ORQUESTRADOR bob-videos  ── abre a BIBLIOTECA (catalogo/, aba "Começar um vídeo")
   │
   ├─ G0 Pra quem ........ busca o cliente no Master + perfil de VÍDEO (perfil.py)
   ├─ G1 Tipo ............ escolhe a ROTA (A a H)
   ├─ G2 Formato ......... proporção, duração, narração, legenda, CTA
   ├─ G3 Estilo .......... você escolhe NA biblioteca (3 sugestões minhas)
   ├─ G4 Gancho 3 s ...... 5 a 7 ganchos em 3 camadas + copy-qa
   ├─ G5 Roteiro e copy .. roteiro + legenda do post + copy-qa + checagem de fatos
   ├─ G6 Plano de cenas .. cena a cena + checklist de composição
   ├─ GV Voz/dublagem .... gravada / ElevenLabs / VoiceStudio / outro idioma
   └─ GB B-roll .......... cada ideia: você fornece / eu busco / ambos / produzido
   │
   ▼
PRODUÇÃO na skill da rota (edição, motion, animação, colagem, IA)
   │
   ▼
GATES DE SAÍDA (QA técnico, som, música 2 mixes, continuidade, look, layout, copy)
   │
   ▼
Entrega para aprovação (nunca publicamos)
```

---

## 2. Por onde começar
| Você diz | O que acontece |
|---|---|
| "Quero fazer um vídeo pro cliente X" / "edita esse vídeo" / "faz um motion disso" / "anima isso" | Entra o **orquestrador `bob-videos`**. Abro a biblioteca e passo pelos portões G0 a G6 |
| Preencheu a aba **Começar um vídeo** da biblioteca e colou o briefing no chat | Os portões já respondidos são pulados; pergunto só o que falta |
| "ONE TAKE" (escrito assim) | Rota H: estudo em plano-sequência, não publicável |
| Pedido de conteúdo pelo orquestrador do Master (`production-orchestrator-sms`) que envolva produzir vídeo | É encaminhado para o `bob-videos` |

**Abrir a biblioteca:** na pasta `BOB-videos`, `python ferramentas/comparador/servir.py . 8770` e acessar http://localhost:8770/catalogo/index.html. Antes, atualizar com `python catalogo/gerar.py`.

---

## 3. Os portões de entrada (G0 a G6 + GB)
| Portão | Pergunta | O que eu faço | O que você decide |
|---|---|---|---|
| **G0 · Pra quem** | De quem é o vídeo? | `python skills/bob-videos/perfil.py <cliente>` junta o **Master** (voz, regras de copy, marca, posicionamento, estilo de reels) e a **BOB-videos** (perfil de VÍDEO e marca CSS). Status: PRONTO, SEM PERFIL DE VÍDEO ou CLIENTE NOVO | Público e objetivo deste vídeo |
| **G1 · Tipo** | Que tipo de vídeo? | Mostro as 8 rotas (seção 4) | A rota |
| **G2 · Formato** | Como vai sair? | Uso o que o perfil já define | Proporção, duração, narração, legenda, CTA, prazo |
| **G3 · Estilo** | Com que cara? | **Abro o HTML da biblioteca** na aba certa e sugiro 3 opções com motivo. Se houver referência: assisto (`video-perception`), proponho 2 a 3 conceitos (`ref-video-concepts`) e copio só o mecanismo (`reference-analyzer-sms`) | O estilo, olhando a biblioteca |
| **G4 · Gancho 3 s** | Nos 3 primeiros segundos a pessoa decide ver até o fim? | Ângulo (`narrative-framework-sms`) → 5 a 7 ganchos (`hook-writer-sms`, 11 padrões) cruzados com `protocolo-viral`. Cada gancho em **3 camadas**: o que se FALA, o que está ESCRITO, o que se VÊ/OUVE no 1º segundo. Todos passam no `copy-qa-sms` | 1 gancho (ou 2 para teste A/B) |
| **G5 · Roteiro e copy** | O que vai ser dito e escrito? | `video-script-sms` + `caption-writer-sms` (legenda do post) → `copy-qa-sms` obrigatório → checagem de fatos (preço, telefone, números) | Aprovar o roteiro |
| **G6 · Plano de cenas** | Como cada cena funciona? | Tabela `tempo · fala · aparece · o que carrega para a próxima · peça · som` + checklist de composição (seção 6) | Aprovar o plano |
| **GV · Voz e dublagem** | Precisa de voz não gravada ou outro idioma? | gravada · ElevenLabs (Diego) · VoiceStudio local grátis para outros clientes (após teste A/B em PT-BR) · dublagem só de áudio | o caminho da voz e a autorização de clonagem |
| **GB · B-roll** | De onde vem cada imagem de apoio? | Listo as ideias em `PLANO-BROLL.md` | Para cada ideia: **você** fornece · **banco** (eu procuro) · **ambos** (você manda 1, eu busco outra) · **produzido** (card, motion, colagem) |

Tudo o que foi decidido fica no `BRIEFING.md` do projeto (modelo em `skills/bob-videos/BRIEFING-MODELO.md`).

---

## 4. As 9 rotas
| Rota | Quando | Skill que produz | Gates próprios |
|---|---|---|---|
| **A · Edição de vídeo gravado** | Pessoa falando para a câmera, takes, legenda, B-roll, música | `video-edit-reels` | erros de fala aprovados, mapa de takes, legenda, plano de B-roll, música 2 mixes, `reels.py qa` |
| **B · Edição + motion** | A + cards animados, legenda atrás da pessoa, overlays | `video-edit-reels` → `video-motion-hf` | A + 3 variações de motion + `hf.py check` + `look.py` |
| **C · Motion do zero** | Sem filmagem: MOTION CARROSSEL ACHEI, explainer, anúncio, notícia | `video-motion-hf` (receita 4) + Arsenal ONE TAKE | voz aprovada, **continuidade ≥ 0,75**, `look.py`, `hf.py check`, música 2 mixes |
| **D · Animação ilustrada / personagem** | Desenho animado, explicativo ilustrado, mascote | `bob-animacoes` (4 motores: animate, opuscar, hand-drawn, personagens) | storyboard aprovado, folha de quadros, continuidade, `verificar_som` |
| **E · B-roll de colagem** | Frase de 5 s vira metáfora de papel que se monta peça por peça | `broll-colagem` (Gemini Omni Flash, pago) | metáfora aprovada → imagem aprovada → vídeo; proibido letra falsa |
| **F · Vídeo gerado por IA** | Seedance, Gemini Omni, Google Flow; personagem fixo entre cenas | `video-engine-gate` (+ `motion-takes`, `motion-scenes`) | gates da própria skill |
| **G · Cortar vídeo longo** | Live, podcast, aula em vários Shorts | `shorts` → acabamento pela rota A/B | gates da rota A |
| **I · Lançamento de site/produto** | Divulgar LP, site, app ou ferramenta em 15-25 s com a interface real, música no ritmo e texto do post | `video-motion-hf` receita 8 | plano e tom aprovados, legível 0,3 s/palavra, continuidade, capa no quadro 0 |
| **H · ONE TAKE (estudo)** | Só quando você escrever "ONE TAKE" | `video-motion-hf` receita 7 (motor onetake) | oráculo do onetake; arquivo sai com `_ESTUDO`; **nunca publicar** |

Nas rotas B, C e D o **Arsenal ONE TAKE** entra sempre (código nosso, uso comercial liberado): cada passagem de cena carrega algo para a próxima, com câmera de operador.

---

## 5. Gates de saída (antes de eu mostrar o vídeo)
| Gate | Comando | Vale para |
|---|---|---|
| QA técnico (tela preta, quadro congelado, áudio, legenda) | `reels.py qa <video>` | todos |
| Som (picos, cliques, níveis) | `verificar_som.py` | todos com efeitos |
| Música em 2 mixagens (atual × carve), você escolhe às cegas | `reels.py render` / `fonte/som.py` | todos com música |
| **Continuidade (anti-PPT) ≥ 0,75** | `skills/video-motion-hf/scripts/continuidade.py <video>` | motion e animação com 2+ cenas |
| Look (tela vazia, deriva, final parado) | `skills/video-motion-hf/scripts/look.py` | motion |
| Layout e contraste | `hf.py check <pasta>` | motion HyperFrames |
| Copy na tela | `copy-qa-sms` | todos |
| Aprovação com cliente (antes × depois) | `ferramentas/comparador` | quando há versão anterior |

Quando eu entregar, digo quais gates passaram e quais avisos ficaram. **Nada é publicado.**

---

## 6. Checklist de composição criativa (G6)
1. O 1º segundo já se move ou soa.
2. Algo acontece em TODA cena.
3. Ritmo variado: planos curtos (0,3 s) ao lado de descansos (1,5 a 2,5 s); pelo menos 1 descanso parado.
4. Toda passagem diz o que carrega para a próxima (dissolve só se justificado).
5. A causa aparece: cursor, mão ou fala provoca cada reação.
6. Um destaque por vez.
7. Prova antes da promessa final (número, tela real, resultado).
8. Final com CTA claro e 0,6 a 1,4 s de respiro.

---

## 7. B-roll: o que a central faz e de onde vem
| Tipo de B-roll | Quem faz |
|---|---|
| Material do cliente (fotos, vídeos dele) | Edição (`video-edit-reels`) |
| Card animado, número, gráfico, interface simulada | Motion (`video-motion-hf`) |
| Colagem, animação ilustrada | `broll-colagem`, `bob-animacoes` |
| **Imagem real que não temos** (cidade, empresa, evento, NASA, banco de imagens) | **get-brolls** + buscador Freepik |

**Fontes ativas (15/10/2026):**
| Fonte | Como | Chave |
|---|---|---|
| YouTube, NASA, Wikimedia | get-brolls | não precisa |
| Pixabay (vídeo e imagem) | get-brolls | `get-brolls/.env` ✓ |
| Freepik (vídeo e imagem) | `skills/bob-videos/freepik_busca.py <projeto>` | `BOB-videos/.env` ✓ |
| Pexels | get-brolls | emissão de chaves pausada pelo site; fica de fora |

**Fluxo do gate GB:** `broll_plano.py modelo <projeto>` → você marca a origem de cada ideia → `broll_plano.py brief <projeto>` (as ideias viram a base de busca do get-brolls) → busca → prévia → página de aprovação → baixo só o trecho aprovado → `ORIGEM.md` de direitos por clipe. `broll_plano.py status <projeto>` mostra o que falta você mandar.

---

**Efeitos sonoros:** `sons/cc0-kenney/` (260 sons CC0: interface, impacto, 32 teclas, cartas/fichas). **Batidas da música:** `skills/video-motion-hf/scripts/batidas.py` (andamento, batidas e pontos fortes).

## 8. A biblioteca (catalogo/)
| Aba | O que tem |
|---|---|
| **Começar um vídeo** | Briefing em formulário (G0 a G6); gera o texto para colar no chat |
| **Fluxos e gates** | As 8 rotas com skill e abas de estilo, cobertura de clientes (Master × vídeo × marca), portões, gates de saída e as 11 dinâmicas do Arsenal ONE TAKE |
| Nossos testes | Vídeos produzidos aqui (ACHEI v3/v4/v5, ONE TAKE estudo, BNB, personagem...) |
| Blocos prontos HyperFrames | 392 blocos com prévia |
| Cards da biblioteca | 406 cards animados |
| Estilos de animação | 68 estilos dos 4 motores + colagem |
| Estilos de legenda | 35 |
| Inspirações | 703 vídeos de motion feitos por IA, com o prompt |
| Curvas medidas | 12 curvas de animação medidas |
| Jogadas por cena | 716 regras por momento (gancho, prova, virada, CTA) |
| Transições | 14 |

---

## 9. Clientes
Perfis de vídeo prontos: **ABS Motos, BNB Connect, Carol Staggemeier, CTG Sentinela, Intus Hub, Moto Fácil, Vem pra Europa**. Os outros 12 clientes do Master ganham perfil de vídeo no 1º vídeo (ver aba Fluxos e gates). Ver todos: `python skills/bob-videos/perfil.py --todos`.

---

## 10. Regras que valem para tudo
1. Todo vídeo entra pelo orquestrador `bob-videos`, com a biblioteca aberta.
2. Edição corta e monta primeiro; motion é acabamento.
3. O perfil do cliente manda; não pergunto o que ele já responde.
4. Nada é publicado. Toda copy passa no `copy-qa-sms` (sem travessão, sem padrão de IA).
5. Aprovação humana em: gancho, roteiro, plano de cenas, origem de cada B-roll, mapa de takes, cortes de erro de fala, legenda, cada peça de motion, storyboard de animação.
6. ONE TAKE (motor onetake) é só estudo; o Arsenal ONE TAKE (nosso código) pode ir para cliente.
7. Chaves ficam só nos `.env` (fora do git); nunca em documento ou memória.
8. Instalar programa novo só com permissão (pacotes pip/npm isolados são ok).

---

## 11. Manutenção
| Tarefa | Comando |
|---|---|
| Testar tudo | `python auditoria/auditar.py` (103 testes, ~6 min) |
| Atualizar a biblioteca | `python catalogo/gerar.py` (também envia o site online) |
| Biblioteca online (GitHub privado + Vercel com senha) | `python publicar/montar_site.py --enviar`; ver `publicar/LEIA-ME.md` |
| Depois de editar o orquestrador | `python skills/bob-videos/sincronizar.py` |
| Depois de editar a skill de edição | `python ~/.claude/skills/video-edit-reels/scripts/sincronizar.py` |
| Depois de editar a skill de motion | `python skills/video-motion-hf/scripts/sincronizar.py` |
| Depois de editar a skill de animação | `python BOB-ANIMACOES/sincronizar.py` |
| Depois de aprovar peça na biblioteca | `python biblioteca-motion/indexar.py` |
