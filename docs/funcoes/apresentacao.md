# Apresentação

A apresentação é o conjunto de slides, com notas para o apresentador e para a narração.

## Dividir em slides

- **Cabeçalho:** o arquivo começa com `title:`.
- **Divisão:** uma linha com `---` separa um slide do outro. Só três hifens dividem. Um título `#` sozinho **não** cria slide novo.
- **Um assunto por slide:** use um título de até 45 caracteres e **um** elemento principal. Pode ser até 5 marcadores, uma tabela, um fluxo ou uma imagem.

```markdown
---
title: Pedido de certificação
---

<!-- class: title -->
# Pedido de certificação

<!-- notas: Nesta apresentação você vai conhecer as etapas do pedido. -->

---

<!-- layout: etapas-3 -->
# Etapas do pedido

1. Enviar os documentos
2. Aguardar a análise
3. Receber a decisão

<!-- notas: São três etapas, do envio à decisão. -->
```

## Diretivas do slide

| Diretiva | Efeito |
|---|---|
| `<!-- class: title -->` | Capa (primeiro slide) ou encerramento (último). |
| `<!-- class: highlight -->` | Slide de destaque. |
| `<!-- layout: nome -->` | Modelo de slide. |
| `<!-- notas: texto -->` | Notas do apresentador. Também são o texto da narração. |
| `<!-- narracao: texto -->` | Texto falado no lugar da nota. |
| `<!-- narracao: nao -->` | Slide sem áudio. |

## Modelos de slide

São 25 modelos. O modelo muda só a disposição; o conteúdo continua sendo Markdown comum.

??? info "Lista dos modelos"
    | Grupo | Modelos |
    |---|---|
    | Texto | `branco`, `titulo-conteudo`, `somente-titulo` |
    | Imagem | `imagem-direita`, `imagem-esquerda`, `meio-meio`, `imagem-destaque` |
    | Comparação | `colunas-2`, `colunas-3`, `pros-contras`, `antes-depois` |
    | Cartões | `cards-4`, `cards-6`, `cards-8` |
    | Matrizes | `matriz-2x2`, `plano-cartesiano`, `swot`, `priorizacao` |
    | Etapas e outros | `etapas-3`, `etapas-5` e os demais descritos na [Sintaxe para IA](../PROMPT_GERACAO_IA.md#74-modelos-de-slide-layout) |

## Controles da apresentação em HTML

A barra em pílula some depois de 2,5 s sem interação. No toque, o primeiro toque mostra os controles e o deslizar troca de slide.

| Tecla | Ação |
|---|---|
| <kbd>←</kbd> / <kbd>→</kbd> | Slide anterior / próximo |
| <kbd>Espaço</kbd> | Reproduzir ou pausar. A pausa também vale para a narração. |
| <kbd>G</kbd> | Ir para um slide |
| <kbd>L</kbd> | Modo leitura (vertical, com as notas) |
| <kbd>A</kbd> | Painel Acessibilidade |
| <kbd>S</kbd> | Som da narração |
| <kbd>N</kbd> | Notas |
| <kbd>F</kbd> | Tela cheia |
| <kbd>M</kbd> | Mais opções |
| <kbd>?</kbd> | Ajuda |
| <kbd>Esc</kbd> | Fecha a camada aberta |

Se a pessoa pausar e mudar de slide, a narração do novo slide só começa com **Reproduzir**.

- **Zoom:** pinça, toque duplo, <kbd>Ctrl</kbd>+roda, teclas <kbd>+</kbd> <kbd>−</kbd> <kbd>0</kbd> e o botão **100% ↺**. Imagens e fluxos têm o botão **Ampliar**.
- **Imprimir / PDF:** no formato **Slides** (um por página, 16:9) ou **Documento** (A4), com as notas se você quiser.
- **No celular em retrato:** o palco se adapta para 480 px de largura.

## Controle remoto

Em **Mais opções › Controle remoto**, um QR Code liga o celular à apresentação. O celular mostra o slide atual e as notas, e troca os slides.

As mensagens passam por um *relay* público ([ntfy.sh](https://ntfy.sh)), **cifradas com AES-GCM**. A chave vai só no QR Code. Para uso institucional, hospede um relay próprio. Veja [Segurança](../seguranca.md#o-que-pode-sair-do-computador).
