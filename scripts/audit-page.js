// Auditoria da página renderizada. Roda dentro do navegador (Playwright ou a
// ferramenta de navegador do Claude). Recebe o DS permitido e devolve a lista de
// problemas para a largura atual da janela. Não depende de nada.
function gsAudit(cfg) {
  const W = innerWidth, mobile = W < 1024, out = [];
  const add = (sev, rule, msg, el) => out.push({ largura: W, sev, rule, msg, el: el ? sel(el) : '' });
  const sel = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const toHex = (rgb) => { const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
    if (!m || (m[4] !== undefined && +m[4] < 1)) return null;
    return '#' + [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join(''); };
  const temTexto = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const all = [...document.body.querySelectorAll('*')].filter(visible);

  // 1. Rolagem horizontal da página (nunca: tabela rola dentro do card)
  if (document.documentElement.scrollWidth > W + 1) {
    const clipped = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX; if (o !== 'visible') return true; } return false; };
    const bad = all.filter((el) => el.getBoundingClientRect().right > W + 1 && !clipped(el));
    const roots = bad.filter((el) => !bad.includes(el.parentElement)).slice(0, 8);
    add('ERRO', 'rolagem-horizontal', `a página rola na horizontal (${document.documentElement.scrollWidth}px > ${W}px). Culpados: ${roots.map(sel).join(', ')}`);
  }

  // 1b. Conteúdo cortado: passa da tela, mas um ancestral com overflow hidden/clip esconde a sobra
  const cortados = all.filter((el) => {
    const r = el.getBoundingClientRect();
    if (r.right <= W + 1 || r.left >= W || r.left < 0 || !temTexto(el)) return false;
    let esconde = false;
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/auto|scroll/.test(s.overflowX) || s.textOverflow === 'ellipsis' || p.getAttribute('aria-hidden') === 'true') return false;
      if (p !== el && /hidden|clip/.test(s.overflowX)) esconde = true;
    }
    return esconde;
  });
  if (cortados.length) add('ERRO', 'conteudo-cortado', `texto cortado na borda da tela em ${cortados.length} elemento(s): ${cortados.slice(0, 5).map(sel).join(', ')}`);

  // 2. Componentes proibidos
  document.querySelectorAll('select').forEach((el) => visible(el) && add('ERRO', 'select-nativo', '<select> nativo: use o Seletor do sistema', el));
  if (/·/.test(document.body.innerText)) add('ERRO', 'bolinha-separadora', 'texto com "·" separando informações');

  document.querySelectorAll('button, a[href], [role=button]').forEach((el) => {
    if (!visible(el) || el.closest('[aria-hidden=true]')) return;
    const nome = el.getAttribute('aria-label')?.trim() || el.title.trim() || el.innerText.trim() || el.querySelector('img[alt]:not([alt=""]), svg title, [aria-label]') ||
      (el.getAttribute('aria-labelledby') || '').split(/\s+/).some((i) => i && document.getElementById(i)?.textContent.trim());
    if (!nome) add('ERRO', 'icone-sem-nome', `botão ou link só com ícone, sem title e aria-label: ${sel(el)} em ${Math.round(el.getBoundingClientRect().left)},${Math.round(el.getBoundingClientRect().top)}`);
  });

  // 3. Celular: campos, toque, viewport
  if (mobile) {
    const vp = document.querySelector('meta[name=viewport]')?.content ?? '';
    if (!/width=device-width/.test(vp)) add('ERRO', 'viewport', 'falta <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">');
    document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea').forEach((el) => {
      if (!visible(el)) return;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 14) add('ERRO', 'campo-pequeno', `campo com fonte ${fs}px no celular (mínimo 14px)`, el);
      else if (fs < 16 && !/maximum-scale=1/.test(vp)) add('ERRO', 'zoom-iphone', `campo com ${fs}px sem maximum-scale=1 no viewport: o iPhone dá zoom`, el);
    });
    document.querySelectorAll('button, a[href], [role=button], input[type=submit]').forEach((el) => {
      if (!visible(el)) return;
      const r = el.getBoundingClientRect();
      if (r.height < 32 || r.width < 32) add('AVISO', 'alvo-de-toque', `alvo de toque ${Math.round(r.width)}x${Math.round(r.height)}px (mínimo 32px; botão com texto 46px)`, el);
      else if (el.matches('button, .gs-btn') && el.innerText.trim() && r.height < 44) add('AVISO', 'botao-baixo', `botão com ${Math.round(r.height)}px de altura no celular (DS: 46px)`, el);
    });
    if (document.querySelector('[class*=hamburg], [aria-label*=enu i][class*=burger]')) add('AVISO', 'hamburguer', 'menu hambúrguer: no celular é a barra de 5 abas embaixo');
  }

  // 4. Escala de fonte, paleta e contraste (agregado)
  const rgba = (c) => { const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/); return m && [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]]; };
  const sobre = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  // Cor de fundo real, somando as camadas transparentes. null quando há imagem ou degradê: não dá para calcular.
  const fundo = (el) => {
    const camadas = [];
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.backgroundImage !== 'none' || +s.opacity < 1) return null;
      const c = rgba(s.backgroundColor);
      if (c && c[3] > 0) { camadas.push(c); if (c[3] === 1) break; }
    }
    return camadas.reverse().reduce((b, c) => sobre(c, b), [255, 255, 255, 1]);
  };
  const lum = (c) => c.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
  const fonts = new Map(), colors = new Map(), fracos = new Map();
  const cor = (el, c) => { const h = toHex(c); if (h && !cfg.colors.includes(h) && !colors.has(h)) colors.set(h, el); };
  for (const el of all) {
    const s = getComputedStyle(el);
    cor(el, s.backgroundColor);
    if (parseFloat(s.borderTopWidth) && s.borderTopStyle !== 'none') cor(el, s.borderTopColor);
    if (!temTexto(el)) continue;
    cor(el, s.color);
    const f = parseFloat(s.fontSize);
    if (!cfg.fontSizes.includes(f) && !fonts.has(f)) fonts.set(f, el);
    if (!/montserrat/i.test(s.fontFamily)) add('ERRO', 'fonte-familia', `fonte "${s.fontFamily.split(',')[0]}" (DS: Montserrat)`, el);
    if (el.matches(':disabled, [aria-disabled=true]') || el.closest('svg')) continue;
    const b = fundo(el), t = rgba(s.color);
    if (!b || !t) continue;
    const [x, y] = [lum(sobre(t, b)), lum(b)].sort((m, n) => n - m), k = (x + 0.05) / (y + 0.05);
    const min = f >= 24 || (f >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5;
    if (k < min) { const id = `${toHex(s.color) ?? s.color} sobre ${toHex(`rgb(${b.slice(0, 3).map(Math.round).join(', ')})`)}`; if (!fracos.has(id)) fracos.set(id, [el, k, min]); }
  }
  fonts.forEach((el, f) => add('AVISO', 'fonte-fora-da-escala', `fonte ${+f.toFixed(2)}px fora da escala do DS`, el));
  colors.forEach((el, h) => add('AVISO', 'cor-fora-do-ds', `cor ${h} fora da paleta do DS`, el));
  fracos.forEach(([el, k, min], id) => add('AVISO', 'contraste-baixo', `texto ${id}: contraste ${k.toFixed(1)}, mínimo ${min}`, el));

  // 5. No máximo 4 cards de número por linha (2 no celular). Reconhece o card pela forma, não pela classe:
  // irmãos na mesma linha, cada um com um número em destaque (18px ou mais).
  const numero = (el) => [el, ...el.querySelectorAll('*')].some((n) => temTexto(n) && parseFloat(getComputedStyle(n).fontSize) >= 18 && /^[-+]?\s*(R\$)?\s*[-+]?[\d.,]+\s*(%|un\.?|mil|dias?|h|min)?$/i.test(n.textContent.trim()));
  const linhas = [];
  for (const pai of all) {
    if (pai.children.length < 3) continue;
    const porTopo = new Map();
    for (const f of pai.children) if (visible(f) && f.getBoundingClientRect().width >= 60 && numero(f)) { const y = Math.round(f.getBoundingClientRect().top); porTopo.set(y, (porTopo.get(y) ?? 0) + 1); }
    porTopo.forEach((n) => linhas.push([n, pai]));
  }
  linhas.forEach(([n, pai]) => {
    if (n > 4) add('ERRO', 'cards-demais', `${n} cards de número na mesma linha (máximo 4; 2 no celular)`, pai);
    else if (W < 768 && n > 2) add('AVISO', 'cards-celular', `${n} cards por linha no celular (DS: 2)`, pai);
  });

  // Dedup (fontes/elementos repetidos com a mesma mensagem)
  const seen = new Set();
  return out.filter((x) => { const k = x.rule + x.msg; if (seen.has(k)) return false; seen.add(k); return true; });
}
