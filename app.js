(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* меню, прогрес, підказки капсули */
const menu=$('#menu'),bar=$('.prog i'),links=$$('#menu a'),secs=$$('[data-tip]');
const tm=o=>{menu.hidden=!o;$('#dm').setAttribute('aria-expanded',o)};
const dm=$('#dm');dm.onclick=()=>tm(menu.hidden);links.forEach(a=>a.addEventListener('click',()=>tm(false)));
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('.nav,.dock,.menu'))tm(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tm(false)});
const rl=$$('.rail nav a'),pill=$('.pill'),rn=$('.rail nav');
let cur;const mv=()=>{const a=rl[secs.indexOf(cur)-1];pill.style.opacity=a?1:0;if(a){pill.style.transform=`translateY(${a.offsetTop}px)`;pill.style.height=a.offsetHeight+'px';if(rn.scrollHeight>rn.clientHeight)rn.scrollTop=a.offsetTop-rn.clientHeight/2}};addEventListener('resize',()=>mv());document.fonts&&document.fonts.ready.then(()=>cur&&mv());
const sc=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;
 let s=secs[0];for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.45)s=x;
 if(s!==cur){cur=s;$('#rt').textContent=s.dataset.tip;const ri=secs.indexOf(s)-1;rl.forEach((a,k)=>{a.classList.toggle('on',k===ri);a.classList.toggle('done',k<ri);k===ri?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});mv();const ix=secs.indexOf(s);$('#dn').textContent=ix?s.dataset.n+'/'+(secs.length-1):'';$('#dt').textContent=ix?links[ix-1].lastChild.textContent:'Розділи';$('#dp0').disabled=!ix;$('#dn1').disabled=ix===secs.length-1;links.forEach(a=>a.classList.toggle('on',a.hash==='#'+s.id))}};
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
const jump=d=>{tm(false);const t=secs[secs.indexOf(cur)+d];if(t)t.scrollIntoView()};$('#dp0').onclick=()=>jump(-1);$('#dn1').onclick=()=>jump(1);
/* відео: плеєр вантажиться лише після натискання */
const vm=$('#vm'),vf=$('#vf');$$('.fr[data-v]').forEach(b=>b.onclick=e=>{if(!vm.showModal||e.ctrlKey||e.metaKey)return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0&hl=uk';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=$('.vi b',b).textContent;vf.className='';vf.replaceChildren(f);$('#vt').textContent=f.title;vm.showModal()});
$$('[data-img]').forEach(b=>b.onclick=()=>{const i=new Image;i.src=b.dataset.img;i.alt='';vf.replaceChildren(i);vf.className='im';$('#vt').textContent='';if(vm.showModal)vm.showModal()});
$('#vx').onclick=()=>vm.close();vm.onclick=e=>{if(e.target===vm)vm.close()};vm.addEventListener('close',()=>vf.replaceChildren());
/* м'яка поява */
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});$$('.sh,.sb>*').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('rv');io.observe(x)}})}
/* точки на схемах */
$$('.hsf').forEach(f=>{const o=$('.ex-t',f),v=$('.hv',f),l=$('.hl',f),bs=$$('.hs button',f);
const ls=bs.map(b=>{const x=document.createElement('button');x.type='button';const n=document.createElement('i');n.textContent=b.textContent;x.append(n,b.dataset.h);l.append(x);b.setAttribute('aria-label',b.dataset.h);return x});
const go=(k,mv)=>{const b=bs[k];[bs,ls].forEach(a=>a.forEach((x,n)=>x.setAttribute('aria-pressed',n===k)));o.innerHTML='';const h=document.createElement('h3'),p=document.createElement('p');h.textContent=b.dataset.h;p.textContent=b.dataset.p;o.append(h,p);if(mv){v.scrollLeft=b.offsetLeft+16-v.clientWidth/2;l.scrollLeft+=ls[k].getBoundingClientRect().left-l.getBoundingClientRect().left-12}};
bs.forEach((b,k)=>b.onclick=()=>go(k,1));ls.forEach((b,k)=>b.onclick=()=>go(k,1));go(0,1)});
/* клавіатура */
const ks=$$('.kbm button'),ko=$('#ko');const kg=b=>{ks.forEach(x=>x.setAttribute('aria-pressed',x===b));ko.innerHTML='';const h=document.createElement('h3'),p=document.createElement('p');h.textContent=b.dataset.k+' · '+b.dataset.h;p.textContent=b.dataset.p;ko.append(h,p)};ks.forEach(b=>b.onclick=()=>kg(b));kg(ks.find(b=>b.dataset.k==='C'));
/* тренажер */
const sim=$('#sim'),bk=$('#bk'),N=innerWidth<=600?5:8,T=.05;let P=100,mid=100,vol=0,pos=null,ord=null,z=false,V=[10,25,50,100,250],qv={},done=new Set;
const f2=x=>x.toFixed(2),r=x=>Math.round(x/T)*T,say=t=>$('#lg').textContent=t;
const q=k=>{const s=f2(k);if(!qv[s])qv[s]=Math.random()<.1?90+Math.random()*60|0:4+Math.random()*32|0;return qv[s]};
const ok=n=>{done.add(n);$('#q'+n).classList.add('ok1');if(done.size===5&&!done.has('w')){done.add('w');say('Усі п’ять кроків пройдено. Тепер те саме в терміналі, з мінімальним сайзом.')}};
const rows=[];for(let i=0;i<2*N+1;i++){const b=document.createElement('button');b.type='button';b.innerHTML='<span class="q"><u></u><s></s><span></span></span><span class="p"></span>';b.onclick=e=>tap(+b.dataset.p,(e.pointerType?e.pointerType==='touch':matchMedia('(hover:none)').matches)||!e.detail?0:1);b.oncontextmenu=e=>{e.preventDefault();if(e.pointerType!=='touch')tap(+b.dataset.p,-1)};bk.append(b);rows.push(b)}
function pnl(){return pos?pos.v*(P-pos.e)/pos.e*pos.d-pos.v*.001:0}
function draw(){if(Math.abs(P-mid)>T*(N-2))mid=P;rows.forEach((b,i)=>{const p=r(mid+(N-i)*T),n=Math.abs(p-P)<T/2,up=p>P;b.dataset.p=p;b.className=n?'now':up?'a':'b';const [u,s,t]=b.firstChild.children,x=q(p);u.style.width=n?0:Math.min(100,x)+'%';t.textContent=n?'':x+'K';let m='';const e=(a)=>a!=null&&Math.abs(a-p)<T/2;if(pos){if(e(pos.e))m='ТВХ';if(e(pos.sl))m='SL';if(e(pos.tp))m='TP'}if(ord&&e(ord.p))m='ЛІМІТКА';s.textContent=m;b.lastChild.textContent=f2(p);b.setAttribute('aria-label','Ціна '+f2(p)+(m?', '+m:''))});
 const g=pnl(),el=$('#pl');el.textContent=(g>=0?'+':'−')+Math.abs(g).toFixed(2)+' $';el.style.color=pos?(g>=0?'var(--green)':'var(--red)'):'';
 $('#ps').textContent=pos?`${pos.d>0?'Лонг':'Шорт'} на ${pos.v} $ від ${f2(pos.e)}. SL: ${pos.sl?f2(pos.sl):'немає'}, TP: ${pos.tp?f2(pos.tp):'немає'}`:ord?`Чекає лімітка на ${ord.d>0?'купівлю':'продаж'} по ${f2(ord.p)}`:'Позиції немає. PnL рахується з комісією 0,1% за вхід і вихід.';
 $$('#vl button').forEach((b,i)=>b.setAttribute('aria-pressed',vol===i+1));$('#kz').classList.toggle('on',z)}
