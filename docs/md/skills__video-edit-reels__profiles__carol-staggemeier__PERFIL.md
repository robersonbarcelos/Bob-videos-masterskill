# Perfil de vídeo · CAROL STAGGEMEIER (moda autoral, Santa Maria/RS)
Aprovado em 10/10/2026 no Reel "DROP 04" (final: BOB-videos/carol/CAROL_DROP04_FINAL.mp4, 53 s).
Projeto de referência: C:\ARQUIVOS\JOBS E EMPREGOS\CAROL\09-10 REELS\PROJETO (projeto.yaml = projeto_referencia.yaml, motion/ com os scripts das peças).
Marca: Master-social-design-system/clients/Carol (brand-spec, DESIGN, production-rules). Paleta GUM: Verde Floresta #273d29, Café #4c3529, Argila #786c5c, Salva #9db4a1, Areia #c2b6a5, Linho #e5ded3. Fontes: Halant + Nunito Sans. **Proibido Montserrat/Inter/Futura**, gradiente, néon, branco/preto puros.
A pessoa que fala nos vídeos é a Carol; as modelos das artes de lookbook NÃO são a Carol.

## 1. Ideia geral
Ritmo editorial calmo (Kinfolk): cortes limpos, respiração natural, B-roll com cara de papel/ateliê (moodboard, recortes, etiqueta, costura). Movimentos lentos e elegantes, nada de bounce/glitch.

## 2. Cortes e cor
- Um take por tela do roteiro; ordem do roteiro. `cortes`: pausa_min **0.45** (pausas curtas ficam; 0.35 atropelou "básico liso / as listras"), respiro 0.12, transição dissolução 0.4 `efeito: fade`.
- Conferir o começo de cada take: ela ri/respira antes de falar. Ajustar `de:` pela fim do silêncio (silencedetect -35 dB) sem cortar a 1ª palavra (no Reel 1: take 02 de 1.65, take 05 de 0.35, CTA de 1.0).
- Filtro "A" (quente suave): `eq=saturation=1.05:contrast=1.03,colorbalance=rm=0.04:gm=0.01:bm=-0.05`.

## 3. Legenda (scripts/carol_legenda.py, estilo A)
- Halant SemiBold 104, Linho #e5ded3, palavra-chave em Salva, contorno Café 2.4 + sombra 4 + blur3, `\pos(540,1330)`, até 3 palavras, fade 140/80. Expressão-chave nunca é partida (ex.: "básico liso", "informação de moda"); legendas nunca se sobrepõem no tempo.
- Corrigir Whisper: "moto" -> "moda"; nomes de estampa conforme as artes ("Floral Off White").
- Enquanto um B-roll ocupa o centro, a legenda desce para y 1720 (capa, peças, padronagens) ou sobe para y 1200 (CTA). Quando o B-roll cobre a legenda, a legenda é queimada DEPOIS do overlay (arquivo separado, ex.: legenda_pad.ass / legenda_cta.ass no compor.py).

## 4. B-roll (motion em PIL/ffmpeg, overlay .mov qtrle com alpha; scripts/)
- **Gancho:** "DROP / 04" grande em Halant Linho 400 NA FRENTE dela (peito/cintura), entra na palavra com fade + escala 85→100 (assets/front_F1_linho.ass). Legenda atrás da pessoa foi testada e NÃO funcionou (ela fica no centro, a cabeça tampa a palavra).
- **Capa inclinada:** arte 4:5 com borda Linho 16 px + sombra quente, ~70% da largura, sobe girada 25° e assenta em 7°, rosto livre (assets/capa_inclinada_card.png, compor.py).
- **Peças (lado a lado, aprovado):** desenhos técnicos recortados por polígono do moodboard, cada um entra quando ela fala o nome, etiqueta pill Linho + Halant Verde (pecas.py, função lado). Pilha e carrossel foram testados e preteridos.
- **Padronagens (pilha):** imagens GRANDES (altura ~1520) caindo uma sobre a outra, levemente giradas, sobre o vídeo dela rodando; legenda por cima. Máximo 3 imagens (padronagens.py). Tela cheia com fundo Linho e entrada lateral foram rejeitadas.
- **CTA "etiqueta costurada":** etiqueta Linho com ilhós desce por um fio, balança e para, costura tracejada Salva se desenha na borda; "CAROL STAGGEMEIER / DROP 0X / DISPONÍVEL NO ATELIÊ E NA MALINHA"; logo abaixo da legenda, respiro na base do vídeo (cta_var.py, etiqueta). Malinha que abre e bordado foram testados e preteridos.

## 5. Som
- Música de fundo a **-19 dB** (Reel 1: "Agbe Ya Me (Instrumental)" – Amaroo, Epidemic; licença cobre a cliente).
- Sons SIMPLES e SUTIS: só o **clique_mouse** da biblioteca (sons/usados), -4 dB, na entrada de cada elemento (capa, cada peça, cada padronagem, pouso da etiqueta). Gancho sem som. Papel/swoosh/sino foram oferecidos e recusados.
- Mix final: amix normalize=0 + `alimiter=limit=0.7:level=false` (com level=true o limiter sobe o volume e estoura). Alvo ~-15.5 LUFS, pico ~-3 dBFS (sons.py).

