# Gerar arquivos

**Gerar arquivos**, na barra lateral, converte o texto nos arquivos finais. A conversão roda no navegador, com o motor Python (Pyodide).

## Detalhes do conteúdo

| Campo | Uso |
|---|---|
| **Nome do conteúdo** | Prefixo dos arquivos, como em `Apostila_<NOME>.html`. |
| **Rodapé** | Texto opcional no rodapé dos slides e do DOCX. |
| **Layout (tema)** | Cores e fontes dos arquivos. Veja [Temas](temas.md). |
| **Licenciamento** | Creative Commons opcional. O padrão é **Sem licenciamento**. |

No primeiro clique em Gerar, os detalhes abrem para você confirmar.

## Formatos

Os formatos aparecem como pílulas. **+ N formatos** mostra os demais.

| Conteúdo | Formatos |
|---|---|
| Apostila | MD, HTML, DOCX, EPUB (Atkinson Hyperlegible), EPUB OpenDyslexic, ODT, PDF, RTF, TXT, Wiki |
| Apresentação | MD, HTML, PPTX, ODP, PDF, RTF, TXT, Wiki |
| Estrutura | JSON e YAML do conteúdo |

Tudo sai também num **ZIP**. O PDF da apostila com o layout completo vem de **Imprimir / PDF** no HTML.

## Conferência antes de gerar

Se o painel Acessibilidade tiver itens **para corrigir**, a ferramenta oferece três escolhas:

- **Conferir agora**;
- **Gerar assim mesmo**;
- **Cancelar**.

**Não perguntar de novo nesta sessão** vale só até fechar a aba. A opção `incluir_relatorio_no_zip` põe o relatório de acessibilidade no ZIP.

## Depois de gerar

- **Baixe o ZIP** ou cada arquivo.
- **Exiba** a apostila ou a apresentação. Veja [Exibir](exibir.md).
- O pacote fica **guardado no navegador** e aparece em **Recentes**. São guardados os últimos 10 pacotes, até 300 MB; o limite é configurável. Os pacotes **fixados** nunca são apagados pelo limite.

## Linha de comando

O mesmo gerador roda fora do navegador: [Gerador em Python](../referencia/gerador.md).
