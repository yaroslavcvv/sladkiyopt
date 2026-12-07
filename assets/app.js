(function(){
const $=id=>document.getElementById(id);
const WA='79062377741',VB='https://viber.click/79062377741';
const waURL=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const P=[{"id":"p00","n":"«Happy new collection»","k":"Подарочный набор-цилиндр","pk":"200 г","u":"pc","p":300,"im":"img/p/00.jpg"},{"id":"p01","n":"«Ура, пятница!»","k":"Конфеты глазированные","pk":"","u":"kg","p":715,"im":"img/p/01.jpg"},{"id":"p02","n":"«Слаще поцелуя»","k":"Конфеты глазированные","pk":"","u":"kg","p":800,"im":"img/p/02.jpg"},{"id":"p03","n":"«Всегда с тобой»","k":"Конфеты глазированные","pk":"","u":"kg","p":640,"im":"img/p/03.jpg"},{"id":"p04","n":"«Женский протест»","k":"Конфеты глазированные","pk":"","u":"kg","p":640,"im":"img/p/04.jpg"},{"id":"p05","n":"«Кара-Кум»","k":"Конфеты","pk":"","u":"kg","p":750,"im":"img/p/05.jpg"},{"id":"p06","n":"Трюфель Ассорти Новый год","k":"Шоколадные конфеты","pk":"160 г","u":"pc","p":360,"im":"img/p/06.jpg"},{"id":"p07","n":"«Страдивари» с фундуком","k":"Набор-скрипка с музыкой","pk":"140 г","u":"pc","p":650,"im":"img/p/07.jpg"},{"id":"p08","n":"«Адель»","k":"Конфеты в коробке","pk":"150 г","u":"pc","p":170,"im":"img/p/08.jpg"},{"id":"p09","n":"Подарок Цейлона «Праздничная корзинка»","k":"Чай, новогодняя коллекция","pk":"","u":"pc","p":350,"im":"img/p/09.jpg"},{"id":"p10","n":"«Красный мак»","k":"Конфеты шоколадные","pk":"","u":"kg","p":700,"im":"img/p/10.jpg"},{"id":"p11","n":"«Мишка косолапый»","k":"Конфеты шоколадные","pk":"","u":"kg","p":750,"im":"img/p/11.jpg"},{"id":"p12","n":"«Буревестник»","k":"Конфеты шоколадные","pk":"","u":"kg","p":400,"im":"img/p/12.jpg"},{"id":"p13","n":"«Морские»","k":"Конфеты шоколадные","pk":"","u":"kg","p":450,"im":"img/p/13.jpg"},{"id":"p14","n":"«Маска»","k":"Конфеты шоколадные","pk":"","u":"kg","p":430,"im":"img/p/14.jpg"},{"id":"p15","n":"«Вдохновение»","k":"Подарочный набор конфет","pk":"215 г","u":"pc","p":435,"im":"img/p/15.jpg"},{"id":"p16","n":"«Маска»","k":"Подарочный набор конфет","pk":"","u":"pc","p":370,"im":"img/p/16.jpg"},{"id":"p17","n":"«Сильвупле» Атаг","k":"Подарочный набор конфет","pk":"200 г","u":"pc","p":260,"im":"img/p/17.jpg"},{"id":"p18","n":"«Навстречу чудесам»","k":"Конфеты глазированные","pk":"","u":"","p":880,"im":"img/p/18.jpg"},{"id":"p19","n":"«Может чайку»","k":"Конфеты глазированные","pk":"","u":"kg","p":800,"im":"img/p/19.jpg"},{"id":"p20","n":"«Папа Коля»","k":"Конфеты глазированные","pk":"","u":"kg","p":945,"im":"img/p/20.jpg"},{"id":"p21","n":"«Мама Женя»","k":"Конфеты глазированные","pk":"","u":"kg","p":725,"im":"img/p/21.jpg"},{"id":"p22","n":"«Кочегар Петя»","k":"Конфеты глазированные","pk":"","u":"kg","p":600,"im":"img/p/22.jpg"},{"id":"p23","n":"«Жолнер»","k":"Конфеты","pk":"","u":"kg","p":580,"im":"img/p/23.jpg"},{"id":"p24","n":"«С Новым годом и с Рождеством!»","k":"Набор в форме большой конфеты","pk":"200 г","u":"pc","p":360,"im":"img/p/24.jpg"},{"id":"p25","n":"«Merry Christmas»","k":"Подарочный набор-туба","pk":"200 г","u":"pc","p":215,"im":"img/p/25.jpg"},{"id":"p26","n":"«Пенал чудес»","k":"Конфеты в упаковке-карандаше","pk":"100 г","u":"pc","p":170,"im":"img/p/26.jpg"},{"id":"p27","n":"«Птица дивная»","k":"Конфеты глазированные","pk":"","u":"kg","p":665,"im":"img/p/27.jpg"},{"id":"p28","n":"«Отломи»","k":"Конфеты вафельные","pk":"","u":"kg","p":525,"im":"img/p/28.jpg"},{"id":"p29","n":"«Адель»","k":"Конфеты вафельные","pk":"","u":"kg","p":770,"im":"img/p/29.jpg"},{"id":"p30","n":"«Ломтишка» глазированный","k":"Десерт","pk":"","u":"","p":635,"im":"img/p/30.jpg"},{"id":"p31","n":"«Орешка» со вкусом шоколада","k":"Конфеты глазированные","pk":"","u":"kg","p":570,"im":"img/p/31.jpg"},{"id":"p32","n":"«Суфаэль» со вкусом ванили","k":"Десерт","pk":"","u":"kg","p":625,"im":"img/p/32.jpg"},{"id":"p33","n":"«Рулада» сливки","k":"Десерт","pk":"","u":"kg","p":625,"im":"img/p/33.jpg"},{"id":"p34","n":"«Рулада» фундук","k":"Десерт","pk":"","u":"kg","p":625,"im":"img/p/34.jpg"},{"id":"p35","n":"«Добрянка» фундук","k":"Десерт","pk":"","u":"kg","p":610,"im":"img/p/35.jpg"},{"id":"p36","n":"«Мужской закон»","k":"Конфеты глазированные","pk":"","u":"kg","p":850,"im":"img/p/36.jpg"},{"id":"p37","n":"Драже «Угости друзей»","k":"Кукурузные шарики в глазури","pk":"","u":"kg","p":825,"im":"img/p/37.jpg"},{"id":"p38","n":"Драже «С Новым годом и Рождеством!»","k":"Подарочная упаковка-сапог","pk":"150 г","u":"pc","p":430,"im":"img/p/38.jpg"},{"id":"p39","n":"Hilltop «Сюрприз»","k":"Набор чая, микс","pk":"9 пак.","u":"pc","p":130,"im":"img/p/39.jpg"},{"id":"p40","n":"Hilltop «Подарок со вкусом»","k":"Набор чая, микс","pk":"45 пак.","u":"pc","p":405,"im":"img/p/40.jpg"},{"id":"p41","n":"Hilltop «Ёлочка»","k":"Набор чая, микс","pk":"12 пак.","u":"pc","p":220,"im":"img/p/41.jpg"},{"id":"p42","n":"Hilltop «Магия вкусов» Морозное утро","k":"Набор чая","pk":"24 пак.","u":"pc","p":260,"im":"img/p/42.jpg"},{"id":"p43","n":"Snowgirls","k":"Коллекция чёрного чая","pk":"100 пак.","u":"pc","p":325,"im":"img/p/43.jpg"}];const byId={};P.forEach(x=>byId[x.id]=x);
const NB=' ';
const grp=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
const money=v=>grp(v)+NB+'₽';
const plain=s=>s.replace(/ /g,' ');
const num=q=>String(q).replace('.',',');
const qtyTxt=(x,q)=>x.u==='kg'?num(q)+NB+'кг':x.u==='pc'?q+NB+'шт.':'×'+NB+q;
const unitTxt=x=>x.u==='kg'?' / кг':x.u==='pc'?' / шт.':'';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

const toTop=()=>{if(!location.hash)window.scrollTo(0,0)};
addEventListener('load',toTop);
addEventListener('pageshow',e=>{if(e.persisted){if($('pl'))location.reload();else toTop()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href,location.href);if(u.origin===location.origin&&!a.target)sessionStorage.setItem('so-in','1')}catch(_){}});

function copyNow(t){let ok=false;try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);ok=document.execCommand('copy');ta.remove()}catch(_){}
 try{navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})}catch(_){}return ok}

