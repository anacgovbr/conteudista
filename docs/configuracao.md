# Configuração

## Opções padrão (`web/config/opcoes.yaml`)

Este arquivo define como cada opção **começa** para todas as pessoas que usam o site. Entre as opções estão:

- salvamento automático, lembrar links e guardar cada geração;
- narração e modo do editor;
- PrivateBin e aba inicial de Importar;
- regras de acessibilidade, entre outras.

```yaml
editor:
  modo_inicial: dividido   # editar · dividido · previa
salvar:
  automaticamente: ligado
```

- **Para mudar:** troque o valor depois dos dois-pontos (`ligado`, `desligado` ou um dos valores indicados), salve e publique. Use 2 espaços de recuo.
- **Quem prevalece:** a escolha da pessoa no navegador vem primeiro. Depois vale o `opcoes.yaml`, e por fim o padrão do código.
- **Restaurar padrão:** volta tudo ao que está no arquivo, sem apagar textos.
- **Se houver erro no arquivo:** a página abre com os padrões do código, e a publicação é recusada com a linha do erro.
- **No VS Code:** `opcoes.schema.json` completa e valida o arquivo enquanto você digita.

A lista completa, gerada do código, está em [Lista de opções](OPCOES.md).

!!! tip "O mesmo arquivo serve ao `lac`"
    `lac c --config web/config/opcoes.yaml apostila.md` usa as mesmas regras e os mesmos limites do editor.

## Acessibilidade do texto

Na seção `acessibilidade_texto` você define:

- limite de palavras por frase (de 10 a 60; padrão 25);
- se as sugestões aparecem;
- aviso perto de Gerar arquivos;
- marcas no texto e ajuda de IA;
- o nível de cada regra (só pode ser rebaixado).

A configuração também pode ser exportada e importada em JSON pelo painel.

## Glossário de siglas

As siglas são procuradas nesta ordem:

1. Definidas no conteúdo: `<!-- linguagem-acessivel: siglas QWER=Quadro de Registro -->`.
2. `config.siglas`.
3. A lista institucional em `web/lib/linguagem-acessivel/dados/siglas.js`. Acrescente uma linha `SIGLA: 'Nome completo',` em ordem alfabética.

## Modelos de voz e bibliotecas locais

Em redes que bloqueiam o Hugging Face ou o jsDelivr, o fluxo de publicação pode copiar os modelos e as bibliotecas para o próprio site. Defina as variáveis em **Settings › Secrets and variables › Actions › Variables**:

| Variável | Padrão | Opções |
|---|---|---|
| `MODELOS_LOCAIS` | `piper-ptbr,piper-catalogo` | Perfis de `web/modelos.json`: `piper-ptbr`, `piper-catalogo`, `kokoro-fp32`, `kokoro-q8` ou `nenhum` |
| `BIBLIOTECAS_LOCAIS` | `piper,kokoro,espeak,lamejs` | Pacotes copiados para `vendor/`, ou `nenhum` |

O GitHub Pages limita o site a cerca de 1 GB.

## API local (`lac servir`)

| Variável de ambiente | Uso |
|---|---|
| `LAC_HOST` | Endereço de escuta. O padrão é `127.0.0.1`. |
| `LAC_CORS_ORIGINS` | Origens CORS permitidas, separadas por vírgula. Por padrão, nenhuma. |
| `LAC_VERSION` | Versão instalada pelo `instalar.sh`. |
| `NO_COLOR` | Desliga as cores do `lac`. |

## Controle remoto

Para usar um relay próprio no lugar do `ntfy.sh`, defina `window.CONTEUDISTA_RELAY` antes de carregar a apresentação HTML.

## Temas dos arquivos

Os temas embutidos ficam em `tools/conteudo/temas.py` e `web/config/temas.json`. Temas próprios são criados em **Layout › Gerenciar temas**. Veja [Temas](funcoes/temas.md).
