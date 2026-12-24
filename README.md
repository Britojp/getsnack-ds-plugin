# getsnack-ds

Plugin do Claude Code que ensina o Design System GetSnack ao Claude e confere se o código segue as regras. Feito para quem cria ou revisa telas no `app_repositor`.

## O que você ganha

- **Tela no padrão desde a primeira versão.** O Claude consulta tokens, medidas, os 41 componentes do catálogo e o que é proibido antes de escrever.
- **Reuso do que já existe.** Um mapa liga cada componente do Design System ao componente React do app, para ninguém montar outro botão ou outra tabela.
- **Erro corrigido na hora.** A cada arquivo gravado, as linhas novas são conferidas e o Claude recebe os erros para corrigir antes de seguir.
- **Celular conferido de verdade.** A tela é aberta em 1440 e 390 px para achar rolagem lateral, texto cortado, botão pequeno e contraste baixo.
- **Código antigo não atrapalha.** Só as linhas novas são cobradas. A linha de base impede que um arquivo piore enquanto a migração não chega nele.
- **Regras sempre atuais.** Cores, fontes, raios e classes são lidos direto do CSS da designer, sem cópia no plugin.
- **Revisão mais curta.** Cor, fonte, raio e classe errada são pegos antes do PR. Sobra tempo para olhar conteúdo e fluxo.

## Instalar

Você precisa do Claude Code, do Node 20 ou mais novo e de acesso a este repositório no GitHub.

**1. Deixe o Design System ao lado do app.** O plugin lê as regras de lá.

```
GetSnack/
  app_repositor/
  getsnack/        ← Design System
```

Na pasta `GetSnack`:

```bash
git clone https://github.com/rayanearaujoc/getsnack.git
```

Se ele ficar em outro lugar, defina `GETSNACK_DS_DIR=/caminho/do/getsnack`. A conferência automática a cada arquivo só funciona com as pastas lado a lado.

**2. Instale o plugin.**

```bash
claude plugin marketplace add Britojp/getsnack-ds-plugin
```

```bash
claude plugin install getsnack-ds@getsnack
```

Abra uma conversa nova. Se `/validar-ds` aparecer na lista de comandos, está pronto.

**3. Confira os tokens no app.** Se `src/theme/tokens.css` já existir no `app_repositor`, pule. Senão, copie de `getsnack/css/tokens.css` e adicione em `src/index.css`, logo depois do Tailwind:

```css
@import "./theme/tokens.css";
```

**4. Prepare o teste de tela (opcional).** Dentro do `app_repositor`:

```bash
npm i -D playwright
```

Para telas com login, entre uma vez na janela que abrir e feche. A sessão fica salva em `auth.json`. Esse arquivo contém o seu acesso: coloque no `.gitignore` e nunca faça commit dele.

```bash
npx playwright codegen --channel=chrome --save-storage=auth.json http://localhost:5173
```

## Usar

**Criar ou refazer uma tela.** Peça normalmente, citando o design system. Um print ou link do Figma ajuda.

```
Refaça a tela Histórico de furtos (/history/thefts) seguindo o design system GetSnack.
Mude a aparência, não o conteúdo.
Antes de codar, me mostre os componentes que vai usar e como fica em 390 px. Espere meu ok.
No final, rode /validar-ds http://localhost:5173/history/thefts
```

**Validar no Claude**

| Comando | O que confere |
|---|---|
| `/validar-ds` | Linhas novas desde o último commit |
| `/validar-ds --base main` | Linhas novas da branch |
| `/validar-ds src/features/history` | Uma área inteira, incluindo o código antigo |
| `/validar-ds http://localhost:5173/history/thefts` | O código e a tela aberta, com o app rodando |

**Ler o resultado.** ERRO bloqueia a entrega. AVISO pode ficar, desde que tenha motivo. Erros que começam com `pagina-` (redirecionada, de login, não encontrada, com erro, vazia) querem dizer que a tela pedida não foi testada.

O [guia.html](guia.html) traz um exemplo de antes e depois, um montador de pedidos, os erros comuns e a ordem sugerida de migração. Baixe e abra no navegador.

## Usar no terminal

Clone este repositório ao lado do app e rode de dentro do `app_repositor`:

```bash
node ../getsnack-ds-plugin/scripts/lint.mjs --changed --base main
node ../getsnack-ds-plugin/scripts/lint.mjs src/features/history
node ../getsnack-ds-plugin/scripts/lint.mjs src --baseline .ds-baseline.json
node ../getsnack-ds-plugin/scripts/responsivo.mjs http://localhost:5173/history/thefts --storage auth.json
```

A linha de base (`.ds-baseline.json`, no app) guarda quantos erros cada arquivo tem. Ela falha só se algum número subir. Para criar, ou para travar o ganho depois de migrar uma tela, acrescente `--update-baseline`. Nunca use para esconder erro novo.

Saída: 0 sem erro, 1 com ERRO, 3 quando não deu para rodar. `--json` devolve a lista para outras ferramentas.

## O que ele não confere

Se o conteúdo está certo, se o gráfico responde ao mouse e o que está em modal ou menu fechado. Isso continua na revisão de quem faz a tela. Quando falta um componente no Design System, o Claude para e pergunta: a decisão é da designer.

## Atualizar

```bash
claude plugin marketplace update getsnack
```

```bash
claude plugin update getsnack-ds@getsnack
```

Mudanças no Design System chegam com `git pull` na pasta `getsnack`. Os tokens copiados no app precisam ser copiados de novo.

## Manter o plugin

| Peça | Papel |
|---|---|
| `skills/design-system/` | Regras, mapa de componentes React e catálogo do Design System |
| `commands/validar-ds.md` | O comando `/validar-ds` |
| `hooks/hooks.json` | Conferência automática a cada arquivo gravado |
| `scripts/lint.mjs` | Validação do código |
| `scripts/responsivo.mjs` e `audit-page.js` | Validação da tela aberta |

```bash
node scripts/test.mjs --codigo      # regras, hook, caminhos e git, em segundos
node scripts/test.mjs               # inclui a tela aberta; precisa do Playwright
node scripts/gerar-referencia.mjs   # refaz o catálogo quando o Design System mudar
```

A cada mudança, aumente a versão em `.claude-plugin/plugin.json`: sem isso, quem já instalou não recebe. Se mudou uma regra do validador, regrave a linha de base do app, porque a contagem muda.