/* toast */
const tst=$('toast');let tT=0;
function toast(t){if(!tst)return;tst.textContent=t;tst.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>tst.classList.remove('on'),1800)}

/* menu */
const menu=$('menu');let mLast=null;
function openMenu(){mLast=document.activeElement;menu.classList.add('on');document.body.style.overflow='hidden';$('menuX').focus()}
function closeMenu(){if(!menu.classList.contains('on'))return;menu.classList.remove('on');document.body.style.overflow='';mLast&&mLast.focus()}
$('burger').onclick=openMenu;$('menuX').onclick=closeMenu;menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

/* open / closed — Kaliningrad UTC+2: Mon–Fri 8–16, Sat 9–14, Sun off; 31 Dec — special hours */
const HR=d=>d>=1&&d<=5?[480,960]:d===6?[540,840]:null;
const kDate=()=>new Date(Date.now()+2*36e5);
const kNow=()=>{const k=kDate();return{d:k.getUTCDay(),m:k.getUTCHours()*60+k.getUTCMinutes(),mo:k.getUTCMonth(),dt:k.getUTCDate()}};
(function(){const els=document.querySelectorAll('[data-oc]');
 const f=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
 const WD=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
 function upd(){const{d,m,mo,dt}=kNow(),h=HR(d);let on=!!h&&m>=h[0]&&m<h[1],t;
  if(mo===11&&dt===31){on=false;t='Сегодня особый режим — уточните по телефону'}
  else if(on)t='Открыто до '+f(h[1]);
  else if(h&&m<h[0])t='Откроемся сегодня в '+f(h[0]);
  else{let n=(d+1)%7,i=1;while(!HR(n)){n=(n+1)%7;i++}t='Откроемся '+(i===1?'завтра':WD[n])+' в '+f(HR(n)[0])}
  els.forEach(e=>{e.hidden=false;e.classList.toggle('on',on);e.textContent=t});
  const hr=$('hrs');if(hr)[...hr.children].forEach(x=>x.classList.toggle('td',+x.dataset.d===d))}
 upd();setInterval(upd,60000)})();

