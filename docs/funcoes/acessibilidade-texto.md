# Acessibilidade do texto

O botão **Acessibilidade**, na barra de cada editor (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>), confere o texto enquanto você escreve. A conferência roda num Web Worker, no navegador. Nada é enviado.

## Dois níveis

| Nível | Significado |
|---|---|
| **Para corrigir** | Impede o acesso de alguém: imagem sem descrição, título que pula nível, tabela sem cabeçalho, link vago. |
| **Sugestão** | Melhora a leitura: frase longa, sigla sem explicação, texto em maiúsculas, parágrafo longo. |

## O painel

Cada item mostra:

- **A correção em um clique**, quando existe. Ela pode ser desfeita com <kbd>Ctrl</kbd>+<kbd>Z</kbd>.
- **Ir para**, que leva ao trecho no editor.
- **Por quê?**, com a explicação da regra.
- **Ignorar**, só nas sugestões. Grava um marcador no texto.

<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> vai ao próximo item.

## Marcas no texto

- Sublinhado ondulado **vermelho**: para corrigir.
- Pontilhado **âmbar**: sugestão.

Clique numa marca para ver as correções, ou use <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>.

## Ajuda de uma IA

Algumas correções precisam de uma pessoa. Para elas, as janelas abaixo montam um **pedido padronizado** para colar na IA autorizada:

- **Descrever imagem**
- **Simplificar trecho**
- **Explicar sigla**

A IA fica fora do Conteudista. Você cola a resposta e confere antes de aplicar.

## Ao gerar

Se houver itens para corrigir, a ferramenta oferece **Conferir agora**, **Gerar assim mesmo** ou **Cancelar**. Ela nunca bloqueia a geração.

O **relatório de acessibilidade** pode ser exportado em HTML, JSON ou Markdown e incluído no ZIP.

## Marcadores no texto

Os marcadores são comentários HTML e não aparecem nos arquivos gerados.

| Marcador | Efeito |
|---|---|
| `<!-- linguagem-acessivel: ignorar f1 s1 -->` | Ignora essas regras no bloco seguinte. |
| `<!-- linguagem-acessivel: ignorar-documento f1 -->` | Ignora a regra no texto todo. |
| `<!-- linguagem-acessivel: decorativa -->` | A imagem seguinte é decorativa. |
| `<!-- linguagem-acessivel: siglas QWER=Quadro de Registro -->` | Define siglas para este conteúdo. |

## As regras

As regras são **documentadas e expansíveis**. Cada uma tem uma página com:

- o que confere e por que importa;
- a referência (WCAG, eMAG ou Lei 15.263/2025);
- exemplos de texto inválido e válido;
- as correções possíveis.

- [Lista das 23 regras](../linguagem-acessivel/README.md)
- [Guia das regras](../REGRAS_ACESSIBILIDADE_LINGUAGEM_SIMPLES.md): limites, matriz de testes e o que só uma pessoa confere.

??? info "Como acrescentar uma regra"
    1. Crie `web/lib/linguagem-acessivel/regras/<nome>.js`. A regra precisa de `id`, `codigo`, `area`, `grupo`, `nivel`, `escopo`, `referencia`, `exemplos` e `verificar`.
    2. Registre em `regras/index.js` e escreva os textos em `mensagens/pt-BR.js`.
    3. Rode `node tools/linguagem-acessivel/gerar_docs.mjs` e `node tools/linguagem-acessivel/testar.mjs`.
    4. A regra nova entra como **sugestão**. Só passa a **para corrigir** depois de testada em conteúdo real.

## Configurar

Use **Configurar acessibilidade do texto** no painel, ou a seção `acessibilidade_texto` do `opcoes.yaml`. Dá para ajustar:

- limites de palavras;
- regras ligadas e marcas no texto;
- aviso perto de Gerar e ajuda de IA.

Os níveis só podem ser **rebaixados**. Veja [Configuração](../configuracao.md).
