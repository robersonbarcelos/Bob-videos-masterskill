# Perfil de vídeo · SERVITEC (Comercial e Locações)
Aprovado em 22/10/2026 no vídeo BA20CERT2 (plataforma articulada Dingli), versão final v2 Moving Up. Confirmado em 23/10/2026 no vídeo S1008AC+.
Referências de estilo: 2 vídeos da Fatih Vinç (MATERIAIS/21-10 - ba20cert2 paltaforma/exemplos): número herói atrás da máquina, ficha montada em camadas, rodapé de contato.
Pasta do cliente: C:\ARQUIVOS\JOBS E EMPREGOS\SERVITEC · Master: Master-social-design-system/clients/servitec (voz, proibições, paleta) ·
**Fonte oficial deste perfil: BOB-videos/clientes/servitec/PERFIL.md** (cópias em skills/video-edit-reels/profiles/servitec e ~/.claude/skills/video-edit-reels/profiles/servitec; editar SEMPRE a de clientes/ e rodar sincronizar_perfis.py).
Pasta do cliente na central: clientes/servitec/ (marca/, vozes/, referencias/, projetos/).

## 1. Ideia geral
Motion de equipamento de locação feito do zero (sem filmagem): foto recortada da máquina + especificações que entram junto com a fala + aplicações + CTA de contato por telefone.
Tom de especialista confiável: navy e amarelo, sem cara de "joguinho". Duas versões por equipamento: narrada e só trilha.

## 2. Formato e cor
- 1080x1920, 30 fps, MP4. Todo texto dentro da área do feed 4:5 (y 285 a 1635).
- Paleta FV04: navy #0D2B5C, navy escuro #0D2240, amarelo #FFD100, off-white #F5F6F7, grafite #1E1E1E. Anton (títulos) + Montserrat Bold (texto).
- Logo oficial (do Servitec_Logo.pdf), grande e centralizada na abertura (480 px); no CTA centralizada no alto (420 px), em caixa branca, fora do número de fundo.

