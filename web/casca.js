/* Conteudista: nova casca (SPEC 1.135 §4–5). Reorganiza a interface existente sem mudar ids nem lógica:
   topo com seletor de ferramenta, trilho (computador) / dock (celular), painel ⋮ com atalhos e vistas
   Início · Editar · Narração · Gerar. As ações reais continuam nos botões antigos; aqui só se acionam. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const header = document.querySelector('body > header');
  if (!header || !$('secCriar')) return;

  const ico = d => '<svg class="cd-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>';
  const I = {
    editar: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
    narr: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
    a11y: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8l7 1.5L19 8M12 9.5V14l-3 6M12 14l3 6"/>',
    vers: '<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 3"/>',
    gerar: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    seta: '<path d="M6 9l6 6 6-6"/>',
    importar: '<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
    salvar: '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    preview: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>'
  };
  const clicar = el => { if (el) el.click(); };
  const fecharPainel = () => { const b = $('btnMenuApp'); if (b && b.getAttribute('aria-expanded') === 'true') b.click(); };

  /* ---------- estado ---------- */
  let gerar = false, preview = false, forcarInicio = false;
  const hashRota = /^#(\/|cx=|tema=)/.test(location.hash);
  if (!temConteudo() && !hashRota) forcarInicio = true;  // abrir o endereço leva ao Início
  const secLoc = () => $('secLoc');
  const emNarracao = () => !!secLoc() && !secLoc().hidden;
  const tipoAtual = () => ($('tg') && $('tg').classList.contains('on') && !($('ts') && $('ts').classList.contains('on'))) ? 'apostila' : 'apresentacao';
  const temConteudo = () => !!$('boasVindas') && $('boasVindas').hidden;
  const vista = () => {
    if (forcarInicio || !temConteudo()) return 'inicio';
    if (preview) return 'preview';
    if (gerar) return 'gerar';
    if (emNarracao()) return 'narracao';
    return 'editar';
  };
  const garantirEditor = tipo => {
    forcarInicio = false;
    if (!temConteudo()) { clicar(tipo === 'apostila' ? $('btnCriarApostila') : $('btnCriarZero')); return; }
    clicar(tipo === 'apostila' ? $('tg') : $('ts'));
  };
  const ir = alvo => {
    gerar = false; preview = false; forcarInicio = false;
    if (alvo === 'inicio') forcarInicio = true;
    else if (alvo === 'gerar') { gerar = true; if (!temConteudo()) { gerar = false; garantirEditor('apresentacao'); gerar = true; } }
    else if (alvo === 'preview') preview = true;
    else if (alvo === 'narracao') { garantirEditor('apresentacao'); clicar(document.querySelector('#abasApp [data-aba="locucao"]')); setTimeout(() => { if (!document.querySelector('#lnLista li') && $('lnImp')) clicar($('lnImp')); }, 200); }
    else garantirEditor(alvo === 'apostila' ? 'apostila' : 'apresentacao');
    desenhar();
    window.scrollTo(0, 0);
  };

  /* ---------- topo: seletor + ações ---------- */
  const acoes = document.createElement('div'); acoes.className = 'cd-acoes';
  const gerarTopo = document.createElement('button');
  gerarTopo.type = 'button';
  gerarTopo.id = 'cdGerarTopo';
  gerarTopo.setAttribute('data-testid', 'gerar-topo');
  gerarTopo.setAttribute('aria-label', 'Gerar arquivos');
  gerarTopo.innerHTML = ico(I.gerar) + '<span>Gerar arquivos</span>';
  gerarTopo.addEventListener('click', () => ir('gerar'));
  acoes.appendChild(gerarTopo);
  [$('btnAnonimo'), $('btnMenuApp')].forEach(b => { if (b) acoes.appendChild(b); });
  header.insertBefore(acoes, $('menuApp'));
  const sel = document.createElement('button');
  sel.type = 'button'; sel.id = 'cdSeletor'; sel.setAttribute('aria-haspopup', 'menu'); sel.setAttribute('aria-expanded', 'false'); sel.setAttribute('data-testid', 'seletor-ferramenta');
  sel.innerHTML = '<span class="cd-t"><span class="cd-tt">Início</span>' + ico(I.seta) + '</span><span class="cd-s"></span>';
  header.insertBefore(sel, acoes);

  const menu = document.createElement('div');
  menu.className = 'cd-menu'; menu.id = 'cdMenuFerramenta'; menu.hidden = true; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Ferramenta');
  const itens = [['inicio', 'Início', ''], ['apresentacao', 'Apresentação', ''], ['narracao', 'Narração', 'cd-sub'], ['apostila', 'Apostila', ''], ['preview', 'Prévia', '']];
  itens.forEach(([id, rot, cls]) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.dataset.alvo = id; b.className = cls; b.textContent = rot;
    b.addEventListener('click', () => { abrirMenu(false); ir(id); });
    menu.appendChild(b);
  });
  document.body.appendChild(menu);
  function abrirMenu(abrir) {
    menu.hidden = !abrir; sel.setAttribute('aria-expanded', String(abrir));
    if (abrir) { const a = menu.querySelector('[aria-checked="true"]') || menu.firstElementChild; a.focus(); }
  }
  sel.addEventListener('click', () => abrirMenu(menu.hidden));
  document.addEventListener('pointerdown', e => { if (!menu.hidden && !menu.contains(e.target) && !sel.contains(e.target)) abrirMenu(false); });
  menu.addEventListener('keydown', e => {
    const bs = [...menu.querySelectorAll('button')], i = bs.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); abrirMenu(false); sel.focus(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
  });

  /* ---------- trilho / dock ---------- */
  const rail = document.createElement('nav');
  rail.id = 'cdRail'; rail.setAttribute('aria-label', 'Ferramentas');
  const rb = (id, rot, svg, fn, tid) => {
    const b = document.createElement('button'); b.type = 'button'; b.id = id; b.title = rot; b.setAttribute('aria-label', rot); b.setAttribute('data-testid', tid);
    b.innerHTML = ico(svg) + '<span class="cd-r" aria-hidden="true">' + ({'Gerar arquivos':'Gerar','Acessibilidade do texto':'Acessibilidade','Versões do texto':'Versões','Localizar e substituir (Ctrl+H)':'Localizar'}[rot]||rot) + '</span>';
    b.addEventListener('click', fn); return b;
  };
  const bEditar = rb('cdREditar', 'Editar', I.editar, () => ir(tipoAtual()), 'rail-editar');
  const bNarr = rb('cdRNarracao', 'Narração', I.narr, () => ir('narracao'), 'rail-narracao');
  const bA11y = rb('cdRA11y', 'Acessibilidade do texto', I.a11y, () => {
    if (vista() !== 'editar') ir(tipoAtual());
    setTimeout(() => clicar(document.querySelector('#ps:not([hidden]) .la-btn, #pg:not([hidden]) .la-btn')), 60);
  }, 'rail-a11y');
  const nA11y = document.createElement('span'); nA11y.className = 'cd-n'; nA11y.hidden = true; bA11y.appendChild(nA11y);
  const bVers = rb('cdRVersoes', 'Versões do texto', I.vers, () => { if (window.Hist) window.Hist.abrir(); }, 'rail-versoes');
  const bPreview = rb('cdRPreview', 'Prévia', I.preview, () => ir('preview'), 'rail-preview');
  const bBusca = rb('cdRBusca', 'Localizar e substituir (Ctrl+H)', '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', () => { if (vista() === 'inicio' || vista() === 'gerar' || vista() === 'preview') ir(tipoAtual()); setTimeout(() => window.Localizar && Localizar.abrir(true), 50); }, 'rail-busca');
  const esp = document.createElement('span'); esp.className = 'cd-esp';
  const bGerar = rb('cdRGerar', 'Gerar arquivos', I.gerar, () => ir('gerar'), 'rail-gerar');
  rail.append(bEditar, bNarr, bA11y, bBusca, bVers, bPreview, esp, bGerar);
  document.body.appendChild(rail);

  /* ---------- painel ⋮: atalhos e itens reunidos ---------- */
  const painel = $('menuApp');
  if (painel) {
    const tiles = document.createElement('div'); tiles.className = 'cd-tiles';
    [['Importar', I.importar, () => clicar($('btnImportar')), 'menu-importar'], ['Salvar', I.salvar, () => { ir('gerar'); setTimeout(() => clicar($('btnSalvar')), 80); }, 'menu-salvar'], ['Link', I.link, () => clicar($('btnCompartilhar')), 'menu-link']].forEach(([r, s, fn, tid]) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-testid', tid); b.innerHTML = ico(s) + '<span>' + r + '</span>';
      b.addEventListener('click', () => { fecharPainel(); fn(); }); tiles.appendChild(b);
    });
    const previewTile = document.createElement('button');
    previewTile.type = 'button';
    previewTile.setAttribute('data-testid', 'menu-preview');
    previewTile.innerHTML = ico(I.preview) + '<span>Prévia</span>';
    previewTile.addEventListener('click', () => { fecharPainel(); ir('preview'); });
    tiles.appendChild(previewTile);
    painel.insertBefore(tiles, painel.firstChild);
    const grupo = t => { const g = document.createElement('div'); g.className = 'cd-grupo'; g.textContent = t; return g; };
    const linha = (rot, s, fn, tid) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-testid', tid); b.innerHTML = ico(s) + '<span>' + rot + '</span>'; b.addEventListener('click', () => { fecharPainel(); fn(); }); return b; };
    const hist = [grupo('Histórico'),
      linha('Gerações', I.vers, () => clicar($('btnHistorico')), 'menu-geracoes'),
      linha('Versões do texto e comparar', I.vers, () => { if (window.Hist) window.Hist.abrir(); }, 'menu-versoes')];
    painel.insertBefore(hist[0], tiles.nextSibling);
    hist[0].after(hist[1], hist[2]);
    painel.appendChild(grupo('Mais'));
    ['btnComoFunciona', 'btnContraste', 'btnRestaurar'].forEach(id => {
      const b = $(id); if (!b) return;
      b.removeAttribute('style'); b.classList.remove('sec', 'mini'); painel.appendChild(b);
      b.addEventListener('click', () => setTimeout(fecharPainel, 0));
    });
  }

  /* Exemplo / Limpar: discretos, dentro do editor visível, acima da contagem; um ou outro conforme o texto */
  function posicionarAcoes() {
    const box = $('bcAcoesEdicao'); if (!box) return;
    const ed = document.querySelector('#ps:not([hidden]) > .mde, #pg:not([hidden]) > .mde');
    const st = ed && ed.querySelector(':scope > .mde-st');
    if (st && st.previousElementSibling !== box) st.before(box);
    const real = ed && ed.parentElement.id === 'ps' ? $('s') : $('g');
    const vazio = !real || !real.value.trim();
    if ($('ex')) $('ex').hidden = !vazio;
    if ($('clr')) $('clr').hidden = vazio;
  }
  ['g', 's'].forEach(id => { const t = $(id); if (t) t.addEventListener('input', () => setTimeout(posicionarAcoes, 0)); });
  document.addEventListener('input', e => { if (e.target && e.target.classList && e.target.classList.contains('mde-ta')) setTimeout(posicionarAcoes, 0); });

  /* ---------- desenhar ---------- */
  function desenhar() {
    const v = vista(), t = tipoAtual();
    root.dataset.vista = v; root.dataset.tipo = (v === 'narracao') ? 'apresentacao' : t;
    const tit = v === 'inicio' ? 'Início' : v === 'preview' ? 'Prévia' : ((root.dataset.tipo === 'apostila') ? 'Apostila' : 'Apresentação');
    const sub = v === 'inicio' ? '' : v === 'gerar' ? 'Gerar' : v === 'narracao' ? 'Narração' : v === 'preview' ? 'Exibição' : (root.dataset.tipo === 'apostila' ? 'Texto' : 'Roteiro');
    sel.querySelector('.cd-tt').textContent = tit; sel.querySelector('.cd-s').textContent = sub;
    sel.setAttribute('aria-label', 'Ferramenta: ' + tit + (sub ? ', ' + sub : '') + '. Abrir seletor');
    const marcado = v === 'inicio' ? 'inicio' : v === 'narracao' ? 'narracao' : v === 'preview' ? 'preview' : root.dataset.tipo;
    menu.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.alvo === marcado)));
    const ap = root.dataset.tipo !== 'apostila';
    bNarr.hidden = !ap;
    [[bEditar, v === 'editar'], [bNarr, v === 'narracao'], [bPreview, v === 'preview'], [bGerar, v === 'gerar']].forEach(([b, on]) => { if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    posicionarAcoes();
    const la = document.querySelector('#ps .la-btn, #pg .la-btn');
    const n = la ? parseInt((la.textContent.match(/\d+/) || ['0'])[0], 10) : 0;
    nA11y.textContent = String(n); nA11y.hidden = !n;
    bA11y.setAttribute('aria-label', 'Acessibilidade do texto' + (n ? ': ' + n + (n === 1 ? ' item' : ' itens') : ''));
  }
  let agendado = false;
  const agendar = () => { if (agendado) return; agendado = true; requestAnimationFrame(() => { agendado = false; desenhar(); }); };
  new MutationObserver(agendar).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true, attributeFilter: ['hidden', 'class', 'aria-selected'] });
  ['btnCriarZero', 'btnCriarApostila', 'btnBvExemplo'].forEach(id => { const b = $(id); if (b) b.addEventListener('click', () => { forcarInicio = false; gerar = false; preview = false; }, true); });
  document.addEventListener('click', e => { const t = e.isTrusted && e.target.closest && e.target.closest('#abasApp button'); if (t) { gerar = false; preview = false; forcarInicio = false; } }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) abrirMenu(false); });
  const D = window.DetalhesConteudo;  // abrir os detalhes do conteúdo leva à vista Gerar, onde eles ficam
  if (D && typeof D.abrir === 'function') { const original = D.abrir; D.abrir = function () { if (vista() !== 'gerar') ir('gerar'); return original.apply(this, arguments); }; }
  document.querySelectorAll('.bv-card').forEach(c => c.addEventListener('click', e => { const b = c.querySelector('button'); if (b && !b.contains(e.target)) b.click(); }));
  window.Casca = { ir, vista, desenhar };
  desenhar();
})();
