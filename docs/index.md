# Conteudista

**Ferramenta para quem produz material didático.** Você escreve uma vez, em Markdown, e o Conteudista gera a apostila e a apresentação em vários formatos. Ao mesmo tempo, ele confere se o texto está em linguagem simples e acessível.

[Abrir o Conteudista](https://anacgovbr.github.io/conteudista/){ .md-button .md-button--primary } [Início rápido](inicio-rapido.md){ .md-button }

## Para quem é

Para o **profissional conteudista**, que cria o material de um curso:

| Tarefa | O que a ferramenta oferece |
|---|---|
| Pesquisa e curadoria | Versões do texto com comparação, organização em seções e slides, referências e fluxos. |
| Produção de materiais | Apostila (HTML, DOCX, EPUB, ODT, PDF e outros), apresentação (HTML, PPTX e ODP), questões interativas e narração dos slides. |
| Adaptação de linguagem | Conferência de linguagem simples e de acessibilidade enquanto você escreve, com correções em um clique e pedidos prontos para uma IA. |

## O que ela garante

- **Linguagem simples:** regras baseadas na [Lei nº 15.263/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15263.htm), a Política Nacional de Linguagem Simples.
- **Acessibilidade:** regras e arquivos de saída alinhados à [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (nível AA), ao [eMAG](https://emag.governoeletronico.gov.br/), à ABNT NBR 17225:2025, à [Lei nº 13.146/2015](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm) e ao EPUB Accessibility 1.1.
- **Privacidade:** a ferramenta roda no navegador, sem servidor. O texto não sai do seu computador, a não ser que você compartilhe. Veja [Segurança e privacidade](seguranca.md).

## Como esta documentação está organizada

<div class="grid cards" markdown>

- **Primeiros passos:** [início rápido](inicio-rapido.md), [instalação](instalacao.md) e [como usar](como-usar.md) do começo ao fim.
- **Funções:** uma página para cada parte da ferramenta, como o [editor](funcoes/editor.md), as [questões](funcoes/apostila.md#questoes-interativas) e a [narração](funcoes/narracao.md).
- **Configuração:** [opções padrão](configuracao.md) e a [lista completa](OPCOES.md).
- **Referência:** [linha de comando `lac`](lac.md), [API HTTP e biblioteca](referencia/api.md), [gerador em Python](referencia/gerador.md) e [regras](linguagem-acessivel/README.md).

</div>

!!! note "Limites"
    A conferência automática ajuda, mas não substitui a avaliação por pessoas. Não há certificação formal de acessibilidade.