## 3. Estrutura (cenas ancoradas na narração)
1. Gancho: fundo claro, máquina entra (sobe do pé da tela ou abre a tesoura), número herói gigante em cinza atrás (ex. "20M", "10M"), nome do modelo letra a letra saindo do desfoque com o número em destaque amarelo, frase curta.
2. Diferencial da máquina (cena própria quando houver: ex. cota de medida da S1008AC+).
3. Especificações: faixa navy diagonal, máquina de lado, selo "Disponível para locação", chip. 4 itens com ícone em círculo amarelo: cada um entra quando é falado e acende; o anterior apaga; no fim todos acesos. A FOTO DA MÁQUINA NÃO PULSA nas entradas (reprovado), só deriva lenta.
4. Aplicações: faixa navy cobre a tela, "IDEAL PARA" + 4 cartões narrados + 3 pilares (Segurança, Desempenho, Solução) com ~2 s de respiro na fala para leitura.
5. CTA: "Disponível para locação" + "Alugue na Servitec" + "ENTRE EM CONTATO" (16) 2105-0450 em destaque amarelo com ícone de telefone navy (Freepik #5312415, marca/icones/cta_telefone.svg) + site + "Sertãozinho e região".

## 4. Texto na tela
- Sem legenda queimada da fala: o texto na tela são os dados (números grandes em Anton). Copy passa pelo copy-qa-sms (sem travessão).
- Telefone base da empresa (16) 2105-0450 (desde 23/10/2026). NÃO é WhatsApp: nunca citar WhatsApp nem usar ícone de WhatsApp; chamada "entre em contato". Narração termina em "Entre em contato com a Servitec." Ficha técnica conferida: altura máxima "em ambiente interno" quando for o caso; nada que a ficha não comprove.

## 5. Ícones
- Freepik em vetor (API: buscar → escolha do Diego por #id → baixar). Pintados de uma cor só (amarelo ou navy) via máscara CSS (sem exceções; o ícone do WhatsApp saiu do CTA).

## 6. Som
- Efeitos REAIS do arsenal (BOB-videos/sons/arsenal), nunca sintetizados (reprovados como "fake/joguinho"): rise_cinematico_19 no gancho, swoosh_08 / swoosh_18 nas trocas de cena, swoosh_transicao_11 nos selos, swoosh_whoosh_3 / _2 baixinhos nas entradas, ui_digital_mouse_click no telefone.
- Trilha: "Moving Up - Origo" (MUSICAS PARA USAR/ESTILOS INSTITUCIONAL) a partir de 15,6 s da faixa. Licença Epidemic Sound (conferir assinatura).
- Mix (video/som.py): narrada = voz -16 LUFS + trilha 0,35 com ducking; só trilha = -14 LUFS alvo; pico <= -2 dB.

## 7. Voz de narração
- ElevenLabs "Alex Pinhol - Brazilian Narrator, São Paulo" (xSg25W5Mu4ofKLjuHVJj), **eleven_v4** (padrão desde 13/12/2026, 3 variações aprovadas em `testes-voz/2026-12-13_v4/`): stability 0.45, similarity 0.80, style 0.20, seed 7, tags de emoção por frase e pausas por tag (receita do GV da bob-videos). Texto inteiro numa chamada; gerar 2 takes e escolher. Antigo: v2 stab 0.55/sim 0.8/style 0.15.
- Pronúncias: "andâime"; "BA20CERT2" = "bê á vinte sérti dois"; "S1008AC+" = "ésse mil e oito á cê mais". Pausa extra só em silêncio natural (medir antes de cortar).

## 8. Fluxo e arquivos
- Novo equipamento: copiar o último projeto em clientes/servitec/projetos/AAAA-MM-DD_<modelo>/, trocar fotos/ficha/copy. Fotos com fundo branco: marca/recortar_fundo_branco.py. Logo, fontes, ícones e cores: marca/. Voz: vozes/VOZ.md.
- Estrutura do projeto: fonte/ (index.html + som.py + audio/ de trabalho) · assets/ · audio/ (narração aprovada) · entregas/ (finais) · _intermediarios/ (testes de voz, quadros, renders) · BRIEFING.md · COPY.md · ENTREGA.md.
- Fechamento: python skills/bob-videos/fechar_projeto.py <pasta do projeto> (move finais para entregas/, intermediários para _intermediarios/, grava ENTREGA.md).
- 3 quadros parados aprovados antes de animar. Render: python skills/video-motion-hf/scripts/hf.py render <video> --quality delivery.
- ARMADILHA: o render deixa 8 px pretos na borda direita. Corrigir sempre:
  ffmpeg -i video_raw.mp4 -vf "crop=1072:1920:0:0,scale=1080:1920:flags=lanczos" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p video_sem_audio.mp4
- QA: look.py (G2/G3) + continuidade.py >= 0,75.
- Entrega: entregas/ do projeto (versão oficial). Cópia para o cliente em C:\ARQUIVOS\JOBS E EMPREGOS\SERVITEC\MATERIAIS\<pasta>\FINAL só se o Diego pedir.

## 9. Equipamentos já feitos
- BA20CERT2 (articulada 20 m) · 22/10/2026 · clientes/servitec/projetos/2026-10-22_ba20cert2 · finais em MATERIAIS/21-10 - ba20cert2 paltaforma/FINAL
- S1008AC+ (tesoura 10 m) · 23/10/2026 · clientes/servitec/projetos/2026-10-23_s1008ac · finais em MATERIAIS/23-10 - s1008ac plataforma/FINAL (gancho da tesoura abrindo com clip-path; cena de cota de medida em SVG)

## Recortes e visual de comparativo (aprovado 23/10/2026, comparativo articulada x tesoura)
- **Recorte de máquina:** nunca usar foto pequena (a S1008AC+ antiga de 509 px tinha halo branco). Fonte certa = folhas do catálogo Dingli em alta (`C:\ARQUIVOS\JOBS E EMPREGOS\SERVITEC\MATERIAIS\07-10 - PALTAFORMAS ALUGUEL\` e `BASES\`, JPG CMYK ~2600x3600). Recortar com `skills/bob-videos/ferramentas/recortar_catalogo.py`: tira o branco dos vãos da tesoura e de trás do guarda-corpo, limpa o desenho cinza do catálogo entre os tubos e descontamina a borda. Conferir sempre com zoom sobre fundo escuro E sobre o fundo real antes de animar. Se não ficar limpo, a máquina vai num card branco.
- **Recortes prontos:** `marca/maquinas/` (tesoura S0807AC+, tesoura S1008AC+, articulada BA20CERT2 erguida e lateral).
- **Fundo com qualidade:** galpão real (Freepik #423420568, `marca/fundo_galpao_freepik_423420568.jpg`) desfocado (blur 5 px, brilho .62) sob véu navy mais escuro no topo e embaixo, zoom lento. Nada de fundo navy chapado com grade só.
- **Faixas amarelas:** sempre com fade nas pontas (gradiente transparente → amarelo → transparente) e brilho leve; faixa de ponta seca não entra.
- **Setas animadas:** escondidas (opacity 0) até começarem a desenhar (linha de comprimento zero com ponta redonda vira ponto amarelo parado). Seta nunca por cima da máquina: passa acima do cesto.
- **Título do comparativo:** "PLATAFORMA ARTICULADA OU TESOURA?" (com a palavra PLATAFORMA, na tela e na fala).
- **Voz regravada:** para reaproveitar a animação, `skills/bob-videos/ferramentas/reencaixar_voz.py` casa palavra a palavra a voz antiga com a nova e gera o mapa de tempo (ver `projetos/2026-10-23_comparativo/fonte-scripts/aplica_v2.py`).

## Campanha de impacto (Black Friday, aprovada 11/11/2026: montagem B "tipografia bruta")
- Projeto modelo: `projetos/2026-11-11_black-friday/fonte-b` (HyperFrames) + `fonte-som.py` (mix). Formato 9:16, 15 s, sem narração.
- **Copy:** alternar exclamação e informação, sem repetir as expressões ("ESTÁ CHEGANDO!" → BLACK FRIDAY + logo + card da data → "FALTA / POUCO!" → "PROMOÇÕES / IMPERDÍVEIS!" → selo 10X → AGUARDE + logo). Campanha de expectativa termina em AGUARDE, sem telefone.
- **Trilha:** gerada no ElevenLabs Music no clima das referências (B1 trailer: braams, relógio, impactos). Faixas prontas do acervo foram reprovadas para esta campanha.
- **Sincronia:** toda entrada de texto cai num golpe medido da trilha (librosa onsets/beats). Cada entrada, passagem e impacto tem efeito real do arsenal (golpe seco, swoosh, glitch, metal, caixa registradora, boom).
- **Tempo de tela mínimo:** frase de 2 palavras >= 1,3 s parada; card da data >= 2 s; nada de troca a cada 0,5 s.
- **Tipografia:** Anton limpa (NUNCA granulado/textura de desgaste: reprovado), branco-osso e amarelo Servitec com brilho; frases empilhadas em linhas separadas e centralizadas, entrelinha >= 1,08 (1,25 quando houver acento/Ç).
- **Logo:** placa branca com aro navy + filete amarelo + sombra (sem adesivo chapado), 440 px no topo; na cena principal a logo substitui a faixa "SERVITEC", sem logo duplicada no topo.
- **Data:** card próprio amarelo, "23 A 27" grande em navy + tarja "DE NOVEMBRO".
- **Selo 10X:** usar `marca/selo_10x_metalico.png` (selo do Diego recortado, aprovado 11/11/2026) como imagem, com brilho mascarado pelo próprio PNG. Recorte de selo sobre card claro: medir a borda do metal pela saturação (sombra do card é cinza quente), octógono simétrico; mostrar a prova dos 4 cantos antes de aplicar.
- **Efeitos de câmera/passagem:** `marca/fx_impacto.js` (tremida no impacto, zoom com desfoque, empurrão com rastro, faixa de luz, glitch RGB, flash branco cheio).
- Montagem A "loja no escuro" também aprovada (v4): takes reais com foco de luz (camada de escuridão nunca menor que a tela: escala mínima .4, senão vira quadrado preto), mesma regra de logo abaixo de BLACK FRIDAY + card da data.
- **Versão telão de LED (aprovada 12/11/2026):** 1920x1080, 30 s, MUDO (sem faixa de áudio). Mesma lógica da peça, o dobro do tempo de leitura, entradas com mais movimento (escala + desfoque + tremida forte) porque não há batida. Layout horizontal: título de um lado e cards do outro. Fechamento com blocos empilhados no acabamento do card da data: telefone (amarelo, Anton grande numa linha) e endereço (navy com borda amarela), ícones da marca (nunca emoji), sem linha de rodapé. Modelo em `projetos/2026-11-11_black-friday/fonte-telao`.
- **Evento com fornecedores (aprovado 18/11/2026, expo na Black Friday):** modelo em `projetos/2026-11-18_expo-fornecedores`. Abre com anúncio (logo Servitec grande, BLACK FRIDAY, tarja do evento) e as logos dos participantes batendo uma a uma, todas do MESMO tamanho; a grade fica ~6 s na tela durante a 1ª frase; faixa fixa de logos pequenas e iguais nas cenas de imagem (garante igualdade mesmo sem imagem de todas as marcas). Só aparecem marcas da lista do evento. Narração com a voz aprovada (nomes das marcas não são falados). Selo 10X do Diego com asterisco branco ao lado do X + nota "*Parcela mínima de R$ 20,00" só na cena do selo (não no fechamento). Trilha ElevenLabs sem "relógio" (cansou), no estilo épico/triunfal, atrasada para os downbeats caírem no selo e no fechamento.

- **Telão das ofertas (26/11/2026):** mesmo padrão do telão, 1920x1080, 38 s, mudo, **classe B · Alta** (hf render crf 12 como intermediário, encode final H.264 crf 17 preset slow, BT.709, sem faixa de áudio; PSNR 47 dB contra o intermediário). Câmera com zoom 1,1: manter as peças dentro de x 150 a 1770 e y 80 a 1000 do desenho, senão o logo e as placas colam na borda do telão. Modelo em `projetos/2026-11-24_ofertas-black-friday/fonte-telao`.
