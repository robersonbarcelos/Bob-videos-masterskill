# PERFIL DE VÍDEO · CABANHA RANCHO TAURA

Aprovado em 28/10/2026 (projeto `projetos/2026-10-28_reprodutores-texel`). Não tem perfil no Master: este perfil existe **só para vídeo**.

## Cliente
- **Cabanha Rancho Taura**, Texel NC (preto), São Martinho da Serra - RS.
- Público: criadores de ovinos (RS, agro). Objetivo: **venda de reprodutores**.
- Contato no CTA: **(55) 9.9978-0953** (WhatsApp).
- Canais: Reels, Status e grupos de WhatsApp.
- Vocabulário aprovado: **PRETEADORES** ("imprimem a cor preta nos descendentes"), Texel NC, exame andrológico, 100% à campo, rusticidade e produção de carne.

## Marca (`marca/`)
- `logo.png` (original) · **`logo-recortada.png`** (sem o branco fora do oval: usar SEMPRE esta, com sombra).
- `cores.css`: verde #08672E · verde escuro #043A1A · verde claro #9FE3B8 · acento #1FAE55 · grafite #3A3A3A · prata #BDBEC0.
- Fontes: **Archivo** 900 (títulos) + **Montserrat Bold** espaçada (sobrancelhas e linhas pequenas).

## Estilo aprovado: "Editorial Leilão"
- **Sem caixa:** tipografia branca com sombra dupla (difusa + contorno), filete verde, vinheta e degradê escuro embaixo. Nunca texto branco chapado sem sombra.
- **Botões:** pílula branca, texto verde escuro, ponto/ícone verde, sombra suave (o anel fino só no CTA). Botão e número precisam ser discretos: o animal é o herói.
- **Número do reprodutor:** só tipografia (estilo C): "REPRODUTOR Nº" pequeno + número grande branco + filete verde, canto superior direito. Entra junto com "TEXEL NC" enquanto o animal anda. Medalhão e selo pesado foram **reprovados** por chamarem mais atenção que o animal.
- **Ficha "foto":** o vídeo congela no **aprumo**, com flash branco (som `camera_foto_flash_1`) e o fundo escurecido. Entra uma **polaroide** (borda creme, inclinada -2,5°, sombra) com o quadro congelado e, na faixa de baixo, "REPRODUTOR Nº", "TEXEL NC · 2025" e o número em verde escuro.
- **CTA:** o lote desfocado com fade verde (nunca verde chapado) + a logo recortada + o nome + a cidade + "ENTRE EM CONTATO" + a pílula do WhatsApp com o telefone.

## Regras de montagem (lições do 1º vídeo)
1. **Congelar no aprumo:** o animal imponente, de perfil, com as 4 patas bem assentadas. O take roda 3 s e para nesse quadro (não precisa ser o fim do take). O Diego escolhe os quadros; localizar no original por correspondência de imagem (SIFT) e congelar ali.
2. **Sem tratamento de imagem** em material do WhatsApp: sem zoom/empurrão, sem nitidez, sem ajuste de cor. Só ampliar uma vez (lanczos) para 1080x1920. O empurrão de câmera fez a imagem tremer e amolecer (reprovado).
3. Ordem: capa (lote) → lote com "100% À CAMPO" → reprodutores um a um → "POR QUE ESTES REPRODUTORES" (itens um por vez, som de sino) → CTA.
4. Capa no quadro 0: lote + logo + "CABANHA RANCHO TAURA / REPRODUTORES / TEXEL NC" + pílula "À VENDA" + "NASCIDOS EM 2025".
5. Sem narração. Sons do arsenal: `swoosh_08` nos cortes, `camera_foto_flash_1` no congelamento, `sino_acerto_ding` nos itens. Volume alvo -14 LUFS.

## Músicas aprovadas (as 2 versões aprovadas)
- **A · Deep Cuts (Philip Ayers, Epidemic):** 123 BPM; a música começa em 15,19 s para a batida (21,79 s) cair no 1º reprodutor.
- **B · Com a Tropilha Por Diante (Quarteto Coração de Potro):** 90,7 BPM, do início. Tom gaúcho/tradição.

## Como refazer (próximo lote)
`projetos/2026-10-28_reprodutores-texel/fonte/`:
- `camadas.html`: as camadas transparentes (capa, local, lt, número, título e itens, tint, CTA), renderizadas por Playwright com `omit_background`.
- `polaroides.py`: congela no tempo de cada animal e gera a polaroide.
- `montar.py`: monta os segmentos, junta, mixa as 2 músicas + efeitos e aplica o loudnorm.
- Trocar `ANIMAIS = [(número, segundo do aprumo), ...]`, os arquivos (o nome do arquivo é o número do animal) e os textos.
- `acabamento.html` / `quadros.py`: estudos de direção (D1 Vidro Campo, D2 Placa de Cabanha, D3 Editorial Leilão).

## Ajustes aprovados no lote 2 (28/10/2026)
- Animal sempre de CORPO INTEIRO dentro da polaroide (recorte 1080x1080 a partir de y=380): escolher o quadro por isso, não precisa ser o último.
- Tempo andando antes da foto: 4,5 s (ANDA em montar.py). Ficha = 4,5 + 1,9 s.
- Categoria do animal (PROV I / PROV II) abaixo do número e na faixa da polaroide quando vier no nome do arquivo.
- Script `fonte/camadas.py` renderiza as camadas no Chrome (Playwright).
