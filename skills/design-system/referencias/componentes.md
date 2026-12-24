# Componentes do Design System GetSnack

Gerado de `design-system/catalog.js` por `scripts/gerar-referencia.mjs`. Não edite à mão.

O HTML abaixo mostra estrutura, medidas e estados. As classes (`gs-*` e também `dd`, `fb`, `pp`, `tk-cp`…) só têm efeito onde o CSS do DS existe. No app_repositor, use o componente React de [react.md](react.md); sem equivalente, traga o CSS junto.

## Tokens (css/tokens.css)

| Token | Valor |
|---|---|
| `--primary` | `#1d7153` |
| `--primary-hover` | `#175e45` |
| `--primary-soft` | `#e4f1ea` |
| `--primary-tint` | `#f4faf7` |
| `--primary-icon-bg` | `#e6f2ec` |
| `--brand-lime` | `#57b735` |
| `--brand-lime-ink` | `#0e2a09` |
| `--ink` | `#161a17` |
| `--ink-2` | `#2f3a35` |
| `--muted` | `#505d57` |
| `--placeholder` | `#66726c` |
| `--bg` | `#f5f7f6` |
| `--surface` | `#ffffff` |
| `--surface-sub` | `#f8faf9` |
| `--surface-hover` | `#f5f7f6` |
| `--neutral-soft` | `#eef1ef` |
| `--border` | `#e6ebe8` |
| `--border-input` | `#d5dbd6` |
| `--border-hover` | `#bfc7c1` |
| `--control-off` | `#c8d0cb` |
| `--check-border` | `#c0c9c4` |
| `--danger` | `#c0392b` |
| `--danger-soft` | `#fcefed` |
| `--danger-border` | `#f0cfca` |
| `--warning` | `#b7791f` |
| `--neutral-dot` | `#8a96a0` |
| `--sidebar-bg` | `#393a3c` |
| `--sidebar-line` | `#4a4b4e` |
| `--sidebar-item` | `#b0b2b6` |
| `--sidebar-section` | `#9d9fa4` |
| `--sidebar-hover` | `#444548` |
| `--sidebar-active` | `#4b4c4f` |
| `--chart-1` | `#1d7153` |
| `--chart-2` | `#8fcfb2` |
| `--chart-3` | `#bfdccf` |
| `--chart-track` | `#eef2f0` |
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--radius-xs` | `5px` |
| `--radius-sm` | `8px` |
| `--radius-md` | `10px` |
| `--radius-lg` | `12px` |
| `--radius-xl` | `14px` |
| `--radius-2xl` | `16px` |
| `--radius-pill` | `999px` |
| `--shadow-card` | `0 1px 2px rgba(20,27,25,0.03), 0 4px 14px rgba(20,27,25,0.03)` |
| `--shadow-pop` | `0 8px 30px rgba(20,27,25,0.14)` |
| `--shadow-modal` | `0 24px 60px rgba(20,27,25,0.24)` |
| `--control-h` | `42px` |
| `--control-h-sm` | `32px` |
| `--control-h-touch` | `48px` |
| `--header-h` | `64px` |
| `--sidebar-w` | `248px` |
| `--row-h` | `52px` |

## Ações

### Botão

Ação principal da área. Com ícone sempre que a ação tiver um ícone no sistema.

**Use:**
- Um primário por área.
- Texto curto no infinitivo.
- 42 px de altura no desktop, 46 px no celular.

**Evite:**
- Dois primários lado a lado.
- Texto em caixa alta.

Primário:

```html
<button class="gs-btn gs-btn--primary"><svg…/>Nova tarefa</button>
```

Secundário:

```html
<button class="gs-btn">Cancelar</button>
```

Perigo:

```html
<button class="gs-btn gs-btn--danger-solid"><svg…/>Excluir</button>
```

Desativado:

```html
<button class="gs-btn gs-btn--primary" disabled>Salvar</button>
```

Carregando:

```html
<button class="gs-btn gs-btn--primary" disabled style="opacity:1"><span class="ds-spin"></span>Entrando</button>
```

Destaque suave:

```html
<button class="gs-btn es-bc" style="width:auto;padding:0 18px"><svg…/>Ler código de barras</button>
```

Selecionado:

```html
<div class="es-ch"><button class="gs-btn is-on"><svg…/>Digitar código</button></div>
```

### Botão de ícone

Caixa quadrada com um ícone dentro. Usado nas ações das linhas de tabela.

**Use:**
- Só o ícone, sem texto.
- Registrar perda: caixa com menos, em vermelho, entre ver e excluir.
- Ordem: ver primeiro, depois editar, por último excluir ou desativar.
- Dica no hover e aria-label com a ação e o item.
- Desativar em vermelho; ativar em verde.

**Evite:**
- Texto dentro do botão na tabela.
- Ícone de outra biblioteca.

Neutro:

```html
<button class="gs-ib" title="Editar" aria-label="Editar"><svg…/></button>
```

Neutro:

```html
<button class="gs-ib hs-eye" title="Ver detalhes" aria-label="Ver detalhes"><svg…/></button>
```

Vermelho:

```html
<button class="gs-ib us-dis" title="Desativar" aria-label="Desativar"><svg…/></button>
```

Verde:

```html
<button class="gs-ib us-act" title="Ativar" aria-label="Ativar"><svg…/></button>
```

## Celular

### Barra de abas

No celular, o menu lateral vira uma barra fixa embaixo com 5 abas. Cada aba abre uma página de atalhos.

**Use:**
- Aba ativa em verde e negrito.
- Dentro de uma página, o topo mostra Voltar e o nome da página.

**Evite:**
- Menu hambúrguer no celular.
- Mais de 5 abas.

Padrão:

```html
<nav class="m-bar"><button><i><svg…/></i><span>Início</span></button><button><i><svg…/></i><span>Reposição</span></button><button class="on"><i><svg…/></i><span>Estoque</span></button><button><i><svg…/></i><span>Relatórios</span></button><button><i><svg…/></i><span>Histórico</span></button></nav>
```

### Lista de atalhos

Atalhos de cada aba numa lista branca: ícone neutro, nome e seta. Só o nome do grupo em cima.

**Use:**
- Ícones todos na mesma cor neutra.
- Linha inteira tocável.

**Evite:**
- Descrição embaixo do nome.
- Cores diferentes por tipo.
- Cards altos em duas colunas.

Grupo:

```html
<div style="width:375px"><div class="m-sh" style="padding:0 4px;margin-bottom:8px"><b>Entradas e notas</b></div><div class="m-list"><button class="m-row"><span class="m-ic"><svg…/></span><span class="m-rt"><b>Escanear NF-e</b></span><svg…/></button><button class="m-row"><span class="m-ic"><svg…/></span><span class="m-rt"><b>Acompanhar NF-e</b></span><svg…/></button><button class="m-row"><span class="m-ic"><svg…/></span><span class="m-rt"><b>Novo produto</b></span><svg…/></button></div></div>
```

Ações rápidas:

```html
<div class="m-qa" style="width:375px"><button class="gs-card m-q"><span class="m-ic"><svg…/></span><b>Escanear NF-e</b></button><button class="gs-card m-q"><span class="m-ic"><svg…/></span><b>Registrar perda</b></button><button class="gs-card m-q"><span class="m-ic"><svg…/></span><b>Indicadores financeiros</b></button></div>
```

### Card de histórico

No celular, cada registro vira um card em duas partes. Em cima: foto ou ícone, nome, local e data em cinza e o número principal à direita. Embaixo, numa faixa clara: o motivo ou detalhe e o selo.

**Use:**
- Número principal com 15 px, em vermelho quando é perda.
- Nome em até 2 linhas.
- Tocar no card abre o detalhe.

**Evite:**
- Número gigante.
- Tabela com rótulo e valor em cada linha.
- Bolinha "·" como separador.

Remoção:

```html
<div class="m-lc" style="width:360px"><div class="m-lch"><span class="es-ph"><svg…/></span><div class="m-lcb"><b class="m-lct">Pringles Queijo 109g</b><span class="m-lcm"><span>Inventário (CD)</span><span>30 out, 14:47</span></span></div><div class="m-lcv"><b class="m-v neg">−2</b></div></div><div class="m-lcf"><span class="m-lcl">Erro de lançamento<small>Por Pedro Repositor</small></span><span class="m-lctag"><span class="hs-bd">Excluído do inventário</span></span></div></div>
```

Reposição:

```html
<div class="m-lc" style="width:360px"><div class="m-lch"><span class="m-ic"><svg…/></span><div class="m-lcb"><b class="m-lct">ReGra</b><span class="m-lcm"><span>30 nov, 15:20</span><span>Kayky</span></span></div><div class="m-lcv"><b class="m-v">237</b><small>un</small></div></div><div class="m-lcf"><span class="m-lcl">74 produtos</span><span class="m-lctag"><span class="tk-badge">Concluído</span></span></div></div>
```

## Dados

### Card totalizador

Totais que respondem aos filtros, em históricos, Tarefas e Usuários.

**Use:**
- Ícone pequeno cinza, rótulo e número.
- Até 4 por linha, sem esticar.
- Número vermelho só para perda.

**Evite:**
- Fundo verde.

Padrão:

```html
<div class="tk-kpis hs-kp"><div class="tk-kpi"><span class="tk-kic"><svg…/></span><div><small>Ocorrências</small><b>86</b></div></div><div class="tk-kpi neg"><span class="tk-kic"><svg…/></span><div><small>Unidades desviadas</small><b>−255</b></div></div><div class="tk-kpi"><span class="tk-kic"><svg…/></span><div><small>Produtos</small><b>67</b></div></div><div class="tk-kpi"><span class="tk-kic"><svg…/></span><div><small>Gôndolas</small><b>11</b></div></div></div>
```

### Card de destaque

Números principais de relatórios e Dashboard. O primeiro é o destaque verde.

**Use:**
- Máximo 4 por linha.

**Evite:**
- 6 cards na linha.
- Card verde em histórico.

Padrão:

```html
<div class="g4 db-k"><div class="cd kp ft"><small>Vendas no período</small><b>R$ 556,67</b><span>Últimos 7 dias</span></div><div class="cd kp"><small>Ticket médio</small><b>R$ 7,14</b><span>por venda</span></div><div class="cd kp"><small>Nº de vendas</small><b>78</b><span>89 itens</span></div><div class="cd kp"><small>Margem e markup</small><b>46,2%</b><span>Markup 85,9%</span></div></div>
```

### Tabela

Cabeçalho escuro, linhas de 52 px, ações em ícone e paginação.

**Use:**
- Cabeçalho sem caixa alta.
- Números à direita.
- Data e hora na mesma coluna.
- Linha com olho é clicável inteira: clicar em qualquer parte abre o ver.
- Toast some em cerca de 2 s.
- Célula com duas linhas: texto de apoio em .es-sub embaixo; a linha ganha 16 px em cima e embaixo para respirar.

**Evite:**
- Checkbox sem pedido.
- Agrupar por dia.
- Bolinha "·".

Com dados:

```html
<div class="cd tk-tbl"><div class="tw"><table><thead><tr><th>Produto</th><th>Gôndola</th><th class="r">Esperado</th><th class="r">Desvio</th><th>Data</th><th class="hs-ac"></th></tr></thead><tbody><tr><td class="hs-nm">Trento Massimo Duo 25g</td><td class="mu">ReGra</td><td class="r mu">5</td><td class="r"><span class="hs-bd md">−3</span></td><td class="mu">30 nov, 15:20</td><td class="hs-ac"><button class="gs-ib hs-eye"><svg…/></button></td></tr><tr><td class="hs-nm">Bolinho Bauducco Baunilha 40g</td><td class="mu">ReGra</td><td class="r mu">16</td><td class="r"><span class="hs-bd hi">−13</span></td><td class="mu">30 nov, 15:20</td><td class="hs-ac"><button class="gs-ib hs-eye"><svg…/></button></td></tr></tbody></table></div><div class="pgn"><span>Mostrando 1–2 de 2 ocorrências</span><div><span>1 / 1</span><button class="pgb pv" data-pg="prev" aria-label="Página anterior" disabled><svg…/></button><button class="pgb nx" data-pg="next" aria-label="Próxima página" disabled><svg…/></button></div></div></div>
```

Duas linhas:

```html
<div class="cd tk-tbl"><div class="tw"><table><thead><tr><th>Nota</th><th>Fornecedor</th><th>Registrada em</th><th class="r">Itens</th><th class="r">Valor</th><th>Situação</th><th class="us-acth">Ações</th></tr></thead><tbody><tr><td><b>Nº 126478</b><small class="es-sub">NF-e, série 3, GO</small></td><td><span class="es-nm">COMERCIAL DE SECOS E MOLHADOS CE LTDA</span><small class="es-sub">06.299.297/0001-14</small></td><td class="mu">3 dez, 09:14</td><td class="r mu">9</td><td class="r"><b>R$ 812,40</b></td><td><span class="hs-bd">Pendente</span></td><td class="us-acth"><div class="us-ac"><button class="gs-ib" data-nfit="126478" title="Ver nota" aria-label="Ver nota 126478"><svg…/></button></div></td></tr><tr><td><b>Nº 45702</b><small class="es-sub">NF-e, série 1, GO</small></td><td><span class="es-nm">CANAA COMMERCE LTDA</span><small class="es-sub">31.301.487/0001-76</small></td><td class="mu">3 dez, 11:12</td><td class="r mu">6</td><td class="r"><b>R$ 1.204,90</b></td><td><span class="hs-bd md">Em ajuste</span></td><td class="us-acth"><div class="us-ac"><button class="gs-ib" data-nfit="45702" title="Ver nota" aria-label="Ver nota 45702"><svg…/></button></div></td></tr><tr><td><b>Nº 8231</b><small class="es-sub">NF-e, série 136, GO</small></td><td><span class="es-nm">PEPSICO DO BRASIL LTDA</span><small class="es-sub">31.565.104/0181-14</small></td><td class="mu">2 dez, 16:08</td><td class="r mu">4</td><td class="r"><b>R$ 690,15</b></td><td><span class="hs-bd md">Em ajuste</span></td><td class="us-acth"><div class="us-ac"><button class="gs-ib" data-nfit="8231" title="Ver nota" aria-label="Ver nota 8231"><svg…/></button></div></td></tr></tbody></table></div><div class="pgn"><span>Mostrando 1–3 de 3 notas</span><div><span>1 / 1</span><button class="pgb pv" data-pg="prev" aria-label="Página anterior" disabled><svg…/></button><button class="pgb nx" data-pg="next" aria-label="Próxima página" disabled><svg…/></button></div></div></div>
```

Vazia:

```html
<div class="cd tk-tbl"><div class="tw"><table><thead><tr><th>Produto</th><th>Gôndola</th><th>Data</th></tr></thead><tbody><tr><td colspan="3" class="hs-em">Nenhuma perda encontrada com esses filtros.</td></tr></tbody></table></div><div class="pgn"><span>Nenhum resultado</span><div><span>1 / 1</span><button class="pgb pv" data-pg="prev" aria-label="Página anterior" disabled><svg…/></button><button class="pgb nx" data-pg="next" aria-label="Próxima página" disabled><svg…/></button></div></div></div>
```

### Selos

Status e tipo em selo pequeno, peso 600.

**Use:**
- Verde: concluído/ativo. Cinza: neutro. Laranja: atenção. Vermelho: perda.

**Evite:**
- Selo clicável como filtro.

Status:

```html
<div class="ds-row"><span class="tk-badge">Concluída</span><span class="us-st on">Ativo</span><span class="us-st">Inativo</span></div>
```

Tipo de usuário:

```html
<div class="ds-row"><span class="us-tp us-g">Gestor</span><span class="us-tp us-r">Repositor</span><span class="us-tp us-f">Financeiro</span></div>
```

Desvio:

```html
<div class="ds-row"><span class="hs-bd">−1</span><span class="hs-bd md">−3</span><span class="hs-bd hi">−13</span></div>
```

### Tooltip de gráfico

Aparece só ao passar o mouse. Mostra o item e os valores, sem frase.

**Use:**
- Branco, borda fina, segue o mouse.
- Título em negrito e valores embaixo.

**Evite:**
- Tooltip fixo sem hover.
- Texto conversacional.

Gôndola:

```html
<div class="gtt on" style="position:static;opacity:1"><b>Tratortem</b>R$ 118,40, 21,3% do faturamento<br>1º de 12</div>
```

Dia da semana:

```html
<div class="ix"><div class="tip" style="position:static;transform:none;display:inline-block"><b>Ter</b><i>Essa semana</i> R$ 144,00<br><i>Semana passada</i> R$ 92,00<br><i>Média dos dias</i> R$ 118,00</div></div>
```

### Dica de cálculo (?)

Explica como um número é calculado. Só valores e fórmula.

**Use:**
- Texto curto com o cálculo.

**Evite:**
- Parágrafos soltos na tela.

Aberta:

```html
<div class="ds-row ds-tipopen" style="height:150px;align-items:flex-start">Pago fora da reposição <span class="gs-tip"><button type="button" class="gs-tip__i" aria-label="Pago fora da reposição"><svg…/></button><span class="gs-tip__b" role="tooltip"><b>Pago fora da reposição</b>Produto pago que não constava no estoque previsto da gôndola.</span></span></div>
```

### Ranking em barras

Verde para os maiores, laranja para os menores, hover com valor, percentual e posição.

**Use:**
- Nome à esquerda, valor à direita.

**Evite:**
- Cor intermediária sem significado.

Padrão:

```html
<div class="cd db-gd" style="margin:0"><div class="db-g2"><div><h4>Maior faturamento</h4><div class="db-gr hi" data-tt="<b>Tratortem</b>R$ 118,40, 21,3% do faturamento<br>1º de 12"><span class="db-gn">Tratortem</span><div class="db-gb"><i style="width:100%"></i></div><b>R$ 118,40</b></div><div class="db-gr hi" data-tt="<b>ReGra</b>R$ 104,25, 18,7% do faturamento<br>2º de 12"><span class="db-gn">ReGra</span><div class="db-gb"><i style="width:88.04898648648648%"></i></div><b>R$ 104,25</b></div><div class="db-gr hi" data-tt="<b>Pacto</b>R$ 71,30, 12,8% do faturamento<br>3º de 12"><span class="db-gn">Pacto</span><div class="db-gb"><i style="width:60.2195945945946%"></i></div><b>R$ 71,30</b></div><div class="db-gr hi" data-tt="<b>IPOG 2º</b>R$ 40,90, 7,3% do faturamento<br>4º de 12"><span class="db-gn">IPOG 2º</span><div class="db-gb"><i style="width:34.54391891891891%"></i></div><b>R$ 40,90</b></div><div class="db-gr hi" data-tt="<b>Center X</b>R$ 36,80, 6,6% do faturamento<br>5º de 12"><span class="db-gn">Center X</span><div class="db-gb"><i style="width:31.081081081081074%"></i></div><b>R$ 36,80</b></div><div class="db-gr hi" data-tt="<b>Rede JS</b>R$ 34,20, 6,1% do faturamento<br>6º de 12"><span class="db-gn">Rede JS</span><div class="db-gb"><i style="width:28.885135135135137%"></i></div><b>R$ 34,20</b></div></div><div><h4>Menor faturamento</h4><div class="db-gr lo" data-tt="<b>Pontua</b>R$ 11,20, 2,0% do faturamento<br>12º de 12"><span class="db-gn">Pontua</span><div class="db-gb"><i style="width:9.459459459459458%"></i></div><b>R$ 11,20</b></div><div class="db-gr lo" data-tt="<b>Tencel</b>R$ 21,05, 3,8% do faturamento<br>11º de 12"><span class="db-gn">Tencel</span><div class="db-gb"><i style="width:17.778716216216218%"></i></div><b>R$ 21,05</b></div><div class="db-gr lo" data-tt="<b>Carpal</b>R$ 27,60, 5,0% do faturamento<br>10º de 12"><span class="db-gn">Carpal</span><div class="db-gb"><i style="width:23.31081081081081%"></i></div><b>R$ 27,60</b></div><div class="db-gr lo" data-tt="<b>Vittá</b>R$ 29,37, 5,3% do faturamento<br>9º de 12"><span class="db-gn">Vittá</span><div class="db-gb"><i style="width:24.805743243243242%"></i></div><b>R$ 29,37</b></div><div class="db-gr lo" data-tt="<b>URBS Aluga</b>R$ 30,10, 5,4% do faturamento<br>8º de 12"><span class="db-gn">URBS Aluga</span><div class="db-gb"><i style="width:25.4222972972973%"></i></div><b>R$ 30,10</b></div><div class="db-gr lo" data-tt="<b>IPOG 4º</b>R$ 31,50, 5,7% do faturamento<br>7º de 12"><span class="db-gn">IPOG 4º</span><div class="db-gb"><i style="width:26.604729729729726%"></i></div><b>R$ 31,50</b></div></div></div></div>
```

## Estoque

### Leitura de nota

No computador, a pessoa escolhe entre usar a câmera ou digitar o código. O campo e o Confirmar nota só aparecem depois de clicar em Digitar código.

**Use:**
- Campo ocupa o espaço que sobra, com Confirmar nota ao lado.
- Confirmar nota fica desativado até ter chave.

**Evite:**
- Campo aberto antes da pessoa escolher.
- Moldura de câmera no computador.

Fechado:

```html
<div class="gs-card es-scan" style="max-width:none;margin:0;padding:20px 24px"><div class="es-dhr"><div><b class="es-dh">Ler nota fiscal</b><span class="es-dhs">Use a câmera ou digite o código da nota.</span></div><div class="es-ch"><button class="gs-btn"><svg…/>Usar câmera</button><button class="gs-btn"><svg…/>Digitar código</button></div></div></div>
```

Digitando:

```html
<div class="gs-card es-scan typ" style="max-width:none;margin:0;padding:20px 24px;gap:12px"><div class="es-dhr"><div><b class="es-dh">Ler nota fiscal</b><span class="es-dhs">Use a câmera ou digite o código da nota.</span></div><div class="es-ch"><button class="gs-btn"><svg…/>Usar câmera</button><button class="gs-btn is-on"><svg…/>Digitar código</button></div></div><div class="es-row"><div class="gs-field"><label class="gs-label">Chave da NF-e ou código da nota</label><input class="gs-input" placeholder="44 números da chave de acesso"></div><div class="es-acts"><button class="gs-btn gs-btn--primary es-big" disabled><svg…/>Confirmar nota</button></div></div></div>
```

### Scanner

Câmera em tela cheia no celular. A moldura fica verde quando lê o código.

**Use:**
- Fechar com X de borda fina.
- Botão "Digitar o código" para quem não consegue ler.

**Evite:**
- Bolinha colorida no X.

Lendo:

```html
<div class="es-cam ds-cam"><div class="es-ct"><b>Escanear nota</b><button class="es-x"><svg…/></button></div><div class="es-vf"><i></i><i></i><i></i><i></i><span class="es-ln"></span></div><p class="es-tip">Aponte para o código de barras da nota</p><button class="es-type">Digitar o código</button></div>
```

Lida:

```html
<div class="es-cam ds-cam ok"><div class="es-ct"><b>Escanear nota</b><button class="es-x"><svg…/></button></div><div class="es-vf"><i></i><i></i><i></i><i></i><span class="es-ln"></span></div><p class="es-tip">Nota lida</p><button class="es-type">Digitar o código</button></div>
```

### Card de lista (celular)

No celular, a tabela vira card: título em cima, selo à direita, data com ícone e ações grandes embaixo.

**Use:**
- Ação principal (ver) antes da de excluir.
- Botões com 40 px de altura no celular.

**Evite:**
- Fundo colorido na faixa da data.

Nota:

```html
<div style="max-width:360px"><button class="gs-card es-nfc" data-nfit="45702"><span class="es-nft"><b>Nº 45702</b><span class="hs-bd md">Em ajuste</span></span><span class="es-nff">CANAA COMMERCE LTDA</span><span class="es-nfm">Série 1, GO<i></i>31.301.487/0001-76</span><span class="es-nfb"><span class="es-dt"><svg…/>3 dez, 11:12</span><b>R$ 1.204,90</b></span></button></div>
```

Lote:

```html
<article class="gs-card es-lot" style="max-width:360px"><div class="es-lh"><div><b>Doritos sweet chili 32g</b><span class="mu">Snacks</span></div><span class="hs-bd md">2 un</span></div><div class="es-ft"><span class="es-dt"><svg…/>1 dez, 14:15</span></div><div class="es-lb"><button class="gs-btn es-sm"><svg…/>Ver produto</button><button class="gs-btn es-sm es-dg"><svg…/>Registrar perda</button></div></article>
```

### Atalho com contagem

Linha clicável que leva a uma lista com pendências.

**Use:**
- Ícone de alerta laranja, título, apoio curto, número e seta.

**Evite:**
- Link de texto pequeno para pendência importante.

Padrão:

```html
<button class="gs-card es-adj" style="max-width:420px"><span class="tk-kic"><svg…/></span><span><b>Notas aguardando ajuste</b><small>Notas com diferença na conferência</small></span><span class="hs-bd md">2</span><svg…/></button>
```

### Produto com foto

Miniatura quadrada de 40 px com fundo branco ao lado do nome. Sem foto, mostra o ícone de caixa.

**Use:**
- Embaixo do nome: código de barras ou "Oculto na loja" em vermelho.
- No detalhe do produto, a foto vai a 120 px.

**Evite:**
- Foto esticada ou cortada.

Na tabela:

```html
<div style="display:flex;flex-direction:column;gap:16px"><div class="es-pn"><span class="es-ph"><img src="https://d28250becc7738f71de571da9895d6fe.cdn.bubble.io/f1759240532454x287402773418079500/agua_gas_indaia.webp" alt="" loading="lazy" onerror="this.remove()"><svg…/></span><div><span class="es-nm">Água com gás Indaiá</span><small class="es-sub">7896445490550</small></div></div><div class="es-pn"><span class="es-ph"><img src="https://d28250becc7738f71de571da9895d6fe.cdn.bubble.io/f1714719661994x139812524223265730/29.png" alt="" loading="lazy" onerror="this.remove()"><svg…/></span><div><span class="es-nm">&amp;Joy Barra Sortidas</span><span class="es-off">Oculto na loja</span></div></div><div class="es-pn"><span class="es-ph"><svg…/></span><div><span class="es-nm">Produto sem foto</span></div></div></div>
```

### Chave de acesso

Chave da nota em fonte de código, agrupada de 4 em 4, com cópia no clique. Links externos em lista, o oficial em destaque.

**Use:**
- Ícone de link externo à direita.
- Selo "Oficial" só no portal da SEFAZ.

**Evite:**
- Chave em texto corrido sem espaços.

Padrão:

```html
<div style="max-width:520px;display:flex;flex-direction:column;gap:16px"><button class="es-key"><code>5226 1106 2992 9700 0114 5500 3000 1264 7711 4132 2076</code><svg…/></button><div class="es-links"><button class="es-lk of"><span><b>Portal Nacional da NF-e <span class="tk-badge">Oficial</span></b><small>Consulta oficial da SEFAZ. Cole a chave e resolva o captcha para ver a nota completa.</small></span><svg…/></button><button class="es-lk"><span><b>Meu DANFE</b><small>Gera o espelho do DANFE em PDF a partir da chave. Prático quando só falta o documento para imprimir.</small></span><svg…/></button></div></div>
```

### Card de gôndola

Escolha de gôndola em grade. No celular vira lista com seta.

**Use:**
- Mostra quantos lotes a gôndola tem.
- Depois de escolher, a gôndola fica num card verde claro com o botão Trocar.

**Evite:**
- Lista sem busca quando há mais de 8 gôndolas.

Para escolher:

```html
<button class="gs-card rp-gc" style="width:240px"><span class="tk-kic"><svg…/></span><span class="rp-gn"><b>Pacto</b><small>215 lotes disponíveis</small></span><span class="rp-sel">Selecionar<svg…/></span></button>
```

Selecionada:

```html
<div class="gs-card rp-cur" style="max-width:420px;margin:0"><span class="tk-kic"><svg…/></span><span class="rp-gn"><small>Gôndola selecionada</small><b>Pacto</b><small>215 lotes disponíveis</small></span><button class="gs-btn es-sm">Trocar</button></div>
```

## Feedback

### Toast

Confirma que a ação terminou. Aparece no meio da tela. Some em 4 s; com Desfazer, em 6 s. Erro fica até fechar.

**Use:**
- Mensagem curta no particípio.
- Desfazer em exclusão e desativação.

**Evite:**
- Toast para erro de formulário.
- Ícone com fundo colorido.

Sucesso:

```html
<div class="gs-toasts gs" style="position:static"><div class="gs-toast" style="animation:none"><span class="gs-toast__ic"><svg…/></span><div class="gs-toast__tx">Usuário cadastrado</div><button class="gs-toast__x"><svg…/></button></div></div>
```

Com desfazer:

```html
<div class="gs-toasts gs" style="position:static"><div class="gs-toast" style="animation:none"><span class="gs-toast__ic"><svg…/></span><div class="gs-toast__tx">Usuário desativado</div><button class="gs-toast__act">Desfazer</button><button class="gs-toast__x"><svg…/></button></div></div>
```

Erro:

```html
<div class="gs-toasts gs" style="position:static"><div class="gs-toast gs-toast--error" style="animation:none"><span class="gs-toast__ic"><svg…/></span><div class="gs-toast__tx">Não foi possível salvar<small>Verifique a conexão e tente de novo.</small></div><button class="gs-toast__x"><svg…/></button></div></div>
```

### Modal

Cabeçalho com título e subtítulo, X secundário com borda, corpo e rodapé cinza com Cancelar e ação.

**Use:**
- 560 px; 440 px na confirmação.
- Dados em grid de 2 colunas: rótulo em cima, valor embaixo.

**Evite:**
- Lista de duas pontas espremida.
- Foco no X ao abrir.

Formulário:

```html
<div class="gs-modal gm ds-md"><div class="gm-hd"><div><h3>Cadastrar usuário</h3><p>Adicione um novo usuário à equipe.</p></div><button type="button" class="gs-modal__x" aria-label="Fechar"><svg…/></button></div><div class="gm-bd"><div class="gs-field"><label class="gs-label">Nome completo <i class="gs-req">*</i></label><input class="gs-input" placeholder="Ex.: João Silva Costa"></div><div class="gm-2"><div class="gs-field"><label class="gs-label">E-mail</label><input class="gs-input"></div><div class="gs-field"><label class="gs-label">Senha</label><input class="gs-input" type="password"></div></div></div><div class="gm-ft"><button class="gs-btn">Cancelar</button><button class="gs-btn gs-btn--primary"><svg…/>Cadastrar usuário</button></div></div>
```

Detalhe:

```html
<div class="gs-modal gm ds-md"><div class="gm-hd"><div><h3>Venda de R$ 21,40</h3><p>01/12/2026 às 17:03</p></div><button type="button" class="gs-modal__x" aria-label="Fechar"><svg…/></button></div><div class="gm-sc"><section class="vm-s"><dl class="hs-dl"><div><dt>Gôndola</dt><dd>Tratortem</dd></div><div><dt>Canal</dt><dd>App</dd></div><div><dt>Meio de pagamento</dt><dd>PIX</dd></div><div><dt>Cliente</dt><dd>Pedro Henrique Lima</dd></div></dl></section></div></div>
```

Confirmação:

```html
<div class="gs-modal gm gm-sm ds-md"><div class="gm-hd"><div><h3>Desativar usuário?</h3></div><button class="gs-modal__x"><svg…/></button></div><div class="gm-bd"><p class="gm-tx">Eduardo Peixoto perde o acesso ao sistema até ser ativado de novo.</p></div><div class="gm-ft"><button class="gs-btn">Cancelar</button><button class="gs-btn gs-btn--danger-solid">Desativar</button></div></div>
```

### Estado vazio

Quando um filtro ou período não tem dados.

**Use:**
- Diz o que está vazio e como mudar.

**Evite:**
- Ilustração grande.

Padrão:

```html
<div class="cd" style="margin:0"><div class="gs-emptystate"><span class="gs-emptystate__ic"><svg…/></span><b>Nenhuma reposição no período</b><p>Altere o período ou a gôndola e gere o relatório de novo.</p></div></div>
```

### Carregamento

Blocos cinza no formato da página, só em páginas pesadas.

**Use:**
- Título aparece na hora; conteúdo entra com fade curto.

**Evite:**
- Animação em toda troca de página.
- Spinner no meio da tela.

Página de histórico:

```html
<div class="sk-wrap" role="status" aria-label="Carregando"><div class="sk-row sk-k4"><div class="sk-card"><span class="sk" style="width:40%;height:12px"></span><span class="sk" style="width:60%;height:22px"></span></div><div class="sk-card"><span class="sk" style="width:40%;height:12px"></span><span class="sk" style="width:60%;height:22px"></span></div><div class="sk-card"><span class="sk" style="width:40%;height:12px"></span><span class="sk" style="width:60%;height:22px"></span></div><div class="sk-card"><span class="sk" style="width:40%;height:12px"></span><span class="sk" style="width:60%;height:22px"></span></div></div><div class="sk-flt"><span class="sk" style="width:220px;height:42px;border-radius:10px"></span><span class="sk" style="width:220px;height:42px;border-radius:10px"></span><span class="sk" style="width:220px;height:42px;border-radius:10px"></span></div><div class="sk-card sk-tb"><div class="sk-th"></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div><div class="sk-tr"><span class="sk" style="width:28%;height:12px"></span><span class="sk" style="width:14%;height:12px"></span><span class="sk" style="width:12%;height:12px"></span><span class="sk" style="width:16%;height:12px"></span></div></div></div>
```

### Alerta de erro

Faixa acima dos campos quando o erro é do formulário inteiro, não de um campo (ex.: e-mail ou senha incorretos).

**Use:**
- Ícone vermelho só com o traço, sem fundo.
- Uma frase curta dizendo o que aconteceu.
- Erro de um campo só fica embaixo do campo.

**Evite:**
- Bolinha com fundo vermelho.
- Toast para erro de formulário.

Padrão:

```html
<div class="lgn-er" style="margin:0"><svg…/><span>E-mail ou senha incorretos.</span></div>
```

Com explicação:

```html
<div class="lgn-er" style="margin:0"><svg…/><span><b>Não foi possível entrar</b>Sua conta está desativada. Fale com o gestor da sua equipe.</span></div>
```

## Formulário

### Campo de texto

Rótulo em cima, mensagem embaixo. O erro some quando a pessoa corrige.

**Use:**
- No máximo 2 campos por linha.
- 13 px no desktop, 16 px no celular.
- Asterisco vermelho em obrigatório.

**Evite:**
- Placeholder no lugar do rótulo.
- Brilho azul no foco.

Padrão:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">Nome completo <i class="gs-req">*</i></label><input class="gs-input" placeholder="Ex.: João Silva Costa"></div>
```

