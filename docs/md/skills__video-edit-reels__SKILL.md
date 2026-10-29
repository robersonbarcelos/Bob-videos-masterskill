---
name: video-edit-reels
description: "Rota da central BOB-videos: o pedido de vídeo entra pelo orquestrador bob-videos (briefing G0-G6) e chega aqui já com BRIEFING.md; se chamada direto, rodar antes os portões da bob-videos. Edita vídeos verticais (Reels/Shorts) com FFmpeg no Windows: escolhe takes pelo roteiro, corta silêncios e gestos, faz closes simulados e dissoluções, aplica filtro de cor, legenda (padrão amarela ou tipográfica por cliente), cards de B-roll, telas cheias, música, cliques e botão CTA (LINK NA BIO), e junta vários trechos num vídeo só. Usar quando o usuário mandar vídeo/pasta para editar, cortar, legendar, tirar silêncio, colocar B-roll, música ou juntar trechos. Tem perfis por cliente (BNB CONNECT, VEM PRA EUROPA, CAROL STAGGEMEIER, MÔNACO/LA BELLE portfólio). Motion premium sobre o vídeo (cards animados, legenda atrás da pessoa, overlays novos) é da video-motion-hf; animação ilustrada é da bob-animacoes. NÃO usa o template preto do Bob."
metadata:
  version: 2.0.0
---

# Edição de vídeo vertical (Reels)

Estrutura desta skill:
0. Início de projeto (gate obrigatório: qual cliente / qual perfil)
1. Regras gerais (valem para todo vídeo)
2. Perfil PADRÃO (legenda amarela, quando o cliente não tem perfil próprio e não pede outro estilo)
3. Perfis por cliente (`profiles/<cliente>/PERFIL.md`)
4. Recursos (botões, sons, B-roll, transições, design)

---

## 0. INÍCIO DE PROJETO · GATE OBRIGATÓRIO
Antes de cortar, legendar ou renderizar qualquer coisa:

1. **Identificar o cliente/projeto** (pasta, nome dito pelo usuário, pessoa no vídeo). Se não estiver claro, perguntar.
2. **Procurar o perfil** na tabela da seção 3 (`profiles/`).
   - **Cliente COM perfil** (ex.: BNB CONNECT): ler o `PERFIL.md` inteiro e responder em uma linha: "Vou seguir o perfil <cliente> (legenda X, filtro Y, B-roll Z, música W). Algo muda neste vídeo?". Só seguir depois da resposta.
   - **Cliente NOVO (sem perfil):** fazer o briefing abaixo numa única mensagem (perguntas objetivas, com opções e uma recomendação) e esperar as respostas. Não assumir o estilo da BNB nem o padrão amarelo sem perguntar.
3. **Briefing de cliente novo** (use AskUserQuestion quando ajudar):
   - **Referência:** tem vídeo de referência/perfil que inspira? (se sim, analisar estilo: legenda, cortes, cor, B-roll, música, sons, antes de propor).
   - **Legenda:** (a) padrão amarela canônica (seção 2) · (b) tipográfica empilha/troca como a BNB, com a cor do cliente · (c) branca simples 1-3 palavras no meio da tela · (d) outra / sem legenda.
   - **Marca:** cores oficiais (buscar na pasta do cliente em Master-social-design-system/clients/<cliente> antes de perguntar), logo, grafia obrigatória de nomes.
   - **Filtro de cor:** nenhum · suave · médio quente (filtro B da BNB) · forte · igual à referência (testar 3 versões em 30 s).
   - **Cortes:** encurtar pausas? closes simulados nas ênfases? transição entre takes (corte seco / dissolução 0,3 s)?
   - **B-roll:** sim/não; formatos (card no topo, sequência, tela cheia); fonte (material do cliente / stock Freepik-Pexels / gerado); densidade (pouco, médio, como a Tay).
   - **Música:** tem trilha licenciada? (ex.: Epidemic Sound); nível de fundo.
   - **Sons:** cliques nos cards? (biblioteca em `sons/`).
   - **CTA:** botão LINK NA BIO? texto do CTA? duração/formato final.
   - Se o usuário não souber responder alguma preferência, NÃO escolher sozinho: mostrar **3 variações** daquele elemento aplicadas nos ~30 s iniciais (ex.: 3 legendas, 3 filtros, 3 ritmos de corte, 3 densidades de B-roll) e repetir até ele aprovar a aplicação correta.
