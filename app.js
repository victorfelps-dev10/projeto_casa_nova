{
/* ======================= Lista de itens ======================= */
const ROOMS=[
 {id:'cozinha',nome:'Cozinha',itens:[
  ['panelas','Jogo de panelas','5 peças, inox ou antiaderente'],['frigideira','Frigideira antiaderente','24 a 28 cm'],
  ['pratos','Jogo de pratos','Rasos, fundos e de sobremesa'],['copos','Jogo de copos','6 a 12 unidades'],
  ['talheres','Jogo de talheres','Faqueiro para 6 pessoas'],['canecas','Xícaras e canecas','Para café e chá'],
  ['facas','Facas e tábua de corte','Faca do chef, de pão e tábua'],['utensilios','Kit de utensílios','Concha, escumadeira, espátula, pegador'],
  ['potes','Potes herméticos','Para arroz, feijão, café e açúcar'],['escorredor','Escorredor de louça','Com porta-talheres'],
  ['assadeiras','Assadeiras e formas','Retangular, redonda e de bolo'],['liquidificador','Liquidificador',''],
  ['microondas','Micro-ondas',''],['cafeteira','Cafeteira','Elétrica ou italiana'],
  ['garrafa','Garrafa térmica','1 litro'],['panos','Panos de prato','Kit com 5 ou mais'],['lixeira-coz','Lixeira de cozinha','Com pedal']]},
 {id:'sala',nome:'Sala',itens:[
  ['sofa','Sofá','2 ou 3 lugares'],['mesa','Mesa de jantar com cadeiras','4 lugares'],['rack','Rack ou painel de TV',''],
  ['cortina-sala','Cortina para a sala',''],['tapete-sala','Tapete',''],['ventilador','Ventilador','De coluna ou de teto'],['luminaria','Luminária','De chão ou de mesa']]},
 {id:'quarto',nome:'Quarto',itens:[
  ['lencol','Jogos de lençol','2 jogos, casal'],['travesseiros','Travesseiros','Par'],['edredom','Edredom ou cobertor','Casal'],
  ['guarda-roupa','Guarda-roupa',''],['cabides','Cabides','Kit com 20 ou mais'],['cortina-quarto','Cortina blackout',''],['cabeceira','Mesa de cabeceira','']]},
 {id:'banheiro',nome:'Banheiro',itens:[
  ['toalhas-banho','Toalhas de banho','Jogo com 4'],['toalhas-rosto','Toalhas de rosto','Jogo com 4'],['tapete-banheiro','Tapete de banheiro','Antiderrapante'],
  ['lixeira-ban','Lixeira com tampa',''],['cesto','Cesto de roupa suja',''],['kit-banheiro','Kit de acessórios','Porta-sabonete e porta-escova'],
  ['organizador','Prateleira ou organizador','']]},
 {id:'lavanderia',nome:'Lavanderia',itens:[
  ['maquina','Máquina de lavar roupa',''],['varal','Varal','De chão ou de teto'],['prendedores','Prendedores','Kit com 24 ou mais'],
  ['ferro','Ferro de passar',''],['tabua','Tábua de passar',''],['balde','Balde e bacia',''],['vassoura','Vassoura, rodo e pá',''],['mop','Mop ou esfregão','']]}
];
const VALS=[100,150,200,300];
const MIN_PIX=100; // valor mínimo do Pix, em reais
// Link de "Comprar online": por padrão abre uma busca no Google Shopping com o nome do item.
// Para sugerir um produto específico, coloque a URL em LINKS, ex.: LINKS.panelas='https://...'
const LINKS={};
// Termos de busca mais precisos para alguns itens
const BUSCA={'utensilios':'kit utensílios de cozinha','kit-banheiro':'kit acessórios banheiro','organizador':'prateleira organizador banheiro',
  'mesa':'mesa de jantar 4 cadeiras','cortina-sala':'cortina para sala','tapete-sala':'tapete para sala','lencol':'jogo de lençol casal',
  'travesseiros':'kit 2 travesseiros','edredom':'edredom casal','prendedores':'prendedor de roupa','balde':'balde e bacia',
  'lixeira-coz':'lixeira cozinha pedal','lixeira-ban':'lixeira banheiro com tampa','vassoura':'kit vassoura rodo pá','facas':'jogo de facas com tábua de corte'};
const linkCompra=id=>{const l=LINKS[id];return l&&/^https:\/\//.test(l)?l:'https://www.google.com/search?tbm=shop&q='+encodeURIComponent(BUSCA[id]||ITEM[id].nome)};

/* ======================= Utilidades ======================= */
const ITEM={};ROOMS.forEach(r=>r.itens.forEach(([id,n,d])=>ITEM[id]={id,nome:n,dica:d,room:r.id}));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const brl=v=>(+v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const store={get(k,d){try{const v=localStorage.getItem('casa.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('casa.'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('casa.'+k)}catch(e){}}};
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),3400)}
function aviso(t){$('aviso').textContent=t}
function bloquear(t){document.body.classList.add('locked');if(t)$('bloqTexto').textContent=t}

const CFG=window.CASA_CONFIG||{};
const URL_=String(CFG.SUPABASE_URL||'').replace(/\/+$/,''),KEY=String(CFG.SUPABASE_ANON_KEY||'');
async function rpc(fn,args){
  const h={'Content-Type':'application/json',apikey:KEY};if(KEY.startsWith('eyJ'))h.Authorization='Bearer '+KEY;
  const r=await fetch(URL_+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args)});
  if(!r.ok)throw new Error('HTTP '+r.status);return r.json();
}

/* ======================= Estado ======================= */
let codigo=null,adminCode=null,owner=false,loaded=false,filtro='todos',busca='',pendingId=null,valorPix=VALS[0],qr=null;
let cfg={},reservados=new Set(),adminRes={},adminPix=[],codigoConvidado='';
let minhas=store.get('minhas',{}); // item -> token

/* ======================= Planta e lista ======================= */
const ARROW='<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
// Ícones por cômodo (traço, mesmo estilo do modelo do Figma)
const ICON={
  cozinha:'<path d="M8 15h17a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6Z"/><path d="M25 16h5M11 12c0-2 2-2 2-4M17 12c0-2 2-2 2-4"/>',
  sala:'<path d="m12 16 4-9h5l4 9H12Z"/><path d="M18.5 16v9M14 26h9"/><path d="M10 16h17"/>',
  quarto:'<path d="M7 20h22v7M7 27v-14M7 18h22v9"/><path d="M11 14h6a3 3 0 0 1 3 3v1h-9v-4Z"/><path d="M20 14h5a4 4 0 0 1 4 4"/>',
  banheiro:'<path d="M11 8h14v20H11z"/><path d="M11 13h14M15 17h6M15 21h6"/>',
  lavanderia:'<path d="m9 14 2 14h14l2-14H9Z"/><path d="M13 14c0-8 10-8 10 0M12 19h13M13 23h11"/>'};
const TOTAL=Object.keys(ITEM).length;
$('plan').innerHTML=ROOMS.map((r,i)=>`<button class="room" style="grid-area:${r.id}" data-room="${r.id}"><span class="rn">0${i+1}</span><b>${r.nome}</b><span><small id="c-${r.id}">${r.itens.length} itens</small><span class="bar"><i id="b-${r.id}"></i></span></span></button>`).join('');
let num=0;
const ST={
  livre:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="m5.2 8.2 1.9 1.9 3.7-4"/></svg>',
  ocupado:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7"/></svg>',
  meu:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.5S2.5 10.3 2.5 6.3A2.8 2.8 0 0 1 8 5a2.8 2.8 0 0 1 5.5 1.3c0 4-5.5 7.2-5.5 7.2Z"/></svg>'};
const ARROW_L='<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>';
$('filtros').innerHTML=[{id:'todos',nome:'Todos'},...ROOMS].map(r=>`<button class="chip" data-f="${r.id}" aria-pressed="${r.id==='todos'}">${r.nome}</button>`).join('');
$('secoes').innerHTML=ROOMS.map((r,i)=>`<section class="sec" id="sec-${r.id}"><div class="sec-t"><div><h3 class="display">${r.nome}</h3><span class="count" id="s-${r.id}"></span></div><div class="nav"><button class="navb" data-scroll="-1" data-room="${r.id}" aria-label="Itens anteriores de ${r.nome}">${ARROW_L}</button><button class="navb" data-scroll="1" data-room="${r.id}" aria-label="Próximos itens de ${r.nome}">${ARROW}</button></div></div><div class="row" id="row-${r.id}" tabindex="0" aria-label="Itens de ${r.nome}">${r.itens.map(([id,n,d])=>`<article class="item" data-id="${id}"><div class="top"><span class="num">${String(++num).padStart(2,'0')}</span><span class="st"></span></div><div class="ico"><svg viewBox="0 0 36 36" aria-hidden="true">${ICON[r.id]}</svg></div><h4>${esc(n)}</h4>${d?`<p>${esc(d)}</p>`:''}<div class="who"></div><div class="act"></div></article>`).join('')}</div></section>`).join('')+'<p class="empty" id="vazio" hidden>Não encontramos nenhum presente com esse nome.</p>';
function filtrar(f){filtro=f;document.querySelectorAll('#filtros .chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));render()}
$('filtros').addEventListener('click',e=>{const c=e.target.closest('[data-f]');if(c)filtrar(c.dataset.f)});
$('plan').addEventListener('click',e=>{const b=e.target.closest('.room');if(!b)return;filtrar(b.dataset.room);$('lista').scrollIntoView({behavior:'smooth'})});
$('secoes').addEventListener('click',e=>{const b=e.target.closest('[data-scroll]');if(!b)return;const row=$('row-'+b.dataset.room),card=row.querySelector('.item:not([hidden])');
  row.scrollBy({left:(+b.dataset.scroll)*((card?card.offsetWidth:280)+16)*(innerWidth<600?1:2),behavior:'smooth'})});
$('secoes').addEventListener('keydown',e=>{const row=e.target.closest('.row');if(!row||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();row.scrollBy({left:(e.key==='ArrowRight'?1:-1)*296,behavior:'smooth'})});
$('busca').addEventListener('input',e=>{busca=e.target.value.trim().toLowerCase();render()});

function render(){
  let tot=0;
  for(const r of ROOMS){
    let n=0,vis=0;
    for(const [id] of r.itens){
      const el=document.querySelector(`.item[data-id="${id}"]`),t=reservados.has(id),mine=t&&!!minhas[id];if(t)n++;
      el.classList.toggle('taken',t&&!mine);el.classList.toggle('mine',mine);
      const who=el.querySelector('.who'),act=el.querySelector('.act');
      const st=el.querySelector('.st');st.className='st '+(mine?'s-meu':t?'s-ocupado':'s-livre');
      st.innerHTML=(mine?ST.meu:t?ST.ocupado:ST.livre)+'<span>'+(mine?'Seu presente':t?'Ocupado':'Disponível')+'</span>';
      who.textContent=t&&!mine&&owner&&adminRes[id]?'Escolhido por '+adminRes[id].convidado:'';
      act.innerHTML=mine?`<span class="buy"><span class="tag">Comprar online</span><a class="link" href="${esc(linkCompra(id))}" target="_blank" rel="noopener noreferrer">Ver sugestão de loja ${ARROW}</a></span><button class="link muted" data-acao="cancelar" data-id="${id}">Desistir</button>`:
        t?(owner?`<button class="link muted" data-acao="liberar" data-id="${id}">Liberar item</button>`:''):
        `<button class="link" data-acao="reservar" data-id="${id}" ${loaded?'':'disabled'}>Quero presentear ${ARROW}</button>`;
      const txt=(ITEM[id].nome+' '+ITEM[id].dica).toLowerCase();
      const show=!busca||txt.includes(busca);
      el.hidden=!show;if(show)vis++;
    }
    $('sec-'+r.id).hidden=!vis||(filtro!=='todos'&&filtro!==r.id);
    tot+=n;
    $('c-'+r.id).textContent=`${n}/${r.itens.length} escolhidos`;
    $('s-'+r.id).textContent=`${r.itens.length-n} de ${r.itens.length} disponíveis`;
    $('b-'+r.id).style.width=(n/r.itens.length*100)+'%';
  }
  $('vazio').hidden=!!document.querySelector('.sec:not([hidden])');
  $('totalNota').innerHTML=loaded?`${tot} de ${TOTAL} presentes<br>já escolhidos`:'Planta da casa<br>toque num cômodo';
  $('titulo').textContent=cfg.titulo||'Chá de Casa Nova';document.title=cfg.titulo||'Chá de Casa Nova';
  if(cfg.mensagem)$('mensagem').textContent=cfg.mensagem;
  renderAdmin();renderMeuPix();
}

/* ======================= Ações ======================= */
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-acao]');if(!b)return;const id=b.dataset.id,it=ITEM[id];
  if(b.dataset.acao==='reservar'){pendingId=id;$('dlgTitulo').textContent='Reservar '+it.nome.charAt(0).toLowerCase()+it.nome.slice(1);$('dlgTexto').textContent='Conte para nós quem está enviando este presente. Ao confirmar, ele some da lista para os outros convidados.';$('dlgLink').href=linkCompra(id);$('dlgNome').value=store.get('nome','');$('dlgRecado').value='';$('dlg').showModal()}
  if(b.dataset.acao==='cancelar'){
    b.disabled=true;
    try{const r=await rpc('desistir',{p_codigo:codigo,p_item:id,p_token:minhas[id]});delete minhas[id];store.set('minhas',minhas);toast(r.ok?'Reserva desfeita.':'Esta reserva já não estava mais ativa.');await carregar()}
    catch(err){b.disabled=false;toast('Não deu para desfazer agora. Tente de novo.')}
  }
  if(b.dataset.acao==='liberar'&&owner){
    b.disabled=true;
    try{await rpc('admin_liberar',{p_admin:adminCode,p_item:id});toast('Item liberado.');await carregar()}catch(err){b.disabled=false;toast('Não foi possível liberar agora.')}
  }
});
$('dlg').addEventListener('close',async()=>{
  if($('dlg').returnValue!=='ok'||!pendingId)return;const id=pendingId;pendingId=null;
  const nome=$('dlgNome').value.trim(),recado=$('dlgRecado').value.trim().slice(0,300);
  if(nome.length<2){toast('Digite seu nome para reservar.');return}
  store.set('nome',nome);const tk=token();
  try{
    const r=await rpc('reservar',{p_codigo:codigo,p_item:id,p_nome:nome,p_recado:recado,p_token:tk});
    if(r.ok){minhas[id]=tk;store.set('minhas',minhas);toast('Reservado! Obrigado pelo carinho.')}
    else toast(r.erro==='ja_reservado'?'Alguém acabou de escolher este item. Escolha outro.':'Não foi possível reservar.');
  }catch(err){toast('Não deu para reservar agora. Tente de novo.')}
  await carregar();
});

/* ======================= Pix ======================= */
$('vals').innerHTML=VALS.map(v=>`<button class="chip" data-v="${v}" aria-pressed="${v===valorPix}">${brl(v)}</button>`).join('');
$('vals').addEventListener('click',e=>{const c=e.target.closest('[data-v]');if(!c)return;valorPix=+c.dataset.v;$('valor').value='';$('valorErro').textContent='';marcarVal();pixRender()});
$('valor').addEventListener('input',()=>{
  const t=$('valor').value.trim();
  if(!t){valorPix=VALS[0];$('valorErro').textContent='';marcarVal();pixRender();return}
  const v=parseFloat(t.replace(/\./g,'').replace(',','.'));
  valorPix=v>=MIN_PIX&&v<1e5?Math.round(v*100)/100:0;
  $('valorErro').textContent=valorPix?'':'O valor mínimo é '+brl(MIN_PIX)+'.';
  marcarVal();pixRender();
});
function marcarVal(){const livre=!!$('valor').value;document.querySelectorAll('#vals .chip').forEach(c=>c.setAttribute('aria-pressed',livre?false:+c.dataset.v===valorPix))}
const norm=(s,n)=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 ]/g,'').toUpperCase().trim().slice(0,n);
const tlv=(id,v)=>id+String(v.length).padStart(2,'0')+v;
function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
function pixPayload(chave,nomeR,cidade,valor){
  let p=tlv('00','01')+tlv('26',tlv('00','br.gov.bcb.pix')+tlv('01',chave))+tlv('52','0000')+tlv('53','986');
  if(valor>0)p+=tlv('54',valor.toFixed(2));
  p+=tlv('58','BR')+tlv('59',norm(nomeR,25)||'RECEBEDOR')+tlv('60',norm(cidade,15)||'BRASIL')+tlv('62',tlv('05','***'))+'6304';
  return p+crc16(p);
}
function pixRender(){
  const chave=String(cfg.pix_chave||'').trim();
  $('pixValor').textContent=valorPix?brl(valorPix):'A partir de '+brl(MIN_PIX);
  if(!valorPix){$('qrcode').textContent='Digite um valor a partir de '+brl(MIN_PIX)+'.';$('pixCode').value='';$('copiar').disabled=true;qr=null;return}
  if(!chave){$('qrcode').textContent=loaded?'A chave Pix ainda não foi cadastrada pelos anfitriões.':'';$('pixCode').value='';$('pixPara').textContent='';$('pixChaveTxt').textContent='';$('copiar').disabled=true;qr=null;return}
  const code=pixPayload(chave,cfg.pix_nome,cfg.pix_cidade,valorPix);
  $('pixCode').value=code;$('copiar').disabled=false;
  $('pixPara').textContent='Para: '+(cfg.pix_nome||'anfitriões');$('pixChaveTxt').textContent='Chave: '+chave;
  if(window.QRCode){if(!qr){$('qrcode').textContent='';qr=new QRCode($('qrcode'),{text:code,width:220,height:220,correctLevel:QRCode.CorrectLevel.M})}else{qr.clear();qr.makeCode(code)}}
  else $('qrcode').textContent='Use o Pix copia e cola abaixo.';
}
async function copiar(input,msg){const v=input.value;if(!v)return;try{await navigator.clipboard.writeText(v);toast(msg)}catch(e){input.select();toast('Selecionado — use Ctrl+C para copiar.')}}
$('copiar').addEventListener('click',()=>copiar($('pixCode'),'Código Pix copiado.'));
$('copiarLink').addEventListener('click',()=>copiar($('linkConvite'),'Link do convite copiado.'));
$('nomePix').value=store.get('nome','');
$('registrarPix').addEventListener('click',async()=>{
  const nome=$('nomePix').value.trim();
  if(!valorPix||valorPix<MIN_PIX){toast('O valor mínimo é '+brl(MIN_PIX)+'.');return}
  if(nome.length<2){toast('Digite seu nome para registrar.');return}
  store.set('nome',nome);const btn=$('registrarPix');btn.disabled=true;
  try{const r=await rpc('registrar_pix',{p_codigo:codigo,p_nome:nome,p_valor:valorPix,p_recado:$('recadoPix').value.trim().slice(0,300)});
    if(r.ok){const m=store.get('meuPix',[]);m.push({valor:valorPix,at:Date.now()});store.set('meuPix',m);$('recadoPix').value='';toast('Contribuição registrada. Muito obrigado!');renderMeuPix();if(owner)carregar()}
    else toast('Não foi possível registrar.')}
  catch(e){toast('Não deu para registrar agora. Tente de novo.')}
  btn.disabled=false;
});
function renderMeuPix(){const p=store.get('meuPix',[]);const tot=p.reduce((a,x)=>a+(+x.valor||0),0);$('pixMeu').textContent=p.length?`Você registrou ${p.length} contribuição(ões) neste aparelho, total de ${brl(tot)}.`:''}

/* ======================= Painel dos anfitriões ======================= */
function renderAdmin(){
  $('admin').hidden=!owner;if(!owner)return;
  $('linkConvite').value=codigoConvidado?location.origin+location.pathname+'#c='+codigoConvidado:'';
  const rows=Object.values(adminRes).sort((a,b)=>a.criado_em<b.criado_em?-1:1).map(r=>`<tr><td>${esc(ITEM[r.item_id]?ITEM[r.item_id].nome:r.item_id)}${r.recado?`<br><small style="color:var(--mute)">“${esc(r.recado)}”</small>`:''}</td><td>${esc(r.convidado)}</td><td><button class="link muted" data-acao="liberar" data-id="${esc(r.item_id)}">Liberar</button></td></tr>`);
  $('tReservas').innerHTML=rows.join('')||'<tr><td colspan="3" style="color:var(--mute)">Nenhuma reserva ainda.</td></tr>';
  const tot=adminPix.reduce((a,p)=>a+(+p.valor||0),0);
  $('tPix').innerHTML=(adminPix.map(p=>`<tr><td>${esc(p.convidado)}</td><td class="num">${esc(brl(p.valor))}</td><td>${esc(p.recado||'')}</td></tr>`).join('')+(adminPix.length?`<tr><td><b>Total</b></td><td class="num"><b>${esc(brl(tot))}</b></td><td></td></tr>`:''))||'<tr><td colspan="3" style="color:var(--mute)">Nenhuma contribuição registrada.</td></tr>';
}
let cfgPreenchido=false;
function fillCfgForm(){$('cTitulo').value=cfg.titulo||'';$('cMsg').value=cfg.mensagem||'';$('cChave').value=cfg.pix_chave||'';$('cNome').value=cfg.pix_nome||'';$('cCidade').value=cfg.pix_cidade||'';cfgPreenchido=true}
$('cfgForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!owner)return;
  try{const r=await rpc('admin_salvar_config',{p_admin:adminCode,p_titulo:$('cTitulo').value.trim(),p_mensagem:$('cMsg').value.trim(),p_chave:$('cChave').value.trim(),p_nome:$('cNome').value.trim(),p_cidade:$('cCidade').value.trim()});
    toast(r.ok?'Configurações salvas.':'Não foi possível salvar.');await carregar()}catch(err){toast('Não foi possível salvar.')}
});