Preenchido:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">Nome completo</label><input class="gs-input" value="Ana Souza"></div>
```

Foco:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">E-mail</label><input class="gs-input" value="ana@" style="border-color:var(--primary)"></div>
```

Erro:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">E-mail <i class="gs-req">*</i></label><input class="gs-input" value="ana@" aria-invalid="true"><span class="gs-error">Informe um e-mail válido.</span></div>
```

Desativado:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">E-mail</label><input class="gs-input" value="eduardo@getsnack.com.br" disabled><span class="gs-help">O e-mail não pode ser alterado.</span></div>
```

Senha:

```html
<div class="gs-field" style="width:100%"><label class="gs-label">Senha</label><div class="us-pw"><input class="gs-input" type="password" value="12345678"><button type="button" class="us-eye"><svg…/></button></div><span class="gs-help">Mínimo de 8 caracteres.</span></div>
```

### Seletor

Toda escolha em lista usa o seletor do sistema. Nunca o select do navegador.

**Use:**
- Em filtro: rótulo dentro do botão.
- Em formulário: rótulo em cima e largura total.

**Evite:**
- select nativo.
- Chips para escolher uma opção.

Fechado:

```html
<div class="dd fs"><button class="fb"><span>Status</span><b>Todos</b><svg…/></button></div>
```