4. **Testes por partes** (sempre nos ~30 s iniciais antes do vídeo inteiro): legenda → filtro → closes → música → B-roll. Cliente novo: 3 variações por elemento (`reels.py preview --variacoes`). Travar só o que for aprovado.
5. **Salvar o perfil do cliente novo** assim que o estilo for aprovado: copiar `profiles/_MODELO/PERFIL.md` para `profiles/<cliente>/PERFIL.md`, preencher com o aprovado (valores exatos, scripts, assets, sons), adicionar uma linha na tabela da seção 3, registrar na memória e sincronizar a cópia em `BOB-videos/skills/video-edit-reels`.
6. Atualizar o perfil sempre que o usuário aprovar uma mudança de estilo ("salva isso no perfil").

---

## 1. REGRAS GERAIS (todo vídeo)

### Gate do gancho (antes do mapa de takes)
**"Nos 3 primeiros segundos a pessoa está convencida a ver até o fim?"** Definir o motivo concreto para ficar (curiosidade, promessa, dor) e onde o vídeo entrega esse pagamento. Efeito e polimento vêm depois. Se houver Reel de referência, analisar com o roteiro `references/analise-referencia.md` (contact sheet, quadros cheios, transições) e salvar `ANALISE-REFERENCIA.md` no projeto: copiar o MECANISMO, nunca a copy.

### Aprovações obrigatórias (nunca pular)
1. Mapa cena → take (roteiro x transcrição), com recomendação nos takes repetidos. Rodar antes `reels.py erros`: lista gaguejo, palavra repetida, frase abandonada e retake (inclusive fora das cenas, o que ajuda a escolher o take). Mostrar a lista com recomendação; o aprovado vira `remover: [[ini, fim]]` na cena (tempo do take) e o `montar` corta junto com as pausas. Repetição de ênfase ("nunca, nunca") não é erro.
2. Marcação/estilo da legenda (mostrar antes do render final).
3. Plano de B-roll por minutagem (frase dita → formato → material → fonte). Nada é inserido sem aprovação.
4. Nunca publicar. Copy pública sem travessão (rodar copy-qa-sms).
5. **Gate da música:** todo render com `musica:` entrega DUAS mixagens: `<nome>.mp4` (atual, música em nível fixo) e `<nome>_carve.mp4` (faixa da voz na música abaixada e PARADA durante a fala, sem bombear; só sobe em pausa >= `musica.carve_pausa_min` 1,0 s; resto da música +4 dB; ajustes em `musica.carve_*`, ver receita 5). Mostrar as duas (às cegas, A/B) e o usuário escolhe; registrar a preferência no PERFIL.md do cliente.

### Cortes e áudio
1. Cortar silêncio inicial/final, gestos de ajeitar/cabelo e a volta ao sofá/inclinar para a câmera: manter só a parte em que a pessoa está posicionada.
2. Início de cena = min(início da palavra no Whisper, fim do silêncio IMEDIATAMENTE anterior) - 0,15 s (o Whisper atrasa a 1ª palavra). Conferir quadro a quadro o começo de cada cena.
3. Pausas internas > 0,35 s: encurtar para ~0,24 s (não eliminar: mantém a respiração).
4. Áudio: mono→estéreo, fades curtos, voz em loudnorm I=-16 TP=-2; final com música ~-15,5 LUFS, pico ≤ -2 dBFS; AAC 192k 48 kHz.
5. Juntar trechos sempre com reencode (nunca stream-copy de AAC diferente).
6. Nomes próprios: o Whisper erra ("BNB" vira "Bill"). Corrigir pela regra do perfil do cliente ou confirmar com o usuário.
7. **ACELERAR FALA (quando pedido):** vídeo, voz, cliques, B-roll e legenda aceleram JUNTOS (ficam sincronizados), mas a **MÚSICA DE FUNDO NUNCA é acelerada**. Fluxo: render do projeto SEM `musica:` → `scripts/velocidade.py <render> <saida> --musica <arquivo> --ganho <dB>` (aplica a música em velocidade normal por baixo, fade in 0,4/out 2,5, mesmo nível final). Padrão = **velocidade variável por frase** (mede sílabas/s; frase lenta até 1,25x, frase já rápida menos, CTA final 1,1x), porque 1,2x uniforme atropela onde a pessoa já fala rápido. Trecho importante que ainda ficar atropelado: `--fixo <1ª palavra>=1.05` (ex.: "gostaria de trabalhar em Portugal?"). Mostrar a tabela frase→velocidade ao usuário.

### Legenda (qualquer estilo)
- Sem sobreposição de tempo entre eventos (fim = próximo início - 0,04 s), senão o libass desloca a frase.
- Posição fixa dentro do estilo escolhido; nunca cobrir o rosto (inclusive em close); base acima da área de UI do Reels (~y 1680).
- Medir largura real em pixels (PIL) e quebrar antes de sair da tela; nunca deixar palavra de ligação sozinha no fim de linha.

