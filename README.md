# Conteudista

**Ferramenta para quem produz material didático.** Você escreve uma vez, em texto simples (Markdown), e o Conteudista gera a apostila e a apresentação em vários formatos. Ao mesmo tempo, confere se o texto está em linguagem simples e se está acessível.

[Abrir o Conteudista](https://anacgovbr.github.io/conteudista/) · [Documentação](https://anacgovbr.github.io/conteudista/docs/) · [Novidades](CHANGELOG.md)

## Para que serve

O nome vem do **profissional conteudista**, que cria o material de um curso. O trabalho dele tem três partes, e a ferramenta ajuda em cada uma:

| O que o conteudista faz | Como o Conteudista ajuda |
|---|---|
| **Pesquisa e curadoria.** Levanta fontes confiáveis, atualiza informações e organiza o material conforme o plano de ensino ou o briefing. | Guarda versões do texto e compara o antes e o depois. Organiza o conteúdo em seções e slides, com sumário, tabelas, fluxos e referências. |
| **Produção de materiais.** Escreve textos didáticos, roteiros de videoaulas, e-books, artigos, provas e bancos de questões. | Gera a apostila (HTML, DOCX, EPUB e PDF) e a apresentação (HTML e PPTX) a partir do mesmo texto. Cria questões interativas e narra os slides com voz sintética. |
| **Adaptação de linguagem.** Ajusta o tom e a profundidade ao público: estudantes de graduação, profissionais em treinamento ou leitores de plataformas digitais. | Aponta frases longas, siglas sem explicação, links vagos e imagens sem descrição. Sugere correções e monta pedidos para uma IA reescrever o trecho. |

## Linguagem simples e acessibilidade

O texto é conferido enquanto você escreve, por **regras documentadas**. Cada regra explica o que confere, por que importa e como corrigir. Novas regras podem ser acrescentadas.

- **Linguagem simples:** segue a [Lei nº 15.263/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15263.htm), que institui a Política Nacional de Linguagem Simples. Exemplos: frases curtas, uma ideia por parágrafo e o nome completo antes da sigla.
- **Acessibilidade do conteúdo:** imagens com descrição, títulos em ordem, tabelas com cabeçalho, links que dizem aonde levam e vídeos com legenda.
- **Acessibilidade na exibição web:** os arquivos HTML têm alto contraste, ajuste de espaçamento, fontes para dislexia, leitura em voz alta, modo leitura e VLibras. Também funcionam pelo teclado.

**Padrões de referência:**
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), nível AA.
- [eMAG](https://emag.governoeletronico.gov.br/).
- ABNT NBR 17225:2025.
- [Lei Brasileira de Inclusão, Lei nº 13.146/2015](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm).
- EPUB Accessibility 1.1.

A conferência automática ajuda, mas não substitui a avaliação por pessoas. Não há certificação formal.

As regras estão em [docs/linguagem-acessivel](docs/linguagem-acessivel/README.md). A mesma verificação está disponível na linha de comando [`lac`](docs/lac.md) e numa API local.

## Segurança: o seu texto não sai do seu computador

O Conteudista é uma **página estática, sem servidor** (*serverless*).

- **Não há conta nem banco de dados.** Nenhum servidor recebe o seu conteúdo.
- **A conversão roda no seu navegador.** O motor Python roda pelo Pyodide (WebAssembly). A voz também é gerada no navegador.
- **O que você guarda fica só neste navegador** (IndexedDB e localStorage). Isso vale para rascunhos, versões e arquivos gerados.
- **Modo temporário:** guarda tudo só na aba aberta e apaga ao fechar.
- **Compartilhar é escolha sua.** O link leva o conteúdo cifrado (AES-256-GCM), com a chave depois do `#`, que não é enviada a servidores. O PrivateBin, se usado, recebe só o conteúdo cifrado.
- **O que vem da internet é código, não conteúdo.** O motor Python, o desenho dos fluxos e os modelos de voz são baixados de CDNs. Esses downloads podem ser hospedados no próprio site.

Detalhes em [Segurança e privacidade](docs/seguranca.md).

## Começar

1. Abra <https://anacgovbr.github.io/conteudista/>. Não é preciso instalar nada.
2. Clique em **Ver um exemplo**, ou cole o texto em **Apresentação** ou **Apostila**.
3. Clique em **Gerar arquivos** e baixe o ZIP.

Para instalar a ferramenta de linha de comando, rodar o gerador em Python ou hospedar uma cópia, veja [Instalação](docs/instalacao.md).

## Documentação

A documentação completa tem busca e é publicada em <https://anacgovbr.github.io/conteudista/docs/>. Ela cobre:

- início rápido e instalação;
- cada função da ferramenta e a configuração;
- a API e a linha de comando.

Os arquivos ficam em [`docs/`](docs/index.md). A referência técnica (estrutura do código, formatos e manutenção) está em [Especificações técnicas](docs/especificacoes-tecnicas.md).

Para ver a documentação no seu computador:

```bash
pip install mkdocs-material
mkdocs serve
```