Aberto:

```html
<div class="dd fs"><button class="fb open"><span>Status</span><b>Todos</b><svg…/></button><div class="pp fs-pp"><button class="on">Todos<svg…/></button><button>Ativos</button><button>Inativos</button></div></div>
```

Em formulário:

```html
<div class="gs-field" style="width:100%"><span class="gs-label">Gôndola</span><div class="dd fs fs-field"><button class="fb"><b>Todas as gôndolas</b><svg…/></button></div></div>
```

### Seletor de período

Tempo é sempre seletor com opções prontas e Personalizado com De, Até e Aplicar.

**Use:**
- Hoje, Ontem, Últimos 7 dias, Últimos 30 dias, Este mês, Mês passado, Personalizado.

**Evite:**
- Chips com datas soltas.
- Agrupar a tabela por dia no lugar de filtrar.

Fechado:

```html
<div class="dd"><button class="fb"><span>Período</span><b>Últimos 7 dias</b><svg…/></button></div>
```

Personalizado aberto:

```html
<div class="dd"><button class="fb open"><span>Período</span><b>Personalizado</b><svg…/></button><div class="pp"><button>Hoje</button><button>Ontem</button><button>Últimos 7 dias</button><button>Últimos 30 dias</button><button>Este mês</button><button>Mês passado</button><button class="on">Personalizado<svg…/></button><div class="cu"><label>De<input type="date" value="2026-11-10"></label><label>Até<input type="date" value="2026-11-21"></label><button class="ap">Aplicar</button></div></div></div>
```

