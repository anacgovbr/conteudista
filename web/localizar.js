/* Conteudista: Localizar e substituir, função do editor (Apresentação, Apostila e Narração).
   Caixa compacta no canto do editor (botão de lupa da barra, Ctrl+F ou Ctrl+H); Enter vai ao próximo, Shift+Enter ao anterior, Esc fecha.
   Opções no próprio campo: maiúsculas, palavra inteira, expressão regular ($1, $2 na troca) e ignorar acentos e sinais (á, ç, ñ). */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>';
  const IC = {
    lupa: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
    cima: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    baixo: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    lado: svg('<path d="M9 6l6 6-6 6"/>'),
    em: svg('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    um: svg('<path d="M4 12h13M13 7l5 5-5 5"/>'),
    todos: svg('<path d="M4 8h13M13 4l4 4-4 4M4 16h13M13 12l4 4-4 4"/>')
  };
  const st = document.createElement('style');
  st.textContent = `
#locPainel{position:absolute;z-index:8;top:var(--lp-topo,8px);right:16px;max-width:calc(100% - 32px);box-sizing:border-box;font:13px/1.3 var(--c-fonte,inherit);color:var(--c-texto,#333)}
#locPainel[hidden]{display:none}
#locNotas>#locPainel,#secLoc>#locPainel{position:static;margin:0 0 12px auto;width:fit-content}
#locPainel .lp-w{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:4px;padding:4px 6px 4px 2px;background:var(--c-superficie,#fff);border:1px solid var(--c-borda,#ccc);border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.16)}
#locPainel .lp-tr{display:none}
#locPainel.lp-troca .lp-tr{display:contents}
#locPainel.lp-troca .lp-tg{grid-row:1 / span 2;align-self:stretch;height:auto;max-height:none}
#locPainel .lp-f{display:flex;align-items:center;gap:1px;width:300px;max-width:100%;height:28px;box-sizing:border-box;padding:0 2px 0 0;border:1px solid var(--c-borda-forte,#888);border-radius:4px;background:var(--c-fundo,#fff)}
#locPainel .lp-f:focus-within{border-color:var(--c-primaria,#1351b4);box-shadow:0 0 0 1px var(--c-primaria,#1351b4)}
#locPainel .lp-f input[type=text]{flex:1;min-width:0;height:26px;min-height:0;margin:0;padding:0 8px;border:0;outline:0;background:none;color:inherit;font:inherit;box-shadow:none}
#locPainel .lp-f input[type=text]:focus,#locPainel .lp-f input[type=text]:focus-visible{outline:0!important;box-shadow:none!important}
#locPainel .lp-f:has(input[aria-invalid=true]){border-color:#b3261e}
#locPainel .lp-op{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:22px;margin:0;border:1px solid transparent;border-radius:4px;font:600 12.5px/1 Consolas,ui-monospace,monospace;color:var(--c-texto-2,#555);cursor:pointer}
#locPainel .lp-op:hover{background:var(--c-fundo-2,#f0f0f0)}
#locPainel .lp-op input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
#locPainel .lp-op:has(input:checked){border-color:var(--c-primaria,#1351b4);background:var(--c-primaria-suave,#dbe8fb);color:var(--c-primaria-hover,#0c326f)}
#locPainel .lp-op:has(input:focus-visible){outline:2px solid var(--c-foco,#c2850c);outline-offset:1px}
#locPainel .lp-ac{display:flex;align-items:center;gap:1px}
#locPainel .lp-st{min-width:84px;margin:0 6px;color:var(--c-texto-2,#555);white-space:nowrap}
#locPainel .lp-st.lp-zero{color:#b3261e}
#locPainel .lp-ib{position:relative;flex:none;width:26px;min-width:26px;height:26px;min-height:26px;max-height:26px;margin:0;padding:0;border:0;border-radius:4px;background:none;color:var(--c-texto,#333);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:none}
#locPainel .lp-ib:hover:not(:disabled),#locPainel .lp-em:hover{background:var(--c-fundo-2,#f0f0f0)}
#locPainel .lp-ib:disabled{opacity:.35;cursor:default}
#locPainel .lp-ib svg,#locPainel .lp-em svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}
#locPainel .lp-tg{width:20px;min-width:20px}
#locPainel .lp-tg[aria-expanded=true] svg{transform:rotate(90deg)}
#locPainel .lp-em{position:relative;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:4px;color:var(--c-texto,#333)}
#locPainel .lp-em.lp-on{color:var(--c-primaria-hover,#0c326f);background:var(--c-primaria-suave,#dbe8fb)}
#locPainel .lp-em select{position:absolute;inset:0;width:100%;height:100%;min-height:0;margin:0;padding:0;opacity:0;cursor:pointer}
#locPainel .lp-em:focus-within{outline:2px solid var(--c-foco,#c2850c);outline-offset:1px}
.mde-tb button.lp-tbbt{display:inline-flex;align-items:center;justify-content:center}
.mde-tb button.lp-tbbt[aria-expanded=true]{background:var(--c-primaria-suave,#dbe8fb)!important}
@media(max-width:700px){#locPainel{left:8px;right:8px;max-width:none}#locPainel .lp-w{grid-template-columns:auto minmax(0,1fr)}#locPainel .lp-f{width:auto}
#locPainel .lp-ac{grid-column:2;justify-content:flex-end}#locPainel .lp-st{min-width:0;margin:0 auto 0 4px}#locPainel.lp-troca .lp-tg{grid-row:1 / span 4}#locPainel:not(.lp-troca) .lp-tg{grid-row:1 / span 2;align-self:stretch;height:auto;max-height:none}}`;
  document.head.appendChild(st);

  const p = document.createElement('div');
  p.id = 'locPainel'; p.hidden = true; p.setAttribute('role', 'search'); p.setAttribute('aria-labelledby', 'frT');
  const op = (input, txt, rot) => '<label class="lp-op" title="' + rot + '">' + input + '<span aria-hidden="true">' + txt + '</span><span class="bc-vh">' + rot + '</span></label>';
  const ib = (id, ico, rot) => '<button type="button" class="lp-ib" id="' + id + '" aria-label="' + rot.replace(/ \(.*$/, '') + '" title="' + rot + '">' + ico + '</button>';
  p.innerHTML = '<h2 id="frT" class="bc-vh">Localizar e substituir</h2><div class="lp-w">' +
    '<button type="button" class="lp-ib lp-tg" id="frTg" aria-expanded="false" aria-controls="frTroca" aria-label="Substituir" title="Mostrar substituir (Ctrl+H)">' + IC.lado + '</button>' +
    '<div class="lp-f"><label class="bc-vh" for="frBusca">Localizar</label><input type="text" id="frBusca" placeholder="Localizar" autocomplete="off" spellcheck="false">' +
    op('<input type="checkbox" id="frMai">', 'Aa', 'Diferenciar maiúsculas e minúsculas') + op('<input type="checkbox" id="frPal">', '<u>ab</u>', 'Palavra inteira') + op('<input type="checkbox" id="frRx">', '.*', 'Expressão regular') +
    op('<input type="checkbox" id="frAc">', 'áa', 'Ignorar acentos e sinais (á, ç, ñ…)') + '</div>' +
    '<div class="lp-ac"><p class="lp-st" id="frSt" role="status" aria-live="polite"></p>' +
    ib('frAnt', IC.cima, 'Anterior (Shift+Enter)') + ib('frProx', IC.baixo, 'Próximo (Enter)') +
    '<span class="lp-em" title="Procurar em: Texto atual">' + IC.em + '<select id="frOnde" aria-label="Procurar em"><option value="atual">Texto atual</option><option value="s">Apresentação</option><option value="g">Apostila</option><option value="n">Narração (notas)</option><option value="todos">Todos os textos</option></select></span>' +
    ib('frFechar', IC.x, 'Fechar (Esc)') + '</div>' +
    '<div class="lp-tr"><div class="lp-f"><label class="bc-vh" for="frTroca">Substituir por</label><input type="text" id="frTroca" placeholder="Substituir" autocomplete="off" spellcheck="false"></div>' +
    '<div class="lp-ac">' + ib('frUm', IC.um, 'Substituir (Enter)') + ib('frTodos', IC.todos, 'Substituir tudo (Ctrl+Enter)') + '</div></div>' +
    '</div>';
  document.body.appendChild(p);

  let ultimo = null, foco = null, pos = -1;
  document.addEventListener('focusin', e => {
    const t = e.target;
    if (t && t.tagName === 'TEXTAREA' && (t.classList.contains('mde-ta') || t.closest('#secLoc'))) ultimo = t;
  });
  const visivel = el => !!el && el.getClientRects().length > 0;
  function alvos() {
    const onde = $('frOnde').value;
    const ed = id => document.querySelector('#' + id + ' .mde-ta');
    const narr = [...document.querySelectorAll('#secLoc textarea')];
    if (onde === 's') return [ed('ps')].filter(Boolean);
    if (onde === 'g') return [ed('pg')].filter(Boolean);
    if (onde === 'n') return narr;
    if (onde === 'todos') return [ed('ps'), ed('pg'), ...narr].filter(Boolean);
    if (ultimo && visivel(ultimo)) return [ultimo];
    return [ed('ps'), ed('pg'), ...narr].filter(visivel).slice(0, 1);
  }
  // Sem acentos e sinais: cada caractere vira sua letra base (á→a, ç→c); ini/fim levam cada posição de volta ao texto original.
  const semSinais = s => s.normalize('NFD').replace(/\p{M}/gu, '');
  function plano(txt) {
    let n = '';
    const ini = [], fim = [];
    for (let i = 0; i < txt.length;) {
      const c = String.fromCodePoint(txt.codePointAt(i)), b = semSinais(c);
      for (let k = 0; k < b.length; k++) { ini.push(i); fim.push(i + c.length); }
      n += b; i += c.length;
    }
    return { n, ini, fim };
  }
  function regra() {
    let q = $('frBusca').value; $('frBusca').removeAttribute('aria-invalid');
    if (!q) return null;
    if ($('frAc').checked) q = semSinais(q);
    let fonte = $('frRx').checked ? q : q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if ($('frPal').checked) fonte = '(?<![\\p{L}\\p{N}_])(?:' + fonte + ')(?![\\p{L}\\p{N}_])';
    try { return new RegExp(fonte, 'gdu' + ($('frMai').checked ? '' : 'i')); }
    catch (e) { $('frBusca').setAttribute('aria-invalid', 'true'); $('frSt').textContent = 'Expressão inválida'; $('frSt').title = e.message; return null; }
  }
  // Cada achado guarda o trecho e os grupos ($1, $2…) já no texto original, com acentos.
  function buscarEm(ta, rx) {
    const txt = ta.value, pl = $('frAc').checked ? plano(txt) : null, alvo = pl ? pl.n : txt, out = [];
    const orig = (a, b) => pl ? (a < b ? [pl.ini[a], pl.fim[b - 1]] : [pl.ini[a] ?? txt.length, pl.ini[a] ?? txt.length]) : [a, b];
    rx.lastIndex = 0; let m;
    while ((m = rx.exec(alvo))) {
      if (!m[0].length) { rx.lastIndex++; continue; }
      const [i, f] = orig(m.index, m.index + m[0].length);
      const g = m.indices.map(x => x ? txt.slice(...orig(x[0], x[1])) : '');
      out.push({ ta, i, f, g });
    }
    return out;
  }
  function achados() {
    const rx = regra(); if (!rx) return [];
    return alvos().flatMap(ta => buscarEm(ta, rx));
  }
  function contar(msg) {
    const a = achados(), s = $('frSt');
    s.classList.remove('lp-zero'); s.title = '';
    ['frAnt', 'frProx'].forEach(id => { $(id).disabled = !a.length; });
    if (!$('frBusca').value) { s.textContent = ''; return a; }
    if ($('frBusca').getAttribute('aria-invalid') === 'true') { s.classList.add('lp-zero'); return a; }
    if (!a.length && !msg) s.classList.add('lp-zero');
    s.textContent = msg || (a.length ? (pos >= 0 ? (pos + 1) + ' de ' + a.length : a.length + (a.length === 1 ? ' resultado' : ' resultados')) : 'Sem resultados');
    return a;
  }
  function mostrarAba(ta) {
    if (!visivel(ta)) {
      const pai = ta.closest('#ps,#pg');
      if (pai && window.Casca) Casca.ir(pai.id === 'ps' ? 'apresentacao' : 'apostila');
      else if (ta.closest('#secLoc') && window.Casca) Casca.ir('narracao');
    }
  }
  // A barra fica dentro do editor do texto buscado: logo abaixo da barra de ferramentas, ou no topo das notas da Narração.
  function ancorar(ta) {
    if (!ta) return;
    const mde = ta.closest('.mde');
    let pai = null, antes = null;
    if (mde) {
      const tb = mde.querySelector(':scope > .mde-tb'); pai = mde; antes = tb ? tb.nextSibling : mde.firstChild;
      p.style.setProperty('--lp-topo', (tb ? tb.offsetTop + tb.offsetHeight + 6 : 8) + 'px');
    }
    else { pai = ta.closest('#locNotas') || ta.closest('#secLoc'); antes = pai && pai.firstElementChild && /^H[23]$/.test(pai.firstElementChild.tagName) ? pai.firstElementChild.nextSibling : pai && pai.firstChild; }
    if (!pai || (p.parentNode === pai && (p === antes || p.nextSibling === antes))) return;
    pai.insertBefore(p, antes);
  }
  function marcarBotoes() {
    document.querySelectorAll('.lp-tbbt').forEach(b => b.setAttribute('aria-expanded', String(!p.hidden && b.closest('.mde') === p.parentNode)));
  }
  function ir(dir) {
    const a = achados(); if (!a.length) { pos = -1; contar(); return; }
    pos = pos < 0 ? (dir > 0 ? 0 : a.length - 1) : (pos + dir + a.length) % a.length;
    const volta = p.contains(document.activeElement) ? document.activeElement : null;
    const h = a[pos]; mostrarAba(h.ta);
    if (!p.hidden) { ancorar(h.ta); marcarBotoes(); }
    h.ta.focus(); h.ta.setSelectionRange(h.i, h.i); h.ta.blur(); h.ta.focus(); h.ta.setSelectionRange(h.i, h.f);
    ultimo = h.ta; contar();
    if (volta && !p.hidden) volta.focus({ preventScroll: true });
  }
  // Na expressão regular, $& e $1…$99 vêm do texto original; $$ é um cifrão.
  function trocaDe(h) {
    const t = $('frTroca').value;
    return $('frRx').checked ? t.replace(/\$(\$|&|\d{1,2})/g, (s, k) => k === '$' ? '$' : k === '&' ? h.g[0] : (h.g[+k] ?? s)) : t;
  }
  function aplicar(ta, novo) {
    ta.value = novo; ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function um() {
    const rx = regra(); if (!rx) return;
    const a = achados(); if (!a.length) { contar(); return; }
    const h = a[pos] || null, ta = h && h.ta;
    if (!h || ta.selectionStart !== h.i || ta.selectionEnd !== h.f) { ir(1); return; }
    aplicar(ta, ta.value.slice(0, h.i) + trocaDe(h) + ta.value.slice(h.f));
    pos--; ir(1);
  }
  function todos() {
    const rx = regra(); if (!rx) return;
    let n = 0;
    alvos().forEach(ta => {
      const l = buscarEm(ta, rx); if (!l.length) return;
      let novo = ta.value;
      for (let k = l.length - 1; k >= 0; k--) novo = novo.slice(0, l[k].i) + trocaDe(l[k]) + novo.slice(l[k].f);
      n += l.length;
      if (novo !== ta.value) aplicar(ta, novo);
    });
    pos = -1;
    contar(n ? n + (n === 1 ? ' trocado' : ' trocados') : 'Nada para trocar');
    if (n) $('frSt').title = 'Ctrl+Z desfaz' + (alvos().length > 1 ? ' em cada texto' : '');
  }
  function trocaVisivel(v) { p.classList.toggle('lp-troca', v); $('frTg').setAttribute('aria-expanded', String(v)); $('frTg').title = v ? 'Esconder substituir' : 'Mostrar substituir (Ctrl+H)'; }
  function editorVisivel() { return document.querySelector('#ps:not([hidden]) .mde-ta, #pg:not([hidden]) .mde-ta'); }
  function abrir(trocar, alvo) {
    foco = document.activeElement;
    const emTexto = foco && foco.tagName === 'TEXTAREA' && (foco.classList.contains('mde-ta') || foco.closest('#secLoc'));
    if (emTexto) {
      const s = foco.value.slice(foco.selectionStart, foco.selectionEnd);
      if (s && !s.includes('\n')) $('frBusca').value = s;
    }
    const ta = alvo || (emTexto ? foco : null) || (ultimo && visivel(ultimo) ? ultimo : null) || [...document.querySelectorAll('#secLoc textarea')].find(visivel) || editorVisivel();
    if (ta) { ultimo = ta; ancorar(ta); }
    p.hidden = false; pos = -1; contar();
    if (trocar) trocaVisivel(true);
    marcarBotoes();
    (trocar && $('frBusca').value ? $('frTroca') : $('frBusca')).focus();
    $('frBusca').select();
  }
  function fechar() { p.hidden = true; trocaVisivel(false); marcarBotoes(); if (ultimo && visivel(ultimo)) ultimo.focus(); else if (foco && foco.focus) foco.focus(); }
  $('frFechar').onclick = fechar;
  $('frTg').onclick = () => { trocaVisivel(!p.classList.contains('lp-troca')); if (p.classList.contains('lp-troca')) $('frTroca').focus(); };
  $('frProx').onclick = () => ir(1); $('frAnt').onclick = () => ir(-1);
  $('frUm').onclick = um; $('frTodos').onclick = todos;
  ['frBusca', 'frMai', 'frPal', 'frRx', 'frAc', 'frOnde'].forEach(id => $(id).addEventListener(id === 'frBusca' ? 'input' : 'change', () => { pos = -1; contar(); }));
  $('frOnde').addEventListener('change', () => {
    const o = $('frOnde'), em = o.parentElement;
    em.title = 'Procurar em: ' + o.options[o.selectedIndex].text; em.classList.toggle('lp-on', o.value !== 'atual');
  });
  addEventListener('resize', () => { if (!p.hidden && ultimo) ancorar(ultimo); });
  p.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); }
    else if (e.key === 'Enter' && e.target.id === 'frBusca') { e.preventDefault(); ir(e.shiftKey ? -1 : 1); }
    else if (e.key === 'Enter' && e.target.id === 'frTroca') { e.preventDefault(); (e.ctrlKey || e.metaKey) ? todos() : um(); }
  });
  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase(), t = e.target;
    const emTexto = t && t.tagName === 'TEXTAREA' && (t.classList.contains('mde-ta') || t.closest('#secLoc'));
    const noEditor = window.Casca && /^(editar|narracao)$/.test(Casca.vista());
    if (k === 'h' || (k === 'f' && (emTexto || noEditor || !p.hidden))) { e.preventDefault(); abrir(k === 'h'); }
    else if (k === 'g' && !p.hidden) { e.preventDefault(); ir(e.shiftKey ? -1 : 1); }
  }, true);

  // Botão de lupa na barra de cada editor, antes de Versões
  ['pg', 'ps'].forEach(id => {
    const tb = document.querySelector('#' + id + ' .mde-tb'); if (!tb || tb.querySelector('.lp-tbbt')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lp-tbbt';
    b.title = 'Localizar e substituir (Ctrl+F)'; b.setAttribute('aria-label', 'Localizar e substituir');
    b.setAttribute('aria-controls', 'locPainel'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = IC.lupa;
    b.addEventListener('click', () => {
      const mde = tb.closest('.mde');
      if (!p.hidden && p.parentNode === mde) fechar(); else abrir(false, mde.querySelector('.mde-ta'));
    });
    tb.insertBefore(b, tb.querySelector(':scope > button.hbtn') || [...tb.querySelectorAll(':scope > button')].pop() || null);
  });
  if (window.EditorCelular) window.EditorCelular.aplicar();
  window.Localizar = { abrir, fechar };
})();
