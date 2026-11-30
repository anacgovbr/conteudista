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
    preview: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    painel: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
    busca: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    inicio: '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',
    criar: '<path d="M12 5v14M5 12h14"/>',
    apres: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
    apost: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10"/>',
    pin: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>',
    baixar: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'
  };
  const clicar = el => { if (el) el.click(); };
  const fecharPainel = () => { const b = $('btnMenuApp'); if (b && b.getAttribute('aria-expanded') === 'true') b.click(); };

  /* ---------- estado ---------- */
  let gerar = false, preview = false, forcarInicio = false;
  const temConteudo = () => !!$('boasVindas') && $('boasVindas').hidden;
  const secLoc = () => $('secLoc');
  const emNarracao = () => !!secLoc() && !secLoc().hidden;
  const tipoAtual = () => ($('tg') && $('tg').classList.contains('on') && !($('ts') && $('ts').classList.contains('on'))) ? 'apostila' : 'apresentacao';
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
  const itens = [['inicio', 'Início', ''], ['apresentacao', 'Apresentação', ''], ['narracao', 'Narração', 'cd-sub'], ['apostila', 'Apostila', ''], ['preview', 'Exibir', '']];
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
  const mq = matchMedia('(max-width:700px)');
  const SIDE = 'conteudista.side';
  const lerSide = () => { try { const v = localStorage.getItem(SIDE); if (v) return v; } catch { /* sem storage */ } return mq.matches ? 'fechada' : 'aberta'; };
  const side = document.createElement('nav');
  side.id = 'cdSide'; side.setAttribute('aria-label', 'Navegação principal');
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const sb = (id, rot, svg, fn, tid) => {
    const b = mk('button', 'cd-si', ico(svg) + '<span class="cd-sl">' + rot + '</span>');
    b.type = 'button'; b.id = id; b.title = rot; b.setAttribute('data-testid', tid); b.addEventListener('click', fn); return b;
  };
  const tog = mk('button', 'cd-tog', ico(I.painel));
  tog.type = 'button'; tog.id = 'cdSideTog'; tog.setAttribute('data-testid', 'side-toggle');
  const buscaBox = mk('div', 'cd-busca');
  buscaBox.innerHTML = ico(I.busca) + '<input type="search" id="cdSideBusca" placeholder="Procurar" aria-label="Procurar nos arquivos gerados" autocomplete="off" data-testid="side-busca">';
  const buscaIn = buscaBox.querySelector('input');
  const buscaBt = mk('button', 'cd-si cd-bbt', ico(I.busca) + '<span class="cd-sl">Procurar</span>');
  buscaBt.type = 'button'; buscaBt.title = 'Procurar';
  const bInicio = sb('cdSInicio', 'Início', I.inicio, () => ir('inicio'), 'side-inicio');
  const bCriar = sb('cdSCriar', 'Criar', I.criar, () => { ir('inicio'); setTimeout(() => { const c = document.querySelector('#boasVindas .bv-card button'); if (c) c.focus(); }, 60); }, 'side-criar');
  const bApres = sb('cdSApresentacao', 'Apresentação', I.apres, () => ir('apresentacao'), 'side-apresentacao');
  const bApost = sb('cdSApostila', 'Apostila', I.apost, () => ir('apostila'), 'side-apostila');
  const bGerar = sb('cdSGerar', 'Gerar arquivos', I.gerar, () => ir('gerar'), 'side-gerar');
  const bPreview = sb('cdSExibir', 'Exibir', I.preview, () => ir('preview'), 'side-exibir');
  const gTit = t => mk('h2', 'cd-gt', t);
  const listaFix = mk('ul', 'cd-lista'), listaRec = mk('ul', 'cd-lista'), listaRes = mk('ul', 'cd-lista');
  const secFix = mk('div', 'cd-sec'), secRec = mk('div', 'cd-sec'), secRes = mk('div', 'cd-sec');
  secFix.append(gTit('Fixados'), listaFix); secRec.append(gTit('Recentes'), listaRec); secRes.append(gTit('Resultados'), listaRes);
  secRes.hidden = true;
  const listas = mk('div', 'cd-listas'); listas.append(secRes, secFix, secRec);
  const gap = mk('hr', 'cd-sep');
  const topo = mk('div', 'cd-sgrp'); topo.append(buscaBox, buscaBt, bInicio, bCriar);
  const ferr = mk('div', 'cd-sgrp'); ferr.append(bApres, bApost);
  const ferr2 = mk('div', 'cd-sgrp'); ferr2.append(bGerar, bPreview);
  side.append(tog, topo, mk('hr', 'cd-sep'), ferr, gap, ferr2, mk('hr', 'cd-sep'), listas);
  document.body.appendChild(side);
  const aplicarSide = v => {
    root.dataset.side = v; try { localStorage.setItem(SIDE, v); } catch { /* sem storage */ }
    const r = v === 'aberta' ? 'Recolher barra lateral' : 'Exibir barra lateral';
    tog.title = r; tog.setAttribute('aria-label', r); tog.setAttribute('aria-expanded', String(v === 'aberta'));
  };
  aplicarSide(lerSide());
  tog.addEventListener('click', () => aplicarSide(root.dataset.side === 'aberta' ? 'fechada' : 'aberta'));
  const abrirBusca = () => { if (root.dataset.side !== 'aberta') aplicarSide('aberta'); buscaIn.focus(); };
  buscaBt.addEventListener('click', abrirBusca);
  side.addEventListener('click', e => { if (mq.matches && e.target.closest('.cd-si:not(.cd-bbt), .cd-pk') && root.dataset.side === 'aberta') aplicarSide('fechada'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mq.matches && root.dataset.side === 'aberta' && side.contains(document.activeElement)) { aplicarSide('fechada'); tog.focus(); } });

  /* ---------- fixados, recentes e busca (pacotes gerados) ---------- */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let pacotes = [];
  const linhaPkg = r => {
    const li = mk('li', 'cd-pi');
    const nome = mk('button', 'cd-pk'); nome.type = 'button'; nome.textContent = r.nome;
    nome.title = r.nome + ' (' + new Date(r.data).toLocaleString('pt-BR') + '): exibir';
    nome.addEventListener('click', () => { if (window.Gerados && r.html) Gerados.exibir(r.id, r.html); else if (window.Gerados) Gerados.baixar(r.id); });
    const baixar = mk('button', 'cd-pa', ico(I.baixar)); baixar.type = 'button'; baixar.title = 'Baixar ' + r.nome; baixar.setAttribute('aria-label', 'Baixar ' + r.nome);
    baixar.addEventListener('click', () => window.Gerados && Gerados.baixar(r.id));
    const fix = mk('button', 'cd-pa', ico(I.pin)); fix.type = 'button';
    const rf = (r.fixado ? 'Desafixar ' : 'Fixar ') + r.nome; fix.title = rf; fix.setAttribute('aria-label', rf); fix.setAttribute('aria-pressed', String(r.fixado));
    fix.addEventListener('click', () => window.Gerados && Gerados.fixar(r.id, !r.fixado));
    li.append(nome, baixar, fix); return li;
  };
  const preencher = (ul, itens, vazio) => {
    ul.textContent = '';
    if (!itens.length) { const li = mk('li', 'cd-vazio'); li.textContent = vazio; ul.appendChild(li); return; }
    itens.forEach(r => ul.appendChild(linhaPkg(r)));
  };
  function desenharListas() {
    const q = norm(buscaIn.value).trim().split(/\s+/).filter(Boolean);
    const buscando = q.length > 0;
    secRes.hidden = !buscando; secFix.hidden = buscando; secRec.hidden = buscando;
    if (buscando) { preencher(listaRes, pacotes.filter(r => { const t = norm(r.busca + ' ' + r.nome); return q.every(w => t.includes(w)); }), 'Nada encontrado.'); return; }
    preencher(listaFix, pacotes.filter(r => r.fixado), 'Nenhum arquivo fixado.');
    preencher(listaRec, pacotes.slice(0, 5), 'Nenhum arquivo gerado ainda.');
  }
  async function carregarPacotes() { pacotes = window.Gerados && Gerados.resumos ? await Gerados.resumos() : []; desenharListas(); }
  buscaIn.addEventListener('input', desenharListas);
  document.addEventListener('gerados:mudou', carregarPacotes);
  window.addEventListener('load', carregarPacotes);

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
    previewTile.innerHTML = ico(I.preview) + '<span>Exibir</span>';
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
    const tit = v === 'inicio' ? 'Início' : v === 'preview' ? 'Exibir' : ((root.dataset.tipo === 'apostila') ? 'Apostila' : 'Apresentação');
    const sub = v === 'inicio' ? '' : v === 'gerar' ? 'Gerar' : v === 'narracao' ? 'Narração' : v === 'preview' ? 'Exibição' : (root.dataset.tipo === 'apostila' ? 'Texto' : 'Roteiro');
    sel.querySelector('.cd-tt').textContent = tit; sel.querySelector('.cd-s').textContent = sub;
    sel.setAttribute('aria-label', 'Ferramenta: ' + tit + (sub ? ', ' + sub : '') + '. Abrir seletor');
    const marcado = v === 'inicio' ? 'inicio' : v === 'narracao' ? 'narracao' : v === 'preview' ? 'preview' : root.dataset.tipo;
    menu.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.alvo === marcado)));
    const ed = v === 'editar' || v === 'narracao';
    [[bInicio, v === 'inicio'], [bApost, ed && root.dataset.tipo === 'apostila'], [bApres, ed && root.dataset.tipo !== 'apostila'], [bPreview, v === 'preview'], [bGerar, v === 'gerar']].forEach(([b, on]) => { if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    posicionarAcoes();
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