### Opção única

Escolha única entre 2 ou 3 opções num formulário: pílulas com bolinha que vira check.

**Use:**
- Até 3 opções com texto curto.
- Texto de apoio embaixo explicando a opção escolhida, quando necessário.

**Evite:**
- Mais de 3 opções (use seletor).
- Segmento cinza de baixo contraste.

Nenhuma escolhida:

```html
<div class="tk-chips"><button class="tk-cp rd"><span class="bx"><svg…/></span>Gestor</button><button class="tk-cp rd"><span class="bx"><svg…/></span>Repositor</button><button class="tk-cp rd"><span class="bx"><svg…/></span>Financeiro</button></div>
```

Escolhida:

```html
<div class="tk-chips"><button class="tk-cp rd"><span class="bx"><svg…/></span>Recorrente</button><button class="tk-cp rd"><span class="bx"><svg…/></span>Por um período</button><button class="tk-cp rd on"><span class="bx"><svg…/></span>Apenas uma vez</button></div>
```

### Barra de filtros

Busca e seletores na mesma linha, acima da tabela. "Limpar filtros" só aparece quando algo mudou.

**Use:**
- Busca ocupa o espaço que sobra.
- No celular, cada filtro ocupa a linha toda.

**Evite:**
- Filtros em chips.
- Botão "Aplicar" para filtros simples.

