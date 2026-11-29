/* Conteudista: Localizar e substituir (Apresentação, Apostila e Narração).
   Ctrl+F (no editor) ou Ctrl+H abrem o painel; Enter vai ao próximo, Shift+Enter ao anterior, Esc fecha.
   Busca simples, por palavra inteira, diferenciando maiúsculas ou por expressão regular ($1, $2 na troca). */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const st = document.createElement('style');
  st.textContent = `
#locPainel{position:fixed;z-index:80;top:72px;right:84px;width:min(440px,calc(100vw - 24px));box-sizing:border-box;padding:12px 14px;background:var(--c-superficie,#fff);color:var(--c-texto,#333);border:1px solid var(--c-borda,#ccc);border-radius:16px;box-shadow:var(--c-sombra-lg,0 8px 24px #0003);font:14px/1.4 var(--c-fonte,inherit)}
#locPainel[hidden]{display:none}
#locPainel h2{margin:0 0 8px;font-size:15px;color:var(--c-marca,#071d41)}
#locPainel .lp-lin{display:flex;gap:6px;align-items:center;margin:0 0 8px}
#locPainel input[type=text]{flex:1;min-width:0;min-height:40px;padding:0 10px;border:1px solid var(--c-borda-forte,#888);border-radius:8px;font:inherit;background:var(--c-fundo,#fff);color:inherit}
#locPainel input[aria-invalid=true]{border-color:#b3261e}
#locPainel button{min-height:40px;margin:0;padding:0 12px;border-radius:20px;font:600 13px/1 var(--c-fonte,inherit);white-space:nowrap}
#locPainel .lp-ops{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0 0 8px}
#locPainel .lp-ops label{display:inline-flex;gap:6px;align-items:center;font-weight:500;font-size:13px;color:inherit;margin:0;min-height:32px}
#locPainel select{min-height:36px;border-radius:8px;border:1px solid var(--c-borda-forte,#888);font:inherit;background:var(--c-fundo,#fff);color:inherit;width:auto}
#locPainel .lp-st{font-size:13px;color:var(--c-texto-2,#555);min-height:20px;margin:0}
#locPainel .lp-x{position:absolute;top:8px;right:8px;width:36px;min-width:36px;padding:0}
@media(max-width:700px){#locPainel{top:auto;bottom:90px;right:12px}}`;
  document.head.appendChild(st);

  const p = document.createElement('div');
  p.id = 'locPainel'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-labelledby', 'frT');
  p.innerHTML = '<h2 id="frT">Localizar e substituir</h2><button type="button" class="sec lp-x" id="frFechar" aria-label="Fechar localizar">✕</button>' +
    '<div class="lp-lin"><label class="bc-vh" for="frBusca">Localizar</label><input type="text" id="frBusca" placeholder="Localizar" autocomplete="off" spellcheck="false">' +
    '<button type="button" class="sec" id="frAnt" aria-label="Anterior">↑</button><button type="button" class="sec" id="frProx" aria-label="Próximo">↓</button></div>' +
    '<div class="lp-lin"><label class="bc-vh" for="frTroca">Substituir por</label><input type="text" id="frTroca" placeholder="Substituir por" autocomplete="off" spellcheck="false">' +
    '<button type="button" class="sec" id="frUm">Substituir</button><button type="button" id="frTodos">Substituir tudo</button></div>' +
    '<div class="lp-ops"><label><input type="checkbox" id="frMai"> Maiúsculas</label><label><input type="checkbox" id="frPal"> Palavra inteira</label>' +
    '<label><input type="checkbox" id="frRx"> Expressão regular</label>' +
    '<label>Em <select id="frOnde"><option value="atual">Texto atual</option><option value="s">Apresentação</option><option value="g">Apostila</option><option value="n">Narração (notas)</option><option value="todos">Todos</option></select></label></div>' +
    '<p class="lp-st" id="frSt" role="status" aria-live="polite"></p>';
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
  function regra() {
    const q = $('frBusca').value; $('frBusca').removeAttribute('aria-invalid');
    if (!q) return null;
    let fonte = $('frRx').checked ? q : q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if ($('frPal').checked) fonte = '(?<![\\p{L}\\p{N}_])(?:' + fonte + ')(?![\\p{L}\\p{N}_])';
    try { return new RegExp(fonte, 'gu' + ($('frMai').checked ? '' : 'i')); }
    catch (e) { $('frBusca').setAttribute('aria-invalid', 'true'); $('frSt').textContent = 'Expressão regular inválida: ' + e.message; return null; }
  }
  function achados() {
    const rx = regra(); if (!rx) return [];
    const out = [];
    alvos().forEach(ta => { rx.lastIndex = 0; let m; while ((m = rx.exec(ta.value))) { if (!m[0].length) { rx.lastIndex++; continue; } out.push({ ta, i: m.index, f: m.index + m[0].length }); } });
    return out;
  }
  function contar(msg) {
    const a = achados();
    if (!$('frBusca').value) { $('frSt').textContent = ''; return a; }
    if ($('frBusca').getAttribute('aria-invalid') === 'true') return a;
    $('frSt').textContent = msg || (a.length ? (pos >= 0 ? (pos + 1) + ' de ' : '') + a.length + (a.length === 1 ? ' ocorrência' : ' ocorrências') : 'Nenhuma ocorrência');
    return a;
  }
  function mostrarAba(ta) {
    if (!visivel(ta)) {
      const pai = ta.closest('#ps,#pg');
      if (pai && window.Casca) Casca.ir(pai.id === 'ps' ? 'apresentacao' : 'apostila');
      else if (ta.closest('#secLoc') && window.Casca) Casca.ir('narracao');
    }
  }
  function ir(dir) {
    const a = achados(); if (!a.length) { pos = -1; contar(); return; }
    pos = pos < 0 ? (dir > 0 ? 0 : a.length - 1) : (pos + dir + a.length) % a.length;
    const h = a[pos]; mostrarAba(h.ta);
    h.ta.focus(); h.ta.setSelectionRange(h.i, h.i); h.ta.blur(); h.ta.focus(); h.ta.setSelectionRange(h.i, h.f);
    ultimo = h.ta; contar();
  }
  function trocaDe(m, rx) {
    const t = $('frTroca').value;
    return $('frRx').checked ? m.replace(new RegExp(rx.source, rx.flags.replace('g', '')), t) : t;
  }
  function aplicar(ta, novo) {
    ta.value = novo; ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function um() {
    const rx = regra(); if (!rx) return;
    const a = achados(); if (!a.length) { contar(); return; }
    let h = a[pos] || null;
    const ta = h && h.ta;
    if (!h || ta.selectionStart !== h.i || ta.selectionEnd !== h.f) { ir(1); return; }
    const novo = trocaDe(ta.value.slice(h.i, h.f), rx);
    aplicar(ta, ta.value.slice(0, h.i) + novo + ta.value.slice(h.f));
    pos--; ir(1);
  }
  function todos() {
    const rx = regra(); if (!rx) return;
    let n = 0;
    alvos().forEach(ta => {
      const t = $('frTroca').value;
      const novo = ta.value.replace(rx, (...m) => { n++; return $('frRx').checked ? m[0].replace(new RegExp(rx.source, rx.flags.replace('g', '')), t) : t; });
      if (novo !== ta.value) aplicar(ta, novo);
    });
    pos = -1;
    contar(n ? n + (n === 1 ? ' substituição feita. Ctrl+Z desfaz.' : ' substituições feitas. Ctrl+Z desfaz em cada texto.') : 'Nenhuma ocorrência para substituir.');
  }
  function abrir(trocar) {
    foco = document.activeElement;
    if (foco && foco.tagName === 'TEXTAREA') {
      const s = foco.value.slice(foco.selectionStart, foco.selectionEnd);
      if (s && !s.includes('\n')) $('frBusca').value = s;
    }
    p.hidden = false; pos = -1; contar();
    (trocar && $('frBusca').value ? $('frTroca') : $('frBusca')).focus();
    $('frBusca').select();
  }
  function fechar() { p.hidden = true; if (ultimo && visivel(ultimo)) ultimo.focus(); else if (foco && foco.focus) foco.focus(); }
  $('frFechar').onclick = fechar;
  $('frProx').onclick = () => ir(1); $('frAnt').onclick = () => ir(-1);
  $('frUm').onclick = um; $('frTodos').onclick = todos;
  ['frBusca', 'frMai', 'frPal', 'frRx', 'frOnde'].forEach(id => $(id).addEventListener(id === 'frBusca' ? 'input' : 'change', () => { pos = -1; contar(); }));
  p.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); }
    else if (e.key === 'Enter' && e.target.id === 'frBusca') { e.preventDefault(); ir(e.shiftKey ? -1 : 1); }
    else if (e.key === 'Enter' && e.target.id === 'frTroca') { e.preventDefault(); (e.ctrlKey || e.metaKey) ? todos() : um(); }
  });
  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase(), t = e.target;
    const emTexto = t && t.tagName === 'TEXTAREA' && (t.classList.contains('mde-ta') || t.closest('#secLoc'));
    if (k === 'h' || (k === 'f' && (emTexto || !p.hidden))) { e.preventDefault(); abrir(k === 'h'); }
    else if (k === 'g' && !p.hidden) { e.preventDefault(); ir(e.shiftKey ? -1 : 1); }
  }, true);
  window.Localizar = { abrir, fechar };
})();
