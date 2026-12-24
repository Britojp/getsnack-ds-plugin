#!/usr/bin/env node
// Gera skills/design-system/referencias/componentes.md a partir do catálogo do DS
// (design-system/catalog.js) e de css/tokens.css. Rode de novo quando o DS mudar.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { findDs } from './ds.mjs';

const dir = findDs();
if (!dir) { console.error('Design System não encontrado (GETSNACK_DS_DIR).'); process.exit(3); }
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'design-system/catalog.js'), 'utf8'), sandbox);
const cat = sandbox.window.DS_CATALOG;
const tokens = fs.readFileSync(path.join(dir, 'css/tokens.css'), 'utf8');
const shortSvg = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '<svg…/>');

let md = `# Componentes do Design System GetSnack\n\nGerado de \`design-system/catalog.js\` por \`scripts/gerar-referencia.mjs\`. Não edite à mão.\n\nO HTML abaixo mostra estrutura, medidas e estados. As classes (\`gs-*\` e também \`dd\`, \`fb\`, \`pp\`, \`tk-cp\`…) só têm efeito onde o CSS do DS existe. No app_repositor, use o componente React de [react.md](react.md); sem equivalente, traga o CSS junto.\n\n## Tokens (css/tokens.css)\n\n| Token | Valor |\n|---|---|\n`;
for (const [, n, v] of tokens.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) md += `| \`${n}\` | \`${v.trim()}\` |\n`;

let grupo = '';
for (const c of [...cat].sort((a, b) => a.g.localeCompare(b.g))) {
  if (c.g !== grupo) md += `\n## ${(grupo = c.g)}\n`;
  md += `\n### ${c.n}\n\n${c.desc ?? ''}\n`;
  if (c.use?.length) md += `\n**Use:**\n${c.use.map((x) => `- ${x}`).join('\n')}\n`;
  if (c.avoid?.length) md += `\n**Evite:**\n${c.avoid.map((x) => `- ${x}`).join('\n')}\n`;
  if (!c.desc && !c.use?.length && !c.states?.some((s) => s.h)) md += '\nSem descrição no catálogo em texto. Veja em `getsnack/design-system/index.html`.\n';
  for (const s of (c.states ?? []).filter((s) => s.h)) md += `\n${s.l}:\n\n\`\`\`html\n${shortSvg(s.h)}\n\`\`\`\n`;
}
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../skills/design-system/referencias/componentes.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, md);
console.log(`${cat.length} componentes → ${path.relative(process.cwd(), out)}`);