Sem filtros:

```html
<div class="flt" style="width:100%;margin:0"><label class="srch tk-grow"><svg…/><input placeholder="Buscar por tarefa ou repositor"></label><div class="dd fs"><button class="fb"><span>Repositor</span><b>Todos</b><svg…/></button></div><div class="dd"><button class="fb"><span>Período</span><b>Últimos 7 dias</b><svg…/></button></div></div>
```

Com filtro ativo:

```html
<div class="flt" style="width:100%;margin:0"><label class="srch tk-grow"><svg…/><input value="limpar"></label><div class="dd fs"><button class="fb"><span>Repositor</span><b>Ana</b><svg…/></button></div><div class="dd"><button class="fb"><span>Período</span><b>Últimos 7 dias</b><svg…/></button></div><button class="tk-clear">Limpar filtros</button></div>
```

### Painel lateral de filtros

Filtros avançados abrem num painel à direita, por cima da página, com Limpar e Aplicar no rodapé.

**Use:**
- Abre pelo botão "Filtros" com contador de filtros ativos.
- Fecha no X, no fundo escuro ou no Esc.

**Evite:**
- Painel para filtros que cabem na barra.

Aberto:

```html
<div class="ds-drw"><div class="vd-drw" role="dialog" aria-modal="true" aria-label="Filtros"><header><h3>Filtros</h3><button class="gs-modal__x" style="position:static" data-vx="" aria-label="Fechar"><svg…/></button></header>
 <div class="vd-dbody"><section><h4>Canal</h4><button class="vd-ck" data-fk="canal" data-fv="App" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">App</span><em>243</em></button><button class="vd-ck" data-fk="canal" data-fv="Maquininha" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Maquininha</span><em>101</em></button></section><section><h4>Categoria</h4><button class="vd-ck" data-fk="cat" data-fv="Snacks" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Snacks</span><em>47</em></button><button class="vd-ck" data-fk="cat" data-fv="Refrigerantes" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Refrigerantes</span><em>161</em></button><button class="vd-ck" data-fk="cat" data-fv="Bebidas" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Bebidas</span><em>48</em></button><button class="vd-ck" data-fk="cat" data-fv="Doces" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Doces</span><em>71</em></button><button class="vd-ck" data-fk="cat" data-fv="Balas" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Balas</span><em>28</em></button><button class="vd-ck" data-fk="cat" data-fv="Energéticos" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Energéticos</span><em>56</em></button><button class="vd-ck" data-fk="cat" data-fv="Biscoitos" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Biscoitos</span><em>28</em></button><button class="vd-ck" data-fk="cat" data-fv="Barras" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Barras</span><em>12</em></button></section><section><h4>Pagamento</h4><button class="vd-ck" data-fk="pay" data-fv="PIX" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">PIX</span><em>245</em></button><button class="vd-ck" data-fk="pay" data-fv="Crédito" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Crédito</span><em>54</em></button><button class="vd-ck" data-fk="pay" data-fv="Débito" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Débito</span><em>26</em></button><button class="vd-ck" data-fk="pay" data-fv="Voucher" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Voucher</span><em>17</em></button><button class="vd-ck" data-fk="pay" data-fv="Carteira" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Carteira</span><em>2</em></button></section><section><h4>Gôndola</h4><button class="vd-ck" data-fk="gond" data-fv="IPOG 4º" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">IPOG 4º</span><em>32</em></button><button class="vd-ck" data-fk="gond" data-fv="Center X" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Center X</span><em>25</em></button><button class="vd-ck" data-fk="gond" data-fv="Tratortem" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Tratortem</span><em>61</em></button><button class="vd-ck" data-fk="gond" data-fv="ReGra" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">ReGra</span><em>76</em></button><button class="vd-ck" data-fk="gond" data-fv="Vittá" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Vittá</span><em>21</em></button><button class="vd-ck" data-fk="gond" data-fv="Pacto" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Pacto</span><em>45</em></button><button class="vd-ck" data-fk="gond" data-fv="IPOG 2º" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">IPOG 2º</span><em>30</em></button><button class="vd-ck" data-fk="gond" data-fv="Rede JS" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Rede JS</span><em>14</em></button><button class="vd-ck" data-fk="gond" data-fv="Carpal" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Carpal</span><em>8</em></button><button class="vd-ck" data-fk="gond" data-fv="URBS Aluga" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">URBS Aluga</span><em>14</em></button><button class="vd-ck" data-fk="gond" data-fv="Sem gôndola" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Sem gôndola</span><em>3</em></button><button class="vd-ck" data-fk="gond" data-fv="Pontua" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Pontua</span><em>7</em></button><button class="vd-ck" data-fk="gond" data-fv="Tencel" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Tencel</span><em>8</em></button></section><section><h4>Faixa de valor</h4><button class="vd-ck" data-fk="faixa" data-fv="Até R$ 10" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Até R$ 10</span><em>170</em></button><button class="vd-ck" data-fk="faixa" data-fv="R$ 10 a R$ 30" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">R$ 10 a R$ 30</span><em>162</em></button><button class="vd-ck" data-fk="faixa" data-fv="R$ 30 a R$ 60" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">R$ 30 a R$ 60</span><em>12</em></button><button class="vd-ck" data-fk="faixa" data-fv="Acima de R$ 60" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Acima de R$ 60</span><em>0</em></button></section><section><h4>Cupom</h4><button class="vd-ck" data-fk="cupom" data-fv="Sem cupom" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Sem cupom</span><em>334</em></button><button class="vd-ck" data-fk="cupom" data-fv="Com cupom" role="checkbox" aria-checked="false"><span class="gs-box"><svg…/></span><span class="l">Com cupom</span><em>10</em></button></section></div>
 <footer><button class="gs-btn" data-vclr="">Limpar</button><button class="gs-btn gs-btn--primary" data-vapply="" style="flex:1">Ver 344 transações</button></footer></div></div>
```