function open(d,p){pos={d,e:p,v:V[vol-1]};ord=null}
function close(t){const g=pnl();pos=null;z=false;say(`${t}. Результат ${g>=0?'+':'−'}${Math.abs(g).toFixed(2)} $.`)}
function mk(d){if(!vol)return say('Спершу обери сайз: клавіші 1–5.');if(pos)return say('Позиція вже відкрита. Постав стоп: Z і клік по ціні.');open(d,P);ok(2);say(d>0?'Куплено по ринку. Тепер Z і клік НИЖЧЕ ТВХ, це стоп.':'Продано по ринку. Тепер Z і клік ВИЩЕ ТВХ, це стоп.')}
function tap(p,d){if(z&&pos){if(Math.abs(p-P)<T/2)return say('Стоп і тейк не можна ставити на поточну ціну.');const win=(p-P)*pos.d>0;if(win){pos.tp=p;ok(4);say('Тейк стоїть. Ctrl закриває позицію вручну.')}else{pos.sl=p;ok(3);say('Стоп стоїть. Ще раз Z і клік у бік прибутку, це тейк.')}z=false}
 else if(pos)say('Натисни Z, потім клікни по ціні: так ставиться стоп або тейк.');
 else{if(!vol)return say('Спершу обери сайз: клавіші 1–5.');d=d||(p<P?1:-1);if((p-P)*d>=-T/2){open(d,P);ok(2);say(`${d>0?'Лонг':'Шорт'} відкрито одразу: для ${d>0?'лонга клікай нижче':'шорта клікай вище'} ціни, тоді заявка чекатиме. Тепер стоп: Z і клік.`)}else{ord={p,d};say(`${d>0?'Лонг':'Шорт'}-заявка по ${f2(p)}. Спрацює, коли ціна дійде.`)}}draw()}
