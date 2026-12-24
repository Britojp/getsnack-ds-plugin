// Testes do plugin: regras do código, hook, caminhos difíceis, git e página renderizada.
//   node scripts/test.mjs            tudo
//   node scripts/test.mjs --codigo   só regras, hook e git (2 segundos)
// O teste de página precisa do Playwright (no projeto ou no NODE_PATH); sem ele, avisa e pula.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { findDs, loadDs } from './ds.mjs';
import { lintText, compareBaseline, semComentarios, linhasNovas } from './lint.mjs';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const dsDir = findDs(aqui) ?? findDs() ?? (console.error('DS não encontrado'), process.exit(3));
const ds = loadDs(dsDir);
const local = new Set(['gs-mobile-only', 'gs-btn', 'gs-btn--primary', 'gs-card']);
local.vars = new Map([['--primary', '#1d7153'], ['--color-primary', '#0D6B4F'], ['--width', null]]);
const rules = (code, file = 'x.tsx') => lintText(code, { file, ds, local }).map((x) => x.rule);

// ── 1. Cada regra dispara no código ruim ───────────────────────
const ruim = [
  ['classe-inventada', '<div className="gs-card gs-supercard">'],
  ['classe-inventada', '<div key={x.id} className="gs-supercard">'],
  ['classe-sem-css', '<div className="gs-modal">'],
  ['classe-sem-css', '<div className="dd fb pp">'],
  ['classe-sem-css', "<div className={on ? 'tk-cp rd' : ''}>"],
  ['token-nao-importado', "style={{ color: 'var(--ink)' }}"],
  ['token-inexistente', "style={{ color: 'var(--inventado)' }}"],
  ['cor-antiga', "style={{ color: 'var(--color-primary)' }}"],
  ['cor-antiga', '<div className="bg-primary/10">'],
  ['classe-local', '<div className="gs-mobile-only">'],
  ['cor-fora-do-ds', "style={{ color: '#0A0A0A' }}"],
  ['cor-fora-do-ds', "style={{ color: '#888' }}"],
  ['cor-fora-do-ds', "style={{ color: '#0D6B4FCC' }}"],
  ['cor-fora-do-ds', "border: '1px solid #abd'"],
  ['cor-fora-do-ds', "background: 'rgba(13,107,79,0.1)'"],
  ['cor-fora-do-ds', "color: 'red'"],
  ['cor-fora-do-ds', '<p className="text-red-500">'],
  ['cor-sem-token', "style={{ color: '#1d7153' }}"],
  ['fonte-fora-da-escala', 'style={{ fontSize: 19 }}'],
  ['fonte-fora-da-escala', 'style={{ fontSize: isDesktop ? 13 : 21 }}'],
  ['fonte-fora-da-escala', "style={{ fontSize: '1.9rem' }}"],
  ['raio-fora-da-escala', '<div className="rounded-[7px]">'],
  ['raio-fora-da-escala', 'style={{ borderRadius: big ? 7 : 10 }}'],
  ['raio-fora-da-escala', "style={{ borderRadius: '7px 7px 0 0' }}"],
  ['select-nativo', '<select value={x}>'],
  ['bolinha-separadora', '<span>Gôndola 3 · 12 itens</span>'],
  ['foco-com-brilho', '<input className="focus:ring-2">'],
  ['caixa-alta', '<th className="uppercase">'],
  ['dialogo-nativo', "if (confirm('Excluir?')) remove()"],
  ['dialogo-nativo', "if (window.confirm('Excluir?')) remove()"],
  ['icone-sem-nome', '<button onClick={() => x > 1}>\n<svg><path d="M0"/></svg>\n</button>'],
  ['texto-conversacional', '<p>Fique tranquilo, salvamos tudo</p>'],
  ['largura-fixa', 'style={{ width: 600 }}'],
  ['100vw', '<div className="w-screen">'],
  ['grid-sem-quebra', '<div className="grid grid-cols-4 gap-4">'],
  ['breakpoint-fora-do-ds', '<div className="sm:flex">'],
  ['fonte-familia', '.x{font-family:Arial}', 'x.css'],
  ['foco-com-brilho', '.x:focus{box-shadow:0 0 0 3px blue}', 'x.css'],
  ['breakpoint-fora-do-ds', '@media(max-width:640px){.x{display:none}}', 'x.css'],
  ['cor-fora-do-ds', '.x{color:#0A0A0A}', 'x.css'],
];
for (const [rule, code, file] of ruim) assert.ok(rules(code, file).includes(rule), `${rule} não disparou: ${code}`);