/* days: next N days in Kaliningrad, Sundays off, today off when it is late */
const WDs=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],WDl=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'],MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
function nextDays(n){const k=kDate(),out=[];for(let i=0;i<n;i++){const d=new Date(Date.UTC(k.getUTCFullYear(),k.getUTCMonth(),k.getUTCDate()+i));out.push({i,d:d.getUTCDate(),m:d.getUTCMonth(),w:d.getUTCDay()})}return out}
const late=()=>{const{d,m}=kNow(),h=HR(d);return !h||m>=h[1]-60};
const dayOff=x=>x.w===0||(x.i===0&&late());
const fmtD=x=>`${x.d} ${MN[x.m]}, ${WDl[x.w]}`;
document.querySelectorAll('select.dsel').forEach(s=>{nextDays(45).forEach(x=>{if(dayOff(x))return;const o=document.createElement('option');o.value=fmtD(x);o.textContent=(x.i===0?'Сегодня, ':x.i===1?'Завтра, ':'')+fmtD(x)+(x.m===11&&x.d===31?' (особый режим)':'');s.appendChild(o)})});

/* maps: loaded only on click */
(function(){const mp=$('map');if(!mp)return;
 $('mapBtn').onclick=()=>{mp.innerHTML='<iframe src="https://yandex.ru/map-widget/v1/?oid=1676086290&ol=biz&z=17" title="Сладкий Опт, Московский проспект, 187, корп. 2 — Яндекс Карты" loading="lazy" allowfullscreen></iframe>'}})();

