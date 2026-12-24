#!/usr/bin/env node
// Validação estática do Design System GetSnack: classes, estilo e responsividade.
//
//   node lint.mjs arquivo1.tsx pasta/ ...   valida arquivos inteiros
//   node lint.mjs --changed [--base main]   valida só as linhas adicionadas (git diff + não rastreados)
//   node lint.mjs --hook                    modo hook do Claude Code (lê o JSON da ferramenta no stdin)
//   node lint.mjs src --baseline .ds-baseline.json
//                                           valida arquivos inteiros, mas só falha se algum arquivo
//                                           tiver MAIS erros de uma regra do que na linha de base
//   ... --baseline .ds-baseline.json --update-baseline   grava a linha de base atual
//   --json                                  saída em JSON
//
// Sai com código 1 se houver ERRO (no modo hook, 2, para o Claude ver e corrigir).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { findDs, loadDs, projectClasses, projectRoot, RGB, rgbHex } from './ds.mjs';

const EXT = /\.(tsx|jsx|ts|js|mjs|html|css)$/;
const MOBILE_W = 390;
// Tailwind padrão (v4) → px
const TW_TEXT = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48 };
const TW_ROUNDED = { xs: 2, sm: 4, md: 6, lg: 8, xl: 12, '2xl': 16, '3xl': 24, '4xl': 32 };
const TW_BP = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };
const CONVERSA = /\b(fique tranquilo|aqui você (vê|pode|encontra)|não se preocupe|vamos lá|prontinho|oba)\b/i;

const TW_COR = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const TW_USO = 'bg|text|border(?:-[trblxy])?|ring|fill|stroke|from|via|to|divide|outline|placeholder|shadow|accent|caret|decoration';
const NOMES = 'red|green|blue|yellow|orange|purple|pink|brown|gr[ae]y|(?:light|dark|medium|dim|pale|deep|hot)(?:gr[ae]y|green|blue|red|orange|pink|yellow)|navy|teal|lime|aqua|cyan|magenta|maroon|olive|silver|gold|crimson|tomato|coral|salmon|indigo|violet|beige|ivory|khaki';
// Variáveis que vêm de bibliotecas ou do tema padrão do Tailwind, não do CSS do projeto.
const VAR_LIB = new RegExp(`^--(tw|radix|vaul|sonner|normal|success|error|spacing|breakpoint|container|text|font|leading|tracking|radius|shadow|ease|animate|blur|color-(white|black|(${TW_COR})-))`);
const nomeProprio = (fonte, n) => new RegExp(`\\b(?:function|const|let|var)\\s+${n}\\b|(?:const|let|var)\\s*\\{[^}]*\\b${n}\\b[^}]*\\}\\s*=|import[^;]*\\b${n}\\b[^;]*from|\\b(?:async\\s+)?${n}\\s*\\([^()]*\\)\\s*\\{`).test(fonte);