### Seletor de quantidade

Botões de menos e mais ao lado de um campo numérico. Nunca passa do máximo disponível.

**Use:**
- Mostra o máximo ao lado ("de 12 un").
- No celular, botões de 48 px.

**Evite:**
- Campo de número nativo com setinhas.

Padrão:

```html
<div class="rp-st"><button class="gs-btn"><svg…/></button><input class="gs-input" value="1"><button class="gs-btn"><svg…/></button><span class="mu">de 12 un</span></div>
```

### Seletor com grupos

Seletor do sistema com as opções separadas por grupo, nome do grupo pequeno em cinza. Começa com "Selecione…" em cinza.

**Use:**
- No celular vira o seletor nativo do aparelho (roleta no iPhone, lista no Android).
- Use quando há muitas opções de uma escolha só (ex.: motivo da perda).
- Grupos separados por linha fina.

**Evite:**
- Pílulas para mais de 5 opções.
- Select nativo do navegador.

Aberto:

```html
<div class="dd fs fs-field"><button type="button" class="fb ph open"><b>Selecione o motivo</b><svg…/></button><div class="pp fs-pp"><div class="fs-gh">Retorno ao estoque (CD ou ilha)</div><button type="button">Erro de entrada</button><div class="fs-gh">Descarte</div><button type="button">Vencido / validade</button><button type="button">Avariado / danificado</button><button type="button">Furto</button><button type="button">Outro</button></div></div>
```

