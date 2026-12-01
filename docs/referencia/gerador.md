# Gerador em Python

`tools/gerador.py` é o mesmo gerador usado pela página. Fora do navegador, ele roda no Windows, no Linux e no macOS.

## Instalar

```bash
pip install -r tools/requirements.txt   # python-docx, python-pptx, Pillow e lxml
```

## Uso

```bash
python tools/gerador.py APOSTILA [APRESENTACAO] [opções]
```

Use `-` no lugar do arquivo que não quiser gerar:

```bash
python tools/gerador.py apostila.md apresentacao.md --prefixo Meu_Curso --saida saida
python tools/gerador.py - apresentacao.md --tema anac20-claro
python tools/gerador.py apostila.md --formatos html,docx
```

## Opções

| Opção | Padrão | Uso |
|---|---|---|
| `--prefixo NOME` | `Curso` | Nome nos arquivos: `Apostila_NOME.html`, `Apresentacao_NOME.pptx` |
| `--rodape TEXTO` | vazio | Rodapé dos slides e do DOCX |
| `--saida PASTA` | `.` | Pasta de saída |
| `--tema NOME` | `govbr` | Layout: `govbr`, `classico`, `anac20-claro`, `anac20-escuro` e os demais temas |
| `--licenca ID` | nenhuma | `cc-by-4.0`, `cc-by-sa-4.0`, `cc-by-nd-4.0`, `cc-by-nc-4.0`, `cc-by-nc-sa-4.0`, `cc-by-nc-nd-4.0`, `cc0-1.0` |
| `--formatos LISTA` | todos | Lista separada por vírgula: `html,md,docx,epub,epub_opendyslexic,pptx,odt,odp,pdf,rtf,txt,wiki,json,yaml` |
| `--audios PASTA` | — | Narração por slide: `1.mp3`, `2.ogg`, `3.wav`… |
| `--avancar` | desligado | Avança os slides ao fim da narração |
| `--sem-vlibras` | — | Não inclui o VLibras nos HTML |
| `--sem-embutir` | — | Não converte as imagens para base64 |
| `--baixar-imagens-remotas` | — | Baixa imagens `http(s)` públicas ao embutir |

Sem `--licenca`, o gerador reaproveita a licença gravada nos `.md` exportados pelo Conteudista.

## Saída

Ao terminar, o gerador escreve um resumo. Ele traz o número de slides, checklists, exercícios, links e imagens, o tema e os avisos, como imagens sem descrição.

## Uso como módulo

```python
from gerador import gerar
arquivos, resumo = gerar(texto_apostila, texto_apresentacao,
                         prefixo='Curso', tema='govbr', formatos='html,docx')
```

## Conferir antes de gerar

Junte o gerador com o [`lac`](../lac.md) num script ou na integração contínua:

```bash
lac c -n c -q apostila.md apresentacao.md && \
python tools/gerador.py apostila.md apresentacao.md --saida saida
```

O código de saída `1` do `lac` indica itens **para corrigir**.
