# API HTTP e biblioteca

A verificação de linguagem simples e acessibilidade pode ser usada de três formas, todas com o mesmo modelo de dados:

- a [linha de comando `lac`](../lac.md);
- a API HTTP local;
- a biblioteca JavaScript.

## API HTTP local (v1)

```bash
lac servir -p 8787
```

A API escuta em `http://127.0.0.1:8787`. Ela não guarda nem registra conteúdo.

- **Limites:** o corpo vai até 1 MiB, e há limite de requisições por endereço.
- **Erros:** seguem a RFC 9457 (`application/problem+json`).
- **Especificação:** OpenAPI 3.1, em `GET /v1/openapi.json` e em [`tools/lac/openapi.json`](https://github.com/anacgovbr/conteudista/blob/main/tools/lac/openapi.json).

### Rotas

| Método | Rota | Uso | Comando equivalente |
|---|---|---|---|
| `POST` | `/v1/conferir` | Lista o que corrigir e as sugestões | `lac c` |
| `POST` | `/v1/conferir/{selecao}` | Confere só um grupo ou regra (`f`, `i1`, `link-vago`) | `lac c -g` / `-r` |
| `POST` | `/v1/ajustar` | Aplica as correções seguras e devolve o texto | `lac a` |
| `GET` | `/v1/regras` | Lista as regras (com `ETag`) | `lac r` |
| `GET` | `/v1/regras/{codigo}` | Explica uma regra | `lac e` |
| `POST` | `/v1/pedidos/{tipo}` | Monta o pedido para IA (`simplificar` ou `descrever`) | `lac p` |
| `GET` | `/v1/ajuda[/{comando}]` | Ajuda | `lac h` |
| `GET` | `/v1/saude` | Disponibilidade e versões | `lac -v` |
| `GET` | `/v1/openapi.json` | Especificação OpenAPI 3.1 | — |

### Entrada

Envie o Markdown puro (`Content-Type: text/markdown`) ou JSON:

```json
{
  "conteudo": "# Título\n\nTexto...",
  "tipo": "auto",
  "config": { "limiteFraseLonga": 25 }
}
```

`tipo`: `auto`, `apostila` ou `apresentacao`. Os parâmetros `?grupo=` e `?regra=` também filtram a conferência.

### Formato da resposta

O formato é escolhido pelo cabeçalho `Accept`:

| `Accept` | Formato |
|---|---|
| `application/json` (padrão) | Resultado completo |
| `application/x-ndjson` | Um item por linha |
| `application/sarif+json` | SARIF 2.1.0, para o GitHub |
| `text/plain` | Texto para ler |
| `text/html` | Relatório HTML acessível |

Encontrar problemas no texto **não é erro**: a resposta é `200`.

### Exemplos

=== "curl"

    ```bash
    curl -s -X POST http://127.0.0.1:8787/v1/conferir \
      -H 'Content-Type: text/markdown' \
      --data-binary @apostila.md
    ```

=== "JavaScript"

    ```js
    const r = await fetch('http://127.0.0.1:8787/v1/conferir/f', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ conteudo: texto, tipo: 'apostila' })
    });
    const { resumo, diagnosticos } = await r.json();
    ```

=== "Python"

    ```python
    import urllib.request
    req = urllib.request.Request('http://127.0.0.1:8787/v1/ajustar',
        data=open('rascunho.md', 'rb').read(),
        headers={'Content-Type': 'text/markdown'}, method='POST')
    print(urllib.request.urlopen(req).read().decode('utf-8'))
    ```

### CORS

Por padrão, nenhuma origem é aceita. Para liberar uma página web:

```bash
LAC_CORS_ORIGINS="https://intranet.exemplo.gov.br" lac servir
```

## Biblioteca JavaScript

A biblioteca `web/lib/linguagem-acessivel/` é um módulo ES sem dependências. Ela roda no navegador, em Web Worker e no Node.js 18+.

```js
import { analisar, aplicar, aplicarSeguras, criarSessao, montarPedido, regras }
  from './lib/linguagem-acessivel/index.js';

const r = analisar(texto, { tipo: 'auto', regras: ['a'], nivel: 'c' });
// r = { versao, tipo, resumo: { corrigir, sugestoes, total }, diagnosticos: [...] }

const c = r.diagnosticos[0]?.correcoes.find(x => x.edicoes);
if (c) texto = aplicar(texto, c);            // correção em um clique

texto = aplicarSeguras(texto).texto;        // só as que não mudam o sentido; devolve { texto, aplicadas, lista }

const s = criarSessao();                     // no editor: só reconfere o que mudou
s.analisar(texto);

const pedido = montarPedido('simplificar', { nome: 'Curso X', trecho: '...' });
```

| Opção | Valores |
|---|---|
| `tipo` | `auto` (padrão), `apostila` ou `apresentacao` |
| `regras` | Área (`a` acessibilidade, `l` linguagem), grupo (`i`, `e`, `k`, `f`, `s`, `n`, `c`, `m`), código (`i1`) ou nome (`link-vago`). Vazio confere todas. |
| `nivel` | `corrigir`/`c` ou `sugestao`/`s` |
| `config` | `{ limiteFraseLonga, limiteFraseNarracao, limiteParagrafo, sugestoes, regras, siglas, siglasConhecidas }` |

### Diagnóstico

O contrato está no JSON Schema [`diagnostico.schema.json`](https://github.com/anacgovbr/conteudista/blob/main/web/lib/linguagem-acessivel/esquema/diagnostico.schema.json).

- **`inicio` e `fim`:** posições em unidades UTF-16, como em `slice`. O `fim` é exclusivo.
- **`linha` e `coluna`:** começam em 1. A coluna conta pontos de código.
- **`correcoes[]`:** cada uma tem `edicoes`, aplicável por `aplicar`, ou `acao`, que precisa de uma pessoa. `segura: true` indica que não muda o sentido.

Mais detalhes: [README da biblioteca](https://github.com/anacgovbr/conteudista/blob/main/web/lib/linguagem-acessivel/README.md) e [decisões 0003, 0005 e 0007](../decisoes/README.md).