/* phone mask */
document.querySelectorAll('input[type=tel]').forEach(i=>i.addEventListener('input',e=>{let v=e.target.value.replace(/\D/g,'');if(!v){e.target.value='';return}if(v.startsWith('8'))v='7'+v.slice(1);if(!v.startsWith('7'))v='7'+v;v=v.slice(0,11);const p=v.slice(1);let o='+7';if(p.length)o+=' ('+p.slice(0,3);if(p.length>=3)o+=') '+p.slice(3,6);if(p.length>=6)o+='-'+p.slice(6,8);if(p.length>=8)o+='-'+p.slice(8,10);e.target.value=o}));
const digits=v=>v.replace(/\D/g,'');

/* modal helpers */
let mStack=[];
function openOv(ov,focusEl){mStack.push({ov,last:document.activeElement});ov.hidden=false;document.body.style.overflow='hidden';setTimeout(()=>(focusEl||ov.querySelector('.x')).focus(),30)}
function closeOv(ov){if(!ov||ov.hidden)return;ov.hidden=true;const i=mStack.findIndex(s=>s.ov===ov);const s=i>=0?mStack.splice(i,1)[0]:null;if(!mStack.length)document.body.style.overflow='';s&&s.last&&document.contains(s.last)&&s.last.focus()}
document.querySelectorAll('.ov').forEach(ov=>{ov.addEventListener('click',e=>{if(e.target===ov)closeOv(ov)});const x=ov.querySelector('.x');if(x)x.onclick=()=>closeOv(ov)});
document.addEventListener('keydown',e=>{const top=mStack.length?mStack[mStack.length-1].ov:null;
 if(e.key==='Escape'){if(top)closeOv(top);closeMenu()}
 if(e.key==='Tab'&&top){const f=[...top.querySelectorAll('button,input,textarea,select,a')].filter(x=>x.offsetParent&&!x.disabled);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
const topClose=()=>{closeMenu();if(mStack.length)closeOv(mStack[mStack.length-1].ov)};

/* ---------- shopping list ---------- */
const KEY='so-list';let cart={};
try{cart=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(_){cart={}}
Object.keys(cart).forEach(k=>{if(!byId[k]||!(cart[k]>0))delete cart[k]});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(_){}};
const stepOf=x=>x.u==='kg'?.5:1;
const total=()=>Object.keys(cart).reduce((s,k)=>s+byId[k].p*cart[k],0);
const count=()=>Object.keys(cart).length;
const BTN='<button type="button" class="btn btn-p btn-s" data-plus>В список</button>';
function paint(el){const id=el.dataset.add,q=cart[id],st=el.querySelector('.stp');
 if(q){if(st)st.querySelector('span').textContent=qtyTxt(byId[id],q);
  else el.innerHTML=`<div class="stp"><button type="button" data-dec aria-label="Меньше">−</button><span aria-live="polite">${qtyTxt(byId[id],q)}</span><button type="button" data-inc aria-label="Больше">+</button></div>`}
 else if(!el.querySelector('[data-plus]'))el.innerHTML=BTN}
function sync(){document.querySelectorAll('[data-add]').forEach(paint);
 const n=count();document.querySelectorAll('[data-cn]').forEach(e=>{e.textContent=n;e.classList.toggle('z',!n)});
 document.querySelectorAll('[data-ct]').forEach(e=>e.textContent=money(total()));
 const cb=$('cbar');if(cb)cb.hidden=!n;
 if(cv&&!cv.hidden)listRows()}
function setQ(id,q){q=Math.round(q*2)/2;if(q<=0)delete cart[id];else cart[id]=q;save();sync()}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]');
 if(a){const id=a.dataset.add,x=byId[id];if(!x)return;
  if(e.target.closest('[data-plus]')){setQ(id,1);toast(plain(x.n)+' — в списке');const b=a.querySelector('[data-inc]');b&&b.focus()}
  else if(e.target.closest('[data-inc]'))setQ(id,(cart[id]||0)+stepOf(x));
  else if(e.target.closest('[data-dec]')){setQ(id,(cart[id]||0)-stepOf(x));if(!cart[id]&&a.closest('#clist'))$('clist').focus()}
  return}
 const c=e.target.closest('[data-cart]');if(c){e.preventDefault();topClose();openCart()}});

