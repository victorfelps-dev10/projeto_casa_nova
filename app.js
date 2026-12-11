{
/* ======================= Lista de itens ======================= */
// [id, nome, detalhe]. O id identifica a reserva no banco: não troque o id de um item já reservado.
const ROOMS=[
 {id:'cozinha',nome:'Cozinha',itens:[
  ['panelas','Jogo de panelas','Antiaderente, tampas de vidro + utensílios'],['airfryer','Air fryer','Philips Walita 6,2 L'],
  ['liquidificador','Liquidificador','Mondial Turbo Power 550 W'],['pratos','Jogo de jantar','20 peças em cerâmica, jantar e chá'],
  ['potes','Conjunto de potes herméticos','12 potes em acrílico, empilháveis'],['frigideira','Kit de frigideiras','Tramontina, frigideira + tapioqueira'],
  ['talheres','Faqueiro','Tramontina Búzios, 24 peças'],
  ['facas','Facas e tábua de corte','6 facas inox + tábua'],
  ['utensilios','Utensílios e panos de prato','Kit 12 peças em silicone + panos'],['cafeteira','Cafeteira elétrica','Britânia, 18 cafezinhos'],['sanduicheira','Sanduicheira','Mondial Master Grill Inox'],['microondas','Micro-ondas','Philco 20 L espelhado (PMO24S)']]},
 {id:'sala',nome:'Sala',itens:[
  ['tapete-sala','Tapete para sala',''],['ventilador','Ventilador de coluna','Britânia BVC31A, 30 cm, 220V'],['rack','Rack ou painel de TV',''],
  ['cortina-sala','Cortina',''],['luminaria','Luminária','']]},
 {id:'quarto',nome:'Quarto',itens:[
  ['lencol','Jogo de cama','Casal'],['edredom','Edredom casal',''],['travesseiros','Kit de travesseiros',''],
  ['cortina-quarto','Cortina blackout e cabides',''],['cabeceira','Mesa de cabeceira','Com nicho e gaveta'],['espelho-quarto','Espelho de corpo inteiro','Orgânico, 150 x 50 cm']]},
 {id:'banheiro',nome:'Banheiro',itens:[
  ['toalhas-banho','Jogo de toalhas',''],['organizador','Armário de banheiro',''],
  ['kit-banheiro','Acessórios e tapete','Kit de acessórios + tapetes antiderrapantes'],['cesto','Cesto de roupa suja e lixeira',''],['espelho-banheiro','Espelho redondo','Adnet com alça de couro; escolha o tamanho']]},
 {id:'lavanderia',nome:'Lavanderia',itens:[
  ['varal','Varal de chão','Com abas, aço, até 20 kg'],['mop','Mop giratório','Balde de 8 L'],['aspirador','Aspirador vertical','Britânia 1500 W, filtro ciclone'],
  ['ferro','Ferro de passar a vapor','Black+Decker FX1050, 1200 W, 220V'],['tabua','Tábua de passar','']]}
];
// Onde comprar: links (rótulo, url), foto do produto e preço de referência (consultados em 05/12/2026; podem mudar). Links da Amazon sem parâmetros de rastreamento.
const ML='https://www.mercadolivre.com.br/',LS='https://lista.mercadolivre.com.br/',IMG='https://http2.mlstatic.com/D_NQ_NP_';
const AZ='https://www.amazon.com.br/dp/',AIMG='https://m.media-amazon.com/images/I/';
const PROD={
  microondas:{pix:500,links:[['Ver produto',ML+'micro-ondas-philco-20l-espelhado-limpa-facil-pmo24s-127v/p/MLB77211458?pdp_filters=item_id%3AMLB7540426040']],img:'img/microondas.png'},
  'espelho-quarto':{links:[['Ver produto','https://produto.mercadolivre.com.br/MLB-5396727518-espelho-orgnico-decorativo-retangular-150x50-corpo-inteiro-_JM']],img:IMG+'923806-MLB114212133371_072026-O-espelho-orgnico-decorativo-retangular-150x50-corpo-inteiro.webp',ref:229.90},
  'espelho-banheiro':{links:[['Ver produto','https://www.magazineluiza.com.br/espelho-redondo-decorativo-adnet-grande-de-parede-couro-60cm-50cm-40cm-30cm-20cm-sala-quarto-banheiro-hall-penteadeira-eddias/p/kedk26c0e3/de/elde/?seller_id=eddiashome1']],img:'https://a-static.mlcdn.com.br/470x352/espelho-redondo-decorativo-adnet-grande-de-parede-couro-60cm-50cm-40cm-30cm-20cm-sala-quarto-banheiro-hall-penteadeira-eddias/eddiashome1/ed000124/b36bf5a6c47f6e650ef54d6057a51d0f.jpeg',ref:69.83},
  sanduicheira:{links:[['Ver produto','https://shopee.com.br/product/1617519379/23194639347']],img:'img/sanduicheira.jpg'},
  panelas:{links:[['Ver produto',AZ+'B0HD9HQT2N']],img:'img/panelas.jpg'},
  airfryer:{links:[['Ver produto',AZ+'B0D98WR6YM']],img:AIMG+'51EASto3heL._AC_SL500_.jpg',ref:378.01},
  liquidificador:{links:[['Ver produto',AZ+'B07QK91PTZ']],img:AIMG+'71KFAoTV+hL._AC_SL500_.jpg',ref:90.86},
  pratos:{links:[['Ver produto','https://www.magazineluiza.com.br/aparelho-de-jantar-e-cha-20-pecas-biona-de-ceramica-redondo-bege-e-preto-donna/p/237797700/ud/apja/']],img:'https://a-static.mlcdn.com.br/470x352/aparelho-de-jantar-e-cha-20-pecas-biona-de-ceramica-redondo-bege-e-preto-donna/magazineluiza/237797700/c7dad91766ef458685f9e152b00c1ec4.jpg',ref:185.90},
  potes:{links:[['Ver produto',ML+'kit-12-potes-hermeticos-acrilico-transparente-quadrado-porta-mantimento-livre-de-bpa-free-resistentes-cozinha-multiuso-tampa-de-super-vedacao-empilhaveis-envio-bem-embalado-para-maior-protecao/p/MLB68340345?pdp_filters=item_id%3AMLB4618961199']],img:IMG+'996668-MLA118583969428_102026-O.webp',ref:99.90},
  frigideira:{links:[['Ver produto',ML+'jogo-frigideira-tapioqueira-tramontina-antiaderente-sem-oleo/up/MLBU2331575398?pdp_filters=item_id%3AMLB3724102353']],img:IMG+'969141-MLB76819715171_062024-O-jogo-frigideira-tapioqueira-tramontina-antiaderente-sem-oleo.webp',ref:71.39},
  talheres:{links:[['Ver produto',ML+'faqueiro-tramontina-buzios-em-aco-inox-com-detalhe-24-pecas/p/MLB37988695?pdp_filters=item_id%3AMLB5473388419']],img:IMG+'822867-MLA117685125566_102026-O.webp',ref:69.75},
  facas:{links:[['Ver produto',ML+'kit-com-tabua-de-corte-polietileno-e-6-facas-de-aco-inox/up/MLBU3455256976']],img:IMG+'714178-MLB93287920070_092025-O-kit-com-tabua-de-corte-polietileno-e-6-facas-de-aco-inox.webp'},
  utensilios:{links:[['Utensílios',AZ+'B0GZ8DHV31'],['Panos de prato',ML+'jogo-4-panos-de-prato-floral-para-louca/p/MLB2072913759']],img:AIMG+'51Zycpf4ejL._AC_SL500_.jpg',ref:76.13},
  cafeteira:{links:[['Ver produto',AZ+'B0CWLN6BQF']],img:AIMG+'515I8adwatL._AC_SL500_.jpg',ref:98.99},
  'tapete-sala':{links:[['Ver opções',LS+'tapete-para-sala']],img:'https://http2.mlstatic.com/D_Q_NP_2X_791324-MLA108503973845_032026-E.webp'},
  ventilador:{links:[['Ver produto',AZ+'B0FSFVSDFY']],img:'img/ventilador.png'},
  rack:{links:[['Ver opções',LS+'rack-com-painel']],img:'https://http2.mlstatic.com/D_NQ_2X_676748-MLB121470204307_112026-OO.webp'},
  'cortina-sala':{links:[['Ver opções',LS+'cortinas-sala']],img:'https://http2.mlstatic.com/D_NQ_728960-MLB54668605176_032023-V.webp'},
  luminaria:{links:[['Ver opções',LS+'luminarias-sala']],img:'https://http2.mlstatic.com/D_Q_NP_2X_642862-MLB114399449596_082026-E.webp'},
  lencol:{links:[['Ver opções',LS+'jogo-de-cama-casal']],img:'https://http2.mlstatic.com/D_NQ_2X_846846-MLB117954451652_102026-OO.webp'},
  edredom:{links:[['Ver produto',ML+'edredom-amazon-basics-queen-refrescante-rosa/p/MLB2116637585']],img:IMG+'876186-CBT116335528956_092026-O.webp',ref:478.17},
  travesseiros:{links:[['Ver opções',LS+'kit-travesseiros']],img:'https://http2.mlstatic.com/D_NQ_2X_774639-MLA100083759943_122025-OO.webp'},
  'cortina-quarto':{links:[['Cortina blackout','https://produto.mercadolivre.com.br/MLB-6937812500-cortinas-amazon-basics-100-blackout-132x213cm-bege-2-pain-_JM'],['Cabides',LS+'kit-cabides']],img:IMG+'685132-CBT113050655267_062026-O-cortinas-amazon-basics-100-blackout-132x213cm-bege-2-pain.webp',ref:321.40},
  cabeceira:{links:[['Ver produto',ML+'mesa-de-cabeceira-nicho-e-gaveta-criado-mud-quarto-sala-pintura-uv-texturizada-cinamomo/p/MLB68296397?pdp_filters=item_id%3AMLB6639523334']],img:IMG+'770942-MLA109706950460_042026-O.webp',ref:78.90},
  'toalhas-banho':{links:[['Ver opções',LS+'jogo-de-toalha']],img:'https://http2.mlstatic.com/D_NQ_2X_641223-MLB121780552295_112026-OO.webp'},
  organizador:{links:[['Ver opções',LS+'armario-banheiro']],img:'https://http2.mlstatic.com/D_NQ_2X_936038-MLA99524423948_122025-OO.webp'},
  'kit-banheiro':{links:[['Acessórios',ML+'kit-3-acessorios-banheiro-completo-premium-com-dispenser/up/MLBU5410976595'],['Tapetes',ML+'conjunto-tapetes-para-banheiro-base-antiderrapante-9-pecas/up/MLBU4394003408']],img:IMG+'939783-MLB117426333468_102026-O-kit-3-acessorios-banheiro-completo-premium-com-dispenser.webp'},
  cesto:{links:[['Ver opções',LS+'kit-cesto-de-roupa-e-lixo-de-banheiro']],img:'https://http2.mlstatic.com/D_NQ_742528-MLB107251888439_022026-V.webp'},
  varal:{links:[['Ver produto',ML+'varal-de-chao-com-abas-dobravel-aco-reforcado-compacto-para-apartamento-lavanderia-ate-20kgs-maxi-easy-branco/p/MLB79371737?pdp_filters=item_id%3AMLB5311751413']],img:IMG+'893061-MLA116209943224_092026-O.webp',ref:74.12},
  mop:{links:[['Ver produto',ML+'mop-giratorio-fit-balde-limpeza-geral-8l-multiuso-clean-techcor-cinza/p/MLB47366087?pdp_filters=item_id%3AMLB8059225194']],img:IMG+'950348-MLA99421513400_112025-O.webp',ref:78.98},
  aspirador:{links:[['Ver produto','https://www.magazineluiza.com.br/aspirador-de-po-vertical-britania-filtro-ciclone-1500w-bas1500v/p/he88k8gg74/ep/apdv/?seller_id=britaniaoficial']],img:'https://a-static.mlcdn.com.br/470x352/aspirador-de-po-vertical-britania-filtro-ciclone-1500w-bas1500v/britaniaoficial/21971/4311481ece06ba86096530213df337ed.jpeg',ref:159.90},
  ferro:{links:[['Ver produto',AZ+'B0FFDBR4J4']],img:'img/ferro.png'},
  tabua:{links:[['Ver opções',LS+'tabua-de-passar']],img:'https://http2.mlstatic.com/D_NQ_2X_882788-MLB119668978178_112026-OO.webp'}
};
// Eletroportáteis: a casa é 220V
const V220=new Set(['microondas','sanduicheira','airfryer','liquidificador','cafeteira','ventilador','aspirador','ferro']);
const VALS=[100,150,200,300];
const MIN_PIX=100; // valor mínimo do Pix, em reais
const prod=id=>PROD[id]||{links:[['Ver opções',LS+encodeURIComponent(ITEM[id].nome.toLowerCase().replace(/\s+/g,'-'))]]};
// pix: valor fixo sugerido no Pix para o item (sobrepõe o preço de referência)
const valorSugerido=id=>Math.max(MIN_PIX,prod(id).pix||Math.ceil(prod(id).ref||0));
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
$('secoes').innerHTML=ROOMS.map((r,i)=>`<section class="sec" id="sec-${r.id}"><div class="sec-t"><div><h3 class="display">${r.nome}</h3><span class="count" id="s-${r.id}"></span></div><div class="nav"><button class="navb" data-scroll="-1" data-room="${r.id}" aria-label="Itens anteriores de ${r.nome}">${ARROW_L}</button><button class="navb" data-scroll="1" data-room="${r.id}" aria-label="Próximos itens de ${r.nome}">${ARROW}</button></div></div><div class="row" id="row-${r.id}" tabindex="0" aria-label="Itens de ${r.nome}">${r.itens.map(([id,n,d])=>`<article class="item" data-id="${id}"><div class="top"><span class="num">${String(++num).padStart(2,'0')}</span><span class="st"></span></div>${prod(id).img?`<div class="ph"><img src="${esc(prod(id).img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg');this.remove()"><svg viewBox="0 0 36 36" aria-hidden="true">${ICON[r.id]}</svg>${prod(id).links[0][0]==='Ver opções'?'<span class="ilus">Imagem ilustrativa</span>':''}</div>`:`<div class="ico"><svg viewBox="0 0 36 36" aria-hidden="true">${ICON[r.id]}</svg></div>`}<h4>${esc(n)}</h4>${d?`<p>${esc(d)}</p>`:''}${V220.has(id)?'<p class="volt"><span class="tag">220V</span> Escolha a versão 220V</p>':''}<div class="who"></div><div class="act"></div></article>`).join('')}</div></section>`).join('')+'<p class="empty" id="vazio" hidden>Não encontramos nenhum presente com esse nome.</p>';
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
      act.innerHTML=mine?`<span class="buy"><span class="tag">Comprar online</span>${linksHTML(id)}</span><button class="link aviso-grupo" data-acao="avisar" data-id="${id}">Avisar no grupo</button><button class="link muted" data-acao="cancelar" data-id="${id}">Desistir</button>`:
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
  const tit=cfg.titulo&&cfg.titulo!=='Chá de Casa Nova'?cfg.titulo:'Minha casa nova';$('titulo').textContent=tit;document.title=tit;
  if(cfg.mensagem)$('mensagem').textContent=cfg.mensagem;
  renderAdmin();renderMeuPix();
}

