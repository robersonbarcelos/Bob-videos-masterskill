# Perfil de vídeo · MÔNACO e LA BELLE · vídeos de PORTFÓLIO (eventos, shows, feiras)
> MAPA GERAL dos perfis de Mônaco e LA BELLE: `../LEIA-ME-MONACO-LABELLE.md`. Fichas por marca: `MARCA-MONACO.md` e `MARCA-LABELLE.md`. Reels: `../reels-monaco/` e `../reels-labelle/`.

Aprovado em 2026-10-21 no vídeo **Leilão Myharas (Mônaco), V1 v4** (cliente aprovou a V1; a V2 ficou como alternativa).
Uso: vídeo curto que o dono manda para prospect que pergunta "vocês já fizeram evento como esse?".
Pasta do cliente: `C:\ARQUIVOS\JOBS E EMPREGOS\BANHEIROS MONACO\PORTFOLIO VIDEOS\<NN - Evento - MARCA>\` · Referências do cliente: `EXEMPLOS JA FEITOS` e `EVENTOS RECAP - EXEMPLOS`
Projeto de referência: `...\ok 03 - Leilão Myharas ...\ABERTURA-TESTE\` (abertura.py, completo.py, MONACO_LEILAO_V1_completo.mp4)
Dossiê da marca: `SKILLS/Master-social-design-system/clients/monaco-banheiros/` (ler posicionamento-portfolio.md antes).

## 0. Gates antes de começar
1. **Marca pelo PRODUTO, não pela duração.** Mônaco = trailer (não entra em casa). LA BELLE = cabine que entra em casa/ambiente (ex.: Bodas de Ouro, 2º andar). Uma marca nunca cita a outra.
2. **DATA DO EVENTO: NUNCA entra na capa/ficha** de nenhum vídeo de portfólio (Mônaco ou LA BELLE). Regra do Diego de 22/10/2026. Não perguntar, não buscar na web, não colocar. Vale para vídeos novos e para toda correção de vídeo antigo. Exceção inevitável: data que já vem escrita na imagem original do cliente (ex.: logo do convite dos Gaviões, folder do evento); não dá para tirar sem alterar a imagem, avisar o Diego.
3. **Logo/capa do evento:** pedir ou achar na pasta. Se for JPG com fundo preto, usar a máscara de `abertura.py` (tira bordas e linha vertical do JPG).
4. **Música:** só faixa com licença livre (Epidemic da pasta MUSICAS do evento ou gerada). Nunca pacote comercial.
5. Nunca escrever a palavra "portfólio" na tela. Nunca "ENTREGUE POR": só a marca.

## 1. Ideia geral
30 a 40 s, vertical, **abertura em "ficha"** (categoria, nome do evento como destaque, local, data), depois cenas reais do cliente no evento com música e um pouco do som ambiente, e **cartão final com WhatsApp**. O produto sempre aparece **dentro do contexto do evento** (porta que gira para a festa, trailer ao fundo dos convidados): esse tipo de cena é a que mais vale na montagem.

## 2. Formato e cor
- 1080x1920, 30 fps, h264 crf 19 a 21, yuv420p, aac 192k. Alvo 25 a 36 MB. Pico de áudio abaixo de -1 dB.
- Filtro nos clipes: `scale=1080:-2:flags=lanczos,crop=1080:1920,cas=0.5,eq=saturation=1.1:contrast=1.06,noise=alls=5:allf=t` (clipes de WhatsApp 382x850 ficam macios; avisar).
- Motor: Python + PIL + numpy + ffmpeg (pipe rgb24), o mesmo do `VIDEO UNIMED/monaco.py`. Não é HyperFrames.
- **Mônaco:** marinho `#100C43`, índigo `#3533CD / #26207A`, dourado `#FFBD59 / #AC914B`, creme `#FAF7F1`. Fontes Cinzel (títulos) + Plus Jakarta Sans.
- **LA BELLE (padrão aprovado: branco e dourado, como o site):** fundo branco/creme `#FAF7F1`, texto petróleo `#043333`, dourado `#B7881D` (texto/filetes sobre claro) e `#E2C05B`. Fontes Cormorant Garamond (títulos, itálico dourado na palavra de destaque) + Plus Jakarta Sans. Variante marinho dos flyers do cliente (`#121B49`) existe com `LBVAR=marinho`, não aprovada. Detalhes na seção 11.
- Safe zone Reels: 250 px topo e base. O HUD inferior fica com a borda direita em x=905 para fugir dos botões do Reels.

## 3. Dinâmica de cortes
- Dissolução de 0,3 s entre cenas. Cenas de 1,3 a 5 s; interior em câmera lenta (0,7x) quando só há poucos segundos.
- Ordem pela **lógica do que a cena mostra** (ambiente, trailer no evento, trailer por fora, porta/escada, interior, giro para o evento, ponto alto). A legenda tem que bater com a cena.
- Ponto alto do evento (ex.: leilão em andamento) entra perto do fim, com foto em Ken-Burns (crop 1350x2400 com pan) se faltar vídeo. Nunca `zoompan` com `-loop 1` (gera arquivo gigante).
- Fim: dissolução de 0,5 s para o cartão final.

## 4. Abertura em ficha (padrão aprovado)
**PADRÃO DE TODOS OS VÍDEOS DE PORTFÓLIO MÔNACO: V1 moldura** (decisão do Diego em 2026-10-21, vale para os próximos eventos). A V2 fica só como alternativa se o cliente pedir. Escolhida no Leilão Myharas e no Gaviões: **V1 moldura**.
- **Ficha só com a logo do evento** quando o convite já traz data e nome (caso Gaviões: recorte do topo do convite com brasão, data, hora, nome e frase). Nesse caso não entram linhas T_CAT/T_LOC/T_CID/T_DAT; só a logo (860 px de largura, centro em y=880) e a pílula. Fundo da ficha = quadro vertical do próprio evento (720x1280) em `fundos/fundo_v1.png`.
- **Logo chaveada do convite:** `scripts/gerar_logo.py` (fundo preto vira alfa, mantém o degradê escuro das letras para não deformar, desatura a chama do convite sobre o "5" em vez de furar). Conferir sempre lado a lado com o original antes de usar.
- **V1 moldura:** foto do evento desfocada ao fundo, moldura dourada arredondada desenhada, textos entram escalonados (≈1,1 / 1,7 / 2,7 / 3,2 / 3,7 s), logo da Mônaco aos 4,3 s. Corte para o vídeo em ~6,6 s.
- **V2 revelação em preto:** preto, brilho do logo do evento, linha dourada, faixa que abre (2,5 s), textos de 3,3 a 4,9 s, logo da Mônaco aos 5,2 s. Corte em ~6,9 s.
- Textos: categoria (JAK 34 dourado) · **nome do evento** (Cinzel 60 branco, destaque) · cidade/UF · data (Cinzel 46 dourado). Ritmo lento: o cliente achou a primeira versão rápida demais.
- Flash dourado curto no corte para o vídeo.
- Depois da ficha, a logo da marca **viaja para o canto inferior direito** e o nome do evento fica ao lado, **fixo até o fim**.