// ── 2. E cala no código certo ──────────────────────────────────
const bom = [
  ['<button className="gs-btn gs-btn--primary">Salvar</button>'],
  ["<div style={{ color: 'var(--primary)', fontSize: 13, borderRadius: 10, maxWidth: 560 }}>"],
  ['<div className="grid grid-cols-2 lg:grid-cols-4">'],
  ["style={{ borderRadius: '50%', width: 8 }}"],
  ["style={{ background: 'var(--primary)', color: '#fff' }}"],
  ["style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.04)', letterSpacing: 0 }}"],
  ["style={{ width: 'var(--width)', height: 'var(--radix-x)' }}"],
  ['<p>Pedido #123</p>'], ['<a href="#add">Ir</a>'], ["fill: 'url(#abc)'"],
  ['const a = 1; // cor antiga #0A0A0A'], ['{/* era assim · antes, com #0A0A0A */}'], ['/*\n #0A0A0A\n · \n*/'],
  ['const { confirm } = useConfirm();\nawait confirm({ title });'], ['onClick={() => confirm.mutate()}'],
  ["localStorage.getItem('gs-session')"], ["<li key={'gs-item'}>"], ["className={tab === 'all' ? '' : 'mt-4'}"],
  ['<button title="Ver" aria-label="Ver"><svg/></button>'], ['<button><svg><path/></svg>Ver</button>'], ['<button><Eye />{label}</button>'],
  ['.x{font-size:13px;border-radius:14px}@media(max-width:860px){.x{width:100%}}', 'x.css'],
  [':root{--a:#0A0A0A;--b:#1d7153}', 'x.css'],
  ['.x:focus{border-color:var(--primary);box-shadow:none}', 'x.css'],
];
for (const [code, file] of bom) assert.deepEqual(rules(code, file), [], `falso positivo: ${code}`);

// Comentário apagado não desloca as linhas.
assert.equal(lintText('a\n// x\n\n  // y\n/* z\n */\n<select>', { file: 'x.tsx', ds, local })[0].line, 7);
assert.equal(semComentarios('a\n\n// b\nhttps://x', false).split('\n').length, 4);
assert.equal(lintText('<select>\n<select>', { file: 'x.tsx', ds, local, only: new Set([2]) }).length, 1);

// ── 3. Linhas novas de um Edit ─────────────────────────────────
const arq = 'um\nvelho\nnovo\nfim\nnovo';
assert.deepEqual([...linhasNovas(arq, { old_string: 'velho', new_string: 'velho\nnovo' })], [3]);
assert.deepEqual([...linhasNovas(arq, { old_string: 'x', new_string: 'novo', replace_all: true })], [3, 5]);
assert.equal(linhasNovas(arq, { content: arq }), null);

// ── 4. Linha de base ───────────────────────────────────────────
const r = compareBaseline({ 'a.tsx': { 'select-nativo': 2, 'cor-fora-do-ds': 1 } }, { 'a.tsx': { 'select-nativo': 1, 'cor-fora-do-ds': 5 }, 'b.tsx': { x: 1 } });
assert.deepEqual(r.worse, [{ file: 'a.tsx', rule: 'select-nativo', antes: 1, agora: 2 }]);
assert.equal(r.better.length, 2);
assert.equal(compareBaseline({ 'novo.tsx': { x: 1 } }, {}).worse.length, 1);
console.log('ok regras');

