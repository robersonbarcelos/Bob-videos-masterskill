# Venda direta (veículos) · Strada Adventure 2021/2022
Cliente: venda direta (sem loja). WhatsApp (16) 99712-4896. Base de estilo: kit Moto Fácil, com outra paleta.
- Paleta Adventure: grafite #14181C, laranja queimado #E8731A, areia #EDE3D1. Fontes Anton + Montserrat.
- Formato vertical 1080x1920, ~50 s. Capa parada 2,4 s (tempo de ler tudo), gancho, 15 takes, preço, fecho com WhatsApp e cursor.
- Legendas de item no rodapé (y ~1440), para não cobrir o veículo. Só afirmar estado que o cliente confirmou (Ótimo estado, Flex). Legenda descreve a peça, sem prometer condição.
- Capota se chama "capota marítima". Não usar parte de baixo (terra/ferrugem). Placa visível por decisão do cliente.
- Música: lenta (86 BPM) cortes de 4 batidas; rápida (~135 BPM) cortes de 6 batidas. A parte forte da faixa cai no fim do gancho (campo "queda").
- Take de câmbio: manopla em close precisa de trecho em que ela aparece inteira (vídeo base 085444, 23,8 s).
- Como rodar (kit/): `python overlay_build.py <batida> <projeto.json>` → `hf.py render overlay --format webm` → `python montar.py <nome> <overlay.webm> <projeto.json>`. O projeto.json guarda textos, takes, gancho_beats, fim_beats, capa_fim, música e queda.
- Final aprovado: projetos/2026-11-03_strada-adventure/entregas/STRADA_ADVENTURE_2021_2022.mp4
