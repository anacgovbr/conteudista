# Editor

O editor de Markdown é próprio, leve e funciona offline. Cada parte (Apresentação e Apostila) tem o seu editor.

## Modos

| Modo | Mostra |
|---|---|
| **Editar** | Só o texto. |
| **Dividido** | O texto e a prévia lado a lado, com rolagem sincronizada. É o padrão. |
| **Prévia** | Só a prévia, fiel ao gerador, inclusive slides e fluxos. |

<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> alterna os modos. O último botão da barra liga a **tela cheia**.

## Barra de ferramentas

- **Desfazer** e **Refazer** próprios. Cobrem botões, arquivos e rascunhos.
- **Negrito**, **Itálico** e o menu **H**: títulos, código e listas.
- Menu **+ Inserir**:
    - link, imagem e tabela;
    - caixas de destaque: dica, atenção e nota;
    - fluxo (Mermaid) e mídia (áudio ou vídeo);
    - **Questões**, só na apostila: veja [Apostila e questões](apostila.md#questoes-interativas);
    - **Imagens do texto**.
- **Acessibilidade**: veja [Acessibilidade do texto](acessibilidade-texto.md).
- **Compartilhar link** e **Versões**.

No celular, a barra ocupa no máximo duas linhas, e os menus seguem o padrão Dropdown do gov.br.

## Imagens

- **Para incluir:** arraste, cole (<kbd>Ctrl</kbd>+<kbd>V</kbd>) ou use **Inserir › Imagem**.
- **No texto:** a imagem é guardada em base64 dentro do próprio `.md`. No editor, aparece abreviada como `(img:N)`.
- **Imagens do texto:** cartões com **Editar**, **Ampliar**, **Trocar arquivo** e **Baixar**.
    - **Editar** recorta a imagem (proporções livres ou fixas).
    - Também gira a imagem: 90°, 180°, espelhar ou ajuste fino.
    - E muda o tamanho, o formato (JPEG, PNG ou WebP) e a qualidade, mostrando o novo peso antes de aplicar.
- **Imagem decorativa:** coloque `<!-- linguagem-acessivel: decorativa -->` na linha anterior. Ela fica sem texto alternativo e sem aviso.

## Localizar e substituir

<kbd>Ctrl</kbd>+<kbd>F</kbd> abre a busca no editor e <kbd>Ctrl</kbd>+<kbd>H</kbd>, a troca.

- **Tipos de busca:** texto simples, palavra inteira, diferenciando maiúsculas ou expressão regular (com `$1`, `$2` na troca).
- **Onde buscar:** no texto atual, na Apresentação, na Apostila, nas notas da Narração ou em todos.
- **Desfazer:** **Substituir tudo** pode ser desfeito com <kbd>Ctrl</kbd>+<kbd>Z</kbd>.

## Atalhos do editor

| Atalho | Ação |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Desfazer / refazer |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> / <kbd>Ctrl</kbd>+<kbd>I</kbd> / <kbd>Ctrl</kbd>+<kbd>E</kbd> | Negrito / itálico / código |
| <kbd>Ctrl</kbd>+<kbd>K</kbd> | Link |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd> | Títulos |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>7</kbd>, <kbd>8</kbd>, <kbd>9</kbd> | Lista numerada, marcadores, checklist |
| <kbd>Alt</kbd>+<kbd>↑</kbd> / <kbd>↓</kbd> | Mover linha |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> | Duplicar linha |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Recuo |

Lista completa em [Atalhos](atalhos.md).
