# Salvar, versões e link

## Salvamento automático

Ligado por padrão. O último trabalho é recuperado ao reabrir a página. O horário do último salvamento aparece sob a barra de ações. <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> liga e desliga.

## Salvar ▾

| Item | Onde guarda |
|---|---|
| **Guardar no navegador** | Cria uma versão marcada (★), em **Versões** e em **Importar › Salvos**. |
| **Baixar tudo (.zip)** | No seu computador: os `.md`, as imagens e os arquivos gerados. |
| **Salvar na pasta** | Numa pasta que você escolhe (Chrome e Edge). |
| **Baixar .md** | Só os textos em Markdown. |

## Versões do texto

**Versões** (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>) reúne até 120 versões guardadas no navegador. Elas vêm de:

- edições da sessão, a cada 3 minutos;
- arquivos carregados e links abertos;
- rascunhos e o exemplo;
- versões marcadas ★;
- gerações e compartilhamentos.

**Comparar** mostra o antes e o depois entre duas versões, ou entre uma versão e o texto atual:

- **Visualização:** lado a lado ou unificada, só as alterações ou o texto completo.
- **Destaques:** as palavras mudadas ficam marcadas, e as imagens aparecem como miniaturas.
- **Ações:** restaurar, baixar e excluir.

Antes de carregar ou restaurar, a ferramenta guarda uma versão "antes", para você poder voltar.

## Compartilhar link

O mesmo botão aparece na barra de ações, na barra do editor e ao lado de **Salvar**. O atalho é <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd>.

| Forma | Como funciona |
|---|---|
| **Link autocontido** | O conteúdo vai comprimido e **cifrado (AES-256-GCM)** dentro do próprio link. A chave fica depois do `#`, que o navegador não envia a servidores. Também é possível usar uma senha (PBKDF2 com 310.000 iterações). |
| **PrivateBin** | Para conteúdos grandes. O servidor recebe só o conteúdo cifrado (formato PrivateBin v2). Pode ter senha, prazo de validade e leitura única. As imagens vão como anexo ZIP. |

Antes de enviar, a janela mostra o tamanho estimado e avisa quando ele passa perto do limite de 10 MB.

**Importar link** traz o texto de um link como uma versão, sem alterar os editores.

## Rascunhos

Os rascunhos ficam na janela **Arquivos e rascunhos**, na seção **Rascunhos**. **Abrir** carrega o rascunho no editor.