/* ======================= Carregamento ======================= */
async function carregar(){
  try{
    if(owner||adminCode){
      const a=await rpc('admin_estado',{p_admin:adminCode});
      if(!a.ok){store.del('admin');adminCode=null;owner=false;if(!codigo){bloquear('Este link de anfitrião não é mais válido.');return}}
      else{owner=true;cfg=a.config||{};codigoConvidado=a.codigo_convidado||'';adminRes={};for(const r of a.reservas||[])adminRes[r.item_id]=r;adminPix=a.pix||[];reservados=new Set(Object.keys(adminRes));if(!cfgPreenchido)fillCfgForm()}
    }
    if(!owner){
      const s=await rpc('estado',{p_codigo:codigo});
      if(!s.ok){store.del('codigo');bloquear('Este link de convite não é válido ou expirou. Peça um novo link aos anfitriões.');return}
      cfg=s.config||{};reservados=new Set(s.reservados||[]);
    }
    let mudou=false;for(const id of Object.keys(minhas))if(!reservados.has(id)){delete minhas[id];mudou=true}
    if(mudou)store.set('minhas',minhas);
    loaded=true;aviso('');render();pixRender();
  }catch(err){aviso(loaded?'Sem conexão no momento; a lista pode estar desatualizada.':'Não foi possível carregar a lista. Verifique a internet e recarregue a página.')}
}

(function iniciar(){
  const h=new URLSearchParams(location.hash.slice(1));
  if(h.get('c')){codigo=h.get('c');store.set('codigo',codigo)}
  if(h.get('admin')){adminCode=h.get('admin');store.set('admin',adminCode)}
  codigo=codigo||store.get('codigo',null);adminCode=adminCode||store.get('admin',null);
  if(adminCode&&!codigo)codigo=adminCode;
  render();
  if(!URL_||!KEY){bloquear('O site ainda não foi configurado. Preencha o arquivo config.js com os dados do Supabase.');return}
  if(!codigo){bloquear();return}
  carregar();
  setInterval(()=>{if(document.visibilityState==='visible')carregar()},20000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')carregar()});
})();
}
