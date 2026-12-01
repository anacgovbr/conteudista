# Como usar

Um fluxo de trabalho completo, do plano de ensino à entrega do material.

```mermaid
flowchart LR
  A[Planejar] --> B[Escrever ou pedir à IA]
  B --> C[Conferir linguagem e acessibilidade]
  C --> D[Gerar arquivos]
  D --> E[Exibir e revisar]
  E --> F[Entregar ou compartilhar]
```

Etapas: planejar, escrever ou pedir à IA, conferir, gerar, exibir e entregar.

## 1. Planejar

Defina o público, os objetivos e os tópicos. Um conteúdo tem duas partes, que podem existir juntas ou sozinhas:

- **Apresentação:** os slides, com notas para narração. Um assunto por slide.
- **Apostila:** o texto de estudo, que aprofunda os slides e traz exercícios e questões.

## 2. Escrever

=== "Com IA"

    1. No **Início**, clique na caixa **Prompt para uso em IA** para copiá-lo.
    2. Cole na IA autorizada pela sua instituição, junto com o material de referência.
    3. A IA devolve dois arquivos: `Apresentacao_NOME.md` e `Apostila_NOME.md`.
    4. Use **Colar o resultado da IA** ou **Importar**.

    O prompt é curto e aponta para a [sintaxe completa](PROMPT_GERACAO_IA.md) e para as [regras](REGRAS_ACESSIBILIDADE_LINGUAGEM_SIMPLES.md).

=== "Do zero"

    Use **+ Criar** e escreva no [editor](funcoes/editor.md). O menu **Inserir** monta tabelas, caixas, fluxos, mídia e [questões](funcoes/apostila.md#questoes-interativas).

=== "A partir de um trabalho salvo"

    Use **Continuar um trabalho salvo** no Início, **Importar › Salvos**, ou um item de **Fixados** e **Recentes**.

## 3. Conferir

Enquanto você escreve, o painel **Acessibilidade** aponta o que corrigir. Para corrigir é obrigatório; sugestões são recomendadas.

- Sublinhado ondulado vermelho: para corrigir.
- Pontilhado âmbar: sugestão.
- **Simplificar trecho** e **Descrever imagem** montam pedidos para a IA.

Veja [Acessibilidade do texto](funcoes/acessibilidade-texto.md).

## 4. Narrar (opcional)

Na **Narração**, transforme as notas dos slides em áudio, no próprio navegador. Veja [Narração](funcoes/narracao.md).

## 5. Gerar

Em **Gerar arquivos**:

1. Preencha os **Detalhes do conteúdo**: nome, rodapé, layout e licença.
2. Escolha os formatos.
3. Clique em **Gerar arquivos**.

Se houver itens para corrigir, você escolhe entre conferir agora, gerar mesmo assim ou cancelar. Veja [Gerar arquivos](funcoes/gerar-arquivos.md).

## 6. Exibir e revisar

Em **Exibir**, abra a apostila e a apresentação em HTML. Teste a leitura com o painel **Acessibilidade** do próprio arquivo e o modo leitura da apresentação. Veja [Exibir, fixados e recentes](funcoes/exibir.md).

## 7. Entregar e continuar

- **Baixar o ZIP** com todos os arquivos.
- **Compartilhar link** para outra pessoa continuar editando. O conteúdo vai cifrado no link.
- **Salvar ▾ › Guardar no navegador** para criar uma versão marcada.
- **Fixar** o pacote na barra lateral.

Veja [Salvar, versões e link](funcoes/salvar-versoes-link.md).

## Checklist antes de entregar

- [ ] Nenhum item **para corrigir** no painel Acessibilidade.
- [ ] Toda imagem tem descrição, ou está marcada como decorativa.
- [ ] Cada fluxo tem explicação em texto.
- [ ] Cada vídeo tem legenda e cada áudio tem transcrição.
- [ ] As questões da apostila foram testadas em **Exibir**.
- [ ] Uma pessoa do público-alvo leu um trecho e entendeu.
