#!/usr/bin/env node
// Validação de responsividade e estilo na página renderizada, em 1440px e 390px.
//
//   node responsivo.mjs http://localhost:5173/rota [outra-url ...] [--larguras 1440,390] [--json]
//   node responsivo.mjs --script       imprime o JS pronto para colar no console do navegador
//                                      (ou na ferramenta de JavaScript do navegador do Claude)
//
// Usa o Playwright instalado no projeto (npm i -D playwright). Páginas com login:
// --storage auth.json (storageState do Playwright) reaproveita a sessão.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { findDs, loadDs } from './ds.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const dsDir = findDs();
if (!dsDir) { console.error('Design System não encontrado. Clone o repo `getsnack` ao lado do projeto ou defina GETSNACK_DS_DIR.'); process.exit(3); }
const ds = loadDs(dsDir);
const cfg = { fontSizes: [...ds.fontSizes], colors: [...ds.colors] };
const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'audit-page.js'), 'utf8');
const snippet = `${src}\ngsAudit(${JSON.stringify(cfg)});`;

if (args.includes('--script')) { fs.writeSync(1, snippet + '\n'); process.exit(0); }

const sair = (msg) => { console.error(msg); process.exit(3); };
const urls = args.filter((a, i) => !a.startsWith('--') && !['--larguras', '--storage'].includes(args[i - 1]));
if (!urls.length) sair('Informe ao menos uma URL, ex.: http://localhost:5173/estoque');
for (const u of urls) if (!URL.canParse(u)) sair(`"${u}" não é um endereço completo. Exemplo: http://localhost:5173/estoque`);
const larguras = opt('--larguras', '1440,390').split(',').map(Number);
if (larguras.some((w) => !(w >= 200))) sair('Use --larguras com números, ex.: --larguras 1440,390');
const storage = opt('--storage');
if (args.includes('--storage') && !fs.existsSync(storage ?? '')) sair(`Não achei a sessão salva "${storage ?? ''}". Crie com: npx playwright codegen --save-storage=auth.json <url do app>`);

let chromium;
try { ({ chromium } = createRequire(path.join(process.cwd(), 'x.js'))('playwright')); }
catch { sair('Playwright não encontrado neste projeto. Rode: npm i -D playwright\n(ou use --script e rode o JS no navegador).'); }

// Sem o Chromium do Playwright baixado, usa o Google Chrome já instalado.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
  .catch(() => sair('Não consegui abrir um navegador. Instale o Google Chrome ou rode: npx playwright install chromium'));
const issues = [];
const rota = (u) => { const x = new URL(u); return x.origin + x.pathname.replace(/\/+$/, '') + (/^#!?\//.test(x.hash) ? x.hash : ''); };
let falha = null;
try {
  const ctx = await browser.newContext({ storageState: storage });
  // As larguras de cada tela abrem juntas; as telas, uma por vez.
  const abrir = async (url, w) => {
    const issues = [];
    const page = await ctx.newPage();
    const erro = (rule, msg) => issues.push({ url, largura: w, sev: 'ERRO', rule, msg, el: '' });
    await page.setViewportSize({ width: w, height: w < 1024 ? 844 : 900 });
    let resp;
    try { resp = await page.goto(url, { waitUntil: 'load', timeout: 30000 }); }
    catch (e) { falha = /ERR_CONNECTION_REFUSED/.test(e.message) ? `Nada respondeu em ${new URL(url).origin}. O app está rodando? (npm run dev)` : `Não consegui abrir ${url}: ${e.message.split('\n')[0]}`; return issues; }
    // Conexões em tempo real (Supabase) nunca ficam ociosas: espera um pouco e segue.
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready.then(() => {}));
    await page.waitForTimeout(300);
    const fim = page.url();
    const estado = await page.evaluate(() => ({
      login: [...document.querySelectorAll('input[type=password]')].some((e) => e.getClientRects().length),
      sumiu: [...document.querySelectorAll('h1, h2, h3, p, span, div')].some((e) => !e.children.length && e.getClientRects().length && /^(erro |error )?404\.?$|^(página|tela|rota|page) (não encontrada|not found)\.?$/i.test(e.textContent.trim())),
      vazia: !document.body.innerText.trim() && !document.querySelector('img, canvas, svg'),
      quebrou: !!document.querySelector('vite-error-overlay'),
    }));
    // Cada um destes significa que a tela pedida NÃO foi validada.
    if (resp && resp.status() >= 400) erro('pagina-com-erro', `o servidor respondeu ${resp.status()}: a tela não foi validada.`);
    else if (estado.quebrou) erro('pagina-com-erro', 'o app está com erro de compilação: a tela não foi validada.');
    else if (rota(fim) !== rota(url)) erro('pagina-redirecionada', `abriu ${rota(fim)} no lugar da tela pedida, que não foi validada. ${estado.login || /login/.test(fim) ? 'Falta sessão: use --storage auth.json.' : 'Passe o endereço final ou confira a permissão do usuário.'}`);
    else if (estado.login && !/login|signin|entrar|senha|index\.html/i.test(url)) erro('pagina-de-login', 'a página mostra um login: a tela não foi validada. Use --storage auth.json.');
    else if (estado.sumiu) erro('pagina-nao-encontrada', 'o app mostrou a tela de 404: esta rota não existe. Confira o endereço.');
    else if (estado.vazia) erro('pagina-vazia', 'a página abriu em branco: a tela não foi validada.');
    else for (const x of await page.evaluate(snippet)) issues.push({ url, ...x });
    await page.close();
    return issues;
  };
  for (const url of urls) if (!falha) issues.push(...(await Promise.all(larguras.map((w) => abrir(url, w)))).flat());
} finally {
  // O Chrome instalado pode levar 30s para fechar. Espera 2s; na saída do processo, o Playwright o encerra.
  await Promise.race([browser.close(), new Promise((ok) => setTimeout(ok, 2000))]);
}
if (falha) sair(falha);

if (args.includes('--json')) console.log(JSON.stringify(issues, null, 2));
else {
  for (const x of issues) console.log(`${x.sev.padEnd(5)} ${x.url} @${x.largura}px  [${x.rule}] ${x.msg}${x.el ? `\n        ${x.el}` : ''}`);
  const e = issues.filter((x) => x.sev === 'ERRO').length;
  console.log(`\n${e} erro(s), ${issues.length - e} aviso(s).`);
}
// Só sai depois de a saída ter sido escrita: exit() direto cortaria a lista num pipe.
process.stdout.write('', () => process.exit(issues.some((x) => x.sev === 'ERRO') ? 1 : 0));
