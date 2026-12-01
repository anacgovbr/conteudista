# Instalação

O Conteudista não precisa de instalação: é uma página web. Esta página mostra as outras formas de uso: a linha de comando, o gerador em Python e uma cópia própria do site.

## Usar no navegador

Abra <https://anacgovbr.github.io/conteudista/>. Requisitos:

- Navegador atual (Chrome, Edge, Firefox ou Safari). **Salvar na pasta** só funciona no Chrome e no Edge.
- Acesso a `cdn.jsdelivr.net` para o motor Python e os fluxos Mermaid. A narração também baixa modelos de voz do Hugging Face, a não ser que o site os hospede. Veja [modelos locais](configuracao.md#modelos-de-voz-e-bibliotecas-locais).

Depois do primeiro uso, o navegador guarda esses arquivos em cache.

## Linha de comando `lac` (Linux, macOS e Windows)

O `lac` confere linguagem simples e acessibilidade de arquivos Markdown e abre a API local. Precisa do **Node.js 18 ou mais novo** e não tem outras dependências.

=== "Linux (um comando)"

    ```bash
    bash -o pipefail -c 'curl -fsSL https://raw.githubusercontent.com/anacgovbr/conteudista/main/tools/lac/instalar.sh | bash'
    ```

    O comando executa um script remoto do projeto. Ele baixa a release, confere o SHA-256 e cria `lac` e `linguagem-acessivel` em `~/.local/bin`, sem `sudo`. Se necessário, acrescente a pasta ao PATH com `export PATH="$HOME/.local/bin:$PATH"`.

=== "macOS e Linux (pelo repositório)"

    ```bash
    git clone https://github.com/anacgovbr/conteudista.git
    cd conteudista/tools/lac && npm link
    lac -v
    ```

=== "Windows"

    ```bat
    git clone https://github.com/anacgovbr/conteudista.git
    cd conteudista
    tools\lac\lac.cmd -v
    ```

    Para usar só `lac`, acrescente a pasta `tools\lac` ao PATH.

=== "Pacote da release"

    Baixe `lac-X.Y.Z.tar.gz` e `SHA256SUMS` em [Releases](https://github.com/anacgovbr/conteudista/releases) (tags `lac-v*`), confira o checksum e extraia:

    ```bash
    sha256sum -c SHA256SUMS
    tar -xzf lac-X.Y.Z.tar.gz
    node lac-X.Y.Z/tools/lac/lac.mjs c apostila.md
    ```

Detalhes, remoção e autocompletar: [Linha de comando lac](lac.md#instalar).

## Gerador em Python

Gera os mesmos arquivos da página, sem navegador. Precisa do Python 3 (os testes usam o 3.12).

```bash
git clone https://github.com/anacgovbr/conteudista.git
cd conteudista
pip install -r tools/requirements.txt
python tools/gerador.py apostila.md apresentacao.md --prefixo Meu_Curso --saida saida
```

Veja todas as opções em [Gerador em Python](referencia/gerador.md).

## Hospedar uma cópia própria

O site é estático. Para ter uma cópia institucional:

1. Faça um *fork* do repositório ou copie-o para a organização.
2. Em **Settings › Pages**, escolha **GitHub Actions** como origem.
3. Em **Settings › Actions › General › Workflow permissions**, marque **Read and write permissions**.
4. Envie um commit para `main`. O fluxo `publicar-pagina.yml` testa, monta e publica a página e esta documentação, em `/docs/`.

Para outro servidor web, copie a pasta `site/` montada pelo fluxo. Qualquer servidor de arquivos estáticos funciona; não há banco de dados nem código no servidor.

## Documentação no seu computador

```bash
pip install mkdocs-material
mkdocs serve
```

Abra <http://127.0.0.1:8000>. Para gerar os arquivos estáticos: `mkdocs build`.
