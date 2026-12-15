# Perfil de vídeo · F. BRASIL ACADEMY (Fabiano Brasil): AULAS DO CURSO
Aprovado em 20/11/2026 na Aula 1 "Boas-Vindas" (v2, 2:29, 1080p), plataforma Lastlink.
Master Master-social-design-system: `clients/fbrasil-academy/` (voz, marca, produção) · Marca de vídeo: `clientes/fbrasil-academy/marca/` (logo_branco.png transparente, cores.css, fonts/BebasNeue-latin.woff2 e Outfit-variable-latin.woff2, as mesmas do site).
**Fonte oficial deste perfil: BOB-videos/clientes/fbrasil-academy/PERFIL.md** (rodar `python skills/bob-videos/sincronizar_perfis.py` depois de editar).

## 1. Ideia geral
Aula gravada pelo Fabiano (pessoa falando para a câmera, plano único, 16:9) com camada gráfica discreta: logo e rótulo fixos, poucos painéis laterais de validação (texto em destaque, não B-roll de vídeo), legenda em PT-BR e fecho com a logo sobre navy. Tom sóbrio, premium acessível, sem promessa de emprego. Autoria é do Fabiano: nunca cortar nem mudar a fala; só aparar silêncio do começo e do fim.

## 2. Formato
- 1920x1080, 30 fps, MP4 H.264. Sem narração, sem CTA, sem trilha nem efeitos sonoros (só a voz dele). Aula de plataforma (Lastlink).
- Áudio: normalizar para -16 LUFS (as aulas vêm em torno de -29): `loudnorm` em 2 passes com TP -3 (a fonte tem pico baixo, o limitador age) e `afade` de saída junto do fecho.
- Aparar 1,2 s do começo (fala começa em ~2,4 s). Fecho de ~2 s com navy e logo, áudio em silêncio.

## 3. Elementos fixos (do quadro 0 ao fecho)
- Logo branca (marca/logo_branco.png, 834x143) no canto superior DIREITO, 300 px, sombra suave. Já visível no quadro 0 (vira miniatura).
- Rótulo de módulo no canto superior ESQUERDO: etiqueta bronze #A3805B com o módulo ("BOAS-VINDAS", depois "AULA 1" etc.) em Bebas 46 px, texto navy, e abaixo placa navy 82% com filete dourado e o título da aula em Outfit 600 34 px (3 linhas, largura 300 px). Sai 0,4 s depois da última palavra.
- Legenda L1: Outfit 500 46 px branca, centro embaixo (bottom 62 px), até 2 linhas, 7 palavras no máximo por trecho, sombra suave, palavra-chave em dourado #CB9A5A (até 2 por trecho). Texto revisado (mapa FIX do build.py: Ayá→IA, "Mão Hunter"→Head Hunter, AF→F., platamar→patamar, "direto ponto"→Direto ao Ponto). Nunca duas legendas ao mesmo tempo (o gerador recua o fim da anterior).
- Paleta: navy #06213A (painéis 84%), dourado #CB9A5A, bronze #A3805B (etiquetas, texto navy sobre ele), branco. Sobre bronze o texto é navy, nunca branco.

## 4. Painel lateral de validação (no lugar de B-roll de vídeo)
- Posição: LADO ESQUERDO, abaixo do rótulo (x 24 a 424, y 292 em diante, 400 px de largura). Medido: ~630 px de altura livre contra ~450 do lado direito. Só um painel por vez, mesmo lugar, entra pela esquerda 0,55 s e sai 0,4 s; entra 0,2 a 0,3 s antes da frase. Rosto e mãos livres.
- Card navy translúcido, filete dourado no topo, cantos arredondados. Cada painel mostra só o que ele diz, sem prometer nada. No máximo 5 por aula de ~2,5 min; descanso longo sem painel entre eles.
- Aula 1: p1 nome (FABIANO BRASIL / HEAD HUNTER / 34 ANOS DE ATUAÇÃO EM RH, 2ª linha "DOS DOIS LADOS DA MESA" com marca-texto), p4+p5 (IA = VANTAGEM? colapsa em um ponto e revela NÃO, depois A IA IGUALOU O JOGO com FOTO), p7 (COMUM riscado, COMO VOCÊ USA), p10 (A ENTREVISTA NÃO CONTRATA A IA / CONTRATA A PESSOA), p11 (DIRETO AO PONTO com lista de checks ASSISTE, ENTENDE, APLICA que marcam na palavra).
- Referências da biblioteca (nomes exatos): peça "Lower-third de apresentação de pessoa"; cards `kallaway.t2.lower-third.glasscard`, `kallaway.t2.lower-third.statline`, `kallaway.t2.label.checkmark`, `kallaway.t2.label.chipstat`, `vox-explainer.t2.label.underline`; jogadas PL0005 (colapsar antes do "não"), PL0001 (digitar a frase de preparação), PL0016 e PL0039 (logo parada no fecho); dinâmicas "Chegar / sair", "Transformar", "Respirar", "Digitar".
- Motions e mockups (formulário, chat de IA, fichas, relógio): acabamento premium na paleta e fontes do Fabiano (cantos, sombras suaves, filetes dourados, easing), sem clipart nem logo de terceiros; conferir quadros do meio da animação antes do render (regra do usuário, 21/11/2026).
- Foto no painel só quando o usuário pedir ou aprovar: banco Freepik via API (chave em BOB-videos/.env), prévias para escolher, download em alta só depois do "aprovado", `ORIGEM.md` com id e licença. Aula 1: Freepik 17801440 (pessoas alinhadas na largada), recorte em `fonte/assets/p5_largada_corte.jpg`.

