# Auditoria profunda BOB-videos · 15/10/2026

**102/103 testes ok.** Rodar de novo: `python auditoria/auditar.py`.

## O que mudou nesta auditoria
- **Orquestrador `bob-videos`** (porta de entrada): portões G0 a G6 (pra quem, tipo/rota, formato, estilo na biblioteca, gancho 3 s em 3 camadas, roteiro + copy-qa, plano de cenas + checklist de composição) e gates de saída. Ligado ao `production-orchestrator-sms` do Master.
- **Gancho e copy conectados:** narrative-framework-sms, hook-writer-sms (11 padrões), protocolo-viral, copy-qa-sms, video-script-sms; referência: video-perception → ref-video-concepts → reference-analyzer-sms.
- **Biblioteca HTML:** abas novas "Começar um vídeo" (briefing em formulário que gera o texto para o chat) e "Fluxos e gates" (8 rotas, portões, gates de saída, 11 dinâmicas do Arsenal ONE TAKE).
- **Auditoria ampliada:** arsenal, gate de continuidade (reprova PPT, aprova ONE TAKE e ACHEI v5), motor onetake, colagem, personagens, catálogo e conexões com 15 skills.

## Resultado por área
| Área | Ok | Falhas |
|---|---|---|
| sincronia | 13/13 | - |
| edição | 16/16 | - |
| motion | 15/15 | - |
| biblioteca | 7/7 | - |
| animação | 4/4 | - |
| ferramentas | 3/3 | - |
| arsenal | 6/6 | - |
| one take | 4/4 | - |
| colagem | 1/2 | PENDÊNCIA: GEMINI_API_KEY no .env (só para gerar colagem) |
| catálogo | 5/5 | - |
| conexões | 20/20 | - |
| broll | 4/4 | - |
| docs | 2/2 | - |
| memória | 2/2 | - |

## Pendências
- `GEMINI_API_KEY` no `.env`: só necessária para gerar B-roll de colagem (pago).
- Fontes de B-roll mantidas: YouTube, NASA, Wikimedia, Pixabay, Freepik (Pexels fora: emissão de chave pausada).
- Apagar manualmente `C:/rv`, `C:/ga`, `C:/gb`, `C:/mm` (clones temporários; bloqueio de segurança impede apagar na raiz do C:).
- Personagem humanizado da Intus: aguardando referência.
- ACHEI v5: aguardando aprovação como novo padrão.