const cv=$('cv');let cstep=0,cday='';
function listRows(){const ks=Object.keys(cart),cl=$('clist');
 if(!ks.length){cl.innerHTML='<div class="cempty"><b>Список пока пуст</b>Добавьте конфеты и наборы из <a href="catalog.html">каталога</a> или просто напишите ниже, что нужно.</div>'}
 else{const have=new Set([...cl.querySelectorAll('.cr')].map(r=>r.dataset.r));
  if(ks.length!==have.size||ks.some(k=>!have.has(k)))cl.innerHTML=ks.map(k=>{const x=byId[k];return`<div class="cr" data-r="${k}"><img src="${x.im}" alt=""><div><b>${x.n}</b><small>${money(x.p)}${unitTxt(x)}${x.pk?' · '+x.pk:''}</small><small class="ls" data-ls="${k}"></small></div><div data-add="${k}"></div></div>`}).join('');
  cl.querySelectorAll('[data-add]').forEach(paint);
  cl.querySelectorAll('[data-ls]').forEach(s=>{const k=s.dataset.ls;s.textContent=(byId[k].u?qtyTxt(byId[k],cart[k]):cart[k]+NB+'×'+NB+money(byId[k].p))+' = '+money(byId[k].p*cart[k])})}
 $('ctot').textContent=money(total())}
function msg(){const ks=Object.keys(cart),more=$('cmore').value.trim(),get=cv.querySelector('input[name=get]:checked').value,adr=$('cadr').value.trim();
 const lines=ks.map((k,i)=>{const x=byId[k],q=cart[k];return `${i+1}. ${plain(x.n)}${x.k?' ('+x.k.toLowerCase()+')':''}${x.pk?', '+x.pk:''} — ${x.u?plain(qtyTxt(x,q))+' × '+x.p+' ₽':q+' × '+x.p+' ₽'} = ${plain(money(x.p*q))}`});
 return ['Здравствуйте! Хочу сделать заказ в «Сладком Опте».',...lines,more?'Ещё нужно: '+more:'',ks.length?'Сумма по ценам с сайта: ≈ '+plain(money(total())):'',
  get==='d'?'Получение: доставка'+(adr?', адрес: '+adr:'')+(cday?', к '+cday:''):'Заберу сам(а): '+cday,
  'Имя: '+$('cnm').value.trim(),'Телефон: '+$('ctl').value.trim(),'Подскажите, пожалуйста, всё ли есть в наличии?'].filter(Boolean).join('\n')}
