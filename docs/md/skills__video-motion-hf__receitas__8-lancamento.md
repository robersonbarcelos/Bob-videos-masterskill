# Receita 8 · Vídeo de LANÇAMENTO de site ou produto (15 a 25 s)

Criada em 22/10/2026 a partir do /brag (latent-spaces/brag, MIT), adaptada à central. Rota **I** do orquestrador `bob-videos`.
**Quando:** lançar ou divulgar uma landing page, site, app, ferramenta ou produto (clientes da BOB-LANDING-PAGES, ferramentas da Intus,
página nova de cliente). Curto, com música, efeitos e o texto do post. Usa o produto REAL como material.

## 1. Inspecionar (antes de planejar)
- **Site:** abrir no navegador, capturar a página inteira e cada seção (desktop 1440 e celular 390), a cor, as fontes, o logo,
  os textos reais (título, promessa, CTA), imagens e vídeos da própria página, e as interações (botões, menus, animações).
  Se a LP é nossa: pegar os arquivos do projeto em `BOB-LANDING-PAGES/projetos/<lp>` (melhor que print).
- **Produto/app:** telas reais, o fluxo principal funcionando (clicar, digitar, resultado aparecendo).
- Anotar: o que faz · para quem · como conseguir (link/CTA) · a frase mais forte da própria página.

## 2. Planejar (`PLANO-LANCAMENTO.md`, aprovar antes de construir)
Ângulo · gancho · 2 a 3 destaques · fechamento · **tom** · identidade visual · roteiro cena a cena com durações que somam o alvo.
**Forma inicial:** Gancho (2-3 s) → Revelação (2-4 s) → 2 a 3 destaques → Fechamento/CTA (2-4 s). Ponto de partida, não molde.

## 3. Leis criativas
- **Curto:** 15 a 25 s; ideal 18 a 22 s.
- **Claro para um estranho:** depois de ver uma vez, a pessoa sabe o que é, para quem é e como conseguir. Começar por isso, não por como foi feito.
- **O gancho é tudo:** os 2 primeiros segundos decidem. Planejar primeiro (gate G4).
- **Mostrar a coisa:** reaproveitar a interface, os componentes, os textos, imagens e animações reais. Recriar só o que não dá para reaproveitar.
  O app funcionando vale mais que a página descrevendo. Pequeno texto ilustrativo de uso é ok ("Exportado"); número, depoimento ou promessa inventada não.
- **Específico:** usar a copy e as promessas do próprio projeto; proibido linguagem genérica ("otimize seu fluxo").
- **Legível:** texto que é para ler fica inteiro e parado **cerca de 0,3 s por palavra**, contados a partir de quando a linha inteira está na tela. O ritmo vem do movimento e dos cortes, não de tirar o texto cedo.
- **Vivo:** coisas aparecendo uma a uma, cliques simulados, deslizar, digitar. Nada de slide parado. (Arsenal ONE TAKE: a página vira a próxima cena.)
- **Humor só se vier do próprio projeto.**
- **Todo quadro postável:** qualquer quadro congelado tem que valer a pena.

## 4. Tons (escolher no plano; direção livre do usuário ajusta)
| Tom | Sensação | Ritmo / transições |
|---|---|---|
| `padrao` | direto, leve, limpo | 4-5 cenas; transições suaves |
| `polido` | sério, elegante, contido | 3-4 cenas, pausas longas; fades suaves (0,6-0,8 s) |
| `parodia-startup` | lançamento de startup levado a sério, sem rir | 4-5 cenas, uma promessa cada; cortes secos |
| `caotico` | RÁPIDO, ALTO, CAIXA ALTA | 6-8 cenas, algumas abaixo de 2 s; flash e zoom |
| `seco` | calmo, nada é piada | 3-4 cenas, muito espaço vazio; fades lentos |
| `cinematografico` | escala de trailer, promessa épica | 4-5 cenas, tipografia grande; cortinas dramáticas |
| `app-store` | cards de recurso limpos | 4-6 cenas; deslizes suaves |
Detalhe de cada tom (voz, tipografia, gancho, destaque, fechamento): `biblioteca-motion/referencia-brag/tones.md`.

## 5. Som
- Música **licenciada ou gerada** (nunca o pacote "Músicas sem direitos" nem as faixas do /brag).
- **Batidas:** `python skills/video-motion-hf/scripts/batidas.py <musica> --output-json beats.json --output-md beats.md`
  (andamento, cada batida, pontos fortes e candidatos a revelação nos 25 s iniciais). Gancho, revelação e CTA caem em **pontos fortes**; itens de lista em batidas comuns.
- Efeitos: `sons/cc0-kenney/` (CC0): cliques de interface na UI, teclas sorteadas na digitação, impacto na revelação. Mesmo "espaço" da música, abaixo dela.
- Conferir com `verificar_som.py`; gate da música entrega 2 mixes.

## 6. Construir, conferir, renderizar (HyperFrames, receita 4)
- Projeto em `projetos-motion/<cliente>-lancamento/`. Cada quadro = função do tempo; esperar fontes e imagens.
- Antes do render: quadros de **todas as cenas e do meio das transições**. Corrigir texto vazando, colisão e baixo contraste.
- **Nunca dissolve simples entre dois layouts cheios** (vira dupla exposição suja): o antigo sai, depois o novo entra, ou passa pelo fundo.
- Gates: `hf.py check`, `continuidade.py` ≥ 0,75, `look.py`, legibilidade (0,3 s/palavra).

## 7. Entregar
- **Capa:** o melhor quadro PARADO (texto inteiro, fora de transição) vira `capa.jpg` e é **gravado como quadro 0** do MP4 (substituir o quadro, não acrescentar, para não mexer na duração e no sincronismo). Assim toda plataforma mostra essa miniatura.
- **Texto do post:** 1 a 3 frases, postável como está, específico, no tom (`caption-writer-sms` + `copy-qa-sms`). Proibido "estou animado em compartilhar".
- Dizer onde estão o vídeo e o texto, uma frase sobre o ângulo criativo, e oferecer refazer uma cena ou testar outro tom.
