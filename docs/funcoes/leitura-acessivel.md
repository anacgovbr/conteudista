# Leitura acessível dos arquivos

Os arquivos gerados foram ajustados para leitura com leitor de tela, teclado, baixa visão e dislexia.

| Formato | O que oferece |
|---|---|
| **Apostila HTML** | Painel **Acessibilidade**: tema claro, escuro ou alto contraste, espaçamento (WCAG 1.4.12), régua de leitura, leitura em voz alta e VLibras, que só carrega se a pessoa pedir. Seletor **Leitura** com Verdana, Atkinson Hyperlegible Next ou OpenDyslexic. **Tamanho do texto** de 90% a 150%. Tabelas e código rolam pelo teclado. Cada fluxo tem a sua tabela. **Imprimir / PDF** em A4. |
| **Apresentação HTML** | O mesmo seletor **Leitura** e o **Modo leitura** (<kbd>L</kbd>), vertical e com as notas. Legendas ligadas por padrão, movimento reduzido, alto contraste, zoom e narração. |
| **EPUB** | Duas versões: Atkinson Hyperlegible Next e OpenDyslexic. Sumário, fontes embutidas, fluxos em tabela e metadados EPUB Accessibility 1.1. |
| **DOCX** | Verdana 12 pt, entrelinha 1,5, texto alternativo nas imagens, idioma pt-BR e cabeçalho de tabela repetido. |
| **PPTX** | Texto alternativo, notas em pt-BR, cabeçalho de tabela, entrelinha 1,2, corpo de no mínimo 16 pt e marca de imagem decorativa. |

## Referências

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), nível AA.
- [eMAG](https://emag.governoeletronico.gov.br/).
- ABNT NBR 17225:2025.
- [Lei nº 13.146/2015](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm), a Lei Brasileira de Inclusão.
- EPUB Accessibility 1.1.

A ferramenta busca se aproximar dessas referências. **Não há certificação formal.**

## Limitações conhecidas

- **PDF:** o PDF da impressão **não é PDF/UA**.
- **DOCX:** não embute fonte.
- **PPTX:** não tem modo leitura. A ordem de leitura dos objetos não foi revista.
- **EPUB:** leitores antigos podem não aceitar fontes WOFF2.
- **Imagem sem descrição:** continua sem texto alternativo. A geração avisa, e a descrição não é inventada.
- **VLibras:** precisa de internet.