if(cv){
 const days=nextDays(14);
 $('cdays').innerHTML=days.map(x=>`<button type="button" class="day" data-v="${fmtD(x)}" ${dayOff(x)?`disabled aria-label="${x.d} ${MN[x.m]} — ${x.w===0?'выходной':'уже поздно'}"`:`aria-label="${fmtD(x)}"`}><small>${x.i===0?'Сег':x.i===1?'Зав':WDs[x.w]}</small><b>${x.d}</b></button>`).join('');
 $('cdays').onclick=e=>{const b=e.target.closest('.day');if(!b||b.disabled)return;cday=b.dataset.v;[...$('cdays').children].forEach(x=>x.classList.toggle('on',x===b));$('cmon').textContent=cday+(cday.startsWith('31 декабря')?' · в этот день особый режим — уточните в чате':'');$('cerr').textContent=''};
 cv.querySelectorAll('input[name=get]').forEach(r=>r.addEventListener('change',()=>{$('cadrw').hidden=r.value!=='d'||!r.checked}));
 function go(n){cstep=n;cv.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',+p.dataset.p===n));[...$('cprog').children].forEach((x,i)=>x.classList.toggle('on',i<=n));
  $('cback').style.display=n===1?'':'none';$('cnext').textContent=n===0?'Дальше: когда заберёте':'Готово';$('cerr').textContent='';$('cvB').scrollTop=0;$('cvF').style.display=n===2?'none':''}
 $('cnext').onclick=()=>{
  if(cstep===0){if(!count()&&!$('cmore').value.trim())return $('cerr').textContent='Добавьте товары из каталога или напишите, что нужно';return go(1)}
  const get=cv.querySelector('input[name=get]:checked').value;
  if(get==='p'&&!cday)return $('cerr').textContent='Выберите день, когда заберёте заказ';
  const nm=$('cnm').value.trim(),tl=digits($('ctl').value);
  if(nm.length<2)return $('cerr').textContent='Укажите имя';
  if(tl.length<11)return $('cerr').textContent='Укажите телефон полностью';
  if(!$('ccs').checked)return $('cerr').textContent='Нужно согласие на обработку данных';
  const ks=Object.keys(cart);
  $('csum').innerHTML=`<div><span>Позиций в списке</span><b>${ks.length||'—'}</b></div>${ks.length?`<div><span>Сумма по ценам сайта</span><b>≈ ${money(total())}</b></div>`:''}<div><span>Получение</span><b>${get==='d'?'Доставка':'Самовывоз'}${cday?', '+esc(cday):''}</b></div><div><span>Имя</span><b>${esc(nm)}</b></div>`;
  $('cwa').href=waURL(msg());$('ccopied').textContent='';go(2)};
 $('cback').onclick=()=>go(0);
 $('cvb').addEventListener('click',()=>{const ok=copyNow(msg());$('ccopied').textContent=ok?'Текст заказа скопирован — вставьте его в чат Viber':'Откроется Viber — напишите, что нужно'});
 cv.querySelector('.clr').onclick=()=>{cart={};save();sync();listRows()};
 window.openCart=()=>{listRows();go(0);openOv(cv)};
}
function openCart(){if(window.openCart)window.openCart()}

/* ---------- gift request and small forms ---------- */
function gmsg(f){const g=n=>{const x=f.querySelector(`[name=${n}]`);return x?x.value.trim():''};const who=f.querySelector('input[name=who]:checked');
 return ['Здравствуйте! Хочу собрать сладкие подарки.',who?'Для кого: '+who.value:'','Сколько подарков: '+g('n'),g('b')?'Бюджет на один подарок: до '+grp(+g('b')).replace(/ /g,' ')+' ₽':'',g('d')?'К какому дню: '+g('d'):'',g('c')?'Пожелания: '+g('c'):'',g('nm')?'Имя: '+g('nm'):'',g('tl')?'Телефон: '+g('tl'):'','Подскажите, пожалуйста, что можете предложить?'].filter(Boolean).join('\n')}
document.querySelectorAll('form.gform').forEach(f=>{const er=f.querySelector('.err'),info=f.querySelector('.copied');
 f.addEventListener('submit',e=>e.preventDefault());
 const ok=()=>{const n=+f.querySelector('[name=n]').value;if(!(n>=1)){er.textContent='Укажите, сколько нужно подарков';f.querySelector('[name=n]').focus();return false}const t=f.querySelector('[name=tl]');if(t.value&&digits(t.value).length<11){er.textContent='Проверьте номер телефона';return false}er.textContent='';return true};
 f.querySelector('.f-wa').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}e.currentTarget.href=waURL(gmsg(f))});
 f.querySelector('.f-vb').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}const c=copyNow(gmsg(f));info.textContent=c?'Текст заявки скопирован — вставьте его в чат Viber':'Откроется Viber — напишите, сколько подарков нужно'})});
(function(){const o=$('gv');if(o)document.addEventListener('click',e=>{const b=e.target.closest('[data-gift]');if(b){e.preventDefault();topClose();openOv(o,o.querySelector('input[name=who]'))}})})();

