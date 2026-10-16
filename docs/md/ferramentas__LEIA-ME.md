# Ferramentas da central de vídeo

## separacao-objetos/ · recorte de QUALQUER objeto com SAM 2 (GPU)
Base: object-separation do Barty-Bart/motion-graphics (MIT), adaptado para Windows.
- **Para quê:** texto, card ou efeito ATRÁS de um objeto (produto, trailer, tenda, mão, carro, prédio). O recorte da HyperFrames (receita 1 da video-motion-hf) só reconhece pessoa e roda na CPU.
- **Velocidade medida:** 0,45 s/quadro na RTX 2060 (modelo sam2.1-hiera-base-plus). 2,5 s de vídeo = ~34 s.
- **Ambiente isolado:** `.venv` desta pasta (PyTorch 2.11 + CUDA 12.8, transformers, torchvision, opencv). Apagar a pasta `.venv` remove tudo.
- **Uso** (rodar com `.venv/Scripts/python`):
  1. `separar.py grade <video> <quadro> grade.jpg` → olhar a grade e escolher pontos
  2. `separar.py mascara <video> <ini> <fim> "x,y,1;x,y,1;x,y,0" mascaras` (1 = objeto, 0 = não é o objeto: céu, chão, pessoa ao lado)
  3. `separar.py verde <video> <ini> <fim> mascaras prova.mp4` → mostrar a prova ao usuário ANTES de compor
  4. Compor: desenhar o texto no quadro e colar por cima os pixels da máscara (exemplo completo em `teste-monaco/`)
- **Regras:** começar por ~20 quadros; vídeo com fps constante; objeto precisa aparecer no quadro inicial; se a máscara "vazar", adicionar ponto 0 no que vazou.
- **Teste aprovado de referência:** `teste-monaco/texto_atras_da_tenda.mp4` (MÔNACO no céu atrás da tenda, câmera em movimento).

## comparador/ · antes e depois para aprovação
Base: compare.html do Barty-Bart (MIT), traduzido.
- `python gerar.py <antes.mp4> <depois.mp4> <pasta> ["rótulo antes"] ["rótulo depois"] --titulo "..." --sub "..." --marcas '[[ini,fim,"nome","descrição"],...]'`
- `python servir.py <pasta> 8766` → `http://localhost:8766/comparar.html` (servidor com suporte a avançar no vídeo; o `http.server` comum NÃO serve, o vídeo trava em 0:00).
- Modos: lado a lado, empilhado, cortina (arrasta para comparar). Marcas na linha do tempo levam a cada animação.
- Uso: revisão interna e aprovação com cliente (compartilhar tela ou publicar como página).