## 5. HUD fixo e legendas
- **HUD inferior direito:** logo da marca branca (180 px de largura) + **pílula do evento**. A pílula é **creme `#FAF7F1`, texto marinho Jakarta 27 peso 800 com espaçamento 4, borda dourada 3 px, sombra suave** (aprovada 2026-10-21: a pílula marinho antiga sumia no fundo escuro). Pílula à esquerda da logo, 24 px de distância.
- Pendente de teste: o logo branco perde contraste em cenas muito claras; solução proposta é sombra suave atrás do logo.
- **Legendas de cena:** lower-third em x=70, y=1440, texto Jakarta 34 peso 700 branco, caixa marinho com 170 de alfa e filete dourado à esquerda. Frases curtas em caixa alta ("O TRAILER DENTRO DO EVENTO"). Cada legenda 2,4 a 4,4 s, com entrada de 0,5 s.
- Nada de travessão nos textos.

## 6. Som
- Música sempre presente e em primeiro plano (volume ≈ 0,80), com fade de entrada 0,8 s e saída 1,4 s.
- **Som ambiente só como cama baixa** (≈ 0,26, sobe até 0,36 no ponto alto). O cliente reclamou de ambiente alto demais no trecho 20 a 26 s. Nunca somar mais um stem de ambiente por cima.
- `alimiter` final e uma segunda passada `-af "alimiter=limit=0.8:level=false"` deixam o pico entre -1,2 e -1,6 dB.
- Faixa usada: "Riding High on the Wind" (Will Harrison, Epidemic). "Buck Step-in" disponível.

## 7. CTA / cartão final (3,6 s)
Fundo gradiente marinho, moldura dourada, logo da marca (520 px), "LUXO E CONFORTO / PARA SEU EVENTO" (Cinzel 58 dourado), filete dourado, "WHATSAPP" e **(11) 97628-4782** (Jakarta 54 branco).

