# Perfil de vídeo · MÔNACO (central BOB-videos)
Ponteiro para os perfis reais, que estão em `skills/video-edit-reels/profiles/`:
- **Mapa mestre:** `profiles/LEIA-ME-MONACO-LABELLE.md` (regras globais, perfis, estado dos eventos). Ler primeiro.
- **Portfólio (evento, 30 a 40 s):** `profiles/monaco-labelle-portfolio/PERFIL.md` + `MARCA-MONACO.md`.
- **Reels (storytelling 22 a 40 s):** `profiles/reels-monaco/PERFIL.md`.
- **Logos:** `clientes/monaco/marca/logos/` (cópia de `profiles/_LOGOS-MONACO-LABELLE/monaco/`). Tokens: `marca/cores.css`.
- **Dossiê de marca e copy:** `SKILLS/Master-social-design-system/clients/monaco-banheiros/` (production-rules.md, brand-spec.md).

## Regras que não se discutem
Sem narração. Sem data do evento na capa. Sem travessão. "Luxo" no máximo 2 vezes por peça. Nunca "banheiro químico" no título nem no CTA. Música licenciada em Reels. Capa de Reel = card 4:5 recuado (moldura x 72 a 1008, y 335 a 1585) sobre a mesma cena desfocada, em 9:16. CTA final = cartão do portfólio Mônaco (marinho, moldura dourada, WhatsApp (11) 97628-4782, banheirosmonaco.com.br).
Voz: "nós", sofisticado, tranquilo, hospitalidade de hotel; verbos cuidar, receber, montar, surpreender.

## Projetos aprovados (Reels)
- `projetos/2026-10-29_reel-adzep-pitstop/entregas/MONACO_REEL_ADZEP_v3.mp4` (Adzep, pit stop de luxo).
- `projetos/2026-10-29_reel-coopama-silos/entregas/MONACO_REEL_COOPAMA_v2.mp4` (Coopama, no campo com qualidade Mônaco).
- Motor e padrão: `skills/video-edit-reels/profiles/reels-monaco/PERFIL.md` e `scripts/hyperframes/`; scripts comuns em `projetos/_comum/`.


## Templates de capa (JSON)
Modelos de capa da Mônaco (9:16 com recuo 4:5, estilos Bordas e Moldura fade; YouTube 16:9 Gaviões e Festa junina nos dois estilos) indexados em `skills/video-edit-reels/profiles/reels-monaco/templates/LEIA-ME-CAPAS.md` e em `Master-social-design-system/clients/monaco-banheiros/monaco/templates/`.
## Voz de narração (vídeos com narração pedida pelo Diego)
Voz MONACO: perfil salvo "MONACO (clone da T1 aprovada)" no VoiceStudio (vozes.json, modo perfil). Detalhes e armadilhas em `clientes/monaco/vozes/LEIA-ME.md`. Vídeo modelo: `projetos/2026-11-26_faq-como-funciona/` (YouTube 16:9, estilo Vidro Escuro; recorte do trailer real com borda branca em `fonte/hf/img/trailer_adesivo.png`).
**ElevenLabs v4 (APROVADA 13/12/2026, padrão):** "MONACO narrador", voice_id `xFpEqCMYPKVA6dSVc3Tn` (clone da T1 aprovada). eleven_v4, stability .45, similarity .80, style .20, seed 7; tags contidas ([calm] [serious] [warm]) e pausas por tag; texto inteiro numa chamada. Take de referência: `vozes/testes-v4/MONACO_narrador_v4_take1.mp3`. VoiceStudio fica como alternativa grátis.

**VOZ MONACO** e modelo de vídeo aprovados em 27/11/2026: estilo salvo na biblioteca em `biblioteca-motion/estilos/09-monaco-faq-vidro-escuro` (aba Estilos aprovados). Para narrar, sempre `--voz MONACO`.