## 5. Fecho
Última palavra + 0,9 s: imagem funde para navy #06213A em ~1,3 s e a logo desliza do canto ao centro (transform x, y, scale; 760 px), fica parada ~2 s (jogadas PL0016/PL0039). Rótulo, painéis e legenda já saíram.

## 6. Qualidade (regra do usuário; classes A/B/C em ENTREGA-MODELO.md §2)
Aulas do curso = classe C (master). Prévia no chat pode ser leve (720p, crf 24, `compor_aula.py --modo previa`), avisando que é prévia. O FINAL aprovado é o MASTER na resolução da fonte: H.264 crf 13 preset slow (~25 Mbps), AAC 256k, tags BT.709 (colorspace/primaries/trc, range tv). Conferência (média de 30 s, mesmo retime, região do rosto): SSIM 0,988 e PSNR Y 37,5 dB contra o original (aulas 1 e Módulo 1). Só uma versão em entregas/.

## 7. Fluxo e arquivos (próximas aulas)
1. Copiar `projetos/2026-11-20_aula-boas-vindas/fonte/` (build.py, template.tpl, fonts, gsap.min.js, assets/logo) para a nova aula. 2. `python ferramentas/ler-referencia/ler_referencia.py <aula.mp4> <projeto>/referencia --passo 3` (transcrição com tempos em leitura.json). 3. Escolher ≤5 painéis ligados a frases fortes (nada que repita a legenda), tempos pelas palavras (`when()` do build.py). 4. Quadros de conferência: `SIDE=left python build.py preview <tempos>` e `hf.py snapshot` (tempos em ordem CRESCENTE, senão logo e rótulo somem da captura). 5. Render: `hf.py render <fonte> --format webm --quality delivery --fps 30 --output overlay.webm` (~7 min para 2,5 min). 6. `clientes/fbrasil-academy/compor_aula.py` (previa e final). 7. QA: loudness (ebur128), pretos/congelado/silêncio, 12+ quadros reais do vídeo pronto (inclusive onde há legenda trocando). 8. `fechar_projeto.py` e apagar versões antigas.
- `template.html` na pasta da composição quebra o lint ("multiple_root_compositions"): o modelo se chama `template.tpl`.
- Animar left/top acusa erro de lint no HyperFrames: usar transform (x, y, scale).
- `reels.py qa` não serve (exige projeto.yaml de Reels): fazer o QA com ffmpeg.
- consultar.py `--busca` da biblioteca quebra; usar `--momento`.

## 8. Aulas
- Aula 1 Boas-Vindas: feita e aprovada (20/11/2026). Final: `clientes/fbrasil-academy/projetos/2026-11-20_aula-boas-vindas/entregas/Aula01_Boas-Vindas.mp4`.
- Módulo 1 (Abertura e Fechamento, 2 vídeos separados): feito e aprovado em 21/11/2026. Finais: `clientes/fbrasil-academy/projetos/2026-11-21_modulo-1/entregas/Modulo1_Abertura.mp4` e `Modulo1_Fechamento.mp4`. Build: `fonte_comum/build_mod.py` + `intro.tpl`/`termino.tpl` (painéis: relógio recuando, mar de portais PL0004, colapso PL0005, formulário e chat genéricos, 3 pilares com checks). Fecho do Término com "PRÓXIMO: MÓDULO 2" sob a logo. Transcrição com Whisper large-v3 local (faster_whisper no cache), muito melhor que o 'small' do ler_referencia.
- Módulos 2 a 8: feitos e aprovados em 21 e 22/11/2026. Finais em `projetos/<data>_modulo-N/entregas/`: Modulo2 a Modulo6 (Abertura e Fechamento) e Modulo7.mp4 e Modulo8.mp4 (arquivo único; o 8 fecha o curso, sem "PRÓXIMO"). Cada pasta tem ENTREGA.md.
- Aprendizados 2 a 8: (1) NUNCA rodar dois renders HyperFrames ao mesmo tempo (logo esticado no Módulo 4); conferir a logo no webm bruto antes de compor. (2) Vídeo longo (acima de ~5 min) estoura o disco no render: dividir em duas metades (build com PART 1 e 2, corte entre painéis), concatenar os webm com `ffmpeg -f concat -c copy` e compor. (3) `compor_aula.py` usa avg_frame_rate (fontes com 120 fps nominal e 30 reais). (4) Alucinação do Whisper no silêncio final: confirmar com volumedetect e omitir. (5) Ruído de fundo: afftdn com perfil de ruído de uma pausa, highpass 80 e 10% de sinal seco (Módulo 4 Fechamento). (6) Mostrar sempre as palavras duvidosas com minutagem e a proposta de painéis e esperar o ok antes de montar. (7) Logos de terceiros (ChatGPT, Gemini, Vagara) vão em cartão branco, sem alterar. (8) Legenda: aplicar correções por tempo de início da palavra (FIXT).


## Site dos Career Packs (fbrasil.com.br/pack)
Passo a passo para atualizar: careerpacks/ATUALIZAR_SITE_PACK.md. Repo: robersonbarcelos/careerpacks. A versão no servidor não atualiza sozinha: pedir ao Claude "atualiza o site dos packs".

## Vendedores afiliados dos Career Packs
Quando o usuário mandar link de checkout/afiliado (af=) de um vendedor, seguir `AFILIADOS.md` (pasta central `BOB-videos/clientes/fbrasil-academy/`): cadastra, publica no Plesk e entrega `fbrasil.com.br/pack/nome`.
