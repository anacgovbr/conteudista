# Narração

A **Narração** transforma texto em fala **no próprio navegador**, sem enviar o texto a servidores. O áudio pode ser embutido na apresentação, nos formatos HTML e PPTX.

Para abrir, use o seletor do topo (**Narração**) ou <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>2</kbd>.

## Motores de voz

| Motor | Uso |
|---|---|
| **Piper** (padrão para português) | Voz `pt_BR-faber-medium`, com cerca de 63 MB, baixada uma vez e guardada no navegador. |
| **Kokoro-82M** | Vozes `pf_dora`, `pm_alex` e `pm_santa`, com cerca de 86 MB. Usa WebGPU quando há, e WASM quando não há. |

## Notas dos slides

1. **Importar notas** cria um rascunho com um campo por slide, a partir de `<!-- notas: … -->`.
2. Edite o texto falado de cada slide. Ouça e ajuste.
3. **Aplicar à apresentação** grava de volta só os slides alterados. Antes, a ferramenta guarda uma versão "Antes de aplicar as notas da Narração".

Se a mesma nota mudou nos dois lados, você escolhe qual fica, slide a slide.

O modo **Texto livre** narra qualquer texto, que você pode ouvir e baixar.

## Na apresentação gerada

| Arquivo | Comportamento |
|---|---|
| HTML | Áudio por slide dentro do arquivo. A tela inicial oferece **Iniciar com narração**. Botões **Narração** (S) e **Avanço automático**. |
| PPTX | Áudio por slide com início automático. Com **Avançar os slides sozinho**, dá para usar **Exportar › Criar um vídeo** no PowerPoint. |

**Formatos de áudio:** MP3 (padrão), OGG/Opus ou WAV.

## Histórico de áudio

Os áudios gerados ficam no navegador, com as ações **Ouvir**, **Baixar**, **Usar texto**, **Excluir** e busca. Um texto idêntico, com a mesma voz, velocidade e pausa, vem do histórico sem gerar de novo.

## Escrever para ser ouvido

- Use texto corrido, sem símbolos, parênteses ou endereços.
- Escreva frases curtas. A regra [n1](../linguagem-acessivel/regras/n1-narracao-frase-longa.md) aponta frases longas na narração.

## Redes que bloqueiam os modelos

O site pode hospedar os modelos e as bibliotecas. Veja [Configuração › Modelos de voz](../configuracao.md#modelos-de-voz-e-bibliotecas-locais).
