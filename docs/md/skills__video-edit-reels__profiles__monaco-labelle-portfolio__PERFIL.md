# Perfil de vídeo · MÔNACO e LA BELLE · vídeos de PORTFÓLIO (eventos, shows, feiras)
Aprovado em 2026-10-21 no vídeo **Leilão Myharas (Mônaco), V1 v4** (cliente aprovou a V1; a V2 ficou como alternativa).
Uso: vídeo curto que o dono manda para prospect que pergunta "vocês já fizeram evento como esse?".
Pasta do cliente: `C:\ARQUIVOS\JOBS E EMPREGOS\BANHEIROS MONACO\PORTFOLIO VIDEOS\<NN - Evento - MARCA>\` · Referências do cliente: `EXEMPLOS JA FEITOS` e `EVENTOS RECAP - EXEMPLOS`
Projeto de referência: `...\ok 03 - Leilão Myharas ...\ABERTURA-TESTE\` (abertura.py, completo.py, MONACO_LEILAO_V1_completo.mp4)
Dossiê da marca: `SKILLS/Master-social-design-system/clients/monaco-banheiros/` (ler posicionamento-portfolio.md antes).

## 0. Gates antes de começar
1. **Marca pelo PRODUTO, não pela duração.** Mônaco = trailer (não entra em casa). LA BELLE = cabine que entra em casa/ambiente (ex.: Bodas de Ouro, 2º andar). Uma marca nunca cita a outra.
2. **Data do evento:** nem sempre existe. Se faltar, perguntar (gate). Sem data, a linha de data sai.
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
- **Data do evento:** quando o cliente diz "é a data da conferência", buscar na web, usar e pedir confirmação (aqui: 06 a 09 OUT 2026).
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
- **Pendências:** data da FIERGS ainda da busca na web; áudio não ouvido; ambient do vídeo 0,16 só na cena de chegada.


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


## 13. LA BELLE · Festa na Roça, Fazenda Pura Fé (aprovado, v2)
Festa junina de inauguração da Fazenda Pura Fé (Igreja Pura Fé), Vargem Grande do Sul SP, 1º de agosto de 2026. Identidade LA BELLE branco e dourado (seção 11). Scripts em `scripts/labelle-festa-roca/`. Pastas esperadas: vídeos, fotos, folder, `LOGO IGREJA PURA FÉ.jfif`, filme oficial `Dbg_YdruqP8.mp4` e `MUSICA/` na pasta do evento.
- **Contexto vem do áudio do cliente** (transcrever com Groq Whisper `whisper-large-v3`, chave no `.env` da raiz): evento da igreja, não da LA BELLE. Confirmar o ano quando só o folder traz dia e mês.
- **Ficha:** logo da igreja em selo arredondado (recorte quadrado com cantos de 130 px), título "Festa na *Roça*" em Cormorant, eyebrow "● INAUGURAÇÃO DA FAZENDA PURA FÉ", cidade, data. Sem linha de rota (foco no evento). Fundo: foto do trator com bandeirinhas.
- **Folder do evento como cena, sem legenda:** o folder já traz data e local; legenda em cima cobria o texto dele.
- **Filme oficial do evento (aftermovie, terceiros):** usar só IMAGEM, sem áudio (música de artista); tipo de cena `lc` (recorte central 16:9 sobre fundo desfocado, sem clarear). Takes bons: aéreo 0 a 2,4 s (antes do motion), corte da fita ~27,6 s, casal dançando ~42 s, pista ~56 s, sorteio ~64 s. Pedir autorização se for usar em anúncio.
- **Vídeo de baixa resolução do produto:** tipo `vs` (quadro de 860 px sobre o próprio fundo desfocado).
- **Transição de assinatura:** duas fileiras de bandeirinhas (dourado, creme, verde, laranja, azul, vermelho) cruzam a tela na troca ficha→corpo e antes do cartão final (`SWEEPS` em `completo.py`).
- **Música:** instrumental junina licenciada escolhida pelo Diego (Passos de quadrilha, sanfona), nível constante, volume final 1,1 antes do limitador (pico -1,8 dB). Ambiente só 0,12 na primeira cena.
- **Posicionamento:** o dono da LA BELLE dizia que o módulo não é para festa de 1 dia; o Diego autorizou este vídeo (inauguração).
- **Cartão final LA BELLE:** inclui "ATENDEMOS TODO O BRASIL · DESDE 1994", vindo do flyer do cliente. "Desde 1994" vale para a empresa, os módulos são de 2026; pode ser trocado só por "Atendemos todo o Brasil".
- **Pendências:** nome da igreja não conferido na internet; áudio não ouvido; cortes do aftermovie escolhidos por quadros.
