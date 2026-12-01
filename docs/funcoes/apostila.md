# Apostila e questões

A apostila é o texto de estudo. Ela aprofunda os slides com explicações, exemplos, exercícios e questões.

## Estrutura recomendada

- **Primeira linha:** `# Título da apostila`. Há um único `#`.
- **Seções e subseções:** `## 1. Título` e `### 1.1 Título`, sem pular níveis.
- **Começo:** a seção **Como usar este material**, com uma tabela "Se você quer | Vá para".
- **Exercícios:** a seção `## N. Exercícios`, com `### Exercício 1 — Título`.
- **Gabarito:** a seção `## N+1. Gabarito`. No HTML, ela fica escondida até a pessoa pedir para ver. No DOCX, começa numa página nova.
- **Final:** a seção `## Referências`, com uma tabela "Referência | Link".

## Blocos aceitos

| Elemento | Como escrever |
|---|---|
| Título | `#` até `######`, em ordem |
| Negrito e itálico | `**texto**` e `*texto*` |
| Link | `[texto que diz o destino](https://endereço)` |
| Lista e checklist | `- item`, `1. item`, `- [ ] pendente`, `- [x] feito` |
| Tabela com legenda | Linha `Tabela: nome` antes da tabela |
| Imagem | `![descrição](arquivo.png)`, sozinha na linha |
| Caixa de destaque | `> [!info] texto`, `> [!tip] texto`, `> [!warning] texto` |
| Áudio ou vídeo | `![descrição](arquivo.mp3)` ou `![descrição](video.mp4)` |
| Fluxo | Bloco de código `mermaid` |

Referência completa: [Sintaxe para IA](../PROMPT_GERACAO_IA.md).

## Questões interativas

Use **Inserir › Questões** no editor da apostila. Cada questão é um bloco de código `questao`.

No **HTML**, quem faz o curso responde na própria página. A resposta e o comentário **só aparecem** depois de **Conferir** ou de **Mostrar resposta**. **Tentar de novo** limpa a resposta. No **DOCX**, no **EPUB** e nos demais formatos impressos, a questão sai sem o gabarito, com espaço para responder.

| Tipo | `tipo:` | Como marcar a resposta |
|---|---|---|
| Escolha única (a, b, c, d, e) | `unica` | Uma alternativa com `[x]` |
| Múltipla escolha | `multipla` | Todas as corretas com `[x]` |
| Certo ou errado | `vf` | Cada item com `[C]` ou `[E]` |
| Completar lacuna | `lacuna` | `resposta:` aceita variantes separadas por `|` |
| Resposta aberta | `aberta` | `resposta:` é a resposta comentada, mostrada para comparação |

Campos de cada bloco:

- `enunciado:` é obrigatório.
- `explicacao:` é opcional. Aparece depois da conferência.
- Um campo pode continuar nas linhas seguintes.

??? example "Escolha única"
    ````markdown
    ```questao
    tipo: unica
    enunciado: Qual botão leva o texto-fonte para outro computador?
    - [ ] Gerar arquivos
    - [x] Compartilhar link
    - [ ] Limpar tela
    - [ ] Carregar exemplo
    - [ ] Alto contraste
    explicacao: O link guarda o texto-fonte e as imagens.
    ```
    ````

??? example "Múltipla escolha"
    ````markdown
    ```questao
    tipo: multipla
    enunciado: Quais formatos a apostila pode gerar?
    - [x] DOCX
    - [x] EPUB
    - [ ] PPTX
    - [x] HTML
    explicacao: PPTX é formato da apresentação.
    ```
    ````

??? example "Certo ou errado"
    ````markdown
    ```questao
    tipo: vf
    enunciado: Julgue os itens sobre o Conteudista.
    - [C] A conversão roda no navegador.
    - [E] O modo temporário guarda os rascunhos para sempre.
    explicacao: No modo temporário, tudo é descartado ao sair.
    ```
    ````

??? example "Completar lacuna"
    ````markdown
    ```questao
    tipo: lacuna
    enunciado: Para um slide ficar sem áudio, use o comentário narracao: ____.
    resposta: nao|não
    ```
    ````

??? example "Resposta aberta"
    ````markdown
    ```questao
    tipo: aberta
    enunciado: Explique a diferença entre guardar em um link e baixar os arquivos.
    resposta: O link guarda o texto-fonte para continuar editando; os arquivos são o conteúdo pronto.
    ```
    ````

!!! warning "As respostas não são secretas"
    No HTML, as respostas ficam codificadas (base64), e não cifradas. Elas não aparecem na tela antes de a pessoa responder. Mas quem abrir o código-fonte da página consegue lê-las. Para avaliações formais, use um ambiente de prova.

## Acessibilidade das questões

- **Rótulos e grupos:** as alternativas são campos nativos (`radio` e `checkbox`) com rótulo. No tipo certo ou errado, cada item é um grupo (`fieldset`) com legenda.
- **Leitores de tela:** o resultado é anunciado numa região `aria-live`.
- **Cor:** o resultado não depende só dela. Há texto e símbolo.