### Enquadramento e B-roll
- Card no topo só com plano ABERTO (no close a cabeça começa em y≈300).
- Som de card: medir audibilidade na janela (faixa > 3 kHz) e confirmar com o usuário; som que cai sobre consoante da fala é mascarado.
- Sempre que der, ancorar cards/closes/sons em FRASES da fala, não em segundos fixos; ao mudar o corte, recalcular os tempos (remap.py regrava o plano: conferir as edições depois).

### QA antes de entregar
Complemento opcional (não substitui nada): `python scripts/verificar_som.py trabalho/out/<nome>_efeitos.wav --mapa trabalho/out/<nome>_mapa.json` confere se cada clique/obturador COMEÇA junto com o card (tolerância -40 a +60 ms). Rodar quando entrar som novo na biblioteca ou o usuário disser que o som está "atrasado".
Decode sem erro · resolução/codec · LUFS e pico · sem quadro preto/congelado · folha de quadros com o TEMPO DO VÍDEO escrito · legenda/cards sem cobrir rosto · prova (imagem) dos pontos que o usuário pediu.

### Entrega
- SendUserFile só reproduz arquivos DENTRO das pastas da sessão. Copiar para `BOB-videos/<projeto>/` antes de enviar; manter o original na pasta do cliente.
- Ao falar de um momento do vídeo, dar o tempo do vídeo final (não o tempo do trecho de teste).

### Armadilhas Windows
- Filtros `subtitles`/`drawtext`: caminho RELATIVO + `fontsdir=fonts` local (`C:` quebra o filtergraph).
- JSON com `encoding='utf8'`.
- No Python: `\an2\pos` com `chr(92)`; caminhos com `\U` em string normal quebram (usar r'' ou barra normal).
- Não usar `rm` com glob depois de `cd` (bloqueado pela checagem de segurança): gravar em pasta nova.
- Instaladores externos (.ps1/.exe) podem ser bloqueados: pedir ao usuário para rodar no terminal dele.
- Sem `uv`/`tmux`/`op`: usar `pip`/Python direto. GPU sem CUDA: Whisper `medium` na CPU.

---

