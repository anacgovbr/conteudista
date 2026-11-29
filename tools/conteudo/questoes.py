"""Questoes interativas da apostila (bloco ```questao).

Sintaxe (uma questao por bloco):

    ```questao
    tipo: unica            # unica | multipla | vf | lacuna | aberta
    enunciado: Texto da pergunta.
    - [ ] Alternativa errada
    - [x] Alternativa correta
    resposta: texto esperado        (lacuna: aceita variantes separadas por |; aberta: resposta modelo)
    explicacao: Por que a resposta e esta.
    ```

No tipo vf cada item usa [C] (certo) ou [E] (errado). As respostas vao codificadas em base64
no HTML e so aparecem depois que a pessoa responde (ou pede para ver a resposta)."""
import base64, html, json, re

E = html.escape
TIPOS = {'unica': 'Escolha uma alternativa', 'multipla': 'Marque todas as corretas',
         'vf': 'Julgue cada item como certo ou errado', 'lacuna': 'Complete a lacuna',
         'aberta': 'Responda e compare com a resposta comentada'}
_ITEM = re.compile(r'^\s*[-*]\s*\[([ xXcCeEvVfF]?)\]\s*(.+)$')
_n = [0]


def parse(texto):
    q = {'tipo': 'unica', 'enunciado': '', 'itens': [], 'resposta': '', 'explicacao': ''}
    chave = None
    for linha in texto.split('\n'):
        m = _ITEM.match(linha)
        if m:
            q['itens'].append((m.group(1).strip().lower(), m.group(2).strip())); chave = None; continue
        m = re.match(r'^\s*(tipo|enunciado|resposta|explicacao|explicação)\s*:\s*(.*)$', linha, re.I)
        if m:
            chave = m.group(1).lower().replace('ç', 'c').replace('ã', 'a')
            q[chave] = m.group(2).strip(); continue
        if chave and linha.strip():
            q[chave] += ' ' + linha.strip()
    q['tipo'] = q['tipo'].lower().strip()
    if q['tipo'] not in TIPOS:
        q['tipo'] = 'unica'
    return q


def _cod(obj):
    return base64.b64encode(json.dumps(obj, ensure_ascii=False).encode('utf-8')).decode('ascii')


def html_questao(texto, inl=E):
    q = parse(texto)
    _n[0] += 1
    n, t = _n[0], q['tipo']
    qid = 'q%d' % n
    letras = 'abcdefghij'
    corpo = ''
    if t in ('unica', 'multipla'):
        tipo_in = 'radio' if t == 'unica' else 'checkbox'
        certas = [i for i, (m, _) in enumerate(q['itens']) if m == 'x']
        corpo = '<ol class="qz-alts" type="a">' + ''.join(
            '<li><label><input type="%s" name="%s" value="%d"> <span class="qz-l" aria-hidden="true">%s)</span> %s</label></li>'
            % (tipo_in, qid, i, letras[i % 10], inl(x)) for i, (_, x) in enumerate(q['itens'])) + '</ol>'
        gab = certas
    elif t == 'vf':
        corpo = '<ol class="qz-vf">' + ''.join(
            '<li><fieldset><legend>%s</legend><label><input type="radio" name="%s-%d" value="c"> Certo</label>'
            '<label><input type="radio" name="%s-%d" value="e"> Errado</label></fieldset></li>'
            % (inl(x), qid, i, qid, i) for i, (_, x) in enumerate(q['itens'])) + '</ol>'
        gab = ['c' if m in ('c', 'v', 'x') else 'e' for m, _ in q['itens']]
    elif t == 'lacuna':
        corpo = '<p><label for="%s-r">Sua resposta</label> <input type="text" id="%s-r" class="qz-txt" autocomplete="off"></p>' % (qid, qid)
        gab = [x.strip() for x in q['resposta'].split('|') if x.strip()]
    else:
        corpo = '<p><label for="%s-r">Sua resposta</label><textarea id="%s-r" class="qz-area" rows="4"></textarea></p>' % (qid, qid)
        gab = q['resposta']
    dados = _cod({'t': t, 'g': gab, 'm': q['resposta'], 'e': q['explicacao'],
                  'r': [x for _, x in q['itens']]})
    botao = 'Ver resposta comentada' if t == 'aberta' else 'Conferir'
    return ('<section class="qz" id="%s" data-q="%s" aria-labelledby="%s-t">'
            '<p class="qz-tipo">%s</p><p class="qz-enun" id="%s-t">%s</p>%s'
            '<div class="qz-acoes"><button type="button" class="qz-ok">%s</button>'
            '<button type="button" class="qz-ver sec">Mostrar resposta</button>'
            '<button type="button" class="qz-novo sec" hidden>Tentar de novo</button></div>'
            '<div class="qz-fb" role="status" aria-live="polite"></div></section>'
            % (qid, dados, qid, E(TIPOS[t]), qid, inl(q['enunciado']), corpo, botao))


def texto_simples(texto):
    "Versao sem respostas para formatos impressos (DOCX, EPUB, ODT etc.)."
    q = parse(texto)
    linhas = [q['enunciado']]
    for i, (_, x) in enumerate(q['itens']):
        linhas.append(('( ) ' if q['tipo'] == 'vf' else '%s) ' % 'abcdefghij'[i % 10]) + x)
    if q['tipo'] in ('lacuna', 'aberta'):
        linhas.append('Resposta: ______________________________')
    return '\n'.join(l for l in linhas if l)


