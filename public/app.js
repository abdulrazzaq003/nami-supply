'use strict';
const catalogue = [
  {id:'glass',name:'Kanso Glass Duo',category:'Tableware',price:34,color:'Clear / warm light',material:'Glass',size:'Set of 2 / 280 ml',tag:'Bestseller',desc:'A pair of clear glasses, imagined for small everyday rituals. The rounded form catches warm light and brings depth to a quiet table.'},
  {id:'lamp',name:'Kumo Table Light',category:'Lighting',price:118,color:'Natural ivory',material:'Ceramic & fabric',size:'28 × 38 cm',tag:'New',desc:'A pale fabric shade softens the evening glow. The decorative ceramic base brings texture and a quiet sculptural quality to a bedside or console table.'},
  {id:'blanket',name:'Sunday Waffle Throw',category:'Textiles',price:76,color:'Oatmeal',material:'Textured cotton',size:'130 × 170 cm',tag:'',desc:'A generously sized waffle-weave throw with subtle variations in texture and tone. An easy layer for the sofa, the bed or a slow Sunday morning.'},
  {id:'vase',name:'Mori Ceramic Vessel',category:'Objects',price:48,color:'Pale celadon',material:'Glazed stoneware',size:'15 × 24 cm',tag:'',desc:'A pale green glaze and decorative rim bring a little character to shelves and surfaces. Beautiful filled with flowers, or left simply as it is.'},
  {id:'tray',name:'Sabi Serving Tray Duo',category:'Tableware',price:58,color:'Honey wood',material:'Natural wood',size:'Set of 2 / oval',tag:'Studio pick',desc:'Two oval trays with warm grain and raised edges. Useful pieces for morning coffee, keys and thoughtful tabletop moments.'},
  {id:'cushion',name:'Hana Geometric Cushion',category:'Textiles',price:52,color:'Ink / sand',material:'Woven textile',size:'45 × 45 cm',tag:'',desc:'A geometric pattern with a tactile weave. The monochrome palette adds rhythm to a sofa or favourite chair.'}
];
const categories=['All objects','Lighting','Tableware','Textiles','Objects'];
const $=id=>document.getElementById(id), cash=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const get=id=>catalogue.find(p=>p.id===id), bag=new Map(), favorites=new Set();
let active='All objects', savedOnly=false, selected=null, focusReturn=null, toastTimer;
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z"/></svg>';
function say(msg){$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2600);}
function renderFilters(){
  $('filters').innerHTML=categories.map(c=>'<button type="button" class="chip" data-filter="'+c+'" aria-pressed="'+(active===c)+'">'+c+'</button>').join('');
}
function renderProducts(focusSavedId){
  const term=$('search').value.trim().toLowerCase();
  let items=catalogue.filter(p=>(active==='All objects'||p.category===active)&&(!savedOnly||favorites.has(p.id))&&[p.name,p.category,p.color,p.material].join(' ').toLowerCase().includes(term));
  const sort=$('sort').value;if(sort==='price-asc')items.sort((a,b)=>a.price-b.price);if(sort==='price-desc')items.sort((a,b)=>b.price-a.price);if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name));
  $('result-count').textContent=items.length+' '+(items.length===1?'object':'objects')+(savedOnly?' saved':'');
  $('clear').hidden=!(term||active!=='All objects'||savedOnly||sort!=='featured');
  $('saved').setAttribute('aria-pressed',String(savedOnly));
  $('saved-count').textContent=favorites.size;
  $('products').innerHTML=items.length?items.map(p=>'<article class="product"><div class="product-photo"><button type="button" class="photo-link" data-detail="'+p.id+'" aria-label="View details for '+p.name+'"><img src="assets/'+p.id+'.webp" alt="'+p.name+' — illustrative licensed photograph" width="720" height="720" loading="lazy"></button>'+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'<button type="button" class="favorite" data-favorite="'+p.id+'" aria-label="Save '+p.name+'" aria-pressed="'+favorites.has(p.id)+'">'+heart+'</button></div><div class="product-meta"><h3><button type="button" data-detail="'+p.id+'">'+p.name+'</button></h3><strong>'+cash(p.price)+'</strong></div><p>'+p.color+' / '+p.material+'</p><button class="add" type="button" data-add="'+p.id+'" aria-label="Add '+p.name+' to bag">Add to bag <span aria-hidden="true">+</span></button></article>').join(''):'<p class="empty-state">No objects match your selection. Try another category or clear your filters.</p>';
  if(focusSavedId){const next=$('products').querySelector('[data-favorite="'+focusSavedId+'"]');(next||$('saved')).focus();}
}
function reset(){active='All objects';savedOnly=false;$('search').value='';$('sort').value='featured';renderFilters();renderProducts();}
function updateFavorite(id,refocus){const p=get(id);if(!p)return;if(favorites.has(id)){favorites.delete(id);say(p.name+' removed from saved items.');}else{favorites.add(id);say(p.name+' saved.');}renderProducts(refocus?id:null);if(selected===id){$('detail-favorite').setAttribute('aria-pressed',String(favorites.has(id)));$('detail-favorite').textContent=favorites.has(id)?'Remove from saved':'Save for later';}}
function showDetails(id,trigger){const p=get(id);if(!p)return;selected=id;focusReturn=trigger;$('detail-category').textContent=p.category+' / '+p.color;$('detail-title').textContent=p.name;$('detail-img').src='assets/'+id+'.webp';$('detail-img').alt=p.name+' — licensed sample photograph';$('detail-price').textContent=cash(p.price);$('detail-desc').textContent=p.desc;$('detail-spec').replaceChildren(...[['Material',p.material],['Colour',p.color],['Size',p.size]].map(row=>{const line=document.createElement('div');const a=document.createElement('span'),b=document.createElement('strong');a.textContent=row[0];b.textContent=row[1];line.append(a,b);return line;}));$('detail-favorite').setAttribute('aria-pressed',String(favorites.has(id)));$('detail-favorite').textContent=favorites.has(id)?'Remove from saved':'Save for later';$('detail').showModal();$('detail').querySelector('.close').focus();}
function add(id){const p=get(id);if(!p)return;const n=bag.get(id)||0;bag.set(id,Math.min(99,n+1));$('confirmation').hidden=true;renderCart();say(p.name+' added to your bag.');}
function renderCart(action,id){
  const entries=[...bag].filter(([key,n])=>get(key)&&n>0), units=entries.reduce((sum,[,qty])=>sum+qty,0);
  const subtotal=entries.reduce((sum,[key,qty])=>sum+get(key).price*qty,0);
  $('cart-count').textContent=units;$('subtotal').textContent=cash(subtotal);$('delivery').textContent=cash(0);$('total').textContent=cash(subtotal);$('checkout').disabled=!units;
  $('cart-items').innerHTML=entries.length?entries.map(([key,qty])=>{const p=get(key);return '<article class="lineitem"><img src="assets/'+key+'.webp" alt="" width="80" height="80"><div><h3>'+p.name+'</h3><p>'+p.color+' / '+cash(p.price)+' each</p><div class="quantity"><button type="button" data-action="dec" data-item="'+key+'" aria-label="Decrease '+p.name+' quantity">−</button><span aria-label="Quantity '+qty+'">'+qty+'</span><button type="button" data-action="inc" data-item="'+key+'" aria-label="Increase '+p.name+' quantity"'+(qty===99?' disabled':'')+'>+</button></div><button type="button" class="remove" data-action="remove" data-item="'+key+'" aria-label="Remove '+p.name+'">Remove</button></div><strong>'+cash(p.price*qty)+'</strong></article>';}).join(''):'<p class="empty-state">Your bag is empty. Explore the collection to discover a new favourite.</p>';
  if(action){const button=$('cart-items').querySelector('[data-action="'+action+'"][data-item="'+id+'"]');(button&&!button.disabled?button:$('cart').querySelector('.close')).focus();}
}
$('filters').addEventListener('click',e=>{const button=e.target.closest('[data-filter]');if(!button)return;active=button.dataset.filter;renderFilters();$('filters').querySelector('[data-filter="'+active+'"]').focus();renderProducts();});
$('products').addEventListener('click',e=>{const button=e.target.closest('button');if(!button)return;const d=button.dataset;if(d.detail)showDetails(d.detail,button);if(d.favorite)updateFavorite(d.favorite,true);if(d.add)add(d.add);});
$('search').addEventListener('input',()=>renderProducts());$('sort').addEventListener('change',()=>renderProducts());$('clear').addEventListener('click',()=>{reset();$('filters').querySelector('button').focus();});$('find').addEventListener('click',()=>{$('collection').scrollIntoView();$('search').focus({preventScroll:true});});
$('saved').addEventListener('click',()=>{savedOnly=!savedOnly;active='All objects';$('search').value='';renderFilters();renderProducts();$('collection').scrollIntoView();});
$('shop-home').addEventListener('click',()=>{reset();active='Objects';renderFilters();renderProducts();$('collection').scrollIntoView();});
$('detail-add').addEventListener('click',()=>{if(selected){add(selected);$('detail').close();}});
$('detail-favorite').addEventListener('click',()=>{if(selected)updateFavorite(selected,false);});
$('detail').addEventListener('close',()=>{const p=selected;selected=null;const old=focusReturn;if(old&&document.contains(old))old.focus();else{const replacement=$('products').querySelector('[data-detail="'+p+'"]');(replacement||$('find')).focus();}focusReturn=null;});
$('open-cart').addEventListener('click',()=>{$('confirmation').hidden=true;renderCart();$('cart').showModal();$('cart').querySelector('.close').focus();});
$('cart').addEventListener('close',()=>$('open-cart').focus());
$('cart-items').addEventListener('click',e=>{const control=e.target.closest('[data-action]');if(!control)return;const {action,item}=control.dataset,n=bag.get(item);if(!n)return;if(action==='inc')bag.set(item,Math.min(99,n+1));if(action==='dec'){if(n===1)bag.delete(item);else bag.set(item,n-1);}if(action==='remove')bag.delete(item);$('confirmation').hidden=true;renderCart(action,item);});
$('checkout').addEventListener('click',()=>{if(!bag.size)return;const total=[...bag].reduce((sum,[key,qty])=>sum+get(key).price*qty,0);bag.clear();renderCart();$('confirmation').textContent='Demo checkout complete ('+cash(total)+'). No payment was taken, no order was placed and no data was submitted.';$('confirmation').hidden=false;$('cart').querySelector('.close').focus();});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.close).close()));
for(const d of [$('cart'),$('detail')])d.addEventListener('click',e=>{if(e.target!==d)return;const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close();});
renderFilters();renderProducts();renderCart();