## 2. PERFIL PADRÃO (legenda amarela canônica, aprovada 05/10/2026)
Usar quando o cliente não tem perfil próprio e escolher a opção (a) no briefing.
- Canvas 1080x1920 (upscale lanczos de 720x1280).
- **Legenda:** amarela (#FFD700 BGR `&H0000D7FF`), Arial Bold 78, contorno preto 6, em TODO Dialogue `{\an2\pos(540,1700)}`, blocos de 3-5 palavras. Script base: `scripts/build_clip.py`.
- **Botão CTA:** "LINK NA BIO" variação 3 (seção 4), topo, y≈260, entra na palavra "link", fica até o fim.
- Fluxo simples (vídeo único): ffprobe + silencedetect → contact sheet → transcrição → ajustar IN/OUT e grupos em `build_clip.py` → `qa_video.sh` + altura do amarelo idêntica em 4 frames.

---

## 3. PERFIS POR CLIENTE
| Cliente | Perfil | Resumo |
|---|---|---|
| **BNB CONNECT** (Glauce Terra, coanfitriã Airbnb) | `profiles/bnb-connect/PERFIL.md` | Legenda tipográfica empilha/troca (Montserrat + Gabriola, azul #6BB8D4), filtro B quente, closes 1,4x nas ênfases, dissoluções 0,3 s sem som, cards de B-roll no topo (logo, print, vídeo 16:9, sequência) + telas cheias, música Rising, cliques (mouse/obturador), BNB sempre em caixa alta. Scripts e assets na pasta do perfil. |
| **MOTO FÁCIL** (venda/locação de motos, Sertãozinho) | `profiles/motofacil/PERFIL.md` | Vitrine de moto sem fala, cortes na batida (beats.py), chicote/borrão e flash vermelho, títulos Impact inclinado preto/vermelho, selos de ficha com ícones oficiais (clientes/motofacil/marca/icones), faixa ENTRADA + 36X (nunca "promissória"), fim com logo + WhatsApp (16) 99773-8090. |
| **CTG SENTINELA DA QUERÊNCIA** (CTG Santa Maria/RS, eventos) | `profiles/ctg-sentinela/PERFIL.md` | Azul #0D47A1 + verde #1B8F4A + off-white, Montserrat Bold caixa alta em pílulas azul/verde, cartão final com logo no topo e faixa azul/verde, montagem de fotos/vídeos na batida, filtro de qualidade para vídeo de WhatsApp, zoom liso (zoom_liso.py); música por evento. |
| **CAROL STAGGEMEIER** (moda autoral, Drop/coleções) | `profiles/carol-staggemeier/PERFIL.md` | Legenda Halant Linho + Salva (nunca Montserrat), filtro quente suave, dissolve 0,4, pausa_min 0,45; B-roll papel/ateliê: "DROP 0X" grande na frente, capa inclinada 25°→7°, peças lado a lado, padronagens grandes em pilha, CTA etiqueta costurada; só clique_mouse sutil; música -19 dB. Scripts motion em PIL na pasta do perfil. |
| **VEM PRA EUROPA** (@vem.pra.europa, recrutamento Portugal) | `profiles/vem-pra-europa/PERFIL.md` | Sem filtro, fadeblack 0,4 s entre takes (enquadramento troca no preto), closes 1,25x, legenda CAIXA ALTA Montserrat 84 branca + dourado #F5C542 no centro, B-roll só gráficos azul-marinho/dourado no topo (gancho com bandeira, selo, passo a passo) + card da palavra + painel CTA obrigatório, clique de mouse, música Let's Go! -19 dB. |
| **ABS MOTO PEÇAS** (@abspecas, oficina/peças Sertãozinho) | `profiles/abs-motos/PERFIL.md` | Antes/depois sem fala, motion V3 Impacto em HyperFrames (Anton em faixa vermelha/verde que varre, palavras batem, selos pílula), câmera 0,6x com minterpolate, cor por trecho (antes frio/dessaturado, depois contraste), impacto grave + whoosh + swipe, CTA off-white com logo, 🔧/📍 Av. Nossa Senhora Aparecida 560 e botão WhatsApp com cursor e clique, sem @. Músicas LEGENDS / Sports Rocker. |
| **MÔNACO e LA BELLE · PORTFÓLIO** (eventos, shows, feiras; banheiros de luxo) | `profiles/monaco-labelle-portfolio/PERFIL.md` | Abertura em ficha (V1 moldura aprovada / V2 revelação em preto), logo da marca + pílula creme do evento fixos no canto inferior direito, legendas lower-third marinho com filete dourado, música em primeiro plano + ambiente baixo, cartão final com WhatsApp (11) 97628-4782. Marca decidida pelo produto, data é gate, nunca escrever "portfólio". Scripts abertura.py/completo.py e assets na pasta do perfil. |
| _(novo cliente)_ | copiar `profiles/_MODELO/PERFIL.md` | Preencher após o briefing e os testes aprovados (seção 0). |

---

## 4. RECURSOS

### Motion e acabamento premium (skill video-motion-hf)
Legenda atrás da pessoa no gancho, cards e B-roll animados, overlays transparentes novos, vídeo sem filmagem, vídeo no ritmo da batida: chamar a skill **video-motion-hf** (fonte em `BOB-videos/skills/video-motion-hf`, mapa geral em `BOB-videos/CENTRAL.md`). Ela entra DEPOIS do corte e da montagem desta skill, usa as cores e fontes do PERFIL.md do cliente e salva o estilo aprovado na seção "Motion" do perfil.

### Gate de design (botões, overlays animados, B-roll gráfico, transição customizada, som novo)
1. Chamar a ferramenta **Skill** com `huashu-design` (não basta ler arquivos). 2. Ler `references/video-export.md`, `audio-design-rules.md`, `sfx-library.md` quando houver animação ou som. 3. `impeccable` só se pedirem refinamento de animação. 4. Declarar na resposta: "Skills acionadas: huashu-design (Skill tool: sim/não), outras: ...". 5. Gerar variações (3-4), comparar, travar só após aprovação.

### Botão CTA canônico (variação 3, gradiente Instagram animado)
- Fonte `assets/button/btn.html?v=3` (variações 1 vidro escuro, 2 branco com anel, 4 amarelo neo-brutalista também no arquivo). Render `assets/button/render_alpha.py` (Playwright + Chromium, frames transparentes → `btnN.webm` VP9 yuva420p, 1080x300).
- Aplicar: `-itsoffset T0 -c:v libvpx-vp9 -i btn3.webm` + `overlay=x=0:y=110:eof_action=pass` (decodificador libvpx-vp9 obrigatório para manter o alpha). T0 = palavra "link". Nunca gravar botão com recordVideo (MP4 não tem alpha).
- Som do botão: clique de mouse no pouso (~T0+0,3 s).

### Sons
- Biblioteca: `sons/` (cópia de BOB-videos/sons) com usados x não usados, prévias, `LEIA-ME.md` (nível e comando de mixagem) e `gerar_cliques.py`. Consultar antes de testar som novo.
- Aprovados: clique de mouse (pessoa/logo/vídeo/botão) e obturador de foto (imagens), pico -18 dBFS.
- NÃO usar highpass de 800 Hz (matou click-soft e whoosh). Highpass leve 120-200 Hz e normalizar pelo pico; `amix=normalize=0` + `alimiter`; vídeo com `-c:v copy`.
- Transições entre takes: hoje SEM som; se pedirem, whoosh (pico -13 dBFS) é o preferido.

### B-roll (coleta)
- Material do cliente primeiro (pasta de B-roll com nomes por item: `03.mp4`, `05-01.jpg`, `"14-01 - USAR NA TELA CHEIA.mp4"`).
- get-brolls: `C:/Users/Pichau/Downloads/intus-newsletter/SKILLS/BOB-videos/get-brolls` (Python 3.13 em `.venv`; `python scripts/gb.py search|preview|approve|permit|fetch ... --project <pasta>/projeto_brolls`). Só coleta; gate humano obrigatório. YouTube ok; Pexels/Pixabay precisam de chave no `.env` (o usuário cria); Instagram sem playwright-cli.
- Freepik/Magnific: `GET https://api.freepik.com/v1/videos?term=...` com `x-freepik-api-key` (FREEPIK_API_KEY no `.env` de Master-social-design-system/clients/intus-hub/newsletter-ghost). Vídeos premium: confirmar antes de baixar.
- Direitos: decidir caso a caso; para cliente preferir material próprio, stock licenciado ou domínio público.

### Transições testadas
`xfade` + `acrossfade` (fade, slideleft, fadeblack). Depoimento: corte seco dentro da fala e dissolução 0,2-0,3 s entre takes.

### Skills de design consultadas
`Master-social-design-system/skills/`: **huashu-design** (base de botões/sons/exportação; render-video.js grava SEM alpha, por isso usamos frames transparentes; tem pipeline de narração TTS para vozes que não sejam a do Diego), **impeccable** (refino de animação), **design/ui-design** (checklist). Bancos de botões (Uiverse etc.) só como inspiração. Safe zone do Reels: 1080x1440 central.

## 5. PIPELINE `scripts/reels.py` (v2, use sempre em projeto novo)
Um projeto = pasta com `projeto.yaml` (+ `marcacao.txt` da legenda). Rodar a partir dessa pasta: `python ~/.claude/skills/video-edit-reels/scripts/reels.py <comando>`.
- `transcrever` (Whisper na GPU RTX 2060 via pip nvidia-cublas/cudnn; cai para CPU se falhar) · `erros` (candidatos a corte de erro de fala → trabalho/erros.md; detector portado do hyperframes-student-kit, ajustado ao PT: compara com acento) · `montar` (cortes, pausas, dissoluções → trabalho/timeline.json) · `palavras [de] [ate]` (texto com tempos para escrever âncoras)
- `preview [--ate 30] [--variacoes filtro|legenda]` (540x960 rápido; cliente novo = 3 variações) · `render` (final + música + cliques + QA) · `remix` (refaz só o áudio/QA) · `qa video.mp4` · `broll-scan pasta` (rascunho do bloco broll pela nomenclatura 00/03/05-01/"USAR NA TELA CHEIA")
- Tudo (closes, B-roll, sons, botão) é ancorado em FRASES da fala (`de: "A gente entra"`, `ate: "fim:seu anúncio"`, `#2` = 2ª ocorrência, `ajuste_de`), então mudar o corte não desalinha nada.
- B-roll: `tipo: logo|print|foto|sequencia(imgs, trocas)|video(ss, vel)|tela_cheia`; som automático (logo/vídeo = mouse, imagem = obturador, tela cheia = nenhum; `som:` força). Card força plano aberto sozinho.
- QA automático em trabalho/qa/: decode, LUFS/pico, quadros pretos/congelados, audibilidade de cada clique (efeito isolado vs voz+música > 3 kHz: ≥ -6 claro, -6 a -14 sutil, < -14 mascarado), tabela de B-roll e folha de quadros com o tempo do vídeo.
- Validado em 08/10/2026: refez o Reels 01 BNB com PSNR médio 45,8 dB contra o v15 aprovado (projeto em C:\ARQUIVOS\JOBS E EMPREGOS\BNB CONNECT\PRODUZIDOS-10 - REELS 01\PROJETO).
- Depois de editar a skill: `python scripts/sincronizar.py` (atualiza a cópia em BOB-videos e a ficha do cliente).