### Adicionar foto

Quadrado tracejado com ícone de imagem e um + verde. Tocar abre a galeria ou a câmera; com foto, mostra a imagem e "Trocar foto".

**Use:**
- 112 px, ao lado do nome no computador e acima no celular.

**Evite:**
- Botão "Trocar foto" quando ainda não tem foto.

Sem foto:

```html
<label class="es-addph"><span class="es-adi"><svg…/><em><svg…/></em></span><small>Adicionar foto</small></label>
```

## Fundamentos

### Ícones



Sem descrição no catálogo em texto. Veja em `getsnack/design-system/index.html`.

## Navegação

### Menu lateral

Menu escuro à esquerda com seções recolhíveis. Muda conforme o dispositivo.

**Use:**
- Desktop (≥1024 px): menu aberto, 248 px. O ícone de três linhas ao lado do título recolhe para só ícones (72 px). Teste no exemplo acima.
- Recolhido: o nome aparece ao passar o mouse.
- Celular e tablet (<1024 px): menu escondido; botão de menu no topo abre como gaveta por cima do conteúdo, com fundo escurecido.
- Rodapé com o perfil; o popup do perfil tem Design System e Sair. "Sair" também fica no fim do menu.

**Evite:**
- Breadcrumb no desktop.
- Menu fixo aberto no celular.