## 8. Fluxo e arquivos
1. Rodar os gates da seção 0 e o orquestrador `bob-videos`.
2. Copiar `scripts/abertura.py` e `scripts/completo.py` e a pasta `assets/` para `<pasta do evento>\ABERTURA-TESTE\` (ou pasta nova), e trocar: logo do evento (`assets/logo_leilao.jpeg`), foto da ficha (`FOTO`), textos T_CAT/T_LOC/T_CID/T_DAT/T_TAG, clipes `C` e `SEG`, legendas `LEG`, música, cartão.
3. Ver as duas aberturas em still (`python abertura.py 1|2 still`) antes de renderizar tudo.
4. Render: `python completo.py 1|2 corpo` e depois `python completo.py 1|2` (cerca de 10 a 15 min). Rodar com python normal (sem `-I`, senão some o faster_whisper). Caminhos Windows dentro dos scripts.
5. Limitador de áudio, medir duração e pico, conferir quadros do canto (HUD) e a legenda de cada cena.
6. **Entrega no chat:** copiar para `<pasta da sessão>/_entregas/` com versão no nome e usar SendUserFile em render. Formato em `skills/bob-videos/ENTREGA-MODELO.md`. Versão nova = arquivo novo; anterior vai para `anteriores/`.
- Pendências: LA BELLE sem vídeo de teste; o texto de legenda depende do que a cena mostra, conferir quadro a quadro; clipes de WhatsApp em baixa resolução.

## 9. Lições do vídeo Gaviões 57 anos (aprovado em 2026-10-21, 38,8 s)
- **Trailer com pouco material = inserções.** Quando o produto aparece pouco, ele entra em 3 inserções de 2,6 a 4,4 s espalhadas pelo vídeo. Antes de montar, varrer o clipe do trailer a cada 0,5 s e escolher os trechos em que ele está PARADO e legível (porta aberta, degraus, gente entrando), nunca o trecho com câmera em movimento.
- **Clipe paisagem (848x474) ou foto paisagem:** faixa nítida de 1080 px sobre fundo do próprio clipe desfocado, com recorte levemente ampliado no trailer e gama clareada (cena noturna). Foto: Ken-Burns deslizando a janela. Implementado em `scripts/gavioes/completo.py` (tipos 'v' vertical, 'l' paisagem, 'p' foto).
- **Som:** música livre em primeiro plano; ambiente dos clipes só nas cenas de bateria e multidão e no drone final (música abaixa); zerar o som das cenas com música de artista (risco de direitos no Instagram). Trilha usada: Batucada Madness (El Equipo Del Norte, Epidemic), entrando em ss=2,3 para a subida cair no corte da ficha.
- **Logo de convite:** conferir o resultado lado a lado com o original (o "5" do "57" foi deformado na primeira tentativa). Letra colada em chama: copiar a mesma letra de outro ponto do texto.
- Legendas curtas e factuais; sem número de público e sem nome de artista sem confirmação.

## 10. Lições do vídeo FIERGS Porto Alegre (aprovado em 2026-10-21, 38,5 s)
- **Quando o foco é o LOCAL e a distância atendida** (evento de outra cidade): a ficha leva a logo do local como destaque, "CIDADE · UF", o evento como subtítulo, uma **linha de rota ORIGEM → DESTINO com contador de km** (origem e km confirmados pelo Diego, nunca inventar) e a data por último. Código em `scripts/fiergs/abertura.py` (função `rota`) e `scripts/fiergs/completo.py`.
- **Card do local:** a foto do local fica nítida pelo menos 1,5 s com o HUD já no canto (TCUT = TTR + 2,2); passar rápido foi reprovado.
- **Legenda:** não repetir em texto o que a imagem já diz (ex.: "Sejam bem-vindos" sobre o túnel que já escreve isso). Legenda longa: a fonte reduz sozinha até caber em 940 px.
- **Texto de contexto de produto:** "MÔNACO · OPÇÃO DE SANITÁRIOS DO EVENTO" foi a redação aprovada para a placa de sanitários do evento (a placa não traz a marca Mônaco).
- **Fotos de qualquer proporção:** faixa nítida na largura total sobre fundo desfocado, com zoom lento ('p'); foto 9:16 em tela cheia ('pf'). Foto nítida vale mais que vídeo de 576x1024.
- **Data do evento:** NÃO entra mais na ficha (regra de 22/10/2026). A FIERGS foi refeita sem a data (Mônaco v3, LA BELLE v2).
- Música: pasta `musicas bases` (Epidemic): White Orchid (Brett Gregory), nível constante desde o início.


## 11. LA BELLE · FIERGS (aprovado: branco e dourado)
Mesma estrutura do vídeo Mônaco da FIERGS (ficha V1 moldura, rota SP→POA com km, HUD no canto, legendas, cartão final), identidade LA BELLE. Scripts em `scripts/labelle-fiergs/` (`python completo.py` = branco e dourado, `LBVAR=marinho python completo.py` = variante marinho). Pastas esperadas: eventos compartilhados na pasta "ok 15 - FIERGS - versão Monaco"; inserções LA BELLE na pasta do evento.
- **Logo:** não há SVG. `assets/logo_labelle_insta.png` foi recortado do print da foto de perfil do Instagram (chave pela escuridão do canal azul, 4x, alfa suavizado). Melhor que o do flyer. Sobre fundo claro o script escurece o dourado (multiplicador 0,68/0,54/0,32); no cartão final 0,88/0,76/0,52. Não passar de ~470 px (baixa resolução). Pedir o SVG ao cliente.
- **Grafia:** LABELLE (como logo e brand-spec). Nunca citar a Mônaco.
- **Legendas:** Cormorant 700, `*palavra*` vira itálico dourado; cartão creme translúcido (variante site) com filete dourado; fonte reduz sozinha até 940 px.
- **Ficha (site):** véu creme 0,80 sobre a foto aérea, título "Porto Alegre *RS*" Cormorant 104, eyebrow "● 55ª CONVENÇÃO NACIONAL UNIMED", km em Cormorant itálico, pílula dourada com texto petróleo, logo LA BELLE entra no canto (250 px).
- **Cartão final:** branco, logo, "Um banheiro, como o banheiro da sua casa, *pelo tempo que você precisar*" (frase do site), "ATENDEMOS TODO O BRASIL · DESDE 1994" (flyer), WhatsApp **(11) 97695-6565** (Ana Maria, do flyer; não usar o número da Mônaco), banheiroslabelle.com.br.
- **Música:** "Anytime Soon" (Hampus Naeselius), MUS_SS=2, entrada suave que sobe junto com o corpo. Medida por andamento/energia, não ouvida. Ganho final volume 1,5 antes do limitador (pico -2,2 dB).
- **Inserções:** vídeo 23.35.43 (ss 1.9 d 3.4 e ss 16.2 d 2.8) + fotos 35 (2), 36 (1), 38. Alguns módulos têm faixa azul lateral (aparece nas imagens).
- **Pendências:** áudio não ouvido; ambient do vídeo 0,16 só na cena de chegada.


## 12. MÔNACO · Travessia de balsa, Delfinópolis MG (aprovado)
Foco: mostrar que a Mônaco chega aos lugares mais distantes, levada de balsa. Identidade Mônaco (marinho, dourado, Cinzel), ficha V1 moldura. Scripts em `scripts/balsa/`. Pastas esperadas: `MONTAGEM/` dentro da pasta do evento, com os vídeos e fotos ao lado; música em `musicas bases`.
- **Capa sem logo de evento:** ícone de balsa em linha dourada (`assets/icone_balsa.png`, mastro sem travessa para não parecer cruz), título "TRAVESSIA / DE BALSA" em Cinzel, eyebrow "● DELFINÓPOLIS · MG", data. No lugar da rota SP→POA, linha da travessia com ponto que cruza e contador "≈ 30 MIN DE TRAVESSIA" (DELFINÓPOLIS ↔ CÁSSIA).
- **Fundo da ficha em vídeo:** lago azul (23.30.53 (1)) lido por um segundo ffmpeg em pipe, véu marinho 0,46, desfoca quando o HUD chega. Quadro do vídeo vira PNG só para o modo `still`.
- **Quilometragem só com origem confirmada:** o material não mostrava de onde o trailer saiu, então NÃO se usou "460 km" (SP→Delfinópolis). Pesquisar o lugar na web antes da capa (balsa Delfinópolis–Cássia, reservatório de Mascarenhas de Moraes, ~30 min, ponte de 1.280 m planejada) e pedir confirmação do destino.
- **Música:** Deep Cuts (Philip Ayers), intro calma e batida em 21,0 s da faixa; `MUS_SS = 21.0 - TCUT` faz a batida cair no corte da ficha para o corpo. Volume da música 0,64 (0,80 deixou a média em -14,7 dB). Ambiente dos clipes 0,18 a 0,30.
- **Transição de assinatura:** onda dourada sobe pela tela (3 linhas senoidais + véu dourado) na troca ficha→corpo e antes do cartão final (`SWEEPS` em `completo.py`).
- **Duas travessias (sol e chuva)** entram juntas; legenda neutra "TAMBÉM EM DIA DE CHUVA" porque não se sabe se é ida e volta. Vídeos verticais gravados com rotação nos metadados (ffmpeg gira sozinho).
- **Cartão final:** "ONDE FOR PRECISO / A MÔNACO CHEGA" (frase da editorial Mônaco), WhatsApp (11) 97628-4782.
- **Pendências:** "CÁSSIA" não confirmado como destino real; áudio não ouvido; lago do vídeo é de baixa resolução (aparece suave).


## 13. MÔNACO · Festa na Roça, Fazenda Pura Fé (aprovado; corrigido de LA BELLE para Mônaco em 22/10/2026)
Festa junina de inauguração da Fazenda Pura Fé (Igreja Pura Fé), Vargem Grande do Sul SP. ERA tratado como LA BELLE por engano do Diego; o cliente é a **Mônaco**. Identidade Mônaco (marinho, dourado, Cinzel, logo Mônaco, CTA Mônaco (11) 97628-4782). Scripts em `scripts/festa-roca/` (base do Xingu). A versão LA BELLE foi descartada.
- **Ficha:** selo da igreja (300 px, y=250), título "FESTA / NA ROÇA" em Cinzel 110, eyebrow "● INAUGURAÇÃO DA FAZENDA PURA FÉ", "VARGEM GRANDE DO SUL · SP", **sem data**. Fundo: foto do trator com bandeirinhas (`BGV = None` usa o still `fundos/fundo_v1.png`).
- **Material do produto:** as cenas de banheiro eram duas (`22.54.55 (1)` com degraus e `22.39.36` cabine branca na grama). Por decisão do Diego, só `22.54.55 (1)` fica, estendida para 4,2 s ("A MÔNACO NA FESTA"). A cabine branca saiu.
- **Folder do evento como cena, sem legenda** (já traz nome e local; ainda mostra a data escrita na imagem).
- **Filme oficial do evento (terceiros):** só imagem, sem áudio; tipo `lc`. Takes: aéreo 0 a 2,4 s, corte da fita ~27,6 s, casal ~42 s, pista ~56 s, sorteio ~64 s. Pedir autorização se for anúncio.
- **Transição:** bandeirinhas coloridas (garland), na troca ficha→corpo e antes do cartão final.
- **Música:** "Passos de quadrilha" (Ronaldo Reyz), nível constante; pico -1,8 dB.
- **Cartão final:** padrão Mônaco "LUXO E CONFORTO PARA SEU EVENTO" + WhatsApp Mônaco.
- **Pendências:** nome da igreja não confirmado na internet; áudio não ouvido.

## 14. MÔNACO · Arraiá Xingu, festa junina na rua (Colégio Xingu, Santo André SP) (aprovado)
Identidade Mônaco (marinho, dourado, Cinzel), ficha V1 moldura. Scripts em `scripts/xingu/`. Pastas esperadas: clipes de celular `22.57.*`, filme do evento (`DaV6tD_Kqxg.mp4`, terceiros) e arte do evento na pasta do evento; música em `ok 07*/MUSICA` (a faixa junina "Hoje eu estou feliz", Ronaldo Reyz).
- **Dados vêm do material:** a arte do evento (`.webp`) trouxe nome, tema, data e horário; a faixa na rua confirmou a data e a festa na rua. Conferir sempre arte e faixa, os nomes podem divergir ("Arraiá Xingu" x "Festa Caipira 2026"; usado o da arte).
- **Logo do cliente sem arquivo:** recortada do último quadro do filme do evento (fundo branco, t≈177,4 s), ampliada 4x e colocada em selo branco arredondado 760x360 (`assets/logo_xingu_badge.png`), porque a logo é escura.
- **Ficha:** selo do colégio, título em duas linhas "ARRAIÁ / XINGU" (Cinzel 110), eyebrow "● FESTA JUNINA NA RUA", "SANTO ANDRÉ · SP" e data; sem rota. Fundo: clipe da fachada em vídeo (`22.57.58`), com desfoque de 4 px (o clipe é 382x850 ampliado 2,8x) e véu marinho 0,46.
- **Clipes estreitos (382x850, proporção 0,45):** o fundo desfocado do tipo `vs` precisa de `scale=1080:-2,crop=1080:1920`; com `scale=-2:1920` a largura fica menor que 1080 e o ffmpeg falha ("crop too big").
- **Filme do evento (IG, terceiros):** só imagem, sem áudio. Os tempos do mosaico de 6 em 6 s têm deslocamento de ~3 s; sempre conferir o quadro antes de fixar o corte (churrasqueira em ~15 a 17 s, quadrilha ~52 s, brincadeira ~137 s, roda ~154 s).
- **Transição de assinatura:** bandeirinhas nas cores da arte do evento (verde, azul, amarelo) com dourado e creme, mesma função `garland` da Festa na Roça (cores trocadas em `cores`).
- **Cartão final Mônaco padrão:** "LUXO E CONFORTO PARA SEU EVENTO", WhatsApp (11) 97628-4782. O WhatsApp da faixa do colégio NÃO entra.
- **Música:** ambiente só 0,12 na cena do trailer; clipes com banda ao vivo ficam sem ambiente (risco de música de artista). Volume da música 0,90 e ganho final 1,1 (pico -1,8 dB). Com nenhum ganho de ambiente, a expressão do ffmpeg usa '0' (`amb = ... or '0'`).
- **Crianças:** priorizar takes abertos, sem close de rosto de menores.
- **Pendências:** autorização do filme do colégio para anúncio; áudio não ouvido; trailer só em um clipe de baixa resolução.


## REGRA GERAL (22/10/2026): sem data do evento na capa
Nenhuma ficha de portfólio Mônaco ou LA BELLE leva a data do evento. Corrigidos sem data (22/10/2026): FIERGS Mônaco (v3) e LA BELLE (v2), Leilão Myharas (V1 com moldura, v5), travessia de balsa (v2), Arraiá Xingu (v2) e Festa na Roça (v3). Scripts da central e da cópia instalada já sem `T_DAT`/`T_DATA`. Gaviões corrigido em 22/10/2026: a data "04.JULHO" e a hora "18.HORAS" foram apagadas da logo do convite (`logo_evento_gavioes.png` agora só tem o brasão centralizado, "57 ANOS DO GAVIÕES" e a frase; `logo_evento_com_data.png` guarda a original). Fica com data apenas a cena do folder da Festa na Roça ("Dia 01 de agosto"), aceita pelo Diego.


## 15. LA BELLE · Retirada de cabines por içamento (Porte Construtora, São Paulo SP) (v3, APROVADO em 26/10/2026)
Vídeo de operação, não de evento: os módulos LA BELLE ficaram **durante a obra** (Porte Construtora) e o que foi filmado é a **retirada**: o guincho elétrico no terraço, a cabine içada pela sacada, descendo pela fachada de vidro, levada na paleteira **do prédio ao caminhão** e cintada. O caminhão do primeiro clipe está **saindo carregado**, não chegando. A v1 tinha errado a ordem (chegada); corrigida na v2. Identidade LA BELLE branco e dourado (seção 11), sem data na capa. Scripts em `scripts/icamento/`.
- **Lição:** conferir a direção de cada clipe (descida x subida, chegada x saída) com o Diego antes de montar; as imagens sozinhas enganam. O áudio do cliente ("para tirar, tirou içando da sacada") já dizia isso.
- **Cliente na capa:** "● PORTE CONSTRUTORA" + "Retirada na obra · São Paulo". Não citar o prédio da placa (Metria 624), sem ligação confirmada com a Porte.
- **Capa:** cabo dourado com argola e cabine em linha (`icone_cabo.png`), "Içamento de cabine / *LABELLE*" em Cormorant, fundo em vídeo da descida (`23.13.28`) com véu creme 0,66; pílula "IÇAMENTO · PORTE".
- **Ordem do corpo (retirada):** guincho no terraço, retirada pela sacada, descida pela fachada, cabine no alto (foto), visão do alto, "Do prédio ao caminhão, no braço", carga pronta, operação concluída, "Qualidade LABELLE, até na obra" (interior LA BELLE da pasta de materiais), cartão final.
- **Transição:** fio de içamento (dois cabos dourados com argola descem pela tela) na troca ficha→corpo e antes do cartão (`fio` em `completo.py`).
- **Tipo `vw`:** vídeo mais largo que 9:16 (476x640) sobre o próprio fundo desfocado; os de 478x850 em tela cheia ficam suaves.
- **Cuidados:** evitar o clipe `23.13.32` (camiseta "Delta", logo de terceiro) e close de quem está no andaime sem proteção visível.
- **Música:** Torpedo (Tigerblood Jewel), 144 bpm, sem intro; volume final 0,8, pico -2,6 dB.
- **Posicionamento:** o uso em obra combina com o "chega e fica" da LA BELLE.
- **Pendências:** áudio não ouvido; confirmar se a Porte autoriza aparecer (não bloqueou a aprovação).


- **Ajuste 26/10/2026 (APROVADO):** pílula e local passam a 'DESMOBILIZAÇÃO · PORTE' (a cena é a desmobilização pela sacada, não retirada); legendas '*Desmobilização* pela sacada' e 'Qualidade *LABELLE*, no seu evento'. Vídeo: `LABELLE_ICAMENTO_V2.mp4`.
## 16. LA BELLE · Restaurante Bertolotti, Extrema MG (v1, APROVADO em 23/10/2026)
O restaurante (Armazém Bertolotti, turístico, italiano e mineiro) fez a reforma dos banheiros e a LA BELLE deixou um **módulo duplo** para atender os clientes durante a obra. Identidade LA BELLE branco e dourado (seção 11), **sem data na capa**. Scripts em `scripts/bertolotti/` (base do Içamento).
- **Nome:** tratar como "Restaurante Bertolotti" (a placa diz Bertolotti; a pasta tinha "Bertolottoi").
- **Capa (decisão do Diego):** "● RESTAURANTE BERTOLOTTI", "Reforma sem deixar / *de atender*", "Extrema · MG"; ícone de fonte de jardim em linha dourada; fundo é a foto da fonte, recorte 9:16, véu creme. Pílula "RESTAURANTE BERTOLOTTI".
- **Gancho (decisão do Diego):** "Restaurante lotado e banheiros em obra? A LABELLE resolve" na primeira cena (outdoor do restaurante na estrada).
- **Selo Tripadvisor Travellers' Choice 2026:** o Diego aprovou usar a foto do selo como cena de credibilidade ("Vencedor Travellers’ Choice 2026").
- **Material autorizado:** o Diego avisou que todo material de portfólio que ele manda é autorizado; não perguntar sobre direitos (ver memória feedback_portfolio_material_autorizado).
- **Vídeos do restaurante:** `DWhpz...` (49 s) sem texto na tela; `DcJFB...` (77 s) tem legendas queimadas no topo; tipo `vt` corta os 24% de cima e põe a faixa nítida sobre o fundo desfocado. `Dbos...` (influenciadora) não foi usado (legendas e rosto de terceiro por toda a tela).
- **Fotos do módulo:** o celular carimbou data e hora no canto (14/04/2026). Cortar os 7% de baixo de cada foto (`fundos/mod_*.jpg`) para a data não aparecer.
- **Transição:** galho de buganvília (flores magenta, folhas) cruza a tela na troca ficha→corpo e antes do cartão (`GAL`, `fio` em `completo.py`).
- **Música:** "I Love You So (Instrumental Version)" de Mr. Steve, The Music Man (pasta `MUSICAS PARA USAR\ESTILOS INSTITUCIONAL`), nível constante desde o início; volume final 1,0, pico -2,0 dB.
- **Interior:** 1 cena do interior LA BELLE (pasta de materiais): "Qualidade *LABELLE*, até na reforma".
- **Estrutura:** outdoor, selo, jardim, salão cheio, módulo chega (caminhão), equipe leva, equipe posiciona, módulo pronto ("Pronto para atender"), restaurante não parou, interior LA BELLE, cartão final LA BELLE (WhatsApp (11) 97695-6565).
- **Pendências:** não há foto da reforma dos banheiros nem do módulo em uso; áudio não ouvido (não bloqueou a aprovação).


## 17. MÔNACO · Adzep Experience, track day (v1, APROVADO em 23/10/2026)
Evento de marca em autódromo (patrocinadores bs2, Kwai, Sunprime, Pirelli, Adzep), com carros, coquetelaria e DJ. A Mônaco aparece em um clipe (`23.19.11`, 474x850, o `23.19.43` é idêntico): trailer com escada dobrável e porta aberta ao lado de um inflável da Adzep. Identidade Mônaco (marinho, dourado, Cinzel), sem data e sem local na capa (local do autódromo não confirmado). Scripts em `scripts/adzep/` (base do Mônaco Festa na Roça).
- **Conceito aprovado:** "Pit stop de luxo" (a parada na pista também precisa ser de alto nível). Gancho da primeira cena: "PIT STOP DE LUXO, NO MEIO DA PISTA".
- **Capa:** selo com a foto-logo do evento (`logo.jpeg` em retângulo arredondado, a logo está sobre foto e não dá para isolar), "PIT STOP / DE LUXO" em Cinzel, "● ADZEP EXPERIENCE · TRACK DAY", faixa quadriculada que entra deslizando; fundo em vídeo (reel de carros, ss 8 s) com desfoque 4 px e véu marinho. Pílula "ADZEP EXPERIENCE".
- **Transição:** bandeira quadriculada preta e branca ondulada cruza a tela (`build_garland` virou faixa quadriculada) na troca ficha→corpo e antes do cartão.
- **Música:** "Success Story" (Lukas Got Lucky, ESTILOS INSTITUCIONAL) com `MUS_SS = 14.5`: a ficha toca o trecho calmo e a batida forte entra em 23,5 s da faixa, no corte para o corpo; volume 0,62 e pico -0,9 dB. A alternativa era Lasers And Stuff.
- **Lição de tempos:** o filme do evento (102 s) NÃO bate com a leitura dos mosaicos por fatia; gerar mapa de tempo com um quadro a cada 2 s e rótulo antes de fixar cortes (paddock aéreo ~82 s, carro branco aéreo ~66 s, BMW amarelo ~94 s).
- **Piscadas brancas:** o reel de carros (`DeebYr3xDGD`) tem piscadas brancas rítmicas (~8,2, 9,5, 10,2 s); escolher janela sem piscada (usado 10,4 a 12,8 s), senão aparece um quadro claro no meio do vídeo.
- **Clipes estreitos:** o fundo desfocado do tipo `vs` para 474x850 precisa de `scale=1080:-2,crop=1080:1920` (a largura de `scale=-2:1920` fica 1070).
- **Pendências:** áudio não ouvido (música dos reels e narração não usados); local do autódromo e papel da Adzep (organizadora ou contratante).


- **Ajuste 26/10/2026 (v2, APROVADO):** nome da pista na capa ('CIRCUITO PANAMERICANO · ELIAS FAUSTO · SP', abaixo das bandeiras quadriculadas) e legenda 'AUTÓDROMO DA PIRELLI' no prédio da Pirelli (clipe `DehHhJORDkT`, ss 80,7 s, 1,5 s a 0,6x). Cuidado: o script herda strings de outros eventos (ex.: Vargem Grande do Sul/Jacareí do Festa Junina); conferir ao copiar.
## 18. LA BELLE · Inauguração de empreendimento, Porte Engenharia (v3, APROVADO em 23/10/2026)
Evento de inauguração do empreendimento da Porte (placa "Metria 624") à noite, em laje de obra decorada. Só cenas do evento (mesa, buffet, convidados), sem o apresentador. Identidade LA BELLE branco e dourado (seção 11), sem data. Scripts em `scripts/metria624/` (base do Bertolotti).
- **Capa (v2, pedido do Diego):** a logo da Porte (arquivo do cliente `logo_porte_original.png`, 129x62, colocado SEM ALTERAÇÃO sobre um card branco arredondado, `logo_porte_badge.png`) no lugar do desenho do prédio, "Porte / *Engenharia*", "● INAUGURAÇÃO DE EMPREENDIMENTO", "São Paulo · SP"; pílula "PORTE ENGENHARIA". NÃO mostrar o nome do empreendimento na capa. Fundo: still desfocado da fachada à noite. Ficha mais curta: TCUT 7,6 / TTR 5,4 (era 9,0 / 6,8). Evitar ícone desenhado de prédio (o Diego achou ridículo).
- **Logo do cliente: nunca recortar, limpar ou redesenhar.** Na v2 recortei a logo por limiar de cor e saíram linhas pretas extras; o Diego mandou o arquivo limpo. Se o cliente mandar o arquivo da logo, usar como está (só escalar e pôr num card).
- **Nome da empresa:** "Porte Engenharia" (o Diego trocou "Construtora" por "Engenharia"); a logo da Porte no vídeo diz "engenharia e urbanismo".
- **Legibilidade dos textos (lição):** legenda só em cena de 3,5 s ou mais; entra em 0,3 s e sai 0,1 s antes do fim, fade de 0,8 s; fonte 58 px; dissolução entre cenas 0,5 s. Cena curta (menos de 3 s) fica sem texto. Câmera lenta 0,6 a 0,8 nos takes curtos.
- **Transição:** feixe de luz âmbar em 2,2 e 2,0 s, bem suave (faixa 0,24 + núcleo 0,45). Versões rápidas e fortes deixaram o vídeo tonto e lavaram um quadro.
- **Mapa do `DcPZ` (47 s):** USAR 1 a 3 (fachada com placa), 11 a 12,4 (convidados), 13 a 16,9 (fachada azul), 17 a 19 (totem), 27 a 29 (telão), 29 a 30,6 e 31 a 32,2 (buffet). NÃO USAR: 4 a 9 e **a partir de 32,5** (o apresentador entra no fim da mesa de sucos), 21 a 41, 0 e 25 (flash), 46 (cartão AGP), 45 (preto). Piscadas brancas em 3,9, 12,5 a 12,8, 23,2 a 24,7, 30,7 a 30,8.
- **Produto (celular 474x850, tipo `vs`):** corredor de cortinas TOILET (`23.14.15 (1)` ~35 s), cabines com LED rosa e verde (`23.14.16 (1)` ~2 s), interior com lavabo (`23.14.15` ~4,6 s), painel de cubos Porte (`23.14.15 (1)` ~25 s).
- **Música:** "Toneloom - Violin" (MUSICAS PARA USAR\VIRAL), nível constante, pico -2,2 dB.
- **Pendências:** áudio não ouvido (não bloqueou a aprovação).


## 19. LA BELLE · Bastidores da chegada, escada (Porte Engenharia) (v1, APROVADO em 23/10/2026)
Vídeo de BASTIDORES: os banheiros LA BELLE levados até o evento pela escada, na mão. Complementa o vídeo da inauguração (pasta 10) e o do içamento (pasta 9: desceram por içamento, subiram pela escada). Identidade LA BELLE branco e dourado, sem data. Scripts em `scripts/escada/` (base do Metria 624).
- **Gancho antes da ficha (pedido do Diego):** o vídeo abre com 2,2 s da escada acelerada (3x), nítida, e só então vem a ficha (`HOOK = 2.2`, ficha 9,2 s no total, texto da ficha entra com atraso de HOOK; fundo da ficha é a própria escada desfocada).
- **Capa:** logo original da Porte (card branco), "Bastidores da / *chegada*", "● INAUGURAÇÃO DE EMPREENDIMENTO", "São Paulo · SP"; pílula "BASTIDORES · PORTE".
- **Aceleração:** o Diego achou 4x rápido demais: usar 2,3 a 3x no máximo (usado 2,8x na escada e 1,3x na laje).
- **Mapa do `23.14.16 (2)` (50 s):** 0 a 34 s subindo; 36 a 46 s laje do evento (cabines com LED a partir de ~40 s); depois de 46 s luz estourada e borrado.
- **Imagens da rua e do caminhão** (`23.13.30`, fotos do içamento) são da SAÍDA. O Diego decidiu usar como "a caminho do evento", e eu escrevi a legenda sem afirmar que chegam ou descarregam: "A equipe leva os módulos ao *evento*".
- **Transição:** degraus dourados que sobem (2 s), na troca ficha→corpo e antes do cartão; tipo `vs` (quadro menor sobre fundo desfocado) para todo o corpo (474x850).
- **Música:** "Happy" (Lukas Got Lucky, ESTILOS INSTITUCIONAL): entrada calma até 15 s e virada forte nesse ponto; `MUS_SS = 15 - TCUT` faz a virada cair no corte da ficha para o corpo. Nível constante e alto: baixar 2,5 dB no fim (pico saiu em 0,0 dB antes e ficou em -1,5 dB depois).
- **Pendências:** áudio não ouvido (não bloqueou a aprovação).


- **v2 (APROVADO em 26/10/2026, 41,75 s):** entraram as cenas de carregar os módulos escada acima (24/10): calçada, final do terraço entrando pela porta (`17.19.03`, 24,5 s), `17.18.53`, `17.19.03 (1)`, dois trechos de `17.19.02` a 3x (10 s e 104 s, 9 s cada), laje, foto `17.18.51` (2 s), LED, interior. Rostos da equipe liberados pelo Diego. Cortados: porta de vidro, escada vazia (ficou só a laje) e cabines de lado. Legenda 'Sem elevador, a pé' na primeira cena de carregar. Pico de áudio 0,0 dB (V1 era -1,5): ouvir antes de publicar.
## 20. MÔNACO · Inauguração Coopama, Careaçu MG (v2, APROVADO em 23/10/2026)
Inauguração de uma unidade com silos da Coopama (cooperativa de Machado MG) em Careaçu MG; evento do agro. A marca é Mônaco (o trailer tem o logo na traseira; o Diego não disse e eu conferi no material). Identidade Mônaco (marinho, dourado, Cinzel), sem data na capa. Scripts em `scripts/coopama/` (base do Adzep).
- **Logo do cliente:** `logo_coopama_original.png` (204x71) sem alteração, num card com a mesma cor do fundo da logo (cinza azulado), pois ela não vinha com fundo branco.
- **Capa:** "COOPAMA", "● EVENTO DE INAUGURAÇÃO", "UNIDADE EM CAREAÇU · MG"; fundo é o trailer com os silos ao fundo (still de `23.23.26` a 14 s); pílula "COOPAMA · CAREAÇU". Grafia: **Careaçu** (a placa diz assim).
- **Filme institucional (`DeaWtDjMZF2`, 170 s):** usar só takes SEM ninguém falando para a câmera. Para esconder a legenda automática e as tarjas de nome, cortar os **34% de baixo** (`crop=iw:ih*0.66:0:0`, tipo `ft`); com 24% a legenda ainda aparecia. Evitar o quadro com número ("48.000 m²" aparece a partir de 76 s; usar 72 a 74,4 s). **Não usar os números da Coopama** (decisão do Diego).
- **Takes usados do filme (v2):** aéreo dos silos (72 a 74,4 s, câmera lenta 0,7), placa sendo descoberta (140 a 144,8 s), auditório lotado visto de costas (55 a 56,8 s, 0,8x), abraço (124 a 125,2 s em 0,7: depois entra um homem falando com microfone), mesas do almoço (151 a 154,4 s), foto de grupo no palco (155 a 158 s). **Lição (Diego):** close de rosto de plateia sentada NÃO (v1 tinha 3 rostos em 44 a 46 e 89 a 92 s); trocados pelo auditório de costas e pelo telão verde da Coopama sob a tenda (`23.23.26 (2)`, tipo `lc`).
- **Clipes do trailer (paisagem 1024x576):** tipo `lr`: faixa nítida com recorte deslocado à direita (trailer à direita) e `eq=gamma=1.3` (clipe escuro, chuva); fundo desfocado com o mesmo deslocamento.
- **Transição:** faixa de piso modular verde (3 linhas de placas arredondadas) cruza a tela devagar (2,4 e 2,2 s). Dissolução 0,5 s; legendas só em cena de 3,5 s ou mais, fade 0,8 s.
- **Música:** "Just along for the Ride" (Sunfish Grove, ESTILOS INSTITUCIONAL): entrada calma até ~17 s e sobe em ~19 s; `MUS_SS = 19 - TCUT`; respiro de ~38 a 40 s. Não tinha sido usada antes; pico final -1,5 dB.
- **Pendências:** áudio não ouvido; clipes do trailer escuros e em baixa resolução (não bloquearam a aprovação).


## 21. MÔNACO · Gravação da novela Coração Acelerado (Rede Globo), centro de Goiânia GO (v1, APROVADO em 24/10/2026)
A Mônaco deu suporte à gravação da novela Coração Acelerado (Rede Globo) no centro de Goiânia. **Uso INTERNO** (o Diego manda a poucas pessoas; não é publicação): por isso a Globo e a logo dela podem aparecer. Se virar publicação, rever o uso da marca. Pasta só com **23 fotos e 1 áudio, SEM vídeo**, então sem som ambiente (decisão do Diego: só música). Identidade Mônaco (marinho, dourado, Cinzel), sem data. Scripts em `scripts/globo/` (base da Coopama).
- **Lição:** conferir se a pasta TEM vídeo antes de prometer som ambiente; o Diego achava que havia vídeos e pediu o ambiente; sem vídeo, nem tentar buscar som de banco sem autorização.
- **Capa:** logo da Globo (arquivo do cliente, `logo_globo_original.png`, 620x349) sem alteração num card de mesma cor do fundo da logo; "CORAÇÃO / ACELERADO", "● GRAVAÇÃO DA NOVELA · REDE GLOBO", "CENTRO DE GOIÂNIA · GO"; pílula "GLOBO · GOIÂNIA"; fundo: foto do trailer na praça desfocada.
- **Corpo só com fotos:** tipo novo `pc` = foto 3:4 em tela cheia com zoom lento (`scale=w=1460*(1+0.07*t/d):h=-2` e `crop=1080:1920`), mais curtas que 3,6 s sem legenda. 9 fotos do trailer de 2 cabines (padrão geométrico dourado, estrela da marca), com pessoas só ao fundo.
- **Transição:** faixa de luz de refletor diagonal, suave (2,4 e 2,2 s), a mesma do Metria 624 sem a cor do evento.
- **Música:** "All That Matters" (Janset, ESTILOS DA CAROL, 164 s): intro calma até ~10,5 s e batida forte depois; `MUS_SS = 10,5 - TCUT`; pico final -1,5 dB.
- **Pendências:** áudio não ouvido (não bloqueou a aprovação).


- **Ajuste 26/10/2026 (v2, APROVADO):** o trabalho foi a INFRA da gravação (não a gravação): capa 'INFRA DA GRAVAÇÃO DA NOVELA · REDE GLOBO', legendas 'A MÔNACO NA INFRA' e 'INFRA DA GRAVAÇÃO DE CORAÇÃO ACELERADO'. Vídeo: `MONACO_GLOBO_V2.mp4`.
## 22. MÔNACO · Encontro da ministra do Desenvolvimento Agrário com a Coopercampo, Pontal do Paranapanema (v3, APROVADO em 02/11/2026)
Reunião da ministra Fernanda Machiaveli com a Coopercampo (Cooperativa Camponesa do Pontal), região longe, na divisa com o MS. Marca **Mônaco** (o Diego confirmou: o trailer azul-petróleo com padrão geométrico e estrela dourada). Versão **NEUTRA** (capa neutra, decisão do Diego): sem bandeiras do MST, sem rostos, sem plateia, sem frases políticas, sem nome da ministra. Os áudios do Diego trazem opiniões políticas; nada disso entra no vídeo. Scripts em `scripts/pontal/` (base do Globo).
- **O produto quase não aparece:** só o trailer ao longe, sob a lona do palco (fotos `23.59.34` e `23.59.38 (2)`). O vídeo usa a foto `23.59.38 (2)` em dois recortes (`fundos/trailer_b.jpg` inteiro e `trailer_a.jpg` mais perto, 400x711 a partir de (280,270)). Se vierem mais fotos de perto do trailer, o vídeo melhora.
- **Cuidado de medição:** a captura de tela com cabeçalho de 48 px deslocou minhas coordenadas; conferir sempre o recorte antes de renderizar (o primeiro zoom pegou só o gramado). Recortes além do fim da foto saem pretos.
- **Capa:** card da Coopercampo (arquivo original, quadrado, cantos arredondados, `logo_coopercampo_original.png`), "PONTAL DO / PARANAPANEMA", "● ENCONTRO COM A COOPERCAMPO", "SÃO PAULO · SP" (o Pontal fica em SP; essa linha de estado foi minha), pílula "COOPERCAMPO · PONTAL"; fundo é o palco com cadeiras desfocado.
- **Corpo:** campo aberto e tendas (vídeo 16 a 21 s; o palco com bandeiras aparece só até ~14 s), palco com a tela da Coopercampo (fotos 38 e 39 (1)), trailer ao longe (zoom), trailer mais perto. Sem bandeiras (fotos 8, 9, 10, 17 a 21 e o vídeo até ~14 s ficam fora) e sem plateia.
- **Transição:** linha de horizonte dourada que sobe devagar (2,4 e 2,2 s).
- **Música:** "Rewards of Risk" (Experia, ESTILOS INSTITUCIONAL): intro baixa (~0,10), média até ~42 s e entrada forte em 42 s; `MUS_SS = 42 - TCUT`. Sem som ambiente (vídeo só com vento, -38 dB).
- **Pendências:** aprovação do Diego; áudio não ouvido; vídeo curto (28,5 s) por falta de material do produto.
- **v2 (APROVADO):** capa destaca a ministra: '● REUNIÃO COM A MINISTRA DO / DESENVOLVIMENTO / AGRÁRIO / E AGRICULTURA FAMILIAR', sem nome de pessoa; corpo com bastidores da montagem e fotos da plenária lotada (termo 'plenária', não 'palestra'). Vídeo: `MONACO_PONTAL_V2.mp4`.

- **v3 (APROVADO em 02/11/2026):** nome da ministra na capa. Pedido do cliente por áudio ("faltou o nome da ministra... tira a altura e coloca o nome"), invertendo a decisão anterior de não pôr nome. Capa: "● REUNIÃO COM A MINISTRA / FERNANDA MACHIAVELI / DESENVOLVIMENTO / AGRÁRIO / E AGRICULTURA FAMILIAR" (nome em Cinzel 50 branco; o "DO" foi tirado a pedido do Diego porque quebrava a leitura; o bloco DESENVOLVIMENTO/AGRÁRIO desceu ~80 px). Grafia **Machiaveli** (confirmada no LinkedIn da ministra). Legenda final trocada de "À ALTURA DE UMA MINISTRA" para "ESTRUTURA E CONFORTO NO CAMPO". A legenda "PLENÁRIA COM A MINISTRA" ficou sem o nome. Vídeo: `MONACO_PONTAL_V3.mp4` (38,6 s, pico -1,5 dB). Lição: legenda que cita a pessoa só entra se a pessoa aparece na cena; texto do trailer fala do produto.

## 23. MÔNACO · Transpetro, treinamento para a população em Diadema SP (V3, APROVADO em 02/11/2026)
Evento de rua de 2023 (material reencontrado): Transpetro treinou a população sobre dutos enterrados e a Mônaco levou o trailer. Marca **Mônaco** (o trailer foi para outro evento). Scripts em `scripts/transpetro/` (abertura.py, completo.py, fundos, assets/logo_transpetro_badge.png). Saída: `MONACO_TRANSPETRO_V3.mp4`, 33,7 s.
- **Regras do cliente:** nunca "comunidade" (a placa da Horta Comunitária aparece inteira, não escrever isso nas legendas); legenda 1 = "TREINAMENTO DA TRANSPETRO PARA A POPULAÇÃO"; local DIADEMA · SP na capa; o Diego pediu legenda sobre autoridades e políticos (a relevância do evento).
- **Capa:** logo Transpetro (fundo branco) em cartão branco de cantos arredondados, "● TREINAMENTO PARA A POPULAÇÃO", "SEGURANÇA NA RUA, / CONFORTO TAMBÉM" (2 linhas), "DIADEMA · SP"; fundo = quadro da placa desfocado (recorte 9:16 centrado em 39,5% da largura).
- **Legendas finais:** TREINAMENTO DA TRANSPETRO PARA A POPULAÇÃO · NOSSO TRAILER NO EVENTO DA TRANSPETRO · MÔNACO PRESENTE NO EVENTO · EVENTO COM AUTORIDADES E POLÍTICOS · CONFORTO PARA SEU EVENTO. Lição: a legenda deve descrever o que a imagem mostra ("SEGURANÇA NA RUA" sobre o trailer ficou sem sentido; "A MÔNACO NA RUA" também foi rejeitada).
- **Técnica:** arquivos 1920x1080 com rotação -90 (064131, 064341, 064821) saem verticais, tipo 'v'; os demais 'l'. Pílula "TRANSPETRO · DIADEMA". Música Success Story (Lukas Got Lucky), `MUS_SS = 24 - TCUT` (entrada forte estimada por análise, não ouvida). Sem narração, sem som ambiente.