/* ======================= Ações ======================= */
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-acao]');if(!b)return;const id=b.dataset.id,it=ITEM[id];
  if(b.dataset.acao==='reservar')abrirReserva(id);
  if(b.dataset.acao==='avisar')abrirAviso(id);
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
/* ---------- Janelas: trava a rolagem da página de fundo ---------- */
function abrirModal(d){d.showModal();document.documentElement.classList.add('travado');d.scrollTop=0}
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.documentElement.classList.remove('travado')}));

/* ---------- Aviso no grupo do WhatsApp (enviado pelo próprio convidado) ---------- */
function linkConvidado(){const c=owner?codigoConvidado:codigo;return c?location.origin+location.pathname+'#c='+c:''}
function msgGrupo(id){
  const faltam=Object.keys(ITEM).filter(x=>!reservados.has(x)&&x!==id).length,link=linkConvidado();
  const l=['🎁 Acabei de escolher meu presente para a casa nova: *'+ITEM[id].nome+'*!'];
  if(faltam)l.push('','Ainda faltam '+faltam+' presente'+(faltam>1?'s':'')+' na lista. Bora escolher o seu?'+(link?'\n'+link:''));
  else l.push('','Com esse, a lista está completa! 🏠');
  return l.join('\n');
}
const waLink=t=>'https://wa.me/?text='+encodeURIComponent(t);
function abrirAviso(id){
  $('avisoTitulo').textContent='Obrigado! '+ITEM[id].nome+' é seu.';
  $('avisoTexto').value=msgGrupo(id);$('avisoWhats').href=waLink($('avisoTexto').value);
  abrirModal($('dlgAviso'));
}
$('avisoTexto').addEventListener('input',()=>{$('avisoWhats').href=waLink($('avisoTexto').value)});
$('avisoWhats').addEventListener('click',()=>setTimeout(()=>$('dlgAviso').close(),300));