### Cabeçalho de página

Título com o ícone de recolher menu. Em subpáginas: linha com menu e Voltar, título embaixo e uma linha de contexto.

**Use:**
- Página do menu: só o título.
- Subpágina: Voltar com seta e texto.
- Ações da página à direita.

**Evite:**
- Subtítulo explicativo em página do menu.
- Voltar só com seta no desktop.

Página do menu:

```html
<div class="ph" style="margin:0"><div class="ph-l"><button class="ph-mn"><svg…/></button><div class="ph-t"><h1>Tarefas</h1></div></div><div class="ph-a"><button class="btn pri"><svg…/>Nova tarefa</button></div></div>
```

Subpágina:

```html
<div class="ph has-bk" style="margin:0"><div class="ph-l"><button class="ph-mn"><svg…/></button><div class="ph-t"><button class="ph-bk"><svg…/><span>Voltar</span></button><h1>Relatório de conferência</h1><p>Pacto, contagem em 30/11/2026 às 11:55</p></div></div><div class="ph-a"><button class="btn pri"><svg…/>Exportar PDF</button></div></div>
```

### Abas da página

Troca de visão dentro da mesma página.

**Use:**
- Rótulos curtos; aba ativa em verde.

**Evite:**
- Usar abas como filtro de dados.

Padrão:

```html
<div class="seg"><button class="on">Conciliação</button><button>Transações</button><button>Não pagas</button></div>
```

### Paginação

Rodapé da tabela com o total exibido e setas.

**Use:**
- Texto "Mostrando 1–10 de 48 sessões".
- Seta desativada na primeira e na última página.

**Evite:**
- Números de página longos.

Padrão:

```html
<div class="cd tk-tbl" style="margin:0"><div class="pgn"><span>Mostrando 1–10 de 48 sessões</span><div><span>1 / 5</span><button class="pgb pv" data-pg="prev" aria-label="Página anterior" disabled><svg…/></button><button class="pgb nx" data-pg="next" aria-label="Próxima página"><svg…/></button></div></div></div>
```

## Relatórios

### Cabeçalho do relatório

Logo, data de geração, tipo do relatório pequeno e o nome de quem recebe grande.

**Use:**
- Nome do destinatário em destaque.

**Evite:**
- Sobretítulo "Marca, Módulo".
- Tag em pílula para o nome.

Padrão:

```html
<div class="rp-paper ds-paper"><header class="rp-h" style="margin:0!important"><div class="rp-br1"><svg…/><em>Gerado em 01/12/2026 19:24</em></div><span class="rp-ty">Relatório de conferência</span><h1>ReGra</h1><p>Período: <b>31/10/2026 a 30/11/2026</b> (30 dias, horário de São Paulo).</p></header></div>
```

### Tabela do relatório

Linhas e colunas marcadas. Cabeçalho verde, laranja para pago fora do previsto, vermelho para não pago.

**Use:**
- Total no rodapé.

**Evite:**
- Tabela sem linhas.

Padrão:

```html
<div class="rp-paper ds-paper"><table class="rp-t"><thead><tr><th>Produto</th><th class="r">Unidades</th><th class="r">Valor</th></tr></thead><tbody><tr><td>Coca Cola 350ml</td><td class="r">8</td><td class="r">R$ 48,20</td></tr><tr><td>Coca Cola Zero 350ml</td><td class="r">7</td><td class="r">R$ 42,60</td></tr></tbody><tfoot><tr><td>Total</td><td class="r">15</td><td class="r">R$ 90,80</td></tr></tfoot></table></div>
```

Pago fora do previsto:

```html
<div class="rp-paper ds-paper"><section class="rp-warn" style="margin:0"><table class="rp-t"><thead><tr><th>Produto</th><th class="r">Valor pago</th></tr></thead><tbody><tr><td>Monster Zero Açúcar 473ml</td><td class="r">R$ 188,50</td></tr></tbody></table></section></div>
```

Não pago:

```html
<div class="rp-paper ds-paper"><section class="rp-bad" style="margin:0"><table class="rp-t"><thead><tr><th>Produto</th><th class="r">Não pago</th></tr></thead><tbody><tr><td>Trento Massimo Duo 25g</td><td class="r">3</td></tr></tbody></table></section></div>
```

### Quadro de resultado

Card branco; muda só a cor do ícone.

**Use:**
- Número à direita, separado por linha fina.

**Evite:**
- Borda ou fundo colorido.

Sem divergência:

```html
<div class="rp-paper ds-paper"><div class="rp-res" style="margin:0"><span class="rp-ri"><svg…/></span><div class="rp-rt"><h3>Conferência sem divergência</h3><p>Todos os 7 produtos bateram com o esperado.</p></div><div class="rp-rn"><b>0</b><span>Itens não pagos</span></div></div></div>
```

Com divergência:

```html
<div class="rp-paper ds-paper"><div class="rp-res bad" style="margin:0"><span class="rp-ri"><svg…/></span><div class="rp-rt"><h3>Conferência com 20 produtos divergentes</h3><p>67 unidades saíram da gôndola sem passar pelo caixa.</p></div><div class="rp-rn"><b>67</b><span>Itens não pagos</span></div></div></div>
```
