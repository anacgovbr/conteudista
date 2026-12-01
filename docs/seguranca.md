# Segurança e privacidade

O Conteudista é uma **aplicação estática, sem servidor** (*serverless*). O site entrega só a ferramenta: páginas HTML, scripts e o motor Python. Todo o processamento acontece no navegador de quem usa.

## Princípios

- **Sem conta, sem login, sem banco de dados.** Não há servidor do Conteudista que receba ou guarde conteúdo.
- **A conversão roda no seu computador.** O gerador em Python roda pelo [Pyodide](https://pyodide.org/) (WebAssembly).
- **Tudo roda no navegador.** Isso vale para a conferência de acessibilidade (num Web Worker), para a narração e para o desenho dos fluxos.
- **O que você guarda fica neste navegador.** Rascunhos, versões, temas, áudios e arquivos gerados ficam no IndexedDB e no localStorage desta máquina.
- **O repositório e o site são públicos.** Eles só contêm a ferramenta e um conteúdo de exemplo.

## O que pode sair do computador

Nada sai sem uma ação sua. As exceções são:

| Situação | O que sai | Proteção |
|---|---|---|
| **Compartilhar link autocontido** | O conteúdo, dentro do próprio link | Cifrado com AES-256-GCM. A chave fica depois do `#`, que o navegador não envia a servidores. Pode usar senha (PBKDF2 com 310.000 iterações). |
| **Compartilhar pelo PrivateBin** | O conteúdo cifrado, para o servidor PrivateBin escolhido | Cifrado antes de sair (formato PrivateBin v2). O servidor não tem a chave. Pode ter prazo e leitura única. |
| **Controle remoto da apresentação** | O número e o título do slide e as notas, para o relay `ntfy.sh` | Cifrado com AES-GCM. A chave vai só no QR Code. Pode usar um relay próprio. |
| **Pedidos para IA** | Nada, automaticamente | A ferramenta só **monta** o texto do pedido. Você decide se cola na IA autorizada. |

## O que vem da internet

O navegador baixa **código e modelos**, nunca o seu conteúdo:

- **Pelo jsDelivr:** o motor Python (Pyodide), o Mermaid e o gerador de QR Code.
- **Pelo Hugging Face ou pelo próprio site:** os modelos de voz da narração.
- **VLibras:** carregado só depois de clique.

Para não depender de terceiros, o site pode hospedar os modelos e as bibliotecas. Veja [Configuração](configuracao.md#modelos-de-voz-e-bibliotecas-locais).

## Modo temporário

O botão do **fantasma**, no topo, liga o modo temporário:

- rascunhos, versões e arquivos ficam **só na memória desta aba**;
- tudo é **apagado** ao fechar ou recarregar a página;
- o tema escuro azul indica que o modo está ativo.

Se o isolamento falhar, a edição e a importação ficam bloqueadas até você escolher continuar no modo normal.

## Arquivos gerados

- **Imagens:** ficam embutidas nos próprios arquivos, em base64. Os arquivos não buscam imagens externas.
- **HTML:** não tem rastreadores. Só chama a internet para o VLibras (depois de clique), para os fluxos da apostila (Mermaid) e para o controle remoto, se você ligar.
- **Respostas das questões:** ficam codificadas no HTML, sem cifra. Não use para avaliações formais.

## Linha de comando e API local

- O `lac` lê os arquivos e escreve na saída. Ele não envia nada pela rede.
- `lac servir` escuta só em `127.0.0.1`. O CORS é fechado por padrão.
- O corpo da requisição tem limite de 1 MiB, e há limite de requisições por endereço.
- A API **não guarda nem registra** o conteúdo recebido.

## Cadeia de publicação

- As ações do GitHub são fixadas por SHA, e as dependências Python, por hash.
- A página só é publicada depois da verificação completa e dos testes no Chrome.
- O instalador do `lac` confere o SHA-256 da release antes de instalar.

## Como apagar seus dados

- **⋮ › Restaurar padrão:** volta as opções ao padrão, sem apagar textos.
- **Arquivos e rascunhos › Apagar todos:** remove os pacotes gerados.
- **Configurações do navegador › Dados do site:** apaga tudo o que a ferramenta guardou neste navegador.