CSS = """
.qz{border:1px solid var(--line,#ccc);border-left:5px solid var(--acc,#1351b4);border-radius:10px;padding:16px 18px;margin:20px 0;background:var(--sf,#fff)}
.qz-tipo{margin:0 0 4px;font-size:.85em;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--acc,#1351b4)}
.qz-enun{margin:0 0 10px;font-weight:600}
.qz-alts,.qz-vf{margin:0 0 10px;padding-left:0;list-style:none}
.qz-alts li,.qz-vf li{margin:6px 0}
.qz label{display:inline-flex;gap:8px;align-items:flex-start;cursor:pointer;min-height:32px}
.qz fieldset{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center}
.qz legend{flex:1 1 100%;padding:0}
.qz input[type=radio],.qz input[type=checkbox]{width:20px;height:20px;margin-top:2px}
.qz-txt,.qz-area{width:100%;max-width:520px;font:inherit;padding:8px;border:1px solid #888;border-radius:6px}
.qz-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.qz-acoes button{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--acc,#1351b4);background:var(--acc,#1351b4);color:#fff;font:inherit;font-weight:600;cursor:pointer}
.qz-acoes button.sec{background:transparent;color:var(--acc,#1351b4)}
.qz-fb:not(:empty){margin-top:12px;padding:10px 12px;border-radius:8px;background:rgba(19,81,180,.10)}
.qz p>label{display:block;min-height:0;margin-bottom:4px}
.qz-fb .ok,.qz-fb .err{font-weight:700}.qz-fb .ok::before{content:"\2713  "}.qz-fb .err::before{content:"\2717  "}
.qz .certa{outline:2px solid #168821;border-radius:6px}.qz .errada{outline:2px dashed #b3261e;border-radius:6px}
@media print{.qz-acoes,.qz-fb{display:none}}
"""

JS = r"""
(function(){
function dec(s){try{return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
document.querySelectorAll('.qz').forEach(function(q){
  var d=dec(q.dataset.q);if(!d)return;var fb=q.querySelector('.qz-fb'),novo=q.querySelector('.qz-novo'),ok=q.querySelector('.qz-ok'),ver=q.querySelector('.qz-ver');
  function marcar(){q.querySelectorAll('.certa,.errada').forEach(function(x){x.classList.remove('certa','errada')});
    if(d.t==='unica'||d.t==='multipla')q.querySelectorAll('input').forEach(function(i){var l=i.closest('label'),c=d.g.indexOf(+i.value)>=0;if(c)l.classList.add('certa');else if(i.checked)l.classList.add('errada')});
    if(d.t==='vf')q.querySelectorAll('fieldset').forEach(function(f,k){f.querySelectorAll('input').forEach(function(i){var l=i.closest('label');if(i.value===d.g[k])l.classList.add('certa');else if(i.checked)l.classList.add('errada')})})}
  function resposta(){
    if(d.t==='unica'||d.t==='multipla')return'Resposta: '+d.g.map(function(k){return 'abcdefghij'[k%10]+') '+d.r[k]}).join('; ');
    if(d.t==='vf')return'Gabarito: '+d.g.map(function(v,k){return(k+1)+'. '+(v==='c'?'Certo':'Errado')}).join(' · ');
    if(d.t==='lacuna')return'Resposta esperada: '+d.g.join(' ou ');
    return'Resposta comentada: '+d.m}
  function mostrar(cab,cls){fb.innerHTML=(cab?'<p class="'+cls+'">'+esc(cab)+'</p>':'')+'<p>'+esc(resposta())+'</p>'+(d.e?'<p>'+esc(d.e)+'</p>':'');marcar();novo.hidden=false;ok.disabled=true;ver.hidden=true}
  ok.addEventListener('click',function(){
    var certo;
    if(d.t==='unica'||d.t==='multipla'){var m=[].slice.call(q.querySelectorAll('input:checked')).map(function(i){return +i.value}).sort();if(!m.length){fb.textContent='Escolha uma alternativa antes de conferir.';return}certo=JSON.stringify(m)===JSON.stringify(d.g.slice().sort())}
    else if(d.t==='vf'){var fs=q.querySelectorAll('fieldset'),r=[];for(var k=0;k<fs.length;k++){var c=fs[k].querySelector('input:checked');if(!c){fb.textContent='Julgue todos os itens antes de conferir.';return}r.push(c.value)}certo=r.join()===d.g.join()}
    else if(d.t==='lacuna'){var v=norm(q.querySelector('.qz-txt').value);if(!v){fb.textContent='Escreva sua resposta antes de conferir.';return}certo=d.g.some(function(x){return norm(x)===v})}
    else{if(!norm(q.querySelector('.qz-area').value)){fb.textContent='Escreva sua resposta antes de ver a resposta comentada.';return}mostrar('Compare sua resposta:','ok');return}
    mostrar(certo?'Correto!':'Ainda não. Veja a resposta:',certo?'ok':'err')});
  ver.addEventListener('click',function(){mostrar('','')});
  novo.addEventListener('click',function(){q.querySelectorAll('input').forEach(function(i){i.checked=false;if(i.type==='text')i.value=''});var a=q.querySelector('textarea');if(a)a.value='';fb.innerHTML='';marcar();q.querySelectorAll('.certa,.errada').forEach(function(x){x.classList.remove('certa','errada')});novo.hidden=true;ok.disabled=false;ver.hidden=false;var f=q.querySelector('input,textarea');if(f)f.focus()});
});})();
"""
