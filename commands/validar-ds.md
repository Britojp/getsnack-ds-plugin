---
description: Valida classes, estilo e responsividade contra o Design System GetSnack
argument-hint: "[arquivos | --base main | URL da tela]"
---

Valide o trabalho atual contra o Design System GetSnack seguindo a skill `design-system`.

Argumentos: $ARGUMENTS

1. Validação estática: rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/lint.mjs"` com os arquivos passados; sem arquivos, use `--changed` (e `--base <ref>` se veio um ref). Se existir `.ds-baseline.json` no projeto, rode também `lint.mjs src --baseline .ds-baseline.json`: nenhum arquivo pode piorar.
2. Se veio uma URL, ou se há dev server rodando para a tela alterada, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/responsivo.mjs" <url>` (1440 e 390). Com login, use `--storage auth.json` se o arquivo existir. Sem Playwright ou sem sessão salva, use `--script` e execute o JS no navegador nas duas larguras.
3. Corrija todo ERRO. Para cada AVISO, corrija ou diga em uma linha por que fica.
   Erro `pagina-*` (redirecionada, de login, não encontrada, com erro, vazia) quer dizer que a tela **não foi validada**: resolva o acesso ou diga isso na resposta. Nunca conte como aprovada.
4. Faça a revisão manual da skill (conteúdo igual ao atual, informação demais, hover em gráfico, nada fora do pedido).
5. Responda com: erros corrigidos, avisos mantidos com motivo, e o que não deu para validar.
