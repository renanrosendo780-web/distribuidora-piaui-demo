
const catalog=[{"id":101,"name":"Coca-Cola Original","cat":"Refrigerantes","unit":"Lata • 350 ml","price":4.5,"color":"#f4f5f7","pack":"#bd2030","label":"COLA","kind":"can","tag":"Gelado"},{"id":102,"name":"Guaraná Antarctica","cat":"Refrigerantes","unit":"Garrafa • 2 L","price":9.99,"color":"#f4f5f7","pack":"#287e40","label":"GUARANÁ","kind":"pet","tag":""},{"id":103,"name":"Cajuína Cocajupi","cat":"Bebidas regionais","unit":"Garrafa • 500 ml","price":8.9,"color":"#f4f5f7","pack":"#ba8134","label":"CAJUÍNA","kind":"glass","tag":"Regional"},{"id":104,"name":"Água Crystal sem gás","cat":"Água e gelo","unit":"Garrafa • 500 ml","price":2.5,"color":"#f4f5f7","pack":"#417cb6","label":"ÁGUA","kind":"water","tag":""},{"id":105,"name":"Fanta Laranja","cat":"Refrigerantes","unit":"Garrafa • 2 L","price":9.5,"color":"#f4f5f7","pack":"#ed7820","label":"LARANJA","kind":"pet","tag":""},{"id":106,"name":"Red Bull Energy Drink","cat":"Energéticos","unit":"Lata • 250 ml","price":8.99,"color":"#f4f5f7","pack":"#21304b","label":"ENERGY","kind":"slim","tag":""},{"id":107,"name":"Água de coco Sococo","cat":"Bebidas regionais","unit":"Caixa • 1 L","price":10.9,"color":"#f4f5f7","pack":"#379c6d","label":"COCO","kind":"carton","tag":""},{"id":108,"name":"Gelo em cubos Coop","cat":"Água e gelo","unit":"Saco • 5 kg","price":12.0,"color":"#f4f5f7","pack":"#549cce","label":"GELO","kind":"ice","tag":""},{"id":109,"name":"Suco de uva Garibaldi","cat":"Sucos","unit":"Garrafa • 1 L","price":12.9,"color":"#f4f5f7","pack":"#783f90","label":"UVA","kind":"glass","tag":""},{"id":110,"name":"Coca-Cola Zero Açúcar","cat":"Refrigerantes","unit":"Lata • 350 ml","price":4.5,"color":"#f4f5f7","pack":"#ad2029","label":"COLA ZERO","kind":"can","tag":""},{"id":111,"name":"Guaraná Jesus","cat":"Bebidas regionais","unit":"Garrafa PET • 600 ml","price":5.99,"color":"#f4f5f7","pack":"#d54c91","label":"GUARANÁ","kind":"pet","tag":""},{"id":112,"name":"Sprite Limão","cat":"Refrigerantes","unit":"Lata • 350 ml","price":4.5,"color":"#f4f5f7","pack":"#46874a","label":"LIMÃO","kind":"can","tag":""}];
const cats=["Todos","Refrigerantes","Bebidas regionais","Água e gelo","Energéticos","Sucos"]; const $=s=>document.querySelector(s);const money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{/* A navegação continua se o armazenamento local estiver bloqueado. */}};let cart=get('dp-bev-cart-v2',{}),category='Todos',user=null,server=false,afterAuth=null,toastTimer,lastFocus=null;const shipping=10;const iconCart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 3h3l3 12h11l3-9H6M12 7v6m-3-3h6"/><circle cx="9" cy="20" r="1.5"/><circle cx="19" cy="20" r="1.5"/></svg>';
let artSerial=0;let favorites=new Set(get('dp-favorites-v4',[])),onlyFavorites=false;const heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';function showCatalog(){document.getElementById('catalogo').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}function toggleFavorites(force){onlyFavorites=force??!onlyFavorites;if(onlyFavorites)category='Todos';$('#favoritesFilter').setAttribute('aria-pressed',String(onlyFavorites));render();showCatalog()}
function photoUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function art(p){if(!p)return '';const url=photoUrl(p.image);return `<span class="photo-wrap"><span class="fallback-art" aria-hidden="true">${vectorArt(p)}</span>${url?`<img class="real-photo" src="${esc(url)}" alt="${esc(p.name+' — '+p.unit)}" referrerpolicy="no-referrer" decoding="async" loading="lazy">`:''}</span>`}
document.addEventListener('load',e=>{const im=e.target;if(im instanceof HTMLImageElement&&im.classList.contains('real-photo'))im.parentElement?.classList.add('photo-ready')},true);
document.addEventListener('error',e=>{const im=e.target;if(im instanceof HTMLImageElement&&im.classList.contains('real-photo'))im.remove()},true);
function vectorArt(p){const uid='beverage'+(++artSerial),g=uid+'g',m=uid+'m';const c=/^#[0-9a-f]{6}$/i.test(p.pack)?p.pack:'#203469',white='#f8f8f4';let shape='',label='';
const mark=(y,sz=12)=>`<text x="80" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="900" fill="white" font-family="Arial,sans-serif" letter-spacing=".2">${esc(p.label)}</text>`;
if(p.kind==='can'||p.kind==='slim'){const w=p.kind==='slim'?42:59,x=80-w/2;shape=`<rect x="${x}" y="28" width="${w}" height="116" rx="10" fill="url(#${g})"/><ellipse cx="80" cy="29" rx="${w/2}" ry="6.5" fill="#cbd3d9"/><ellipse cx="80" cy="28" rx="${w/2-4}" ry="4" fill="#909aa4"/><ellipse cx="80" cy="28" rx="8" ry="2" fill="#dce3e8"/><path d="M${x+4} 140q${w/2-4} 5 ${w-8} 0" fill="none" stroke="#c0c8ce" stroke-width="3"/><path d="M${x+3} 88 Q80 61 ${x+w-3} 81v14Q80 78 ${x+3} 104Z" fill="white" opacity=".23"/>`;label=mark(85,p.label.length>7?8:11)+`<text x="80" y="100" text-anchor="middle" fill="white" font-size="6.5" font-weight="bold">${p.kind==='slim'?'250 ML':'350 ML'}</text>`;}
else if(['pet','glass','water'].includes(p.kind)){let body=p.kind==='water'?'#b9dbe9':p.kind==='glass'?'#a96322':c;shape=`<path d="M67 22h26v20c0 10 16 14 18 30l-2 60q0 13-12 13H63q-12 0-12-13l-2-60c2-16 18-20 18-30Z" fill="${body}"/><path d="M67 22h26v20c0 10 16 14 18 30l-2 60q0 13-12 13H63q-12 0-12-13l-2-60c2-16 18-20 18-30Z" fill="url(#${m})"/><rect x="66" y="12" width="28" height="15" rx="3" fill="${c}"/><path d="M70 15v9m5-9v9m5-9v9m5-9v9m5-9v9" stroke="#fff" opacity=".25"/><path d="M58 61q-5 7-4 26v42" fill="none" stroke="white" opacity=".4" stroke-width="3" stroke-linecap="round"/><rect x="50" y="75" width="60" height="44" rx="2" fill="url(#${g})"/><path d="M50 109q27-12 60 0v8H50Z" fill="white" opacity=".24"/>`;label=mark(94,p.label.length>7?8.5:12)+`<text x="80" y="105" text-anchor="middle" fill="white" font-size="6.5">${p.kind==='water'?'SEM GÁS':'BEBIDA'}</text>`;}
else if(p.kind==='carton'){shape=`<path d="M48 40l16-18h38l14 18v105H48Z" fill="url(#${g})"/><path d="M48 40h68l-14-18H64Z" fill="#d5ecd3"/><rect x="83" y="16" width="18" height="12" rx="3" fill="white"/><path d="M48 117q30-20 68-2v30H48Z" fill="#d9eac3"/>`;label=mark(83)+`<text x="80" y="95" text-anchor="middle" fill="white" font-size="7">ÁGUA DE COCO</text>`;}
else {shape=`<path d="M40 30l80 0-8 16 16 92q-48 18-96 0l16-92Z" fill="#d8eef8" stroke="#9ebbcf" stroke-width="1.5"/><path d="M41 32h78M34 137q46 12 92 0" stroke="#80aec7" stroke-width="3" fill="none"/>${[[53,54],[85,50],[67,81],[94,104],[46,111],[76,123]].map(([x,y])=>`<rect x="${x}" y="${y}" width="25" height="20" rx="4" fill="#f5fbff" stroke="#afd3e6" transform="rotate(-13 ${x} ${y})"/>`).join('')}<rect x="38" y="77" width="84" height="39" rx="3" fill="${c}"/>`;label=mark(96,20)+`<text x="80" y="108" text-anchor="middle" fill="white" font-size="8">5 KG</text>`;}
return `<svg viewBox="0 0 160 164" aria-hidden="true"><defs><linearGradient id="${g}"><stop stop-color="${c}"/><stop offset=".22" stop-color="${c}"/><stop offset=".42" stop-color="#ffffff" stop-opacity=".2"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#101923" stop-opacity=".8"/></linearGradient><linearGradient id="${m}"><stop stop-color="#000" stop-opacity=".24"/><stop offset=".3" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs><ellipse cx="80" cy="149" rx="49" ry="7" fill="#152e43" opacity=".1"/>${shape}${label}</svg>`;}
function filters(){const tiles=[['Refrigerantes',101],['Bebidas regionais',103],['Água e gelo',104],['Energéticos',106],['Sucos',109]];$('#categoryTiles').innerHTML=tiles.map(([c,id])=>`<button class="category-tile ${category===c?'active':''}" data-cat="${c}" aria-pressed="${category===c}"><span class="tile-art">${art(catalog.find(p=>p.id===id))}</span><span><b>${c}</b><small>${catalog.filter(p=>p.cat===c).length} ${catalog.filter(p=>p.cat===c).length===1?'opção':'opções'}</small></span></button>`).join(''); $('#nav').innerHTML=cats.map(c=>`<button data-cat="${c}" class="${category===c?'active':''}" aria-pressed="${category===c}">${c==='Todos'?'Todos':c==='Bebidas regionais'?'Regionais':c}</button>`).join('');$('#chips').innerHTML=cats.map(c=>`<button class="chip ${category===c?'active':''}" data-cat="${c}" aria-pressed="${category===c}">${c}</button>`).join('')}
function render(){filters();let q=$('#search').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let list=catalog.filter(p=>(!onlyFavorites||favorites.has(p.id))&&(category==='Todos'||p.cat===category)&&(q.split(/\s+/).every(part=>`${p.name} ${p.cat} ${p.unit}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(part))));let sort=$('#sort').value;if(sort==='asc')list.sort((a,b)=>a.price-b.price);if(sort==='desc')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));if(sort==='litre'){const byL=p=>{const basis=priceBasis(p);return basis?.unit==='L'?basis.value:Infinity};list.sort((a,b)=>(byL(a)-byL(b))||a.name.localeCompare(b.name,'pt-BR'));}$('#resultCount').textContent=`${list.length} produto${list.length!==1?'s':''} encontrado${list.length!==1?'s':''}`;$('#products').innerHTML=list.length?list.map(p=>`<article class="product"><button class="favorite" data-favorite="${p.id}" aria-label="Favoritar ${esc(p.name)}" aria-pressed="${favorites.has(p.id)}">${heart}</button><div class="product-art" style="--art:${p.color}">${art(p)}${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}</div><div class="product-body"><span class="category-label">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p class="unit">${esc(p.unit)}</p><div class="price">${money(p.price)}</div><button class="btn" data-add="${p.id}">${iconCart} Adicionar</button></div></article>`).join(''):`<div class="empty catalog-empty"><strong>${onlyFavorites?'Nenhum favorito para mostrar':'Nenhum produto encontrado'}</strong><p>${onlyFavorites?'Use o coração nos produtos para encontrá-los aqui depois.':'Tente outro nome ou volte a ver todos os produtos.'}</p><button type="button" class="btn outline" id="resetCatalog">Ver todos os produtos</button></div>`;renderCart()}
function entries(){return catalog.filter(p=>Number.isInteger(cart[p.id])&&cart[p.id]>0).map(p=>({...p,qty:Math.min(cart[p.id],99)}))}function subtotal(){return entries().reduce((s,p)=>s+p.price*p.qty,0)}function saveCart(){put('dp-bev-cart-v2',cart);renderCart()}function change(id,delta){cart[id]=Math.max(0,Math.min(99,(cart[id]||0)+delta));if(!cart[id])delete cart[id];saveCart()}function renderCart(){const list=entries();$('#cartCount').textContent=$('#mobileCount').textContent=list.reduce((a,p)=>a+p.qty,0);$('#cartItems').innerHTML=list.length?list.map(p=>`<div class="cart-item"><div class="product-art" style="--art:${p.color}">${art(p)}</div><div><strong>${esc(p.name)}</strong><small>${money(p.price)} / un.</small><div class="qty"><button data-change="${p.id}" data-delta="-1" aria-label="Diminuir quantidade">−</button><span>${p.qty}</span><button data-change="${p.id}" data-delta="1" aria-label="Aumentar quantidade">+</button></div></div><div><strong>${money(p.price*p.qty)}</strong><button class="remove" data-remove="${p.id}">Remover</button></div></div>`).join(''):'<div class="empty"><strong>Seu carrinho está vazio.</strong>Adicione seus produtos favoritos para começar.</div>';$('#cartFoot').innerHTML=`<div class="total-line"><span>Subtotal</span><strong>${money(subtotal())}</strong></div><div class="total-line"><span>Frete estimado</span><span>${list.length?money(shipping):money(0)}</span></div><div class="total-line total"><span>Total</span><span>${money(subtotal()+(list.length?shipping:0))}</span></div>${list.length?'<button class="btn" id="checkoutBtn">Continuar para entrega</button>':'<button class="btn outline" data-close="cartOverlay">Continuar comprando</button>'}`}
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2300)}const panelOrigins=new Map();const visibleControl=el=>el?.isConnected&&el.getClientRects().length>0;
function open(id){
 const panel=$('#'+id);
 if(!panel.classList.contains('open')){
  const from=document.activeElement;
  if(from&&from!==document.body&&!panel.contains(from))panelOrigins.set(id,from);
  else panelOrigins.delete(id);
 }
 panel.classList.add('open');panel.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 panel.querySelector('[data-close]')?.focus({preventScroll:true});
}
function close(id){
 const panel=$('#'+id);if(!panel.classList.contains('open'))return;
 panel.classList.remove('open');panel.setAttribute('aria-hidden','true');
 const active=document.querySelector('.overlay.open');
 if(!active)document.body.style.overflow='';
 const from=panelOrigins.get(id);
 const fallback=active?.querySelector('[data-close]')||(id==='cartOverlay'?$('#cartBtn'):$('#accountBtn'));
 const allowed=visibleControl(from)&&!from.closest('.overlay:not(.open)');
 (allowed?from:fallback)?.focus({preventScroll:true});
 panelOrigins.delete(id);
}
function modal(title,html){$('#modalTitle').textContent=title;$('#modalContent').innerHTML=html;open('modalOverlay')}function err(e){let target=$('#formError');if(target)target.textContent=e.message||'Não foi possível concluir.'}function notice(){return server?'':'<div class="notice">Modo demonstração local. Não use dados pessoais ou senhas reais.</div>'}function setUser(u){user=u;$('#accountLabel').textContent=u?'Minha conta':'Entrar';$('#accountBtn').setAttribute('aria-label',u?'Minha conta':'Entrar');renderCart()}
function login(){modal('Vitrine demonstrativa','<p>A prévia não recebe dados pessoais nem cria conta.</p>');}
function account(){login();}
function address(){document.querySelector('#entrega-previa')?.scrollIntoView();}
function checkout(){}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.favorite){let id=+b.dataset.favorite;if(favorites.has(id))favorites.delete(id);else favorites.add(id);put('dp-favorites-v4',[...favorites]);b.setAttribute('aria-pressed',String(favorites.has(id)));if(onlyFavorites){const retain=document.activeElement===b;render();if(retain)($('#products [data-favorite]')||$('#resetCatalog')||$('#favoritesFilter')).focus({preventScroll:true})}return}if(b.id==='resetCatalog'){category='Todos';onlyFavorites=false;$('#search').value='';$('#sort').value='featured';$('#favoritesFilter').setAttribute('aria-pressed','false');render();showCatalog();$('#catalogo h2').focus({preventScroll:true});return}if(b.id==='favoritesFilter'){toggleFavorites();return}if(b.dataset.action){let a=b.dataset.action;if(a==='home'){window.scrollTo({top:0,behavior:'smooth'})}if(a==='favorites'){$('#search').value='';toggleFavorites(true)}if(a==='cart')open('cartOverlay');if(a==='account'){afterAuth=null;account()}if(a==='address'){afterAuth=null;address()}return}if(b.dataset.cat){category=b.dataset.cat;onlyFavorites=false;$('#favoritesFilter').setAttribute('aria-pressed','false');render();if(!b.closest('#chips'))showCatalog();return}if(b.dataset.add){const originalLabel=b.closest('.side-offer')?'Adicionar <span aria-hidden="true">+</span>':iconCart+' Adicionar';if(change(+b.dataset.add,1)===false)return;b.classList.add('added');b.textContent='✓ Adicionado';setTimeout(()=>{if(b.isConnected){b.classList.remove('added');b.innerHTML=originalLabel}},950);const count=$('#cartCount');count.classList.remove('bump');void count.offsetWidth;count.classList.add('bump');notify('Produto adicionado ao carrinho.');return}if(b.dataset.change){change(+b.dataset.change,+b.dataset.delta);return}if(b.dataset.remove){delete cart[+b.dataset.remove];saveCart();return}if(b.dataset.close){if(b.dataset.close==='modalOverlay')afterAuth=null;close(b.dataset.close);return}if(b.id==='cartBtn')open('cartOverlay');if(b.id==='accountBtn'){afterAuth=null;account()}if(b.id==='checkoutBtn')checkout();if(b.id==='addressNav'){afterAuth=null;address()}});$('#search').addEventListener('input',()=>render());$('#searchForm').addEventListener('submit',event=>{event.preventDefault();showCatalog();$('#catalogo h2').focus({preventScroll:true})});$('#sort').addEventListener('change',()=>render());document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o){if(o.id==='modalOverlay')afterAuth=null;close(o.id)}}));document.addEventListener('keydown',e=>{let o=document.querySelector('.overlay.open:last-of-type')||document.querySelector('.overlay.open');if(e.key==='Escape'&&o){if(o.id==='modalOverlay')afterAuth=null;close(o.id)}if(e.key==='Tab'&&o){let items=[...o.querySelectorAll('button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),a[href]')].filter(visibleControl);if(!items.length)return;if(!o.contains(document.activeElement)){e.preventDefault();(e.shiftKey?items.at(-1):items[0]).focus()}else if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}}});$('#sideArt').innerHTML=art(catalog[2]);$('#heroLeft').innerHTML=art(catalog[1]);$('#heroCenter').innerHTML=art(catalog[0]);$('#heroRight').innerHTML=art(catalog[2]);

// V8: progressive enhancement. No hidden content if an observer is unavailable.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const replay=(el,cls)=>{if(!el||reduced.matches)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)};
 if('IntersectionObserver' in window){
  const watched=new WeakSet();
  const observer=new IntersectionObserver((items)=>{for(const item of items){if(!item.isIntersecting)continue;observer.unobserve(item.target);if(!reduced.matches)item.target.classList.add('dp-card-in')}},{threshold:.12});
  const observe=(selector)=>document.querySelectorAll(selector).forEach((el,i)=>{if(watched.has(el))return;watched.add(el);el.style.setProperty('--dp-delay',`${Math.min(i%4,3)*55}ms`);observer.observe(el)});
  observe('.benefit,.category-tile,.moment,.product,.bottom-promo');
  const refresh=new MutationObserver(()=>observe('.product,.category-tile'));
  for(const id of ['products','categoryTiles']){const el=document.getElementById(id);if(el)refresh.observe(el,{childList:true})}
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||reduced.matches)return;
  if(b.dataset.favorite){requestAnimationFrame(()=>{if(b.isConnected)replay(b,'dp-heart')});return}
  if(!b.dataset.add&&!b.dataset.change&&!b.dataset.remove)return;
  const mobile=matchMedia('(max-width:760px)').matches;
  const target=mobile?document.querySelector('.mobile-bar [data-action="cart"]'):document.getElementById('cartBtn');
  const count=mobile?document.getElementById('mobileCount'):document.getElementById('cartCount');
  if(!b.dataset.add||!target||!target.getClientRects().length||!Element.prototype.animate){requestAnimationFrame(()=>replay(count,'dp-count'));return}
  const a=b.getBoundingClientRect(),t=target.getBoundingClientRect();
  const x=a.left+a.width/2,y=a.top+a.height/2,dx=t.left+t.width/2-x,dy=t.top+t.height/2-y;
  const dot=document.createElement('span');dot.className='dp-fly';dot.setAttribute('aria-hidden','true');dot.style.left=`${x-18}px`;dot.style.top=`${y-18}px`;dot.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h2l2.5 12h10l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>';document.body.append(dot);
  const animation=dot.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.55}px,${dy*.55-55}px) scale(.9)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:0}],{duration:540,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  animation.onfinish=()=>{dot.remove();replay(count,'dp-count')};animation.oncancel=()=>dot.remove();
 },true);
})();

;
let coupon='', redeem=0, requestKey=null, lastOrders=[], adminTab='overview';
const payload=()=>entries().map(p=>({id:p.id,qty:p.qty}));
const originalRender=render;render=function(){originalRender();let featured=catalog.find(p=>p.id===103);$('.feature-price').textContent=money(featured.price);$('.side-offer [data-add]').disabled=featured.stock===0;document.querySelectorAll('.product').forEach(el=>{let b=el.querySelector('[data-add]'),p=catalog.find(x=>x.id===+b.dataset.add);let detail=document.createElement('button');detail.className='detail-link';detail.dataset.detail=p.id;detail.textContent='Ver detalhes';el.querySelector('.product-body').append(detail);if(p.stock!==undefined){let stock=document.createElement('small');stock.className='stock-note';stock.textContent=p.stock===0?'Esgotado':p.stock<=5?'Últimas unidades':'Disponível';el.querySelector('.price').before(stock);b.disabled=p.stock===0;if(b.disabled)b.textContent='Esgotado'}})};
const originalChange=change;change=function(id,delta){let p=catalog.find(x=>x.id===id);if(!p)return false;if(delta>0&&(cart[id]||0)+delta>(p.stock??99)){notify('Estoque insuficiente.');return false}originalChange(id,delta);requestKey=null;redeem=0;return true};
let lastCartSignature='';
function renderCombos(){
 document.querySelectorAll('[data-combo]').forEach(button=>{
  const items=button.dataset.combo.split(',').map(id=>catalog.find(p=>p.id===Number(id)));
  const valid=items.every(Boolean);
  const available=valid&&items.every(p=>(cart[p.id]||0)<Math.min(p.stock??99,99));
  const group=button.closest('article');
  group.querySelector('.combo-price').textContent=valid?'Total do conjunto: '+money(items.reduce((sum,p)=>sum+p.price,0)):'Total indisponível';
  group.querySelector('.combo-status').textContent=available?'':'Sem estoque para o conjunto completo.';
  button.disabled=!available;
 });
}
const originalCart=renderCart;renderCart=function(){
 const overlay=$('#cartOverlay'), focused=document.activeElement;
 const focusData=overlay.contains(focused)?{change:focused.dataset.change,delta:focused.dataset.delta,remove:focused.dataset.remove,id:focused.id}:null;
 originalCart();renderCombos();
 const items=entries(), signature=JSON.stringify(items.map(({id,qty,price})=>[id,qty,price]));
 if(signature!==lastCartSignature){lastCartSignature=signature;document.dispatchEvent(new Event('dp-cart-changed'))}
 if(items.length){
  const foot=$('#cartFoot'), lines=foot.querySelectorAll('.total-line');
  lines[1].lastElementChild.textContent='A calcular';
  lines[2].firstElementChild.textContent='Total antes do frete';
  lines[2].lastElementChild.textContent=money(subtotal());
  lines[0]?.remove();
  lines[1]?.remove();
  const next=$('#checkoutBtn');
  next.textContent='Copiar lista';
  const note=document.createElement('p');note.className='public-cart-note';note.textContent='Só uma lista de teste. Nenhum pedido é enviado.';
  next.after(note);
 }else{
  $('#cartFoot').querySelectorAll('.total-line').forEach(line=>line.remove());
 }
 if(focusData){
  const match=[...overlay.querySelectorAll('button')].find(button=>
   focusData.change ? button.dataset.change===focusData.change&&button.dataset.delta===focusData.delta :
   focusData.remove ? button.dataset.remove===focusData.remove : focusData.id&&button.id===focusData.id);
  (match||overlay.querySelector('[data-close]'))?.focus({preventScroll:true});
 }
};
function details(id){let p=catalog.find(x=>x.id===id);if(!p)return;modal(p.name,`<div class="detail-hero">${art(p)}</div><p>${esc(p.cat)} • ${esc(p.unit)}</p><div class="price">${money(p.price)}</div><button class="btn" id="detailBuy" ${p.stock===0?'disabled':''}>Adicionar ao carrinho</button> <button class="btn outline" id="buyNow" ${p.stock===0?'disabled':''}>Adicionar e ver lista</button><h3>Também pode gostar</h3><div class="related">${catalog.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,3).map(x=>`<button class="related-item" data-detail="${x.id}">${art(x)}<b>${esc(x.name)}</b><span>${money(x.price)}</span></button>`).join('')||'Explore outras categorias.'}</div>`);$('#detailBuy').onclick=()=>{if(change(id,1)){notify('Carrinho atualizado.');close('modalOverlay')}};$('#buyNow').onclick=()=>{if(change(id,1)){close('modalOverlay');open('cartOverlay')}}}
const baseAccount=account;account=function(){if(!user)return baseAccount();baseAccount();let menu=$('.account-menu'),b=document.createElement('button');b.className='btn outline';b.textContent='Meus pedidos e fidelidade';b.onclick=orderHistory;menu.prepend(b);if(user.role==='admin'){let a=document.createElement('button');a.className='btn';a.textContent='Painel administrativo';a.onclick=admin;menu.prepend(a)}};
checkout=async function(){
 const items=entries();if(!items.length)return;
 const summary=['Lista demonstrativa · Distribuidora do Piauí',...items.map(p=>p.qty+' × '+p.name+' ('+p.unit+') · '+money(p.qty*p.price)), 'Subtotal sem frete: '+money(subtotal()), 'Prévia sem pedido ou cobrança.'].join('\n');
 try{await navigator.clipboard.writeText(summary);notify('Lista copiada. Nenhum pedido foi enviado.');}
 catch{
  close('cartOverlay');
  modal('Sua lista para copiar','<label for="publicCartText">Selecione e copie o texto abaixo</label><textarea id="publicCartText" readonly class="public-cart-text"></textarea>');
  const box=$('#publicCartText');box.value=summary;box.focus();box.select();
 }
};
function admin(){}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.detail)details(+b.dataset.detail);if(b.dataset.adminTab){adminTab=b.dataset.adminTab;admin()}if(b.dataset.repeat){let o=lastOrders.find(x=>x.id===b.dataset.repeat);if(o){for(let i of o.items)change(i.id,i.qty);close('modalOverlay');open('cartOverlay')}}if(b.dataset.combo){const ids=b.dataset.combo.split(',').map(Number);const missing=ids.map(id=>catalog.find(p=>p.id===id)).filter(p=>!p||(cart[p.id]||0)>=Math.min(p.stock??99,99));if(missing.length){notify('Combo indisponível nesta quantidade. Nenhum item foi adicionado.');return}for(const id of ids)cart[id]=(cart[id]||0)+1;requestKey=null;redeem=0;saveCart();open('cartOverlay')}if(b.dataset.campaign!==undefined)showCampaign(+b.dataset.campaign)});
const campaigns=[
 ['Abre a roda.','Serve gelado.','Da primeira cajuína ao último saco de gelo, escolha o que vai pra sua mesa.','Da casa'],
 ['Vai juntar','a turma?','Encontre refrigerantes, sucos e gelo pra quem vem dividir a mesa.','Resenha'],
 ['Tem sabor','do Piauí.','Descubra a cajuína e as bebidas regionais da nossa seleção.','Regional']
];
if(new Date().getMonth()===5)campaigns.push(['No ritmo','do São João.','Bebidas regionais, sucos e gelo para organizar o arraiá.','São João']);
function showCampaign(i){const c=campaigns[i];if(!c)return;const h=$('.hero h1');const em=document.createElement('em');em.textContent=c[1];h.replaceChildren(document.createTextNode(c[0]),em);$('.hero-description').textContent=c[2];$('.hero').dataset.scene=String(i);document.querySelectorAll('button[data-campaign]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));const copy=$('.hero-copy');if(!matchMedia('(prefers-reduced-motion:reduce)').matches){for(const anim of copy.getAnimations())anim.cancel();copy.animate([{opacity:.72,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:250,easing:'ease-out'});}}
$('.hero-copy').insertAdjacentHTML('beforeend','<div class="campaign-dots" aria-label="Campanhas">'+campaigns.map((c,i)=>`<button type="button" data-campaign="${i}" aria-pressed="${i===0}">${esc(c[3])}</button>`).join('')+'</div>');
$('#entrega-previa').insertAdjacentHTML('afterend',`<section class="combo-section"><div class="combo-heading"><span>DO NOSSO JEITO</span><h2>Escolha o seu momento</h2><p>Monte seu pedido em um clique. Valores individuais do catálogo.</p></div><div class="combo-grid">${[['Resenha da turma','101,102,108','Refrigerante e gelo','01'],['Sabor da terra','103,107,111','Cajuína, coco e guaraná','02'],['Refresco do dia','104,109,112','Água, suco e limão','03']].map(([n,ids,desc,num])=>`<article><small>${num} / COMBO</small><h3>${n}</h3><div class="combo-art">${ids.split(',').map(id=>art(catalog.find(p=>p.id===+id))).join('')}</div><p>${desc}</p><strong class="combo-price"></strong><small class="combo-status" aria-live="polite"></small><button class="btn" data-combo="${ids}">Adicionar itens</button></article>`).join('')}</div></section>`);
// Comparador: seleção temporária neste documento, sem enviar dados ou criar pedido.
const selectedComparison=new Set();
function priceBasis(p){
 const unit=String(p.unit??'');
 if(/\d\s*[x×]|kit|pack|unidades?/i.test(unit))return null;
 const match=unit.match(/(\d+(?:[,.]\d+)?)\s*(ml|l|kg)\s*$/i);
 if(!match)return null;
 const value=Number(match[1].replace(',','.')),kind=match[2].toLowerCase();
 if(!Number.isFinite(value)||value<=0||!Number.isFinite(p.price))return null;
 return {value:p.price/(kind==='ml'?value/1000:value),unit:kind==='kg'?'kg':'L'};
}
function comparisonUpdate(){
 const slot=$('#compareSlot');
 document.querySelectorAll('[data-compare]').forEach(btn=>{
  const selected=selectedComparison.has(Number(btn.dataset.compare));
  btn.setAttribute('aria-pressed',String(selected));
  btn.textContent=selected?'✓ Na comparação':'＋ Comparar';
 });
 const count=selectedComparison.size;slot.hidden=!count;
 slot.innerHTML=count?`<span aria-live="polite"><strong>${count} de 3</strong> para comparar</span><div><button type="button" id="clearComparison" class="btn outline">Limpar</button><button type="button" id="openComparison" class="btn" ${count<2?'disabled':''}>Ver comparação</button></div>`:'';
}
const renderWithStock=render;
render=function(){
 renderWithStock();
 document.querySelectorAll('#products .product').forEach(card=>{
  const id=Number(card.querySelector('[data-add]')?.dataset.add),p=catalog.find(prod=>prod.id===id);
  if(!p)return;
  const basis=priceBasis(p);
  if(basis){const note=document.createElement('small');note.className='unit-price';note.textContent=money(basis.value)+' / '+basis.unit;card.querySelector('.price').after(note);}
  const btn=document.createElement('button');btn.type='button';btn.className='compare-toggle';btn.dataset.compare=String(id);
  btn.setAttribute('aria-label','Comparar '+p.name);card.querySelector('.product-body').append(btn);
 });
 comparisonUpdate();
};
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 if(button.dataset.compare){
  const id=Number(button.dataset.compare);if(!catalog.some(p=>p.id===id))return;
  if(selectedComparison.has(id))selectedComparison.delete(id);
  else if(selectedComparison.size>=3){notify('Compare até três produtos. Remova um para incluir outro.');return}
  else selectedComparison.add(id);
  comparisonUpdate();
 }
 if(button.id==='clearComparison'){selectedComparison.clear();comparisonUpdate();document.querySelector('#catalogo h2')?.focus({preventScroll:true});}
 if(button.id==='openComparison'){
  const picks=[...selectedComparison].map(id=>catalog.find(p=>p.id===id)).filter(Boolean);if(picks.length<2)return;
  const rows=picks.map(p=>{
   const basis=priceBasis(p),scaled=basis?money(basis.value)+' / '+basis.unit:'Medida não disponível';
   return `<div class="compare-row"><strong>${esc(p.name)}<small>${esc(p.unit)}</small></strong><span>${money(p.price)}<small>${esc(scaled)}</small></span></div>`;
  }).join('');
  modal('Compare suas escolhas',`<p class="muted">Preço por embalagem e, quando a medida está indicada, por litro ou quilo. Compare preços pela mesma medida. Frete e descontos não estão incluídos.</p><div class="compare-table">${rows}</div>`);
 }
});
render();

