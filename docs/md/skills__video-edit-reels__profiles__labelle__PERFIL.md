# Perfil de vídeo · LA BELLE (central BOB-videos)
Ponteiro para os perfis reais, em `skills/video-edit-reels/profiles/`:
- **Mapa mestre:** `profiles/LEIA-ME-MONACO-LABELLE.md` (regras globais, perfis, estado dos eventos). Ler primeiro.
- **Portfólio (evento, 30 a 40 s):** `profiles/monaco-labelle-portfolio/PERFIL.md` + `MARCA-LABELLE.md`.
- **Reels (storytelling):** `profiles/reels-labelle/PERFIL.md`. Templates de capa 9:16 (ficha com marca d'água e janela em fade) em `profiles/reels-labelle/templates/` e em `clients/monaco-banheiros/labelle/templates/`.
- **Logos:** `clientes/labelle/marca/logos/`. Tokens: `marca/cores.css`.
- **Dossiê de marca e copy:** `SKILLS/Master-social-design-system/clients/monaco-banheiros/labelle/` (production-rules.md, brand-spec.md).

## Regras que não se discutem
Sem narração. Sem data do evento na capa. Sem travessão e sem "a gente". LA BELLE chega e fica: nunca promete ar-condicionado, nunca se oferece para festa de 1 dia, nunca cita a Mônaco. Logo SEMPRE visível no rodapé. Música licenciada em Reels. Legenda do post termina com o CTA do cartão final (frase do site, WhatsApp (11) 95223-2818, banheiroslabelle.com.br). Termo do cliente: "desmobilização".

## Projetos
- `projetos/2026-10-27_reel-porte-storytelling/` : Reel "Subiu pela escada. Desceu pelo ar." (v2, AGUARDANDO APROVAÇÃO do Diego).


## YouTube INSTITUCIONAL 16:9 (V4 aprovada 10/11/2026; V5 aprovada 16/11/2026, 1 min 19,8 s)
Projeto `clientes/labelle/projetos/2026-11-10_youtube-institucional` (final em `entregas/LABELLE_INSTITUCIONAL_V5.mp4`). Vídeo que apresenta a empresa para quem não conhece, ordem: marca, conceito, módulo, modelos, versões, acesso, eventos, contato. **Exceção ao "sem narração": este formato TEM narração** (pedido do Diego).
- **Estrutura (8 cenas, ~71 s):** 1 abertura tela cheia (logo oficial + slogan em 2 linhas) · 2 transição "fecha ao centro" para o painel (card claro à esquerda, fotos do interior à direita) com "Cabines de luxo / Eventos · Reformas · Gravações / Em todo o Brasil" · 3 "Cada módulo chega pronto" (Espelho, Pia, Gabinete, Iluminação com marcadores numerados na foto) · 4 quatro modelos em cartões com medidas do site (L × P × A: 1,0×1,2×2,7 · 2,0×1,2×2,7 · 1,0×1,2×2,7 com chuveiro · 2,0×1,2×2,7 PNE) · 5 duas versões (ligada à rede local x autossuficiente) com desenho VETORIAL detalhado do módulo (`fonte/diagrama_s5.py`) · 6 acesso ("Se o acesso é difícil, nós chegamos até você": calçada, escada, laje com içamento, desmobilização com segurança, clipes Porte) · 7 mosaico "Onde já atendemos" (Convenções, Feiras, Festivais, Gravações, Restaurantes (reformas), Eventos corporativos; SEM local nos rótulos) · 8 cartão final padrão.
- **Cartão final:** o padrão da LA BELLE (logo, slogan, WhatsApp (11) 95223-2818, site) com a linha "ATENDEMOS TODO O BRASIL" SEM "desde 1994", e slogan em 2 linhas ("Um banheiro, como o banheiro da sua casa," / "pelo tempo que você precisar"). Na abertura, o slogan também em 2 linhas (nunca deixar "da sua casa," sozinho).
- **Logo:** usar `_LOGOS-MONACO-LABELLE/labelle/logo_labelle_oficial_transparente.png` (do `Logo-Fundo-Branco.pdf` do cliente, estrela dourada com linha, "BANHEIROS LABELLE", gradiente metálico). Não usar `logo_labelle_dourado.png` aqui.
- **Narração:** voz clonada de IA (autorizada pelo Diego) "A2 expressiva": ElevenLabs voice_id KYZLS4j6pmVPuavyqV8T, eleven_multilingual_v2, stability 0.35, similarity 0.85, style 0.4, speaker boost, speed 0.95, pt. **Nome falado: "LáBelle" (junto, sem espaço).** As frases com a marca ("Esta é a LáBelle: cabines de luxo para eventos, reformas e gravações, em todo o Brasil." e "Somos a LáBelle. Chame a nossa equipe e peça o seu orçamento.") são TRECHOS do áudio aprovado `A2_junto1_LaBelle.mp3`, nunca regenerados (gerar o texto inteiro de uma vez distorceu o final de "LáBelle"). Demais blocos gerados um a um com `previous_text`/`next_text` e igualados em volume; PNE escrito "pêeneé" (junto, falado corrido). Receita completa em `fonte/montar_narracao_v3.py` + `audio/vozes/blocos/`.
- **Música:** M1 piano e cordas (ElevenLabs Music, 75 s, instrumental, inspirador), volume 0,27 sob a voz, fade 1,5 s e saída 2,4 s. Mix final com loudnorm de 2 passes (I=-14, TP=-1.5, linear) e -1,5 dB.
- **Motion:** HyperFrames (`fonte/gerar_video_completo.py`, uma composição 1920x1080, tempos ancorados nas palavras da narração por `NARRACAO_A2_palavras.json`). Render ~3 min. Curvas `softLand`, `accelExit`, `softInOut` da biblioteca. Paleta creme #FAF7F1, petróleo #043333, dourado #B7881D (texto pequeno #8A6410/#A47A14 para contraste). Texto sobre fundo desfocado sempre em pílula/cartão creme.
- **V5 (16/11/2026, correções do cliente):** cena 3 com lista Espelho, Pia, Gabinete, Lixeira embutida, Exaustão e destaque "Vaso sanitário" (diferencial: reservatório abaixo do piso, sem citar concorrente); terceiro modelo = "Cabine unitária com chuveiro" (qualquer cabine pode ter chuveiro; medida da unitária 1,0 × 1,2 × 2,7); clipes da cena 6 entram antes e têm quadro de reserva (nunca cartão preto); música M1 com atempo 0,94 para cobrir 79,8 s. Receita: `fonte/montar_narracao_v4.py` (só blocos 3 e 4) + `gerar_video_completo.py`.
- **Nunca neste formato:** "1994" ou qualquer ano, tempo de montagem, preço, casamento/festa de 1 dia, Mônaco, material de novela/Globo, local nos rótulos do mosaico.
- **Imagens de banco** (Pexels): A1 convenção, B4 feira, C4 festival, E1 gravação; créditos em `CREDITOS_PARA_DESCRICAO.md` (conferir autor antes de publicar).
- **Armadilhas medidas:** ids duplicados no HTML quebram a animação (prefixar ids de SVG); âncora por palavra deve usar a ocorrência certa (ex.: "se" de "Se o acesso" é a 2ª); `hf.py check` acusa "content_overlap" nas camadas empilhadas de propósito (ignorável); mix com ffmpeg precisa de `-map "[a]"`.


## Templates de capa (JSON)
Todos os modelos de capa da LA BELLE (9:16 com recuo 4:5, ambos CLAROS, e YouTube 16:9 com foto e sem foto) estão indexados em `skills/video-edit-reels/profiles/reels-labelle/templates/LEIA-ME-CAPAS.md` e em `Master-social-design-system/clients/monaco-banheiros/labelle/templates/`. Fundo sempre branco-creme #FAF7F1; logo oficial anexada.

## ☎ TELEFONE OFICIAL LA BELLE (desde 12/11/2026)
Em TODA publicação, vídeo, capa, legenda e cartão final da LA BELLE o WhatsApp é **(11) 95223-2818**. O antigo (11) 97695-6565 foi aposentado: nunca usar. Site: banheiroslabelle.com.br. Nunca usar o telefone da Mônaco.
**PROIBIDO em TODO CTA, cartão final e capa da LA BELLE: "desde 1994"** (e qualquer ano ou tempo de empresa). O cartão padrão traz só "ATENDEMOS TODO O BRASIL", WhatsApp e site (regra de 12/11/2026).