## 6. Fluxo
1. Transcrever → ordem dos takes pelo roteiro (aprovação) → montar.
2. Legenda A + filtro A; conferir começos de take e pausas.
3. Propor B-roll por minutagem com formato (frente/sobre o vídeo/topo); testar só o trecho em 2–3 variações.
4. `reels.py render` (base sem as legendas que vão por cima) → `compor.py` (overlays + legendas por cima) → `sons.py` (cliques) → `reels.py qa`.
5. Entrega em BOB-videos/carol/. Capa do Reel e legenda do post a cliente faz.

## ESTRUTURA CANÔNICA (29/10/2026) · fonte oficial = BOB-videos/clientes/carol-staggemeier/PERFIL.md
`marca/` (assets, fonts) · `kit/` (scripts, projeto_referencia.yaml) · `projetos/2026-10-10_drop04/entregas/CAROL_DROP04_FINAL.mp4`. `profiles/carol-staggemeier/` guarda só o PERFIL.md (sincronizar_perfis.py carol-staggemeier).

## 7. Formato ANIMAÇÃO POP-UP (aprovado 11/11/2026 · "Fada madrinha")
Projeto: `clientes/carol-staggemeier/projetos/2026-11-11_fada-madrinha` · Peça: `BOB-ANIMACOES/pieces/carol-fada-madrinha` (opuscar, estilo Paper Pop-up Book).
- **Quando usar:** vídeo sem filmagem, com fotos que o Diego manda (poses da Carol, roupas em flat lay, manequins, tecidos). Piada ou conto, expectativa × realidade; a Carol emenda a parte real depois.
- **Cenário:** livro pop-up com o nome dela na capa, fundo Verde Floresta, painel de arcos em Salva, chão Linho, mesa de linho com objetos de ateliê em papel (fita métrica, tesoura, carretéis, botões), estrelas de papel penduradas.
- **Logo:** `marca/logo.jpg` sem alteração, como letreiro em cima da vitrine.
- **Fotos:** viram cartões de papel com borda clara. Carol em um cartão por pose (troca com estalo). Roupas vestem a manequim como boneca de papel, alinhadas pelo centro do tronco medido em cada manequim.
- **Texto na tela:** Halant 600 Verde Floresta em placa Linho pendurada por fios; palavra-chave com faixa Salva.
- **Música:** quando vier com letra, transcrever com faster-whisper e prender cada ação à palavra (aqui: cada "bu" = uma roupa pronta). Entregar sempre também a versão sem música.
- **Som:** só papel (cartas do `sons/cc0-kenney/casino`), baixo. Sem sino.
- **Gates que o Diego pediu neste formato:** roteiro e gancho aprovados, plano visual por cena, quadros-chave em folha (duas rodadas), só então animar.
- **Lições:** separar o pano da mesa (contorno manual; separação por cor falha com madeira e bege) para ele sumir quando vira fita; tirar as fibras grandes do papel em parede e mesa; encher os planos abertos com letreiro, estrelas e objetos, porque o livro é mais largo que alto.


## Voz clonada (VoiceStudio)
- Clonada em 04/12/2026 a partir de áudio de WhatsApp enviado pelo usuário; **autorização da Carol confirmada pelo usuário**.
- Perfil VoiceStudio: `Carol Staggemeier (clone autorizado)`; voz em `ferramentas/voicestudio/vozes.json` ("Carol Staggemeier"). Uso: `narrar.py texto.txt saida.mp3 --voz "Carol Staggemeier"`.
- Referência: trecho de 8 s (`vozes/clonagem/referencias/carol-ref-8s.wav`; o VoiceStudio aceita no máximo 20 s). Original de 46 s guardado na mesma pasta.
- Licença do OmniVoice (CC-BY-NC, não comercial) aceita pelo usuário em 04/12/2026.
- **Atualização 04/12/2026:** voz oficial = variação A (referência limpa de 8 s com denoise/normalização, velocidade 1.0). Perfil VoiceStudio agora é `Carol varA`; a entrada "Carol Staggemeier" do `vozes.json` aponta para ele. Variações B e C descartadas.

## Voz no ElevenLabs v4 e regras de fala (13/12/2026)
- Carol é gaúcha: pedir sotaque gaúcho na tag de abertura; "de" e "te" soam "dê" e "tê" (nunca "dji"/"tchi").
- **Nunca usar "bah"** na fala dela (nem todo gaúcho usa; ela não usa). "Tu" pode.
- **VOZ APROVADA (13/12/2026): "Carol Staggemeier (so 2min)", ElevenLabs `s9yVMPA6ZoMlHpawD2tF`**, clonada SÓ da gravação longa `vozes/clonagem/referencias/carol-ref-2026-12-13-longa-2min.m4a` (gravador do celular; nunca usar áudio de WhatsApp, abafa). Modelo **eleven_v4**: stability .45, similarity .85, style .20, seed 7. Take aprovado: `testes-voz/2026-12-13_clone-so-2min/K1_coquetel_v4.mp3`.
- Tags: só contidas ([calm] [warm] [curious] [serious] [happy]). Evitar [playful] [laughs] [excited]: mudam o timbre. Sem tag de sotaque e sem grafia forçada ("tê", "dê"): o clone já fala "de"/"te" do jeito dela.
