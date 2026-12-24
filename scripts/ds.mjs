// Lê o Design System GetSnack (repo `getsnack`) e devolve o que é permitido:
// classes, cores, tamanhos de fonte, raios e breakpoints. Tudo vem do CSS do DS,
// então a validação acompanha o DS sem cópia: mudou lá, mudou aqui.
import fs from 'node:fs';
import path from 'node:path';

const isDs = (d) => fs.existsSync(path.join(d, 'css/tokens.css')) && fs.existsSync(path.join(d, 'design-system/catalog.js'));

export function findDs(start = process.cwd(), useEnv = true) {
  if (useEnv && process.env.GETSNACK_DS_DIR && isDs(process.env.GETSNACK_DS_DIR)) return path.resolve(process.env.GETSNACK_DS_DIR);
  for (let d = path.resolve(start); ; d = path.dirname(d)) {
    if (isDs(d)) return d;
    for (const n of ['getsnack', 'GetSnack']) if (isDs(path.join(d, n))) return path.join(d, n);
    if (path.dirname(d) === d) return null;
  }
}

const hex6 = (h) => {
  h = h.toLowerCase().replace('#', '');
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  return '#' + h.slice(0, 6);
};

export const RGB = /\brgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/g;
export const rgbHex = (m) => '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');

export function loadDs(dir) {
  const files = ['tokens', 'components', 'app', 'features'].map((f) => path.join(dir, 'css', f + '.css'));
  const css = files.filter(fs.existsSync).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  const tokens = fs.readFileSync(path.join(dir, 'css/tokens.css'), 'utf8');

  const tokenByHex = {};
  for (const [, name, val] of tokens.matchAll(/--([\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\b/g)) tokenByHex[hex6(val)] ??= `var(--${name})`;

  const nums = (re) => new Set([...css.matchAll(re)].map((m) => Number(m[1])));
  // Raio: só os tokens (o CSS do DS tem raios avulsos; a regra é card 14, campo/botão 10, selo 999).
  const radii = new Set();
  for (const [, n] of tokens.matchAll(/--radius-[\w-]+\s*:\s*(\d+)px/g)) radii.add(Number(n));

  return {
    dir,
    classes: classesIn(css),
    colors: new Set([...[...css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => hex6(m[0])), ...[...css.matchAll(RGB)].map(rgbHex)]),
    tokenByHex,
    tokens: new Set([...tokens.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])),
    fontSizes: nums(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g),
    radii,
    breakpoints: nums(/(?:min|max)-width\s*:\s*(\d+)px\s*\)/g),
    hex6,
  };
}

export const classesIn = (css) => new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1]));

// Classes e variáveis do próprio projeto. Devolve o Set de classes com `.vars`: Map de variável → valor
// (null quando ela é criada no código, ex.: style={{ '--width': x }}).
export function projectClasses(root) {
  const out = new Set();
  out.vars = new Map();
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (['node_modules', 'dist', 'build', '.git', 'storybook-static'].includes(e.name)) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.css')) {
        const css = fs.readFileSync(p, 'utf8');
        classesIn(css).forEach((c) => out.add(c));
        for (const [, v, val] of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]*)/g)) out.vars.set(v, val.trim());
      } else if (/\.[jt]sx?$/.test(e.name)) {
        for (const [, v] of fs.readFileSync(p, 'utf8').matchAll(/['"`](--[\w-]+)['"`]/g)) if (!out.vars.has(v)) out.vars.set(v, null);
      }
    }
  };
  if (root) walk(root);
  return out;
}

export function projectRoot(file) {
  for (let d = path.dirname(path.resolve(file)); ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, 'package.json')) || fs.existsSync(path.join(d, '.git'))) return d;
    if (path.dirname(d) === d) return null;
  }
}
