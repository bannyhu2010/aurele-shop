/* AURÈLE storefront. Static, no build step. Data: window.PRODUCTS (data.js). */
(function(){
'use strict';

/* ---------- Settings you will want to edit ---------- */
const CFG={
  brand:'AURÈLE',
  markup:3.2,                       // retail price = supplier price (CNY) x rate x markup
  rate:{fr:0.128, en:0.14, zh:1},   // CNY -> EUR / USD / CNY
  floor:{fr:9.9, en:10.9, zh:79},   // minimum retail price per item
  floorHair:{fr:3.9, en:4.5, zh:29},
  hero:[[51,0],[47,0],[53,0]],      // [product no, colour index] shown in the hero
  exclude:[6],                      // product numbers hidden from the shop (6: photo shows a third-party brand)
  tiles:{active:[47,0],lingerie:[41,0],shape:[42,0],lounge:[91,0],slippers:[18,0],hair:[7,0],hoodies:[1,0]},
  pageSize:24
};

/* ---------- Text ---------- */
const L={
fr:{
  announce:'Livraison offerte dès 120 € · Retours sous 30 jours',
  bag:'Sac', all:'Tout', collections:'Collections', shop:'La sélection',
  eyebrow:'Nouvelle collection', heroTitle:'L’élégance du quotidien', heroSub:'Maille, dentelle et lignes épurées. Des pièces choisies pour se porter du matin au soir.', cta:'Découvrir',
  search:'Rechercher', sortNew:'Nouveautés', sortAsc:'Prix croissant', sortDesc:'Prix décroissant',
  items:n=>n+(n>1?' articles':' article'), more:'Voir plus', from:'À partir de', colors:n=>n+(n>1?' coloris':' coloris'),
  colour:'Coloris', size:'Taille', add:'Ajouter au sac', pick:'Choisissez une taille', added:'Ajouté au sac',
  bagTitle:'Votre sac', empty:'Votre sac est vide.', sub:'Sous-total', checkout:'Commander', remove:'Retirer',
  dNote:'Taxes incluses. Frais de livraison calculés à l’étape suivante.',
  coTitle:'Finaliser la commande', coText:'Le paiement en ligne n’est pas encore connecté sur cette version de démonstration. Copiez le récapitulatif ci-dessous pour passer commande par message.', coCopy:'Copier le récapitulatif', copied:'Récapitulatif copié',
  ship:['Livraison soignée','Retours sous 30 jours','Paiement sécurisé'],
  shipTxt:['Chaque commande est emballée avec soin et expédiée sous 3 à 5 jours.','Un article ne vous convient pas ? Retournez-le sous 30 jours.','Cartes bancaires et portefeuilles numériques.'],
  foot:'Une sélection de pièces essentielles, pensées pour durer et se superposer.', tiny:'Version de démonstration. Photos et prix à valider avant mise en ligne.',
  pts:['Livraison en 3 à 5 jours ouvrés','Retours gratuits sous 30 jours'],
  cat:{active:'Sport & yoga',lingerie:'Lingerie',shape:'Sculptant',lounge:'Maison',slippers:'Chaussons & ballerines',hair:'Accessoires cheveux',hoodies:'Sweats'},
  catDesc:{active:'Des coupes techniques et un toucher doux pour bouger avec aisance.',lingerie:'Dentelle, satin et lignes sans couture, pour un confort discret.',shape:'Un maintien précis, une silhouette harmonieuse.',lounge:'Ensembles doux pour les matins lents et les soirées au calme.',slippers:'Fourrure douce et semelles confortables, de la maison à la ville.',hair:'De petits détails qui finissent une coiffure.',hoodies:'Capuches enveloppantes, poches généreuses, coupe décontractée.'}
},
en:{
  announce:'Complimentary shipping over $130 · 30-day returns',
  bag:'Bag', all:'All', collections:'Collections', shop:'The Selection',
  eyebrow:'New collection', heroTitle:'Everyday elegance', heroSub:'Knits, lace and clean lines. Pieces chosen to carry you from morning to night.', cta:'Discover',
  search:'Search', sortNew:'New in', sortAsc:'Price: low to high', sortDesc:'Price: high to low',
  items:n=>n+(n>1?' items':' item'), more:'Show more', from:'From', colors:n=>n+(n>1?' colours':' colour'),
  colour:'Colour', size:'Size', add:'Add to bag', pick:'Please choose a size', added:'Added to bag',
  bagTitle:'Your bag', empty:'Your bag is empty.', sub:'Subtotal', checkout:'Checkout', remove:'Remove',
  dNote:'Taxes included. Shipping calculated at the next step.',
  coTitle:'Complete your order', coText:'Online payment is not connected in this demo version yet. Copy the summary below to place your order by message.', coCopy:'Copy summary', copied:'Summary copied',
  ship:['Careful delivery','30-day returns','Secure payment'],
  shipTxt:['Every order is packed with care and ships within 3 to 5 days.','Not quite right? Send it back within 30 days.','Cards and digital wallets.'],
  foot:'A selection of essentials, made to last and made to layer.', tiny:'Demo version. Photos and prices to be confirmed before launch.',
  pts:['Delivery in 3 to 5 working days','Free returns within 30 days'],
  cat:{active:'Active & yoga',lingerie:'Lingerie',shape:'Shapewear',lounge:'Loungewear',slippers:'Slippers & flats',hair:'Hair accessories',hoodies:'Hoodies'},
  catDesc:{active:'Technical cuts and a soft hand, made to move.',lingerie:'Lace, satin and seamless lines for quiet comfort.',shape:'Precise support and a smooth line.',lounge:'Soft sets for slow mornings and quiet evenings.',slippers:'Soft fur and comfortable soles, from home to town.',hair:'Small details that finish a look.',hoodies:'Enveloping hoods, generous pockets, relaxed fit.'}
},
zh:{
  announce:'满 ¥900 免运费 · 30 天内可退换',
  bag:'购物袋', all:'全部', collections:'系列', shop:'精选',
  eyebrow:'新品系列', heroTitle:'日常的优雅', heroSub:'针织、蕾丝与简洁线条。从清晨到夜晚，都合适的精选单品。', cta:'立即探索',
  search:'搜索', sortNew:'最新上架', sortAsc:'价格从低到高', sortDesc:'价格从高到低',
  items:n=>n+' 件商品', more:'查看更多', from:'起', colors:n=>n+' 种颜色',
  colour:'颜色', size:'尺码', add:'加入购物袋', pick:'请选择尺码', added:'已加入购物袋',
  bagTitle:'购物袋', empty:'购物袋是空的。', sub:'小计', checkout:'去结算', remove:'移除',
  dNote:'价格含税，运费在下一步计算。',
  coTitle:'确认订单', coText:'这个演示版本还没有接入在线支付。请复制下面的订单摘要，通过消息下单。', coCopy:'复制订单摘要', copied:'已复制订单摘要',
  ship:['用心配送','30 天退换','安全支付'],
  shipTxt:['每份订单都仔细包装，3 到 5 天内发出。','不合适？30 天内可退回。','支持银行卡和电子钱包。'],
  foot:'精选的基础款，耐穿，好搭配。', tiny:'演示版本。照片和价格需在上线前确认。',
  pts:['3 到 5 个工作日送达','30 天内免费退货'],
  cat:{active:'运动与瑜伽',lingerie:'内衣',shape:'塑身',lounge:'家居服',slippers:'拖鞋与平底鞋',hair:'发饰',hoodies:'卫衣'},
  catDesc:{active:'专业剪裁，柔软触感，适合自在运动。',lingerie:'蕾丝、缎面与无缝线条，低调的舒适。',shape:'精准支撑，线条流畅。',lounge:'柔软的套装，适合慢悠悠的早晨和安静的夜晚。',slippers:'柔软毛绒和舒适鞋底，从家里到街上。',hair:'一个小细节，为造型收尾。',hoodies:'包裹感的帽子，大口袋，宽松版型。'}
}};

/* Colour names are Chinese in the source data. Translate common words, else number them. */
const CW=[['酒红',['Burgundy','Bordeaux']],['军绿',['Army green','Vert militaire']],['墨绿',['Forest green','Vert forêt']],['橄榄绿',['Olive','Olive']],['奶油',['Cream','Crème']],['奶白',['Milk white','Blanc lait']],['奶茶',['Milk tea','Thé au lait']],['奶灰',['Pale grey','Gris clair']],['肤色',['Nude','Nude']],['裸色',['Nude','Nude']],['粉底肤',['Nude pink','Rose nude']],['象牙白',['Ivory','Ivoire']],['杏色',['Apricot','Abricot']],['卡其',['Khaki','Kaki']],['咖啡',['Coffee','Café']],['可可',['Cocoa','Cacao']],['驼',['Camel','Camel']],['米白',['Off-white','Écru']],['米色',['Beige','Beige']],['米',['Beige','Beige']],['黑色',['Black','Noir']],['黑',['Black','Noir']],['白色',['White','Blanc']],['白',['White','Blanc']],['灰蓝',['Grey blue','Bleu gris']],['深灰',['Charcoal','Anthracite']],['浅灰',['Light grey','Gris clair']],['灰',['Grey','Gris']],['粉红',['Pink','Rose']],['粉',['Pink','Rose']],['玫红',['Rose red','Rose vif']],['红',['Red','Rouge']],['紫',['Purple','Violet']],['藏青',['Navy','Marine']],['深蓝',['Navy','Marine']],['浅蓝',['Light blue','Bleu clair']],['天蓝',['Sky blue','Bleu ciel']],['湖蓝',['Lake blue','Bleu lac']],['蓝',['Blue','Bleu']],['绿',['Green','Vert']],['黄',['Yellow','Jaune']],['橙',['Orange','Orange']],['棕',['Brown','Marron']],['豹纹',['Leopard','Léopard']],['花朵',['Flower','Fleur']],['波点',['Polka dot','Pois']],['混色',['Mixed','Mixte']],['混装',['Assorted','Assorti']],['新',['(new)','(nouveau)']],['深',['Dark ','Foncé ']],['浅',['Light ','Clair ']],['色',['','']]];
const CWS=CW.slice().sort((a,b)=>b[0].length-a[0].length);
function colourLabel(zh,i,lang){
  if(lang==='zh')return zh;
  const k=lang==='en'?0:1;const out=[];
  for(let p=0;p<zh.length;){
    const hit=CWS.find(e=>zh.startsWith(e[0],p));
    if(hit){const w=hit[1][k].trim();if(w&&out[out.length-1]!==w)out.push(w);p+=hit[0].length}else p++;
  }
  if(!out.length)return (lang==='en'?'Colour ':'Coloris ')+(i+1);
  if(lang==='fr'&&/^(Foncé|Clair)$/.test(out[0])&&out.length>1)out.push(out.shift().toLowerCase());
  return out.join(' ').replace(/(^|\s)([a-zà-ÿ])/g,(m,a,c)=>a+c.toUpperCase());
}
const LABS={};
function LAB(p,i){
  const key=lang+p.n;
  if(!LABS[key]){
    const seen={};LABS[key]=p.colors.map((c,j)=>{
      let l=colourLabel(c[0],j,lang);seen[l]=(seen[l]||0)+1;return seen[l]>1?l+' '+seen[l]:l});
  }
  return LABS[key][i];
}

/* ---------- State ---------- */
const P=window.PRODUCTS.filter(p=>!CFG.exclude.includes(p.n)), byN={};P.forEach(p=>byN[p.n]=p);
const $=id=>document.getElementById(id);
let lang=localStorage.getItem('lang')||'fr';
if(!L[lang])lang='fr';
let cat='all',sort='new',q='',shown=CFG.pageSize,cart=[];
try{cart=JSON.parse(localStorage.getItem('cart')||'[]').filter(i=>byN[i.n])}catch(e){}
let cur=null,selC=0,selS=null,qty=1;

/* ---------- Helpers ---------- */
const T=()=>L[lang];
const nm=p=>p[lang];
function retail(p){
  const r=CFG.rate[lang];let v=p.cost*r*CFG.markup;
  const f=(p.cat==='hair'?CFG.floorHair:CFG.floor)[lang];if(v<f)v=f;
  return lang==='zh'?Math.ceil(v/10)*10-1:Math.ceil(v)-0.1;
}
function money(v){
  if(lang==='zh')return '¥'+Math.round(v);
  if(lang==='en')return '$'+v.toFixed(2);
  return v.toFixed(2).replace('.',',')+' €';
}
function img(p,ci){
  if(p.main)return 'img/'+p.n+'/m.jpg';
  const c=p.colors[ci];
  if(c&&c[1])return 'img/'+p.n+'/'+ci+'.jpg';
  const k=p.colors.findIndex(x=>x[1]);return 'img/'+p.n+'/'+(k<0?0:k)+'.jpg';
}
function second(p){const k=p.colors.findIndex((x,i)=>i>0&&x[1]);return k<0?null:img(p,k)}
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const saveCart=()=>localStorage.setItem('cart',JSON.stringify(cart));

/* ---------- Static text ---------- */
function applyText(){
  const t=T();document.documentElement.lang=lang==='zh'?'zh-CN':lang;
  document.title=CFG.brand+' · '+t.heroTitle;
  $('announce').textContent=t.announce;
  $('bagLabel').textContent=t.bag;
  $('heroEyebrow').textContent=t.eyebrow;$('heroTitle').textContent=t.heroTitle;$('heroSub').textContent=t.heroSub;$('heroCta').textContent=t.cta;
  $('colTitle').textContent=t.collections;$('shopTitle').textContent=t.shop;
  $('q').placeholder=t.search;
  $('sort').innerHTML=[['new',t.sortNew],['asc',t.sortAsc],['desc',t.sortDesc]].map(([v,s])=>`<option value="${v}"${v===sort?' selected':''}>${s}</option>`).join('');
  $('moreBtn').textContent=t.more;
  $('navLeft').innerHTML=['active','lingerie','lounge','slippers'].map(c=>`<a href="#shop" data-cat="${c}">${t.cat[c]}</a>`).join('');
  $('colGrid').innerHTML=['active','lingerie','lounge','shape'].map(c=>{const [n,i]=CFG.tiles[c];const p=byN[n];
    return `<a class="col" href="#shop" data-cat="${c}"><img src="${img(p,i)}" alt="${esc(t.cat[c])}" loading="lazy"><span>${t.cat[c]}<small>${t.catDesc[c].split(/[,.，。]/)[0]}</small></span></a>`}).join('');
  $('promise').innerHTML=t.ship.map((h,i)=>`<div><h4>${h}</h4><p>${t.shipTxt[i]}</p></div>`).join('');
  $('footNote').textContent=t.foot;$('footTiny').textContent=t.tiny;
  $('dTitle').textContent=t.bagTitle;$('dSubLabel').textContent=t.sub;$('checkoutBtn').textContent=t.checkout;$('dNote').textContent=t.dNote;
  $('coTitle').textContent=t.coTitle;$('coText').textContent=t.coText;$('coCopy').textContent=t.coCopy;
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
  $('addBtn').textContent=t.add;
}
function chips(){
  const t=T(),cs=['all','active','lingerie','shape','lounge','slippers','hair','hoodies'];
  $('chips').innerHTML=cs.map(c=>`<button class="chip${c===cat?' on':''}" data-cat="${c}">${c==='all'?t.all:t.cat[c]}</button>`).join('');
}

/* ---------- Grid ---------- */
let io;
function list(){
  let a=P.filter(p=>(cat==='all'||p.cat===cat));
  if(q){const s=q.toLowerCase();a=a.filter(p=>(p.zh+' '+p.en+' '+p.fr).toLowerCase().includes(s))}
  if(sort==='asc')a=a.slice().sort((x,y)=>x.cost-y.cost);
  if(sort==='desc')a=a.slice().sort((x,y)=>y.cost-x.cost);
  return a;
}
function grid(){
  const t=T(),a=list();
  $('count').textContent=t.items(a.length);
  $('grid').innerHTML=a.slice(0,shown).map(p=>{
    const s=second(p);
    return `<article class="card" data-n="${p.n}" tabindex="0"><div class="ph"><img src="${img(p,0)}" alt="${esc(nm(p))}" loading="lazy">${s?`<img class="b" src="${s}" alt="" loading="lazy">`:''}${p.colors.length>1?`<span class="tag">${t.colors(p.colors.length)}</span>`:''}</div><h3>${esc(nm(p))}</h3><div class="meta"><span>${t.cat[p.cat]}</span><b>${money(retail(p))}</b></div></article>`}).join('');
  $('moreBtn').parentNode.hidden=a.length<=shown;
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.card').forEach(c=>io.observe(c));
}

/* ---------- Hero ---------- */
let heroTimer;
function hero(){
  const v=$('heroVisual');v.innerHTML=CFG.hero.map(([n,i])=>`<img src="${img(byN[n],i)}" alt="">`).join('');
  const im=v.querySelectorAll('img');let k=0;im[0].classList.add('on');
  clearInterval(heroTimer);
  if(im.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)heroTimer=setInterval(()=>{im[k].classList.remove('on');k=(k+1)%im.length;im[k].classList.add('on')},6000);
}

/* ---------- Product dialog ---------- */
function openP(n,push){
  const p=byN[n];if(!p)return;cur=p;selC=0;selS=p.sizes.length===1?p.sizes[0]:null;qty=1;
  renderP();$('pOverlay').hidden=false;document.body.style.overflow='hidden';
  if(push!==false)history.replaceState(null,'','#p='+n);
}
function renderP(){
  const t=T(),p=cur;if(!p)return;
  $('pCat').textContent=t.cat[p.cat];$('pName').textContent=nm(p);
  $('pPrice').textContent=money(retail(p));$('pDesc').textContent=t.catDesc[p.cat];
  $('pImg').src=img(p,selC);$('pImg').alt=nm(p);
  const ks=p.colors.map((c,i)=>i).filter(i=>p.colors[i][1]).slice(0,5);
  $('pThumbs').innerHTML=p.colors.length>1?ks.map(i=>`<img src="${img(p,i)}" data-ci="${i}" class="${i===selC?'on':''}" alt="">`).join(''):'';
  $('pColLabel').textContent=t.colour;
  $('pColName').textContent=p.colors.length?LAB(p,selC):'';
  $('pSwatches').innerHTML=p.colors.length>1?p.colors.map((c,i)=>{
    const lab=LAB(p,i);
    return c[1]?`<button class="sw${i===selC?' on':''}" data-ci="${i}" title="${esc(lab)}" aria-label="${esc(lab)}"><img src="img/${p.n}/${i}.jpg" alt="" loading="lazy"></button>`
      :`<button class="sw txt${i===selC?' on':''}" data-ci="${i}">${esc(lab)}</button>`}).join(''):'';
  $('pSizeBox').hidden=!p.sizes.length;
  $('pSizeLabel').textContent=t.size;$('pSizeName').textContent=selS||'';
  $('pSizes').innerHTML=p.sizes.map(s=>`<button class="sz${s===selS?' on':''}" data-s="${esc(s)}">${esc(s)}</button>`).join('');
  $('qVal').textContent=qty;$('addBtn').textContent=t.add;
  $('pPoints').innerHTML=t.pts.map(x=>`<li>${x}</li>`).join('');
}
function closeP(){$('pOverlay').hidden=true;document.body.style.overflow='';cur=null;if(location.hash.startsWith('#p='))history.replaceState(null,'',location.pathname)}
function addToCart(){
  const p=cur;if(!p)return;
  if(p.sizes.length&&!selS){document.querySelectorAll('#pSizes .sz').forEach(b=>b.classList.add('need'));toast(T().pick);return}
  const f=cart.find(i=>i.n===p.n&&i.c===selC&&i.s===(selS||''));
  if(f)f.q+=qty;else cart.push({n:p.n,c:selC,s:selS||'',q:qty});
  saveCart();bag();toast(T().added);closeP();openDrawer();
}

/* ---------- Bag ---------- */
function total(){return cart.reduce((a,i)=>a+retail(byN[i.n])*i.q,0)}
function bag(){
  $('bagCount').textContent=cart.reduce((a,i)=>a+i.q,0);
  const t=T();
  $('dBody').innerHTML=cart.length?cart.map((i,k)=>{const p=byN[i.n];
    return `<div class="line"><img src="${img(p,i.c)}" alt=""><div><h4>${esc(nm(p))}</h4><div class="sub">${esc(p.colors.length?LAB(p,i.c):'')}${i.s?' · '+esc(i.s):''}</div><span class="q"><button data-k="${k}" data-d="-1">−</button><span>${i.q}</span><button data-k="${k}" data-d="1">+</button></span><button class="rm" data-k="${k}" data-d="x">${t.remove}</button></div><div class="pr">${money(retail(p)*i.q)}</div></div>`}).join('')
    :`<p class="empty">${t.empty}</p>`;
  $('dSub').textContent=money(total());
  $('checkoutBtn').disabled=!cart.length;$('checkoutBtn').style.opacity=cart.length?1:.4;
}
function openDrawer(){bag();$('drawer').hidden=false;document.body.style.overflow='hidden'}
function closeDrawer(){$('drawer').hidden=true;document.body.style.overflow=''}
function summary(){
  const lines=cart.map(i=>{const p=byN[i.n];return `${i.q} × ${nm(p)} (#${p.n}) — ${p.colors.length?LAB(p,i.c):''}${i.s?' / '+i.s:''} — ${money(retail(p)*i.q)}`});
  return lines.join('\n')+'\n\n'+T().sub+': '+money(total());
}

/* ---------- Events ---------- */
document.addEventListener('click',e=>{
  const lb=e.target.closest('.lang button');
  if(lb){lang=lb.dataset.lang;localStorage.setItem('lang',lang);applyText();chips();hero();grid();bag();if(cur)renderP();return}
  const ct=e.target.closest('[data-cat]');
  if(ct){cat=ct.dataset.cat;shown=CFG.pageSize;chips();grid();return}
  const card=e.target.closest('.card');if(card){openP(+card.dataset.n);return}
  const sw=e.target.closest('#pSwatches .sw, #pThumbs img');if(sw){selC=+sw.dataset.ci;renderP();return}
  const sz=e.target.closest('#pSizes .sz');if(sz){selS=sz.dataset.s;renderP();return}
  const dk=e.target.closest('#dBody button[data-k]');
  if(dk){const k=+dk.dataset.k,d=dk.dataset.d;if(d==='x')cart.splice(k,1);else{cart[k].q+=+d;if(cart[k].q<1)cart.splice(k,1)}saveCart();bag();return}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!$('coOverlay').hidden)$('coOverlay').hidden=true;else if(!$('drawer').hidden)closeDrawer();else if(!$('pOverlay').hidden)closeP()}
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('card')){e.preventDefault();openP(+e.target.dataset.n)}
});
$('pClose').onclick=closeP;$('pOverlay').addEventListener('click',e=>{if(e.target===$('pOverlay'))closeP()});
$('qMinus').onclick=()=>{qty=Math.max(1,qty-1);$('qVal').textContent=qty};
$('qPlus').onclick=()=>{qty=Math.min(20,qty+1);$('qVal').textContent=qty};
$('addBtn').onclick=addToCart;
$('bagBtn').onclick=openDrawer;$('dClose').onclick=closeDrawer;$('drawerBg').onclick=closeDrawer;
$('checkoutBtn').onclick=()=>{if(!cart.length)return;$('coSummary').textContent=summary();$('coOverlay').hidden=false};
$('coClose').onclick=()=>$('coOverlay').hidden=true;
$('coOverlay').addEventListener('click',e=>{if(e.target===$('coOverlay'))$('coOverlay').hidden=true});
$('coCopy').onclick=()=>{const s=$('coSummary').textContent;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast(T().copied)).catch(()=>{const r=document.createRange();r.selectNodeContents($('coSummary'));const x=getSelection();x.removeAllRanges();x.addRange(r)})};
$('q').addEventListener('input',e=>{q=e.target.value.trim();shown=CFG.pageSize;grid()});
$('sort').addEventListener('change',e=>{sort=e.target.value;grid()});
$('moreBtn').onclick=()=>{shown+=CFG.pageSize;grid()};
$('brand').textContent=CFG.brand;

/* ---------- Init ---------- */
applyText();chips();hero();grid();bag();
const m=location.hash.match(/^#p=(\d+)/);if(m)openP(+m[1],false);
})();