function key(k){if(/^[1-5]$/.test(k)){vol=+k;ok(1);say(`Сайз ${V[vol-1]} $. Далі B (купити) або S (продати).`)}else if(k==='b')mk(1);else if(k==='s')mk(-1);else if(k==='z'){if(pos){z=!z;say(z?'Клікни по ціні в стакані.':'Скасовано.')}else say('Стоп ставиться на відкриту позицію. Спершу B або S.')}else if(k==='c')pos?(close('Закрито по ринку'),ok(5)):say('Немає що закривати.');else if(k===' '){say(ord?'Заявку скасовано.':'Активних заявок немає.');ord=null}draw()}
$$('#vl button').forEach((b,i)=>b.onclick=()=>key(''+(i+1)));$$('[data-key]').forEach(b=>b.onclick=()=>key(b.dataset.key));
const map={KeyB:'b',KeyS:'s',KeyZ:'z',Space:' ',ControlLeft:'c',Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4',Digit5:'5'};let hov=false;sim.onmouseenter=()=>hov=true;sim.onmouseleave=()=>hov=false;
document.addEventListener('keydown',e=>{if(!(hov||sim.contains(document.activeElement)))return;const k=map[e.code];if(!k||e.repeat||e.altKey||e.metaKey||(e.ctrlKey&&e.code!=='ControlLeft'))return;e.preventDefault();key(k)});
let vis=false;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sim);
setInterval(()=>{if(!vis||document.hidden)return;P=r(P+(Math.random()<.5?-T:T)*(Math.random()<.2?2:1)+(P>104?-T:P<96?T:0));if(Math.random()<.4)delete qv[f2(P+(Math.random()*12-6|0)*T)];
 if(ord&&(ord.d>0?P<=ord.p:P>=ord.p)){vol=vol||1;open(ord.d,ord.p);ok(2);say('Лімітка виконалась. Постав стоп: Z і клік по ціні.')}
 if(pos){if(pos.sl&&(P-pos.sl)*pos.d<=0)close('Спрацював стоп');else if(pos.tp&&(P-pos.tp)*pos.d>=0)close('Спрацював тейк')}draw()},900);draw();
/* калькулятор обсягу */
const C=['dp','rk','st','lv'].map(i=>$('#'+i)),nf=new Intl.NumberFormat('uk-UA',{maximumFractionDigits:2});
const D=[];for(let v=20;v<=10000;v+=v<200?10:v<1000?50:250)D.push(v);C[0].max=D.length-1;C[0].value=D.indexOf(100);
const calc=()=>{const [di,k,s,l]=C.map(x=>+x.value),d=D[di],R=d*k/100,S=R/(s/100);$('#dpo').textContent=nf.format(d)+' $';C[0].setAttribute('aria-valuetext',nf.format(d)+' доларів');$('#rko').textContent=nf.format(k)+'%';$('#sto').textContent=nf.format(s)+'%';$('#lvo').textContent=l+'x';$('#sz').textContent=nf.format(S)+' $';const M=S/l;$('#szp').textContent=`Якщо спрацює стоп, втратиш близько ${nf.format(R)} $ плюс комісія. `+(M>d?`Застави треба ${nf.format(M)} $, це більше за депозит: зменш сайз.`:`Застави при ${l}x треба ${nf.format(M)} $.`)+(k>2?` При такому ризику 10 мінусів поспіль заберуть близько ${Math.round((1-Math.pow(1-k/100,10))*100)}% депозиту.`:'')};C.forEach(x=>x.oninput=calc);calc();
/* справедлива */
const fr=$('#fr'),fo=$('#fo'),ln=$('#fl'),gp=$('#fg'),lt=$('#flt');const fair=()=>{const v=+fr.value,y=110-v*17;ln.setAttribute('transform',`translate(0 ${y})`);lt.textContent='Остання '+f2(100+v);gp.setAttribute('y',Math.min(110,y));gp.setAttribute('height',Math.abs(y-110));gp.setAttribute('fill',v<0?'#62d6a4':'#f58a86');const a=nf.format(Math.abs(v));fo.innerHTML=Math.abs(v)<.5?`<b>Відхилення ${a}%.</b> Його з’їдять комісія і прослизання. Скіп.`:v<0?`<b>Ціна на ${a}% нижча за справедливу.</b> Дивимось лонг назад до неї, але тільки коли падіння зупинилось.`:`<b>Ціна на ${a}% вища за справедливу.</b> Дивимось шорт назад до неї, але тільки коли ріст зупинився.`};fr.oninput=fair;fair();
/* чекліст */
const ch=$$('.chk input'),ve=$('#ve');const cv=()=>{const n=ch.filter(x=>x.checked).length;ve.classList.toggle('go',n===ch.length);ve.textContent=n===ch.length?'Можна заходити. Сайз тримай за планом.':`Скіп. Виконано ${n} з ${ch.length}.`};ch.forEach(x=>x.onchange=cv);cv();
})();