/* ---------- catalog: tabs + search ---------- */
(function(){const t=document.querySelector('.stabs[data-for]');if(!t)return;const gs=[...document.querySelectorAll('.pgr[data-g]')],q=$('q'),nr=$('nores');let tab='all';
 const norm=s=>s.toLowerCase().replace(/ё/g,'е');
 function draw(){const s=norm(q.value.trim());let any=false;
  gs.forEach(g=>{let n=0;g.querySelectorAll('.pcd').forEach(r=>{const m=!s||norm(r.dataset.s).includes(s);r.hidden=!m;if(m)n++});const vis=(tab==='all'||g.dataset.g===tab)&&n>0;g.hidden=!vis;if(vis)any=true});
  nr.hidden=any;if(!any)$('nrwa').href=waURL('Здравствуйте! Подскажите, пожалуйста, есть ли у вас '+(q.value.trim()?'«'+q.value.trim()+'»':'')+'?')}
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;t.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});tab=b.dataset.g;draw()});
 q.addEventListener('input',draw);
 const h=location.search.match(/[?&]t=(\w+)/);if(h){const b=t.querySelector(`[data-g="${h[1]}"]`);if(b)b.click()}})();

/* ---------- gallery: filter + viewer ---------- */
(function(){const gal=$('gal');if(!gal)return;const figs=[...gal.querySelectorAll('figure')];
 const gf=document.querySelector('.gf[data-for=gal]');
 if(gf)gf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});figs.forEach(f=>f.hidden=b.dataset.c!=='all'&&f.dataset.c!==b.dataset.c)});
 const vb=document.createElement('div');vb.className='vbox';vb.hidden=true;vb.setAttribute('role','dialog');vb.setAttribute('aria-modal','true');vb.setAttribute('aria-label','Просмотр фото');
 vb.innerHTML='<button class="vb-x" aria-label="Закрыть">✕</button><button class="vb-p" aria-label="Предыдущее фото">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="vb-n" aria-label="Следующее фото">›</button>';
 document.body.appendChild(vb);let list=[],vi=0,vf=null;const vimg=vb.querySelector('img'),vcap=vb.querySelector('figcaption');
 const vshow=i=>{vi=(i+list.length)%list.length;const im=list[vi].querySelector('img');vimg.src=im.src;vimg.alt=im.alt;vcap.textContent=`${im.alt} · ${vi+1} / ${list.length}`};
 const vopen=f=>{list=figs.filter(x=>!x.hidden);vf=document.activeElement;vb.hidden=false;document.body.style.overflow='hidden';vshow(list.indexOf(f));vb.querySelector('.vb-x').focus()};
 const vclose=()=>{if(vb.hidden)return;vb.hidden=true;document.body.style.overflow='';vf&&vf.focus()};
 gal.addEventListener('click',e=>{const b=e.target.closest('.gz');if(b)vopen(b.closest('figure'))});
 vb.querySelector('.vb-x').onclick=vclose;vb.querySelector('.vb-p').onclick=()=>vshow(vi-1);vb.querySelector('.vb-n').onclick=()=>vshow(vi+1);
 vb.addEventListener('click',e=>{if(e.target===vb||e.target.tagName==='FIGURE')vclose()});
 document.addEventListener('keydown',e=>{if(vb.hidden)return;if(e.key==='Escape')vclose();if(e.key==='ArrowLeft')vshow(vi-1);if(e.key==='ArrowRight')vshow(vi+1)});
 let tx=0,ty=0;vb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 vb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))vshow(vi+(dx<0?1:-1));else if(dy>90)vclose()},{passive:true})})();

/* ---------- reviews: filters + show more ---------- */
(function(){const rl=$('rlist');if(!rl)return;const cs=[...rl.children],more=$('rmore');let cat='all',n=12;
 const draw=()=>{let k=0;cs.forEach(c=>{const m=cat==='all'||c.dataset.t.split(' ').includes(cat);c.hidden=!m||(cat==='all'&&k>=n);if(m)k++});more.hidden=cat!=='all'||n>=cs.length};
 more.onclick=()=>{n+=12;draw()};
 const gf=document.querySelector('.gf[data-for=rlist]');gf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cat=b.dataset.c;draw()});draw()})();

sync();

