# Perfil de vídeo · SERVITEC (Comercial e Locações)
Aprovado em 22/10/2026 no vídeo BA20CERT2 (plataforma articulada Dingli), versão final v2 Moving Up.
Referências de estilo: 2 vídeos da Fatih Vinç (MATERIAIS/21-10 - ba20cert2 paltaforma/exemplos): número herói atrás da máquina, ficha montada em camadas, rodapé de contato.
Pasta do cliente: C:\ARQUIVOS\JOBS E EMPREGOS\SERVITEC · Master: Master-social-design-system/clients/servitec (voz, proibições, paleta) ·
Projeto de referência (modelo para os próximos equipamentos): BOB-videos/projetos-motion/servitec-ba20cert2

## 1. Ideia geral
Motion de equipamento de locação feito do zero (sem filmagem): foto recortada da máquina + especificações que entram junto com a fala + aplicações + CTA de WhatsApp.
Tom de especialista confiável: navy e amarelo, sem cara de "joguinho". Duas versões por equipamento: narrada e só trilha.

## 2. Formato e cor
- 1080x1920, 30 fps, MP4. Todo texto dentro da área do feed 4:5 (y 285 a 1635).
- Paleta FV04: navy #0D2B5C, navy escuro #0D2240, amarelo #FFD100, off-white #F5F6F7, grafite #1E1E1E. Anton (títulos) + Montserrat Bold (texto).
- Logo oficial: assets/logo.png (do Servitec_Logo.pdf), grande e centralizada na abertura (480 px); no CTA centralizada no alto (420 px), em caixa branca, fora do número de fundo.

## 3. Estrutura (cenas ancoradas na narração)
1. Gancho 0-3,4 s: fundo claro, máquina sobe do pé da tela, número herói gigante em cinza atrás (ex. "20M"), nome do modelo entra letra a letra saindo do desfoque com o número em destaque amarelo, frase curta ("Altura sem andaime").
2. Nome + especificações: faixa navy diagonal sobe, máquina de lado desliza, selo "Disponível para locação", chip do tipo de máquina. 4 especificações com ícone em círculo amarelo: cada uma entra quando é falada e acende; a anterior apaga; no fim todas acesas. A FOTO DA MÁQUINA NÃO PULSA nas entradas (reprovado), só deriva lenta.
3. Aplicações: faixa navy cobre a tela, "IDEAL PARA" + 4 cartões que entram quando falados + 3 pilares (Segurança, Desempenho, Solução) com ~2,5 s de respiro para leitura.
4. CTA: "Disponível para locação" + "Alugue na Servitec" + WhatsApp (16) 2105-8109 em destaque amarelo com ícone verde original + site + "Sertãozinho e região".

## 4. Legenda / texto na tela
- Sem legenda queimada da fala: o texto na tela são os próprios dados (números grandes em Anton).
- Grafia: BA20CERT2 escrito completo; WhatsApp sempre (16) 2105-8109.

## 5. Ícones
- Freepik em vetor (API, icones/buscar_icones.py → escolha do Diego por #id → baixar.py). Pintados de uma cor só (amarelo ou navy) via máscara CSS; EXCEÇÃO: ícone do WhatsApp nas cores originais (verde), em círculo branco.

## 6. Som
- Efeitos REAIS do arsenal (BOB-videos/sons/arsenal), nunca sintetizados (reprovados como "fake/joguinho"): subida rise_cinematico_19 no gancho, swoosh_08 / swoosh_18 nas trocas de cena, swoosh_transicao_11 nos selos, swoosh_whoosh_3 / _2 baixinhos nas entradas, ui_digital_mouse_click no WhatsApp.
- Trilha aprovada: "Moving Up - Origo" (MUSICAS PARA USAR/ESTILOS INSTITUCIONAL), começando em 15,6 s da faixa para a virada cair na 1ª troca de cena. Licença Epidemic Sound (conferir assinatura ativa).
- Mix (video/som_v2.py): narrada = voz -16 LUFS + trilha 0,35 com ducking pela voz; só trilha = -14 LUFS; pico <= -2 dB.

## 7. Voz de narração
- ElevenLabs "Alex Pinhol - Brazilian Narrator, São Paulo" (xSg25W5Mu4ofKLjuHVJj), eleven_multilingual_v2, stability 0.55, similarity 0.8, style 0.15. Sotaque paulista, grave e confiante (VoiceStudio e vozes cariocas reprovados).
- Pronúncia: "andaime" escrito "andâime"; modelo "BA20CERT2" escrito "bê á vinte sérti dois" (CERT dito "sérti", nunca soletrado). Frase nova encaixada: gerar com previous_text/next_text e mesma voz.

## 8. Fluxo e arquivos
- Projeto modelo: projetos-motion/servitec-ba20cert2 (BRIEFING.md, COPY.md, quadros/, icones/, vozes/, video/index.html HyperFrames, video/som_v2.py).
- Render: python skills/video-motion-hf/scripts/hf.py render <video> --quality delivery.
- ARMADILHA: o render por captura de tela deixa 8 px pretos na borda direita. Corrigir sempre depois do render:
  ffmpeg -i video_sem_audio.mp4 -vf "crop=1072:1920:0:0,scale=1080:1920:flags=lanczos" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p fix.mp4
- Entrega final: C:\ARQUIVOS\JOBS E EMPREGOS\SERVITEC\MATERIAIS\<pasta do equipamento>\FINAL