// ── 5. Processo de verdade: caminhos difíceis, hook e git ──────
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gs-ds-')));
try {
  fs.symlinkSync(dsDir, path.join(tmp, 'getsnack'));
  const app = path.join(tmp, 'app'), tela = path.join(app, 'src/tela.tsx');
  fs.mkdirSync(path.dirname(tela), { recursive: true });
  fs.writeFileSync(path.join(app, 'package.json'), '{}');
  const acento = path.join(tmp, 'pasta com espaço e ação');
  fs.cpSync(aqui, path.join(acento, 'scripts'), { recursive: true });
  fs.symlinkSync(aqui, path.join(tmp, 'atalho'));
  const run = (dir, args, input, cwd = app) => spawnSync(process.execPath, [path.join(dir, 'lint.mjs'), ...args], { input, cwd, encoding: 'utf8' });
  const hook = (dir, ti) => run(dir, ['--hook'], JSON.stringify({ tool_input: { file_path: tela, ...ti } }));

  fs.writeFileSync(tela, '<select>');
  for (const d of [aqui, path.join(acento, 'scripts'), path.join(tmp, 'atalho')]) assert.equal(hook(d, { content: '<select>' }).status, 2, `hook mudo em ${d}`);

  // Só o trecho novo conta, com o número de linha do arquivo; botão de várias linhas também.
  fs.writeFileSync(tela, "const c = '#0A0A0A';\n<b>ok</b>\n<button\n onClick={f}>\n<svg/></button>");
  const h = hook(aqui, { old_string: '<b>ok</b>', new_string: '<b>ok</b>\n<button\n onClick={f}>\n<svg/></button>' });
  assert.equal(h.status, 2); assert.match(h.stderr, /linha 3 \[icone-sem-nome\]/); assert.doesNotMatch(h.stderr, /0A0A0A/);
  assert.equal(hook(aqui, { old_string: 'x', new_string: '<b>ok</b>' }).status, 0);
  const ruimHook = run(aqui, ['--hook'], '');
  assert.equal(ruimHook.status, 3); assert.match(ruimHook.stderr, /não foi validado/);
  const fora = path.join(tmp, 'solto.html'); fs.writeFileSync(fora, '<select>');
  assert.equal(run(aqui, ['--hook'], JSON.stringify({ tool_input: { file_path: fora, content: '<select>' } })).status, 0);

  // Mensagens de uso sem pilha de erro.
  for (const [a, re] of [[['nao-existe'], /Não achei "nao-existe"/], [['--changed'], /não é um repositório git/], [['src', '--baseline', 'x.json'], /linha de base/]]) {
    const p = run(aqui, a); assert.equal(p.status, 3); assert.match(p.stderr, re); assert.doesNotMatch(p.stderr, /\n\s+at /);
  }

  // --base compara com o ponto de saída da branch: mudança dos outros na main não é cobrada.
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...a], { cwd: app, stdio: 'pipe' });
  fs.writeFileSync(tela, '<select>\nfim\n'); git('init', '-q', '-b', 'main'); git('add', '.'); git('commit', '-qm', 'a'); git('checkout', '-qb', 'minha');
  git('checkout', '-q', 'main'); fs.writeFileSync(tela, 'limpo\nfim\n'); git('commit', '-qam', 'b'); git('checkout', '-q', 'minha');
  assert.equal(run(aqui, ['--changed', '--base', 'main']).status, 0, 'cobrou mudança da main');
  fs.appendFileSync(tela, '<select>\n');
  assert.match(run(aqui, ['--changed', '--base', 'main']).stdout, /^ERRO.*tela\.tsx:3 .*\n.*\n\n1 erro/);
  assert.match(run(aqui, ['--changed', '--base', 'nada']).stderr, /Não achei a branch/);
  console.log('ok hook, caminhos e git');

  // ── 6. Página renderizada ────────────────────────────────────
  const soCodigo = process.argv.includes('--codigo');
  let tem = !soCodigo;
  if (tem) try { createRequire(path.join(process.cwd(), 'x.js'))('playwright'); } catch { tem = false; }
  if (soCodigo) console.log('teste de página não pedido (--codigo)');
  else if (!tem) console.log('PULADO teste de página: Playwright não encontrado (npm i -D playwright no app, e rode de lá).');
  else {
    const pag = (n, corpo, vp = 'width=device-width, maximum-scale=1') => { const f = path.join(tmp, n); fs.writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="${vp}"><style>*{font-family:Montserrat;font-size:13px}body{margin:0}</style><body>${corpo}`); return `file://${f}`; };
    const card = (n) => `<div style="display:grid;grid-template-columns:repeat(${n},1fr)">${'<div><p>Vendas</p><p style="font-size:20px">R$ 1.200</p></div>'.repeat(n)}</div>`;
    const abre = (...a) => new Promise((ok) => {
      const p = spawn(process.execPath, [path.join(aqui, 'responsivo.mjs'), ...a, '--json'], { env: { ...process.env, GETSNACK_DS_DIR: dsDir } });
      let o = '', e = ''; p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (e += d));
      p.on('close', (status) => ok({ status, e, x: o ? JSON.parse(o) : [] }));
    });
    const bomU = pag('bom.html', `<h1 style="font-size:20px">Estoque</h1><button title="Ver" aria-label="Ver" style="width:46px;height:46px;background:#fff;border:0"><svg width="16" height="16"></svg></button><div style="overflow-x:auto"><div style="width:900px">tabela</div></div><p style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${'nome longo '.repeat(80)}</p>${card(2)}`);
    const urls = [
      pag('ruim.html', `<div style="width:600px">largo</div><div style="overflow:hidden"><div style="width:900px">cortado</div></div><button style="width:46px;height:46px"><svg width="16" height="16"></svg></button><p style="color:#ccc">fraco</p><div style="width:90px;height:90px;background:#ff00ff"></div><select><option>a</select><input>${card(5)}`),
      pag('redir.html', `<script>setTimeout(()=>location.replace('bom.html'),50)</script>`),
      pag('conta.html', '<input type="password">'),
      pag('nada.html', ''),
      pag('perdida.html', '<p>404</p><p>Página não encontrada</p>'),
    ];
    // Um navegador para as telas ruins, um para a boa (o código de saída precisa ser 0).
    const [bomP, todas] = await Promise.all([abre(bomU), abre(...urls)]);
    const off = await abre('http://localhost:9/x');
    const [ruimP, redir, login, vazia, perdida] = urls.map((u) => ({ x: todas.x.filter((x) => x.url === u) }));
    const tem1 = (p, rule, w) => p.x.some((x) => x.rule === rule && (!w || x.largura === w));
    assert.deepEqual(bomP.x.map((x) => `${x.largura} ${x.rule} ${x.msg}`), [], 'falso positivo na página boa');
    assert.equal(bomP.status, 0);
    for (const [rule, w] of [['rolagem-horizontal', 390], ['conteudo-cortado', 390], ['icone-sem-nome'], ['contraste-baixo'], ['cor-fora-do-ds'], ['select-nativo'], ['campo-pequeno', 390], ['cards-demais', 1440]]) assert.ok(tem1(ruimP, rule, w), `${rule} não disparou na página`);
    assert.ok(!tem1(ruimP, 'rolagem-horizontal', 1440)); assert.equal(todas.status, 1);
    // Tela que não abriu nunca é aprovada.
    for (const [p, rule] of [[redir, 'pagina-redirecionada'], [login, 'pagina-de-login'], [vazia, 'pagina-vazia'], [perdida, 'pagina-nao-encontrada']]) assert.deepEqual([...new Set(p.x.map((x) => x.rule))], [rule]);
    assert.equal(off.status, 3); assert.doesNotMatch(off.e, /\n\s+at /);
    console.log('ok página renderizada');
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
