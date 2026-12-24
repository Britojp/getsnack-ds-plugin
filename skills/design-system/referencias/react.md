# Componentes do DS → componentes React do app_repositor

O DS (`getsnack`) é HTML e CSS. O app_repositor é React e já tem componentes que cumprem o mesmo papel. **Use o componente React que já existe.** Não monte o componente de novo com `gs-btn` nem com estilo inline.

Muitos desses componentes ainda estão com o visual antigo (paleta `#0D6B4F`, sombras, alturas fora do DS). Quando a tarefa for alinhar um deles ao DS, corrija o **próprio componente**, com tokens e as medidas do DS, para que todas as telas que o usam mudem juntas. Não crie uma versão paralela.

Mapa levantado em dez/2026 a partir de `src/components/ui`. Se um componente mudou de nome, procure com `grep -rn "export function" src/components`.

| Componente do DS | No app_repositor | Observação |
|---|---|---|
| Botão (`gs-btn`, `--primary`, `--danger-solid`) | `ui/Button.tsx` (celular), `DeskButton` em `ui/Desk.tsx` (desktop) | Fora do DS hoje: altura 48/56 e sombra colorida. DS: 42px desktop, 46px celular, sem sombra |
| Botão de ícone (ações da tabela) | `.gs-table-btn`, `.gs-table-btn-ghost`, `.gs-table-btn-danger` (index.css) | Só ícone, com `title` e `aria-label`. Ordem: ver, editar, excluir |
| Cabeçalho de página / Voltar | `ui/TopBar.tsx` (`title`, `subtitle`, `showBack`, `rightAction`) | Página do menu: só título. Subpágina: Voltar + título + linha de contexto |
| Tabela | `ui/DataTable.tsx` (`DataTableColumn`, `TableIdentity`, `TableDelta`, paginação) | Só no desktop (`.gs-desktop-only`); no celular, card de lista |
| Card de lista (celular) | Sem componente comum: cada tela tem a sua lista | Formato do DS: foto ou ícone, nome, linha cinza, selo e número grande à direita |
| Card / bloco | `ui/Card.tsx` (celular), `DeskCard` em `ui/Desk.tsx` (desktop) | Card branco, borda cinza, raio 14 |
| Card totalizador / destaque | `KpiTile` + `KpiRow` em `ui/Desk.tsx` | Máximo 4 por linha (2 no celular). `KpiTile` usa rótulo em maiúsculas: fora do DS |
| Selos | `ui/Badge.tsx`, `StatusPill` em `ui/Desk.tsx` | Cores fixas antigas: migrar para tokens |
| Campo de texto / busca | `SearchInput` em `ui/Desk.tsx` | Foco só com a borda `--primary` |
| Barra de filtros | `FilterRow` em `ui/Desk.tsx` | No celular, cada seletor ocupa a linha toda |
| **Seletor** (`.gs-select`, `.dd .fb .pp`) | **Não existe.** `FilterSelect` em `ui/Desk.tsx` usa `<select>` nativo | Lacuna principal: crie um `Select` seguindo o DS, troque o `FilterSelect` por ele e depois os outros 7 `<select>` |
| Seletor de período | Não existe | Precisa da opção Personalizado (De / Até + Aplicar). Pergunte antes de criar |
| Seletor de quantidade | `ui/StepperInput.tsx` | — |
| Modal de confirmação | `ui/ConfirmDialog.tsx` (`tone="danger"` para exclusão) | DS: 440px, título em pergunta, botão vermelho com o verbo. No celular, bottom sheet |
| Modal / bottom sheet | Classes `gs-sheet` e `gs-sheet-handle` (ver `features/products/EditProductSheet.tsx`) | No celular todo modal é bottom sheet. Desktop: 560px |
| Toast | `toast` do `sonner` (`import { toast } from 'sonner'`) | Toda ação concluída mostra toast; exclusão e desativação oferecem Desfazer (`action`) |
| Estado vazio | `ui/EmptyState.tsx` | Usa emoji como ícone: fora do DS (ícone de traço) |
| Carregamento | `ui/LoadingSpinner.tsx` | Só em páginas pesadas |
| Abas da página | `ui/CategoryTabs.tsx` | Chips deslizáveis, só nas etapas de Conferência e Reposição |
| Barra de abas (celular) | `AppShell.tsx` (tab bar fixa embaixo) | Nunca menu hambúrguer |
| Menu lateral (desktop) | `DesktopSidebar.tsx` | 248px, recolhe para 72px |
| Atalho com contagem | `QuickActionCard` em `ui/Desk.tsx` | — |
| Adicionar foto | `ImageDropzone` em `ui/Desk.tsx` | — |
| Mostrar só no celular / só no desktop | Classes `gs-mobile-only` e `gs-desktop-only` (index.css) | Corte em 900px no app (`useIsDesktop`) |

## Regra

1. Existe na tabela → use, e passe as props em vez de sobrescrever com `style`.
2. Existe, mas fora do DS → só corrija o componente se a tarefa for sobre ele. Se não for, use como está e registre a diferença na entrega.
3. Não existe (Seletor, Seletor de período, card de lista comum) → crie **um** componente em `src/components/ui/` seguindo o HTML do DS em `componentes.md`, com tokens. Seletor de período e componentes novos de verdade: pergunte ao design antes.
