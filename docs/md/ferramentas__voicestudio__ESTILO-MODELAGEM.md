# Modelagem de narração no VoiceStudio (aprovada em 16/10/2026, teste BNB)

## Regra principal: o texto inteiro numa chamada só
Nunca gerar frase por frase nem cortar e colar silêncio: troca a voz entre frases e deixa emendas (testado e reprovado).
O respiro vem da **pontuação do texto** e da velocidade, e a voz faz as pausas sozinha.

## Como escrever o texto para a voz (não é o texto da tela)
1. Gancho numa frase curta, com ponto final.
2. **Linha em branco** entre blocos: dá a pausa maior (antes da virada, depois do gancho).
3. **Lista: cada item vira frase com ponto final** ("Fotos que não convidam. Check-in que exige combinar chave."), nunca vírgula.
4. Conectivo de virada começando frase nova ("Mas o hóspede nota todos eles. E a avaliação reflete.").
5. Números por extenso quando houver risco de leitura errada ("a quinta", não "a 5ª").
6. Termos em inglês: conferir no Whisper ("check-in" às vezes sai "check em"; se sair, escrever "chéquin").

## Parâmetros
- `speed` **0.92** (narração calma de marca); 1.0 para Reels mais rápido.
- `seed` 7 · `language` **pt** (não usar o descritor "portuguese accent": puxa para Portugal).
- Voz salva = **perfil** (`profile_id`); referência de 3 a 10 s com o texto exato dela.

## Conferência obrigatória antes de entregar
`faster-whisper small` com `condition_on_previous_text=False`: o texto tem que sair inteiro, sem frase repetida ou faltando.

## Atalho
`python ferramentas/voicestudio/narrar.py <texto.txt> <saida.wav> --voz "BNB Voz 1"` (vozes salvas em `vozes.json`; modo **receita** = padrão, reproduz a voz aprovada exatamente; `--modo perfil` = clona a referência salva no VoiceStudio) (motor em http://localhost:3900).
O `narrar.py` liga o motor sozinho se ele estiver desligado (não precisa abrir o aplicativo). Manualmente:
`cd %APPDATA%\VoiceStudio\runtime\project && .venv\Scripts\python.exe backend\main.py`

## Voz CLONADA (pessoa real autorizada) · aprovado em 16/10/2026 com a Glauce
O clone copia o ritmo da referência: se a pessoa fala rápido, ele atropela a pontuação. Por isso:
1. **Referência com pausa dentro:** 6 a 9 s com DUAS frases e uma pausa natural de 0,5 a 0,7 s entre elas (achar com
   `analisar_voz.py` ou procurando janelas com pausa). Texto da referência exato (corrigir erros do Whisper).
2. **Gerar um bloco (parágrafo) por vez** e juntar com respiro de 0,7 a 0,8 s. Não muda a voz (o clone fica preso na referência)
   e não há corte dentro da fala. O `narrar.py` faz isso sozinho para vozes com `"modo": "perfil"`.
3. `speed` **0.88** e `num_step` **48** (mais passos = dicção mais limpa).
4. Texto modelado como na regra principal (lista com ponto final, linha em branco entre blocos).

## Entrega
Formato padrão: **MP3** (`saida.mp3`): abre em qualquer celular e vai pelo WhatsApp. `.ogg` = mensagem de voz do WhatsApp;
`.wav` só para edição de vídeo.

## Limite da máquina
A RTX 2060 tem 6 GB e o modelo usa cerca de 6 GB: às vezes uma geração trava. O `narrar.py` reinicia o motor e tenta de novo
uma vez. Textos longos: dividir em blocos (o modo clone já faz isso).