/* ---------- intro: candies rain down, the neon sign «Сладкий Опт» switches on ---------- */
(function(){const H=document.documentElement,pl=$('pl');if(!pl)return;
 if(!H.classList.contains('ld')){pl.remove();return}
 let done=false,leaving=false,tL=0;
 const fin=()=>{if(done)return;done=true;H.classList.remove('ld');pl.remove();toTop()};
 const leave=()=>{if(leaving)return;leaving=true;tL=performance.now();requestAnimationFrame(out)};
 function out(now){const k=Math.min((now-tL)/520,1),e=k*k*(3-2*k);pl.style.clipPath=`inset(0 0 ${(e*100).toFixed(2)}% 0)`;if(k<1)requestAnimationFrame(out);else fin()}
 $('plSkip').onclick=leave;document.addEventListener('keydown',e=>{if(e.key==='Escape')leave()});setTimeout(fin,7000);
 const cv2=$('plC'),cx=cv2.getContext('2d'),W=$('plW'),T=$('plT');let w=0,h=0,dpr=1;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv2.width=w*dpr;cv2.height=h*dpr};size();addEventListener('resize',size);
 const cl=x=>x<0?0:x>1?1:x;
 const COL=[['#FF5FA8','#FFC2E0'],['#1F5BC6','#9DBBFF'],['#FFD447','#FFF0A8'],['#F59A55','#FFD2AE'],['#8A3FD1','#D7B6FF'],['#FFFFFF','#FFC2E0']];
 const N=Math.round(Math.min(60,Math.max(28,w*h/26000)));const C=[];
 for(let i=0;i<N;i++){const s=10+Math.random()*16;C.push({x:Math.random()*w,y:-40-Math.random()*h*.9,vx:(Math.random()-.5)*60,vy:120+Math.random()*160,a:Math.random()*6,va:(Math.random()-.5)*5,s,c:COL[i%COL.length]})}
 function candy(o){cx.save();cx.translate(o.x,o.y);cx.rotate(o.a);const s=o.s;
  cx.fillStyle=o.c[1];cx.beginPath();cx.moveTo(-s*.8,0);cx.lineTo(-s*1.5,-s*.55);cx.lineTo(-s*1.5,s*.55);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(s*.8,0);cx.lineTo(s*1.5,-s*.55);cx.lineTo(s*1.5,s*.55);cx.closePath();cx.fill();
  cx.fillStyle=o.c[0];cx.beginPath();cx.ellipse(0,0,s,s*.64,0,0,7);cx.fill();
  cx.save();cx.clip();cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=s*.18;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*s*.5-s*.35,-s);cx.lineTo(i*s*.5+s*.35,s);cx.stroke()}cx.restore();cx.restore()}
 const FL=[[0,0],[.9,0],[.96,.85],[1.02,.15],[1.1,1],[1.16,.45],[1.24,1]];
 const flick=t=>{let v=0;for(const[a,b]of FL)if(t>=a)v=b;return v};
 let t0=0,last=0;
 function f(now){if(done)return;if(!t0){t0=now;last=now}const t=(now-t0)/1000,dt=Math.min((now-last)/1000,.05);last=now;
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  const fade=1-cl((t-2.2)/.8);
  for(const o of C){o.vy+=420*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt;if(o.y>h+40&&t<1.4){o.y=-40;o.vy=120+Math.random()*120;o.x=Math.random()*w}cx.globalAlpha=fade;candy(o)}
  cx.globalAlpha=1;
  const fl=flick(t);W.style.opacity=fl;
  const g=cl((t-1.05)/.6);if(g>0){const r=Math.min(w,h)*.55,gr=cx.createRadialGradient(w/2,h*.42,0,w/2,h*.42,r);gr.addColorStop(0,`rgba(255,95,168,${.28*g*fl})`);gr.addColorStop(1,'rgba(255,95,168,0)');cx.fillStyle=gr;cx.fillRect(0,0,w,h)}
  const tk=cl((t-1.45)/.45);T.style.opacity=tk;T.style.transform=`translateY(${(1-tk)*10}px)`;
  if(t>=3.1){leave();return}
  requestAnimationFrame(f)}
 const go=()=>requestAnimationFrame(f);
 try{Promise.race([document.fonts.load("700 40px 'Unbounded'"),new Promise(r=>setTimeout(r,600))]).then(go)}catch(e){go()}
})();
})();
