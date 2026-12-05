{
/* ======================= Lista de itens ======================= */
// [id, nome, detalhe]. O id identifica a reserva no banco: não troque o id de um item já reservado.
const ROOMS=[
 {id:'cozinha',nome:'Cozinha',itens:[
  ['panelas','Jogo de panelas','11 peças, antiaderente'],['airfryer','Air fryer','Digital, 3,2 L'],
  ['liquidificador','Liquidificador','Copo de vidro'],['pratos','Jogo de jantar','12 peças, cerâmica'],
  ['potes','Conjunto de potes herméticos','8 potes, 3 tamanhos'],['frigideira','Kit de frigideiras','Inox, 28 e 30 cm'],
  ['talheres','Faqueiro','24 peças, inox'],['copos','Copos e xícaras','Jogo de copos + xícaras com pires'],
  ['facas','Facas e tábua de corte','6 facas inox + tábua'],['assadeiras','Assadeiras de vidro','Kit com 3'],
  ['utensilios','Utensílios e panos de prato','Kit em madeira + panos'],['cafeteira','Cafeteira e garrafa térmica','']]},
 {id:'sala',nome:'Sala',itens:[
  ['tapete-sala','Tapete para sala',''],['ventilador','Ventilador de coluna',''],['rack','Rack ou painel de TV',''],
  ['cortina-sala','Cortina',''],['luminaria','Luminária','']]},
 {id:'quarto',nome:'Quarto',itens:[
  ['lencol','Jogo de cama','Casal'],['edredom','Edredom casal',''],['travesseiros','Kit de travesseiros',''],
  ['cortina-quarto','Cortina blackout e cabides',''],['cabeceira','Mesa de cabeceira','']]},
 {id:'banheiro',nome:'Banheiro',itens:[
  ['toalhas-banho','Jogo de toalhas',''],['organizador','Armário de banheiro',''],
  ['kit-banheiro','Acessórios e tapete','Kit de acessórios + tapetes antiderrapantes'],['cesto','Cesto de roupa suja e lixeira','']]},
 {id:'lavanderia',nome:'Lavanderia',itens:[
  ['varal','Varal de chão',''],['mop','Mop giratório',''],['aspirador','Aspirador vertical',''],
  ['ferramentas','Kit de ferramentas',''],['ferro','Ferro de passar a vapor',''],['tabua','Tábua de passar','']]}
];
// Onde comprar: links (rótulo, url), foto do produto e preço de referência (consultados em 05/12/2026; podem mudar).
const ML='https://www.mercadolivre.com.br/',LS='https://lista.mercadolivre.com.br/',IMG='https://http2.mlstatic.com/D_NQ_NP_';
const PROD={
  panelas:{links:[['Ver produto',ML+'jogo-de-panelas-amazon-basics-11-pecas-antiaderente/p/MLB2100533548']],img:IMG+'858855-CBT115140383749_072026-O.webp',ref:502.29},
  airfryer:{links:[['Ver produto',ML+'air-fryer-amazon-basics-32l-1400w-led-digital-black/p/MLB2059243771']],img:IMG+'771504-CBT116785363788_092026-O.webp',ref:886.14},
  liquidificador:{links:[['Ver opções',LS+'liquidificador']]},
  pratos:{links:[['Ver produto',ML+'conjunto-de-loucas-amazon-basics-gres-vitrificado-12-pecas/p/MLB2094571724']],img:IMG+'809856-CBT116797414184_092026-O.webp',ref:691.90},
  potes:{links:[['Ver produto',ML+'kit-com-8-potes-hermeticos-3-tamanhos-450ml-1000ml-1500ml/up/MLBU3658599076']],img:IMG+'832791-MLB99889922962_122025-O-kit-com-8-potes-hermeticos-3-tamanhos-450ml-1000ml-1500ml.webp',ref:125},
  frigideira:{links:[['Ver produto',ML+'kit-2-frigideiras-gp-inox-supreme-corpo-triplo-28-e-30cm-gp/up/MLBU5682523933']],img:IMG+'776582-MLB120373040293_102026-O-kit-2-frigideiras-gp-inox-supreme-corpo-triplo-28-e-30cm-gp.webp',ref:453.04},
  talheres:{links:[['Ver produto',ML+'faqueiro-24-pecas-aco-inox-amazonas-tramontina-4-pessoas-cor-prateado/p/MLB42891946']],img:IMG+'898174-MLA80285363190_112024-O.webp',ref:427.91},
  copos:{links:[['Copos',ML+'conjunto-copo-amazon-nadir-multiuso-190ml-transparente-48un/p/MLB26029916'],['Xícaras',LS+'jogo-xicaras-com-pires']],img:IMG+'752854-MLA93595927628_102025-O.webp'},
  facas:{links:[['Ver produto',ML+'kit-com-tabua-de-corte-polietileno-e-6-facas-de-aco-inox/up/MLBU3455256976']],img:IMG+'714178-MLB93287920070_092025-O-kit-com-tabua-de-corte-polietileno-e-6-facas-de-aco-inox.webp'},
  assadeiras:{links:[['Ver opções',LS+'kit-assadeiras-de-vidro-3-pecas']]},
  utensilios:{links:[['Utensílios',ML+'conjunto-utensilios-cozinha-madeira-7-pecas/up/MLBU5295804515'],['Panos de prato',ML+'jogo-4-panos-de-prato-floral-para-louca/p/MLB2072913759']],img:IMG+'772889-MLB116839511148_092026-O-conjunto-utensilios-cozinha-madeira-7-pecas.webp'},
  cafeteira:{links:[['Ver opções',LS+'cafeteira-eletrica-garrafa-termica']]},
  'tapete-sala':{links:[['Ver opções',LS+'tapete-para-sala']]},
  ventilador:{links:[['Ver opções',LS+'ventilador-de-coluna']]},
  rack:{links:[['Ver opções',LS+'rack-com-painel']]},
  'cortina-sala':{links:[['Ver opções',LS+'cortinas-sala']]},
  luminaria:{links:[['Ver opções',LS+'luminarias-sala']]},
  lencol:{links:[['Ver opções',LS+'jogo-de-cama-casal']]},
  edredom:{links:[['Ver produto',ML+'edredom-amazon-basics-queen-refrescante-rosa/p/MLB2116637585']],img:IMG+'876186-CBT116335528956_092026-O.webp',ref:478.17},
  travesseiros:{links:[['Ver opções',LS+'kit-travesseiros']]},
  'cortina-quarto':{links:[['Cortina blackout','https://produto.mercadolivre.com.br/MLB-6937812500-cortinas-amazon-basics-100-blackout-132x213cm-bege-2-pain-_JM'],['Cabides',LS+'kit-cabides']],img:IMG+'685132-CBT113050655267_062026-O-cortinas-amazon-basics-100-blackout-132x213cm-bege-2-pain.webp',ref:321.40},
  cabeceira:{links:[['Ver opções',LS+'mesa-de-cabeceira']]},
  'toalhas-banho':{links:[['Ver opções',LS+'jogo-de-toalha']]},
  organizador:{links:[['Ver opções',LS+'armario-banheiro']]},
  'kit-banheiro':{links:[['Acessórios',ML+'kit-3-acessorios-banheiro-completo-premium-com-dispenser/up/MLBU5410976595'],['Tapetes',ML+'conjunto-tapetes-para-banheiro-base-antiderrapante-9-pecas/up/MLBU4394003408']],img:IMG+'939783-MLB117426333468_102026-O-kit-3-acessorios-banheiro-completo-premium-com-dispenser.webp'},
  cesto:{links:[['Ver opções',LS+'kit-cesto-de-roupa-e-lixo-de-banheiro']]},
  varal:{links:[['Ver opções',LS+'varal-de-chao']]},
  mop:{links:[['Ver opções',LS+'mop-giratorio']]},
  aspirador:{links:[['Ver opções',LS+'aspirador-vertical']]},
  ferramentas:{links:[['Ver opções',LS+'kit-ferramentas']]},
  ferro:{links:[['Ver opções',LS+'ferro-de-vapor']]},
  tabua:{links:[['Ver opções',LS+'tabua-de-passar']]}
};
const VALS=[100,150,200,300];
const MIN_PIX=100; // valor mínimo do Pix, em reais
const prod=id=>PROD[id]||{links:[['Ver opções',LS+encodeURIComponent(ITEM[id].nome.toLowerCase().replace(/\s+/g,'-'))]]};
const valorSugerido=id=>Math.max(MIN_PIX,Math.ceil(prod(id).ref||0));
const linksHTML=id=>prod(id).links.filter(([,u])=>/^https:\/\//.test(u)).map(([r,u])=>`<a class="link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(r)} ${ARROW}</a>`).join('');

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
$('secoes').innerHTML=ROOMS.map((r,i)=>`<section class="sec" id="sec-${r.id}"><div class="sec-t"><div><h3 class="display">${r.nome}</h3><span class="count" id="s-${r.id}"></span></div><div class="nav"><button class="navb" data-scroll="-1" data-room="${r.id}" aria-label="Itens anteriores de ${r.nome}">${ARROW_L}</button><button class="navb" data-scroll="1" data-room="${r.id}" aria-label="Próximos itens de ${r.nome}">${ARROW}</button></div></div><div class="row" id="row-${r.id}" tabindex="0" aria-label="Itens de ${r.nome}">${r.itens.map(([id,n,d])=>`<article class="item" data-id="${id}"><div class="top"><span class="num">${String(++num).padStart(2,'0')}</span><span class="st"></span></div>${prod(id).img?`<div class="ph"><img src="${esc(prod(id).img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg');this.remove()"><svg viewBox="0 0 36 36" aria-hidden="true">${ICON[r.id]}</svg></div>`:`<div class="ico"><svg viewBox="0 0 36 36" aria-hidden="true">${ICON[r.id]}</svg></div>`}<h4>${esc(n)}</h4>${d?`<p>${esc(d)}</p>`:''}${prod(id).ref?`<p class="ref">Referência: ${brl(prod(id).ref)}</p>`:''}<div class="who"></div><div class="act"></div></article>`).join('')}</div></section>`).join('')+'<p class="empty" id="vazio" hidden>Não encontramos nenhum presente com esse nome.</p>';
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
      act.innerHTML=mine?`<span class="buy"><span class="tag">Comprar online</span>${linksHTML(id)}</span><button class="link muted" data-acao="cancelar" data-id="${id}">Desistir</button>`:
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
  if(b.dataset.acao==='reservar')abrirReserva(id);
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
/* ---------- Janela de reserva: comprar online ou dar o valor em Pix ---------- */
let modo='online',dlgValor=MIN_PIX,dqr=null;
function abrirReserva(id){
  const it=ITEM[id],pr=prod(id);pendingId=id;
  $('dlgTitulo').textContent=it.nome;
  const box=$('dlgImg');box.innerHTML='';box.hidden=!pr.img;
  if(pr.img){const im=document.createElement('img');im.src=pr.img;im.alt='';im.referrerPolicy='no-referrer';im.onerror=()=>{box.hidden=true};box.appendChild(im)}
  $('dlgRef').textContent=pr.ref?'Preço de referência: '+brl(pr.ref)+' (pode variar na loja).':'Escolha o modelo que preferir:';
  $('dlgLinks').innerHTML=linksHTML(id);
  dlgValor=valorSugerido(id);$('dlgValor').value=dlgValor.toFixed(2).replace('.',',');$('dlgValorErro').textContent='';
  $('dlgNome').value=store.get('nome','');$('dlgRecado').value='';
  setModo('online');$('dlg').showModal();
}
function setModo(m){
  modo=m;document.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-checked',o.dataset.modo===m));
  $('modoOnline').hidden=m!=='online';$('modoPix').hidden=m!=='pix';
  $('dlgOkTxt').textContent=m==='pix'?'Reservar e já enviei o Pix':'Reservar e comprar online';
  if(m==='pix')dlgPixRender();
}
document.querySelectorAll('.opt').forEach(o=>o.addEventListener('click',()=>setModo(o.dataset.modo)));
$('dlgValor').addEventListener('input',()=>{
  const v=parseFloat($('dlgValor').value.trim().replace(/\./g,'').replace(',','.'));
  dlgValor=v>=MIN_PIX&&v<1e5?Math.round(v*100)/100:0;
  $('dlgValorErro').textContent=dlgValor?'':'O valor mínimo é '+brl(MIN_PIX)+'.';dlgPixRender();
});
function dlgPixRender(){
  const chave=String(cfg.pix_chave||'').trim();
  if(!chave){$('dlgQr').textContent='A chave Pix ainda não foi cadastrada pelos anfitriões.';$('dlgPixCode').value='';$('dlgCopiar').disabled=true;$('dlgPixInfo').textContent='';dqr=null;return}
  if(!dlgValor){$('dlgQr').textContent='Digite um valor a partir de '+brl(MIN_PIX)+'.';$('dlgPixCode').value='';$('dlgCopiar').disabled=true;dqr=null;return}
  const code=pixPayload(chave,cfg.pix_nome,cfg.pix_cidade,dlgValor);
  $('dlgPixCode').value=code;$('dlgCopiar').disabled=false;
  $('dlgPixInfo').textContent=brl(dlgValor)+' para '+(cfg.pix_nome||'os anfitriões')+' · chave '+chave;
  if(window.QRCode){if(!dqr){$('dlgQr').textContent='';dqr=new QRCode($('dlgQr'),{text:code,width:180,height:180,correctLevel:QRCode.CorrectLevel.M})}else{dqr.clear();dqr.makeCode(code)}}
  else $('dlgQr').textContent='Use o Pix copia e cola abaixo.';
}
$('dlgCopiar').addEventListener('click',()=>copiar($('dlgPixCode'),'Código Pix copiado.'));
$('dlgForm').addEventListener('submit',e=>{
  if(!e.submitter||e.submitter.value!=='ok')return;
  if(modo==='pix'&&(!dlgValor||!String(cfg.pix_chave||'').trim())){e.preventDefault();$('dlgValorErro').textContent=dlgValor?'Pix indisponível no momento: escolha comprar online.':'O valor mínimo é '+brl(MIN_PIX)+'.'}
});
$('dlg').addEventListener('close',async()=>{
  if($('dlg').returnValue!=='ok'||!pendingId)return;const id=pendingId;pendingId=null;
  const nome=$('dlgNome').value.trim(),texto=$('dlgRecado').value.trim();
  if(nome.length<2){toast('Digite seu nome para reservar.');return}
  const valor=dlgValor,viaPix=modo==='pix';
  const recado=((viaPix?'[Pix '+brl(valor)+'] ':'[Compra online] ')+texto).trim().slice(0,300);
  store.set('nome',nome);const tk=token();
  try{
    const r=await rpc('reservar',{p_codigo:codigo,p_item:id,p_nome:nome,p_recado:recado,p_token:tk});
    if(r.ok){
      minhas[id]=tk;store.set('minhas',minhas);
      if(viaPix){
        try{await rpc('registrar_pix',{p_codigo:codigo,p_nome:nome,p_valor:valor,p_recado:('Presente: '+ITEM[id].nome+(texto?' · '+texto:'')).slice(0,300)});
          const m=store.get('meuPix',[]);m.push({valor,at:Date.now()});store.set('meuPix',m)}catch(e){}
        toast('Reservado! Obrigado pelo Pix e pelo carinho.');
      }else toast('Reservado! Os links de compra ficam no card do item.');
    }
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