// Apaga comentários sem mudar a contagem de linhas.
const vazio = (s) => s.replace(/[^\n]/g, ' ');
export function semComentarios(text, isCss) {
  text = text.replace(/(?<![\w'"`*])\/\*[\s\S]*?\*\//g, vazio).replace(/<!--[\s\S]*?-->/g, vazio);
  return isCss ? text : text.replace(/(^|[ \t])\/\/.*$/gm, vazio).replace(/^[ \t]*\*.*$/gm, vazio);
}

// Números em px de uma expressão: 13, '13px', '1.5rem', cond ? 13 : 15. Ignora %, em, vw e contas.
function pxDe(expr) {
  if (/\w\(/.test(expr)) return [];
  const q = expr.indexOf('?');
  const v = q >= 0 && expr[q + 1] !== '.' ? expr.slice(q + 1) : expr;
  return [...v.matchAll(/(?<![\w.#-])(\d*\.?\d+)(px|rem|%|[a-z]+)?(?![\w.])/g)]
    .filter((m) => !m[2] || m[2] === 'px' || m[2] === 'rem').map((m) => (m[2] === 'rem' ? m[1] * 16 : +m[1]));
}
const props = (raw, css, js, isCss) => [...raw.matchAll(isCss
  ? new RegExp(`(?<![\\w-])${css}\\s*:\\s*([^;}]+)`, 'g')
  : new RegExp(`(?<![\\w-])(?:${css}\\s*:\\s*([^;}"'\`]+)|${js}\\s*(?::|=\\{?)\\s*([^,};]+))`, 'g'))].flatMap((m) => pxDe(m[1] ?? m[2]));
const twPx = (raw, re) => [...raw.matchAll(re)].map((m) => (m[2] === 'rem' ? m[1] * 16 : +m[1]));

// Conteúdo de className={…} até a chave que fecha (ou o fim da linha).
function ateFechar(s) {
  for (let i = 0, d = 1; i < s.length; i++) if (s[i] === '{') d++; else if (s[i] === '}' && !--d) return s.slice(0, i);
  return s;
}

// Botões só com ícone e sem nome acessível. Percorre as chaves para não parar no ">" de uma arrow function.
export function botoesSemNome(text) {
  const out = [];
  for (const m of text.matchAll(/<(button|DeskButton|Button)(?=[\s>])/g)) {
    let i = m.index + m[0].length, d = 0, q = '';
    for (; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'" || c === '`') q = c;
      else if (c === '{') d++; else if (c === '}') d--; else if (c === '>' && !d) break;
    }
    const attrs = text.slice(m.index, i), fim = text.indexOf(`</${m[1]}>`, i);
    if (fim < 0 || attrs.endsWith('/') || /aria-label|title=|\{\s*\.\.\.|dangerouslySetInnerHTML/.test(attrs)) continue;
    const dentro = text.slice(i + 1, fim);
    // Texto, expressão ou imagem com alt dão nome; na dúvida, não acusa.
    if (!/<svg|<[A-Z]/.test(dentro) || /\balt=|<title|aria-label/.test(dentro)) continue;
    const resto = dentro.replace(/<svg\b[^>]*\/>|<svg[\s\S]*?<\/svg>/g, '').replace(/<[A-Z][\w.]*(?:[^<>{}]|\{[^{}]*\})*\/>/g, '').replace(/<\/?(?:span|div|i)\b(?:[^<>{}]|\{(?:[^{}]|\{[^{}]*\})*\})*>/g, '');
    if (resto.trim()) continue;
    const ini = text.slice(0, m.index).split('\n').length;
    out.push({ ini, fim: ini + text.slice(m.index, fim).split('\n').length - 1 });
  }
  return out;
}

export function lintText(original, { file = 'trecho', ds, local = new Set(), only = null }) {
  const isCss = file.endsWith('.css');
  const vars = local.vars ?? new Map();
  const text = semComentarios(original, isCss);
  const originais = original.split('\n');
  const out = [];
  const near = (set, n, tol = 0) => [...set].some((v) => Math.abs(v - n) <= tol);
  const list = (set) => [...set].sort((a, b) => a - b).join(', ');
  const nativos = ['alert', 'confirm', 'prompt'].filter((n) => !nomeProprio(text, n));
  // Cores antigas do projeto (@theme): --color-primary com valor fora do DS → bg-primary, text-primary…
  const antiga = (v) => { const h = /^#[0-9a-fA-F]{3,8}$/.test(vars.get(v) ?? '') && ds.hex6(vars.get(v)); return h && !ds.colors.has(h) ? h : null; };
  const twAntigas = [...vars.keys()].filter((v) => v.startsWith('--color-') && antiga(v)).map((v) => v.slice(8)).sort((a, b) => b.length - a.length);
  const reAntigas = twAntigas.length ? new RegExp(`(?<![\\w-])(?:${TW_USO})-(${twAntigas.join('|')})(?![\\w-])`, 'g') : null;

  if (!isCss) for (const b of botoesSemNome(text)) {
    if (only && ![...only].some((l) => l >= b.ini && l <= b.fim)) continue;
    out.push({ file, line: b.ini, sev: 'ERRO', rule: 'icone-sem-nome', msg: 'Botão só com ícone precisa de title e aria-label.', code: originais[b.ini - 1].trim().slice(0, 140) });
  }

  // Definição de token (--x: #hex) é onde a cor deve estar escrita, mesmo com tudo em uma linha só.
  (isCss ? text.replace(/--[\w-]+\s*:[^;{}]*/g, vazio) : text).split('\n').forEach((raw, i) => {
    const ln = i + 1;
    if (only && !only.has(ln)) return;
    if (!raw.trim()) return;
    const t = originais[i].trim();
    const add = (sev, rule, msg) => out.push({ file, line: ln, sev, rule, msg, code: t.slice(0, 140) });

    // ── Classes ────────────────────────────────────────────────
    if (!isCss) {
      const vistas = new Set();
      const semCss = (c) => add('ERRO', 'classe-sem-css', `"${c}" é do DS, mas o CSS dela não está neste projeto: a tela sai sem estilo. Use o componente React equivalente (referencias/react.md) ou traga o CSS do DS.`);
      if (!/\b(?:local|session)Storage\b|[gs]etItem|storageKey|queryKey|\bimport\b|\bfrom\s/.test(raw))
        for (const [, c] of raw.replace(/\bkey=(?:\{[^}]*\}|(['"]).*?\1)/g, '').matchAll(/(?<=["'`\s{])(gs-[a-z0-9][\w-]*)/g)) {
          if (vistas.has(c)) continue;
          vistas.add(c);
          if (ds.classes.has(c)) { if (!local.has(c)) semCss(c); }
          else if (local.has(c)) add('AVISO', 'classe-local', `"${c}" não existe no DS (só no CSS do projeto). Prefira o componente equivalente do DS.`);
          else add('ERRO', 'classe-inventada', `"${c}" não existe no DS nem no CSS do projeto. Não invente classes: use as do catálogo.`);
        }
      // Classes do DS sem o prefixo gs- (dd, fb, pp, tk-cp…): só dentro de class/className.
      for (const [, a, b] of raw.matchAll(/\bclass(?:Name)?=(?:["']([^"']*)["']|\{(.*))/g))
        for (const s of a != null ? [a] : [...ateFechar(b).matchAll(/(?<![=!]=\s*)(["'`])(.*?)\1/g)].map((m) => m[2]))
          for (const c of s.split(/[\s${}]+/)) if (c && !vistas.has(c) && !c.startsWith('gs-') && ds.classes.has(c) && !local.has(c)) { vistas.add(c); semCss(c); }
    }

    // ── Variáveis ──────────────────────────────────────────────
    for (const [, v, pad] of raw.matchAll(/(?:\bvar|-)\(\s*(--[\w-]+)\s*(,)?/g)) {
      if (vars.has(v)) {
        const h = antiga(v);
        if (h) add('ERRO', 'cor-antiga', `${v} vale ${h}, da paleta antiga. Use o token do DS de mesma função.`);
      } else if (ds.tokens.has(v)) add('ERRO', 'token-nao-importado', `${v} é do DS, mas não está definido neste projeto: a cor/medida some. Importe css/tokens.css do DS no CSS do projeto.`);
      else if (!pad && !VAR_LIB.test(v)) add('ERRO', 'token-inexistente', `${v} não existe no DS nem no projeto. Confira o nome em css/tokens.css.`);
    }
    if (reAntigas) for (const [c] of raw.matchAll(reAntigas)) add('ERRO', 'cor-antiga', `"${c}" usa a paleta antiga do projeto. Use o token do DS, ex.: bg-(--primary).`);

    // ── Estilo ─────────────────────────────────────────────────
    {
      const cor = (txt, c) => {
        if (!ds.colors.has(c)) add('ERRO', 'cor-fora-do-ds', `${txt} não é cor do DS. Use um token de css/tokens.css.`);
        else if (ds.tokenByHex[c] && txt.startsWith('#')) add('AVISO', 'cor-sem-token', `${txt} escrito na mão: use ${ds.tokenByHex[c]}.`);
      };
      for (const m of raw.matchAll(/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g)) {
        const antes = raw.slice(0, m.index);
        if (/(?:\b(?:href|id|to|htmlFor|xlinkHref)=\{?["'`]|url\(["']?|&)$/.test(antes)) continue;
        // "#123" curto só é cor dentro de um valor de estilo; em texto é número de pedido.
        if (m[0].length < 6 && !isCss && !/(?:["'`[(,]|(?:solid|dashed|dotted|\dpx|%,?)\s|(?:color|background|border|fill|stroke|shadow)[\w-]*\s*:\s*)$/.test(antes)) continue;
        if (ds.hex6(m[0]) === '#ffffff' && /(?<![\w-])color\s*:[^,;]*$/.test(antes)) continue; // texto branco sobre cor
        cor(m[0], ds.hex6(m[0]));
      }
      for (const m of raw.matchAll(RGB)) cor(m[0] + (m[0].startsWith('rgba') ? ',…)' : ')'), rgbHex(m));
      for (const [, n] of raw.matchAll(new RegExp(`(?:[cC]olor|background|fill|stroke)\\s*(?::|=)\\s*${isCss ? '' : `["'\`]`}\\s*(${NOMES})(?![\\w-])`, 'g'))) add('ERRO', 'cor-fora-do-ds', `"${n}" não é cor do DS. Use um token de css/tokens.css.`);
      if (!isCss) for (const [c] of raw.matchAll(new RegExp(`(?<![\\w-])(?:${TW_USO})-(?:${TW_COR})-(?:50|[1-9]00|950)(?![\\w-])`, 'g'))) add('ERRO', 'cor-fora-do-ds', `"${c}" é da paleta do Tailwind, não do DS. Use um token, ex.: text-(--danger).`);
    }

    const sizes = [
      ...props(raw, 'font-size', 'fontSize', isCss),
      ...twPx(raw, /\btext-\[(\d*\.?\d+)(px|rem)\]/g),
      ...[...raw.matchAll(/(?<![\w-])text-(xs|sm|base|lg|xl|[2-5]xl)(?![\w-])/g)].map((m) => TW_TEXT[m[1]]),
    ];
    for (const s of new Set(sizes)) if (s && !ds.fontSizes.has(s)) add('ERRO', 'fonte-fora-da-escala', `fonte ${s}px fora da escala do DS (${list(ds.fontSizes)}).`);

    const radii = [
      ...props(raw, 'border-radius', 'borderRadius', isCss),
      ...twPx(raw, /\brounded(?:-[trblxyse]{1,2})?-\[(\d*\.?\d+)(px|rem)\]/g),
      ...[...raw.matchAll(/\brounded(?:-[trblxyse]{1,2})?-(xs|sm|md|lg|xl|[234]xl)(?![\w-])/g)].map((m) => {
        // Com os tokens do DS importados, rounded-md… passa a valer o --radius-* do DS.
        const v = parseFloat(vars.get(`--radius-${m[1]}`)); return Number.isNaN(v) ? TW_ROUNDED[m[1]] : v;
      }),
    ];
    for (const r of new Set(radii)) if (r !== 0 && !ds.radii.has(r)) add('ERRO', 'raio-fora-da-escala', `raio ${r}px fora do DS (${list(ds.radii)}). Card 14, tabela/campo/botão 10, selo 999.`);

    if (!isCss && /<select(?![\w-])/.test(raw)) add('ERRO', 'select-nativo', '<select> nativo é proibido: use o Seletor do sistema (.gs-select/.dd).');
    if (/·|&middot;|\\u00b7/.test(raw)) add('ERRO', 'bolinha-separadora', 'Não separe informações com "·": use vírgula, quebra de linha ou colunas.');
    if (/:focus[^{]*\{[^}]*box-shadow\s*:\s*(?!none)/.test(raw) || /\bfocus(?:-visible)?:(ring|shadow)/.test(raw))
      add('ERRO', 'foco-com-brilho', 'Foco sem brilho/sombra: só a borda var(--primary).');
    if (/font-family\s*:(?![^;]*(Montserrat|inherit|var\())/i.test(raw) || /fontFamily\s*:\s*['"`](?![^,}]*(Montserrat|inherit|var\())/.test(raw))
      add('ERRO', 'fonte-familia', 'A fonte do DS é Montserrat.');
    if (/text-transform\s*:\s*uppercase|textTransform\s*:\s*['"]uppercase/.test(raw) || (/class(?:Name)?=/.test(raw) && /(?<![\w-])uppercase(?![\w-])/.test(raw)))
      add('AVISO', 'caixa-alta', 'Sem caixa alta em botões, cabeçalhos de tabela e títulos.');
    if (/letter-spacing\s*:\s*0?\.\d|letterSpacing\s*:(?!\s*['"]?0(?:['",\s}]|$))|(?<![\w-])tracking-(wide|wider|widest)\b/.test(raw))
      add('AVISO', 'espacamento-letras', 'Sem espaçamento de letras (letter-spacing).');
    if (!isCss && (/\bwindow\.(alert|confirm|prompt)\s*\(/.test(raw) || nativos.some((n) => new RegExp(`(?<![\\w.])${n}\\s*\\(`).test(raw))))
      add('ERRO', 'dialogo-nativo', 'alert(), confirm() e prompt() nativos: use o toast e o modal de confirmação do DS.');
    if (!isCss && CONVERSA.test(raw)) add('AVISO', 'texto-conversacional', 'Texto objetivo, sem conversa. Explicação vai na dica "?" com o cálculo.');
    if (!isCss && /breadcrumb/i.test(raw)) add('AVISO', 'breadcrumb', 'Sem breadcrumb: só título; em subpágina, botão Voltar.');

    // ── Responsividade ─────────────────────────────────────────
    const widths = [
      ...[...raw.matchAll(/(?<![\w-])(?:min-)?width\s*:\s*(\d+)px/g)].map((m) => +m[1]),
      ...[...(isCss ? '' : raw).matchAll(/(?<![\w-])(?:width|minWidth)\s*:\s*['"]?(\d+)(?:px)?['"]?/g)].map((m) => +m[1]),
      ...[...raw.matchAll(/(?<![\w-])(?:min-)?w-\[(\d+)px\]/g)].map((m) => +m[1]),
    ];
    const inMinMedia = /\(\s*min-width/.test(raw);
    for (const w of widths) if (w > MOBILE_W && !inMinMedia)
      add('AVISO', 'largura-fixa', `largura fixa de ${w}px estoura a tela de ${MOBILE_W}px: use max-width ou width:100% no celular.`);
    if (/\b100vw\b|w-screen\b/.test(raw)) add('AVISO', '100vw', '100vw cria rolagem horizontal quando há barra de rolagem: use 100%.');

    for (const [, bp] of raw.matchAll(/@media[^{]*?(?:min|max)-width\s*:\s*(\d+)px/g))
      if (!near(ds.breakpoints, +bp, 1)) add('AVISO', 'breakpoint-fora-do-ds', `breakpoint ${bp}px não é do DS (${list(ds.breakpoints)}).`);
    for (const [, p] of raw.matchAll(/(?<![\w-])(sm|md|lg|xl|2xl):[a-z]/g))
      if (!near(ds.breakpoints, TW_BP[p], 1)) add('AVISO', 'breakpoint-fora-do-ds', `prefixo ${p}: (${TW_BP[p]}px) não bate com breakpoint do DS.`);

    if (!isCss && /gridTemplateColumns\s*:\s*['"`](?:repeat\(\s*([3-9]|auto-fill|auto-fit)|(?:[^'"`]*\b1fr\b){3})/.test(raw))
      add('AVISO', 'grid-sem-quebra', 'Grid de 3+ colunas em estilo inline não quebra no celular: use classe com @media (cards: 4 → 2).');
    if (/(?<![\w:-])grid-cols-([3-9]|1[0-2])\b/.test(raw))
      add('AVISO', 'grid-sem-quebra', 'grid-cols-3+ sem prefixo vale para o celular também: comece com 1–2 colunas e suba com lg:.');
  });
  return out;
}

class Falha extends Error {} // erro de uso: mostra só a mensagem

// Linhas adicionadas por arquivo, a partir do git diff. Compara com o ponto em que a branch saiu da base,
// para não cobrar o que outras pessoas mudaram na base depois disso.
function changedLines(base) {
  const map = new Map();
  const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
  let top, ponto;
  try { top = git('rev-parse', '--show-toplevel').trim(); } catch { throw new Falha('Esta pasta não é um repositório git. Rode dentro do app ou passe os arquivos.'); }
  try { ponto = git('merge-base', base, 'HEAD').trim(); } catch { throw new Falha(`Não achei a branch ou commit "${base}". Confira o nome ou rode git fetch.`); }
  let cur = null;
  for (const l of git('diff', '-U0', '--no-ext-diff', '--no-color', '--src-prefix=a/', '--dst-prefix=b/', ponto, '--').split('\n')) {
    if (l.startsWith('+++ ')) cur = l.startsWith('+++ b/') ? path.join(top, l.slice(6).replace(/\t$/, '')) : null;
    const m = l.match(/^@@ .*\+(\d+)(?:,(\d+))? @@/);
    if (m && cur) {
      const s = map.get(cur) ?? new Set();
      for (let k = 0; k < Number(m[2] ?? 1); k++) s.add(+m[1] + k);
      map.set(cur, s);
    }
  }
  for (const f of git('ls-files', '--others', '--exclude-standard', '--full-name').split('\n').filter(Boolean)) map.set(path.join(top, f), null);
  return map;
}

// Linhas do arquivo que a ferramenta acabou de escrever. Linha que já existia no old_string é contexto e não conta.
export function linhasNovas(conteudo, ti) {
  if (ti.content != null) return null; // Write: o arquivo inteiro é novo
  const so = new Set(), linhas = conteudo.split('\n');
  for (const e of ti.edits ?? [ti]) {
    const novo = e.new_string ?? '';
    if (!novo.trim()) continue;
    const old = new Set((e.old_string ?? '').split('\n').map((l) => l.trim()));
    let p = conteudo.indexOf(novo), achou = false;
    for (; p >= 0; p = e.replace_all ? conteudo.indexOf(novo, p + novo.length) : -1) {
      achou = true;
      const ini = conteudo.slice(0, p).split('\n').length;
      const n = novo.split('\n').length;
      for (let k = 0; k < n; k++) if (!old.has((linhas[ini - 1 + k] ?? '').trim())) so.add(ini + k);
    }
    if (!achou) { // um formatador mexeu no arquivo: compara linha a linha
      const quero = new Set(novo.split('\n').map((l) => l.trim()).filter((l) => l && !old.has(l)));
      linhas.forEach((l, k) => quero.has(l.trim()) && so.add(k + 1));
    }
  }
  return so;
}

function expand(p) {
  if (!fs.existsSync(p)) throw new Falha(`Não achei "${p}". Confira o caminho a partir de ${process.cwd()}.`);
  if (!fs.statSync(p).isDirectory()) return [p];
  return fs.readdirSync(p, { withFileTypes: true }).flatMap((e) =>
    ['node_modules', 'dist', 'build', '.git'].includes(e.name) ? [] : expand(path.join(p, e.name)));
}

function print(issues, json) {
  if (json) return console.log(JSON.stringify(issues, null, 2));
  for (const x of issues) console.log(`${x.sev.padEnd(5)} ${path.relative(process.cwd(), x.file) || x.file}:${x.line}  [${x.rule}] ${x.msg}\n        ${x.code}`);
  const e = issues.filter((x) => x.sev === 'ERRO').length;
  console.log(`\n${e} erro(s), ${issues.length - e} aviso(s).`);
}

// Linha de base: { "src/x.tsx": { "cor-fora-do-ds": 12 } } (caminhos relativos ao arquivo de base).
// Conta só ERRO. Devolve o que piorou e o que melhorou.
export function countErrors(issues, dir) {
  const c = {};
  for (const x of issues) if (x.sev === 'ERRO') {
    const f = path.relative(dir, x.file).split(path.sep).join('/');
    (c[f] ??= {})[x.rule] = (c[f][x.rule] ?? 0) + 1;
  }
  return c;
}
export function compareBaseline(now, base) {
  const worse = [], better = [];
  const files = new Set([...Object.keys(now), ...Object.keys(base)]);
  for (const f of files) {
    const rules = new Set([...Object.keys(now[f] ?? {}), ...Object.keys(base[f] ?? {})]);
    for (const r of rules) {
      const a = base[f]?.[r] ?? 0, b = now[f]?.[r] ?? 0;
      if (b > a) worse.push({ file: f, rule: r, antes: a, agora: b });
      else if (b < a) better.push({ file: f, rule: r, antes: a, agora: b });
    }
  }
  return { worse, better };
}

async function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');

  if (args.includes('--hook')) {
    let inp;
    try { inp = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { throw new Falha('getsnack-ds: o hook não recebeu os dados da edição, então este trecho não foi validado.'); }
    const ti = inp.tool_input ?? {};
    const file = ti.file_path ?? '';
    if (!EXT.test(file)) return;
    // Só projetos com o DS ao lado (walk-up): o hook não deve mexer em outros repos.
    const dsDir = findDs(path.dirname(file), false);
    if (!dsDir || path.resolve(file).startsWith(dsDir + path.sep)) return; // fora de projeto GetSnack, ou o próprio DS
    const raiz = projectRoot(file);
    if (!raiz || !fs.existsSync(path.join(raiz, 'package.json'))) return; // guia, documentos e scripts soltos
    const ds = loadDs(dsDir);
    const conteudo = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ti.content ?? '';
    const errs = lintText(conteudo, { file, ds, local: projectClasses(raiz), only: linhasNovas(conteudo, ti) }).filter((x) => x.sev === 'ERRO');
    if (!errs.length) return;
    console.error(`Design System GetSnack: ${errs.length} violação(ões) no trecho que você acabou de escrever em ${file}. Corrija antes de seguir:\n` +
      errs.map((x) => `- linha ${x.line} [${x.rule}] ${x.msg}\n    ${x.code}`).join('\n'));
    process.exit(2);
  }

  const dsDir = findDs();
  if (!dsDir) {
    throw new Falha('Design System não encontrado. Clone o repo `getsnack` ao lado do projeto ou defina GETSNACK_DS_DIR.');
  }
  const ds = loadDs(dsDir);
  const bi = args.indexOf('--base');
  const bl = args.includes('--baseline') ? path.resolve(args[args.indexOf('--baseline') + 1]) : null;
  let targets;
  if (args.includes('--changed')) targets = [...changedLines(bi >= 0 ? args[bi + 1] : 'HEAD')].filter(([f]) => EXT.test(f) && fs.existsSync(f));
  else targets = args.filter((a, i) => !a.startsWith('--') && !['--base', '--baseline'].includes(args[i - 1])).flatMap(expand).filter((f) => EXT.test(f)).map((f) => [path.resolve(f), null]);

  if (!targets.length) return console.log('Nada para validar.');
  const localCache = new Map();
  const issues = targets.flatMap(([f, only]) => {
    const root = projectRoot(f);
    if (!localCache.has(root)) localCache.set(root, projectClasses(root));
    return lintText(fs.readFileSync(f, 'utf8'), { file: f, ds, local: localCache.get(root), only });
  });
  if (!bl) {
    print(issues, json);
    if (issues.some((x) => x.sev === 'ERRO')) process.exitCode = 1; // exit() cortaria a saída num pipe
    return;
  }

  const dir = path.dirname(bl);
  const now = countErrors(issues, dir);
  if (args.includes('--update-baseline')) {
    fs.writeFileSync(bl, JSON.stringify(Object.fromEntries(Object.keys(now).sort().map((k) => [k, now[k]])), null, 2) + '\n');
    const total = Object.values(now).flatMap(Object.values).reduce((a, b) => a + b, 0);
    return console.log(`Linha de base gravada: ${total} erro(s) em ${Object.keys(now).length} arquivo(s) → ${path.relative(process.cwd(), bl)}`);
  }
  if (!fs.existsSync(bl)) throw new Falha(`Não achei a linha de base ${bl}. Crie com --update-baseline.`);
  const base = JSON.parse(fs.readFileSync(bl, 'utf8'));
  const { worse, better } = compareBaseline(now, base);
  if (json) console.log(JSON.stringify({ worse, better, issues: issues.filter((x) => worse.some((w) => w.rule === x.rule && path.resolve(dir, w.file) === x.file)) }, null, 2));
  else {
    for (const w of worse) {
      console.log(`PIOROU ${w.file}  [${w.rule}] ${w.antes} → ${w.agora}`);
      for (const x of issues.filter((x) => x.rule === w.rule && x.file === path.resolve(dir, w.file))) console.log(`        :${x.line}  ${x.code}`);
    }
    if (better.length) console.log(`\nMelhorou em ${better.length} ponto(s). Rode com --update-baseline para travar o ganho.`);
    console.log(worse.length ? `\n${worse.length} regressão(ões) em relação à linha de base.` : '\nNenhuma regressão em relação à linha de base.');
  }
  if (worse.length) process.exitCode = 1;
}

// realpath: comparar URLs falha com espaço, acento ou symlink no caminho, e o validador sairia mudo.
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)))
  main().catch((e) => {
    console.error(e instanceof Falha ? e.message : e.stack);
    process.exitCode = 3;
  });