/* ---------- Janela de reserva: comprar online ou dar o valor em Pix ---------- */
let modo='online',dlgValor=MIN_PIX,dqr=null;
function abrirReserva(id){
  const it=ITEM[id],pr=prod(id);pendingId=id;
  $('dlgTitulo').textContent=it.nome;
  const box=$('dlgImg');box.innerHTML='';box.hidden=!pr.img;
  if(pr.img){const im=document.createElement('img');im.src=pr.img;im.alt='';im.referrerPolicy='no-referrer';im.onerror=()=>{box.hidden=true};box.appendChild(im)}
  $('dlgRef').textContent=pr.ref?'Preço de referência: '+brl(pr.ref)+' (pode variar na loja).':'Escolha o modelo que preferir:';
  $('dlgLinks').innerHTML=linksHTML(id);
  $('dlgVolt').hidden=!V220.has(id);
  dlgValor=valorSugerido(id);$('dlgValor').value=dlgValor.toFixed(2).replace('.',',');$('dlgValorErro').textContent='';
  $('dlgNome').value=store.get('nome','');$('dlgRecado').value='';
  const pr2=prod(id);
  $('optPixValor').textContent=brl(valorSugerido(id))+' pelo Pix';
  $('dlgPixBase').textContent=pr2.pix?'Valor sugerido para este presente.':pr2.ref?(pr2.ref<MIN_PIX?'Preço do item: '+brl(pr2.ref)+'. O valor mínimo do Pix é '+brl(MIN_PIX)+'.':'Baseado no preço do item ('+brl(pr2.ref)+').'):'Valor mínimo do Pix.';
  setModo('online');abrirModal($('dlg'));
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
  $('dlgPixValor').textContent=dlgValor?brl(dlgValor):'—';
  const chave=String(cfg.pix_chave||'').trim();
  if(!chave){$('dlgQr').textContent='A chave Pix ainda não foi cadastrada.';$('dlgPixCode').value='';$('dlgCopiar').disabled=true;$('dlgPixInfo').textContent='';dqr=null;return}
  if(!dlgValor){$('dlgQr').textContent='Digite um valor a partir de '+brl(MIN_PIX)+'.';$('dlgPixCode').value='';$('dlgCopiar').disabled=true;dqr=null;return}
  const code=pixPayload(chave,cfg.pix_nome,cfg.pix_cidade,dlgValor);
  $('dlgPixCode').value=code;$('dlgCopiar').disabled=false;
  $('dlgPixInfo').textContent=brl(dlgValor)+' para '+(cfg.pix_nome||'o anfitrião')+' · chave '+chave;
  if(window.QRCode){if(!dqr){$('dlgQr').textContent='';dqr=new QRCode($('dlgQr'),{text:code,width:180,height:180,correctLevel:QRCode.CorrectLevel.M})}else{dqr.clear();dqr.makeCode(code)}}
  else $('dlgQr').textContent='Use o Pix copia e cola abaixo.';
}
$('dlgCopiar').addEventListener('click',()=>copiar($('dlgPixCode'),'Código Pix copiado.'));
$('dlgForm').addEventListener('submit',e=>{
  if(!e.submitter||e.submitter.value!=='ok')return;
  if(modo==='pix'&&(!dlgValor||!String(cfg.pix_chave||'').trim())){e.preventDefault();$('dlgValorErro').textContent=dlgValor?'Pix indisponível no momento: escolha comprar online.':'O valor mínimo é '+brl(MIN_PIX)+'.'}
});
let avisarDepois=null;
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
      }
      avisarDepois=id;
    }
    else toast(r.erro==='ja_reservado'?'Alguém acabou de escolher este item. Escolha outro.':'Não foi possível reservar.');
  }catch(err){toast('Não deu para reservar agora. Tente de novo.')}
  await carregar();
  if(avisarDepois){const id=avisarDepois;avisarDepois=null;abrirAviso(id)}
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
  if(!chave){$('qrcode').textContent=loaded?'A chave Pix ainda não foi cadastrada.':'';$('pixCode').value='';$('pixPara').textContent='';$('pixChaveTxt').textContent='';$('copiar').disabled=true;qr=null;return}
  const code=pixPayload(chave,cfg.pix_nome,cfg.pix_cidade,valorPix);
  $('pixCode').value=code;$('copiar').disabled=false;
  $('pixPara').textContent='Para: '+(cfg.pix_nome||'o anfitrião');$('pixChaveTxt').textContent='Chave: '+chave;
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
      if(!s.ok){store.del('codigo');bloquear('Este link de convite não é válido ou expirou. Peça um novo link a quem te convidou.');return}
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
