// Behaviour of the homepage. Runs on the markup from home-markup.ts and returns a cleanup function.
import { calculateQuote } from "@/components/creative-home/calculator-model"
import { CALC_FEATURES, FIRST_WORK, LINE_URL, PRESETS, SCENE, SECTIONS, STEPS, WORKS as W, baht } from "./home-data"
import { icon } from "./icons"
import { initMenu, initProgress, initWordmark } from "./shell-script"

/** @param {HTMLElement} root */
export function initHome(root) {
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* everything registered here stops when the page is left */
let dead=false;const ac=new AbortController(),{signal}=ac,observers=[],keep=o=>(observers.push(o),o);
const watch=(f,o)=>keep(new IntersectionObserver(f,o)),resize=f=>keep(new ResizeObserver(f));
const addEventListener=(t,f,o)=>window.addEventListener(t,f,{...o,signal}),requestAnimationFrame=f=>window.requestAnimationFrame(t=>dead||f(t));
const copy=async(b,t)=>{const s=b.querySelector('span'),o=s.textContent;try{await navigator.clipboard.writeText(t);s.textContent='คัดลอกแล้ว'}catch{s.textContent='คัดลอกไม่ได้ ลองเลือกข้อความเอง'}setTimeout(()=>{s.textContent=o},1800)};

/* ---------- work ---------- */
const links=w=>(w.caseStudy?`<a class="b o" href="/work/${w.caseStudy}">อ่านเคสนี้ ${icon('book-open')}</a>`:'')+`<a class="b o" href="${w.url}" target="_blank" rel="noreferrer">เปิดเว็บไซต์ ${icon('arrow-up-right')}</a>`;
let cur=-1,busy=0,ht;
const small=matchMedia('(max-width:900px)');
const place=()=>{const d=$('#det');small.matches&&cur>=0?$$('.w')[cur].after(d):$('#bars').after(d)};
const open=(i,tap)=>{if(i===cur){if(!small.matches||!tap)return;$$('.w')[i].setAttribute('aria-pressed',false);cur=-1;$('#det').innerHTML='';return}cur=i;busy=Date.now()+550;$$('.w').forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.classList.remove('pan')});const w=W[i];
  $('#det').innerHTML=`<div><h3>${w.title}</h3><small>${w.category}</small></div><p>${w.description}</p><div class="lk"><button class="b o" id="pan">เลื่อนชมผลงาน ${icon('arrow-down-up')}</button>${links(w)}</div>`;
  $('#pan').onclick=()=>{const b=$$('.w')[cur],im=b.firstChild;b.style.setProperty('--pan',Math.min(0,b.clientHeight-im.clientHeight)+'px');b.classList.toggle('pan')};place();$('#det').animate(calm?[]:[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.2,.9,.2,1)'});
  if(tap&&small.matches)setTimeout(()=>{const t=$$('.w')[i].getBoundingClientRect().top;if(t<76||t>innerHeight*.5)scrollBy({top:t-84,behavior:calm?'auto':'smooth'})},620)};
small.addEventListener('change',place,{signal});
$$('.w').forEach((b,i)=>{b.onclick=()=>open(i,true);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>900){clearTimeout(ht);ht=setTimeout(()=>Date.now()>busy&&!b.classList.contains('off')&&open(i),110)}};b.onpointerleave=()=>clearTimeout(ht)});
open(FIRST_WORK);
$$('[data-f]').forEach(c=>c.onclick=()=>{const f=c.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===c));$$('.w').forEach((b,i)=>b.classList.toggle('off',!!f&&W[i].category!==f));$$('#list article').forEach((a,i)=>a.hidden=!!f&&W[i].category!==f);if(f&&(cur<0||W[cur].category!==f))open(W.findIndex(w=>w.category===f))});
$('#asl').onclick=e=>{const on=$('#list').hidden;$('#list').hidden=!on;$('#bars').hidden=$('#det').hidden=on;e.currentTarget.setAttribute('aria-pressed',on)};

/* ---------- service demos ---------- */
const vw=()=>{const v=+$('#vw').value,p=$('#vp').parentElement,cs=getComputedStyle(p),full=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),px=270+(Math.max(full,780)-270)*v/100;$('#vp').style.setProperty('--vw',px+'px');$('#vp').style.setProperty('--z',Math.min(1,full/px));$('#vo').textContent=px<430?'มือถือ':px<640?'แท็บเล็ต':'คอมพิวเตอร์'};
$('#vw').oninput=vw;addEventListener('resize',vw);vw();
$('#biz').oninput=e=>{const n=e.target.value.trim()||'ร้านของคุณ';$('#st').textContent=n+' | เว็บไซต์ทางการ';$('#sd').textContent=`รู้จัก${n} ดูสินค้า บริการ และช่องทางติดต่อได้ในที่เดียว`};
let cart=0;$('#add').onclick=()=>{cart++;$('#cn').textContent=cart;$('#ct').textContent=baht(cart*85)};
const ks=()=>{const a=$('#k2').checked,m=$('#k3').checked;$('#ks').textContent=a&&m?'ลูกค้ายินยอมทุกประเภท':a?'ยินยอมให้วิเคราะห์การใช้งาน':m?'ยินยอมเรื่องการตลาด':'เก็บเฉพาะข้อมูลที่จำเป็น'};$('#k2').onchange=$('#k3').onchange=ks;
$('#fx').onclick=e=>{const on=$('#up').classList.toggle('on');e.target.textContent=on?'เรียบร้อย ลองอีกครั้ง':'ลองส่งงานให้ทีมดูแล'};
/* the four steps play by themselves until one is tapped */
const lis=$$('#ln>li');let lAt=0,lT,lSeen=false,lStop=calm;
const setL=n=>{lAt=n;lis.forEach((x,i)=>{x.classList.toggle('now',i===n);x.querySelector('button').setAttribute('aria-expanded',i===n)})};
const lNext=()=>{clearTimeout(lT);if(lSeen&&!lStop&&!dead)lT=setTimeout(()=>{setL((lAt+1)%4);lNext()},6000)};
lis.forEach((x,i)=>{x.querySelector('button').onclick=()=>{lStop=true;clearTimeout(lT);setL(i)};x.onpointerenter=e=>e.pointerType==='mouse'&&clearTimeout(lT);x.onpointerleave=lNext});
watch(e=>{const v=e[0].isIntersecting;if(v&&!lSeen&&!lis.some(x=>x.classList.contains('now')))setL(0);lSeen=v;lNext()},{threshold:.25}).observe($('#ln'));if(calm)setL(0);

/* ---------- process stage ---------- */
/* one timeline, 0 to 3 = steps 1 to 4. Scroll sets its position, so up and down always match. */
const INK='#08281b',LIME='#c9ff4d',tl=[],TO={duration:3000,fill:'both'},add=(el,k)=>{const a=el.animate(k,TO);a.pause();tl.push(a)};
$$('#stg div').forEach((d,i)=>{const {box:p,loose:l,role}=SCENE[i],box={left:p[0]+'%',top:p[1]+'%',width:p[2]+'%',height:p[3]+'%',borderRadius:'4px',transform:'rotate(0deg)',borderStyle:'solid'},t=role==='t',bt=role==='bt';
  add(d,[{left:l[0]+'%',top:l[1]+'%',width:l[2]+'%',height:'15%',borderRadius:'60px',transform:`rotate(${l[3]}deg)`,borderStyle:'dashed',backgroundColor:'#fff',borderColor:INK,color:INK},
    {...box,backgroundColor:'#c9ff4d00',borderColor:INK,color:INK},{...box,backgroundColor:INK,borderColor:LIME,color:LIME},
    {...box,borderRadius:bt?'60px':'4px',backgroundColor:t?'#08281b00':bt?LIME:'#fff',borderColor:'#c9ff4d00',color:t?'#fff':INK}]);
  const u=d.querySelector('u');u&&add(u,[{opacity:0},{opacity:0},{opacity:0},{opacity:1}])});
add($('#sg'),[{backgroundColor:LIME},{backgroundColor:LIME},{backgroundColor:INK},{backgroundColor:'#3b1fff'}]);add($('#sgl'),[{color:INK},{color:INK},{color:LIME},{color:'#fff'}]);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),stp=$$('.stp'),lab4=$$('#stg div').map(d=>[...d.querySelectorAll('b')]);
const spb=$$('#sp i');
const track=()=>{const a=$('#pr'),b=a.firstElementChild;return[a.getBoundingClientRect().top,(a.offsetHeight-b.offsetHeight)/3.24]};
$$('#sp button').forEach((b,i)=>b.onclick=()=>{const[t,u]=track();scrollTo({top:scrollY+t+u*(i+.06),behavior:calm?'auto':'smooth'})});
let sR=0,sT=0,sOn=false,sN=-1,wasS;
const seek=raw=>{const b=Math.min(2,Math.floor(raw)),k=cl((raw-b-.28)/.44),f=b+k*k*(3-2*k);tl.forEach(a=>a.currentTime=Math.min(2999.9,f*1000));lab4.forEach(l=>l.forEach((x,i)=>x.style.opacity=cl(1.25-Math.abs(f-i)*2.6)));
  const n=Math.round(f);if(n!==sN){sN=n;$('#sgl').textContent=`ขั้นที่ ${n+1} จาก 4`}
  if(small.matches){stp.forEach((x,i)=>{const d=i-f;x.style.opacity=cl(1.15-Math.abs(d)*2.4);x.style.transform=`translateY(${cl(d,-1,1)*70}px)`});spb.forEach((x,i)=>x.style.setProperty('--k',cl(raw+1-i)))}else if(wasS!==false)stp.forEach(x=>x.style.opacity=x.style.transform='');wasS=small.matches};
const stepLoop=()=>{const d=sT-sR;sR=Math.abs(d)<.003?sT:sR+d*.3;seek(sR);if(sR!==sT)requestAnimationFrame(stepLoop);else sOn=false};
const stepScroll=()=>{let v;if(small.matches){const[t,u]=track();v=cl(-t/u,0,3)}else{const m=innerHeight*.5,c=stp.map(x=>{const q=x.getBoundingClientRect();return q.top+q.height/2});v=m<=c[0]?0:m>=c[3]?3:(()=>{const i=c.findLastIndex(y=>y<=m);return i+(m-c[i])/(c[i+1]-c[i])})()}
  if(v===sT&&wasS===small.matches)return;const far=Math.abs(v-sT)>1.5;sT=v;if(calm){sR=Math.round(v);seek(sR);return}if(far)sR=v;if(!sOn){sOn=true;requestAnimationFrame(stepLoop)}};
seek(0);

/* ---------- pricing ---------- */
const seg=i=>{$$('#seg button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$$('.pkg').forEach((c,k)=>c.classList.toggle('sel',k===i));if(!calm&&small.matches)$$('.pkg')[i].animate([{clipPath:'inset(70% 0 0 0 round 36px)',opacity:.3},{clipPath:'inset(0 0 0 0 round 36px)',opacity:1}],{duration:600,easing:'cubic-bezier(.2,.9,.2,1)'})};$$('#seg button').forEach((b,i)=>b.onclick=()=>seg(i));seg(1);
let rows=[],shown=16000,raf;
const chosen=()=>CALC_FEATURES.filter(f=>$('#x-'+f.id).checked).map(f=>f.id);
const showPick=()=>{const p=$('#pick'),c=$('#f-pkg').value.endsWith('Custom');p.hidden=!c;if(c)p.innerHTML=`แพ็กเกจที่จัดเอง: ${rows.map(r=>r[0]).join(', ')} <b>${baht(total())}</b> <a href="#calc">แก้ไข</a>`};
const calc=()=>{const ids=chosen(),quote=calculateQuote(+$('#pg').value,ids),n=quote.pageCount;$('#po').textContent=n;
  rows=quote.items.map(x=>[x.kind==='base'?'แพ็กเกจเริ่มต้น รวม 1 หน้า':x.kind==='pages'?`เพิ่มอีก ${n-1} หน้า รวม ${n} หน้า`:x.label,x.amount]);showPick();
  const t=rows.reduce((s,r)=>s+r[1],0),mx=Math.max(...rows.map(r=>r[1]));$('#ls').innerHTML=rows.map(r=>`<li><span>${r[0]}</span><b>${baht(r[1])}</b></li>`).join('');
  const s=$('#stk');while(s.children.length<rows.length){const i=document.createElement('i');i.style.setProperty('--h','0%');s.append(i)}while(s.children.length>rows.length)s.lastChild.remove();s.offsetHeight;[...s.children].forEach((i,k)=>i.style.setProperty('--h',rows[k][1]/mx*100+'%'));
  cancelAnimationFrame(raf);const from=shown,t0=performance.now(),run=now=>{const k=calm?1:Math.min(1,(now-t0)/450);shown=Math.round((from+(t-from)*(1-(1-k)**3))/100)*100;if(k===1)shown=t;$('#tot').textContent=$('#mt').textContent=baht(shown);if(k<1)raf=requestAnimationFrame(run)};run(performance.now());return t};
const total=()=>rows.reduce((s,r)=>s+r[1],0),brief=()=>rows.map(r=>`- ${r[0]}: ${baht(r[1])}`).join('\n')+`\nราคาโดยประมาณ ${baht(total())} (ยังไม่รวมโฮสต์ / โดเมน)`;
const preset=(n,on)=>{$('#pg').value=n;CALC_FEATURES.forEach(f=>$('#x-'+f.id).checked=on.includes(f.id));calc()};
$('#pg').oninput=calc;$('#ft').onchange=calc;$('#pm').onclick=()=>{$('#pg').stepDown();calc()};$('#pp').onclick=()=>{$('#pg').stepUp();calc()};$('#rs').onclick=()=>preset(3,[]);$('#cp').onclick=e=>copy(e.currentTarget,brief());
const go=p=>{$('#f-pkg').value='แพ็กเกจ '+p;showPick();$('#contact').scrollIntoView();$('#f-name').focus({preventScroll:true})};$('#f-pkg').onchange=showPick;
$('#use').onclick=()=>go('Custom');$$('[data-ask]').forEach(b=>b.onclick=()=>go(PRESETS[b.dataset.ask].name));$$('[data-pre]').forEach(b=>b.onclick=()=>{const p=PRESETS[b.dataset.pre];preset(p.pages,p.featureIds);$('#calc').scrollIntoView()});
calc();

/* ---------- faq + contact ---------- */
$('#fs').oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;$$('#fl details').forEach(d=>{const ok=d.textContent.toLowerCase().includes(q);d.hidden=!ok;n+=ok});$('#fn').hidden=n>0};
const fe=$('#fe'),fail=(t,el)=>{fe.textContent=t;fe.hidden=!t;$$('#fm [aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));if(el){el.setAttribute('aria-invalid','true');el.focus()}};
$('#fm').oninput=()=>fe.hidden||fail('');
$('#fm').onsubmit=async e=>{e.preventDefault();const f=e.target,b=$('#send'),d=Object.fromEntries(new FormData(f)),v=k=>String(d[k]||'').trim();if(b.disabled)return;
  if(!v('name'))return fail('กรอกชื่อของคุณก่อนส่ง',$('#f-name'));if(!v('contact'))return fail('กรอกเบอร์โทรหรือ LINE ID เพื่อให้เราติดต่อกลับได้',$('#f-tel'));if(v('email')&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return fail('ตรวจอีเมลอีกครั้ง รูปแบบควรเป็น you@company.com',$('#f-mail'));
  const pick=v('package').replace('แพ็กเกจ ',''),preSet=PRESETS.find(p=>p.name===pick),selection=preSet?{kind:'package',name:preSet.name,total:preSet.total,features:preSet.features}:pick==='Custom'?{kind:'custom',pageCount:+$('#pg').value,featureIds:chosen()}:undefined;
  const details=v('details'),payload={name:v('name'),email:v('email'),contact:v('contact'),business:v('business'),budget:v('budget'),timeline:v('timeline'),details:details.length>=10?details:`${details||'ไม่ได้กรอกรายละเอียด'} (ส่งจากฟอร์มหน้าแรก)`,selection};
  fail('');b.disabled=true;const old=b.innerHTML;b.textContent='กำลังส่ง…';
  try{const x=await fetch('/api/inquiries',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});if(!x.ok)throw Error(x.status===429?'ส่งบ่อยเกินไป รอสักครู่แล้วลองใหม่ หรือทัก LINE ได้เลย':x.status>=500?'ระบบส่งข้อความขัดข้อง ลองใหม่อีกครั้ง หรือทัก LINE ได้เลย':'ส่งไม่ได้ ตรวจข้อมูลอีกครั้งแล้วลองใหม่');
    f.reset();showPick();const o=$('#done');o.innerHTML=`<b>ส่งข้อความแล้ว</b><p>เราจะติดต่อกลับทางเบอร์หรือ LINE ที่ให้ไว้ ถ้าเร่งด่วน ทัก LINE ได้เลย</p><a class="b" href="${LINE_URL}" target="_blank" rel="noreferrer">เปิด LINE</a>`;o.hidden=false;o.focus({preventScroll:true});o.scrollIntoView({block:'center'})}
  catch(err){fail(err instanceof TypeError?'เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่ ข้อมูลที่กรอกยังอยู่ครบ':err.message)}finally{b.disabled=false;b.innerHTML=old}};

/* ---------- dock, menu, cookies, wordmark ---------- */
let here='';const setHere=id=>{if(id===here)return;here=id;document.documentElement.dataset.sec=id;const x=SECTIONS.find(q=>q.id===id),el=$('#sec');$$('#dock a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id&&!a.matches('.cta')));$$('#ml a').forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  const t=x?x.name:'waenweb';if(el.textContent.trim()===t)return;el.innerHTML=`<span>${t}</span>`;if(!calm)el.firstChild.animate([{transform:'translateY(110%)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.2,1)'})};
/* menu: four bars rise, links follow; choosing a link jumps behind the bars, then they lift away */
const closeM=initMenu(root,{signal,calm});$$('#ml a').forEach(a=>a.onclick=e=>{e.preventDefault();closeM(a.hash)});
/* curtains */
const cur4=$$('#services,#process,#pricing,#articles,#faq,#contact,footer').map(x=>{x.style.position='relative';const c=document.createElement('div');c.className='cur';c.setAttribute('aria-hidden','true');c.style.setProperty('--c',getComputedStyle(x).backgroundColor);c.innerHTML='<i></i><i></i><i></i><i></i>';x.prepend(c);return[x,[...c.children]]});
const OF=[0,.42,.2,.04],secs=$$('main section'),setProgress=initProgress(root);let tick=0;
const onS=()=>{tick=0;stepScroll();const vh=innerHeight,y=scrollY;setProgress();
  if(!calm)cur4.forEach(([x,c])=>{const t=x.getBoundingClientRect().top;if(t>vh*1.3||t<-200)return;const k=(vh*1.02-t)/(vh*.5);c.forEach((b,i)=>b.style.setProperty('--k',Math.max(0,Math.min(1,k*1.45-OF[i]))))});
  let id='';for(const x of secs)if(x.getBoundingClientRect().top<vh*.45)id=x.id;const ft=$('footer').getBoundingClientRect().top;setHere(ft<vh*.4?'':id);
  const c=$('#calc').getBoundingClientRect(),inCalc=c.top<vh*.8&&c.bottom>vh*.5,act=y>vh*.75&&id!=='contact'&&!(id==='process'&&$('#pr').getBoundingClientRect().top<vh*.6)&&ft>vh*.5&&!inCalc;$('#act').classList.toggle('on',act);$$('#act a').forEach(a=>a.tabIndex=act?0:-1);
  if(!calm){if(small.matches){const T=$('#tools'),r=T.getBoundingClientRect(),d=T.firstChild;d.style.transform=`translateX(${-Math.max(0,d.scrollWidth-innerWidth)*Math.max(0,Math.min(1,(vh*.96-r.top)/(vh*.8)))}px)`}else $('#tools').firstChild.style.transform='';}};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onS)},{passive:true});addEventListener('resize',onS);
/* reveals */
if(!calm){
  const seenIO=watch(es=>es.forEach(e=>{if(!e.isIntersecting&&e.boundingClientRect.top>0)return;const x=e.target;seenIO.unobserve(x);x.classList.add('isin');setTimeout(()=>x.classList.remove('rv','rh','gr','isin'),2100)}),{rootMargin:'0px 0px -7% 0px'});
  const rev=(q,cls='rv',v={})=>$$(q).forEach(x=>{if(x.classList.contains('rv')||x.getBoundingClientRect().bottom<0)return;const n=[...x.parentElement.children].filter(y=>y.matches(q)).indexOf(x);x.style.setProperty('--n',Math.min(n,7));for(const k in v)x.style.setProperty(k,typeof v[k]==='function'?v[k](n):v[k]);x.classList.add(cls);seenIO.observe(x)});
  $$('main h2').forEach(h=>{if(!h.children.length)return;h.classList.add('rh');[...h.children].forEach((c,i)=>c.style.setProperty('--n',i));seenIO.observe(h)});
  rev('.lab','rv',{'--rx':'-50px','--ry':'0px'});rev('.hd>p,.hd>div>p:not(.lab),.hd>div>.b,.ctl,.fq>div>.fi,.fq>div>p:not(.lab)');
  rev('.mo>article','rv',{'--ry':'110px','--rr':n=>(n%2?3:-3)+'deg','--rs':.94});if(!small.matches){rev('.sg','rv',{'--rs':.86,'--ry':'90px'});rev('.stp>*')}
  rev(small.matches?'#seg,#pk':'.pkg',small.matches?'rv':'gr',{'--gr':'48px'});rev('.ftr','rv',{'--rx':'70px','--ry':'0px'});rev('#ls,.sum .lk,.pn,.pgr');
  rev('.ar>a','rv',{'--ry':'120px','--rr':n=>[-3,2,4][n]+'deg'});rev('#fl details','rv',{'--rx':n=>(n%2?60:-60)+'px','--ry':'24px'});rev('.say .q','rv',{'--ry':'36px'});rev('#msg,.snd,.ln2');rev('.fg>*');rev('#wm span','rv',{'--ry':'90%'});
  const once=(el,f)=>{const o=watch(e=>{if(e[0].isIntersecting){o.disconnect();f()}},{rootMargin:'0px 0px -18% 0px'});o.observe(el)};
  $('#bars').classList.add('pre');$$('.w').forEach((b,i)=>b.style.transitionDelay=i*55+'ms');once($('#bars'),()=>{$('#bars').classList.remove('pre');setTimeout(()=>$$('.w').forEach(b=>b.style.transitionDelay=''),1500)});
  once($('#tot'),()=>{shown=0;calc()});
}
onS();
initWordmark(root,calm);

/* ---------- liquid glass hero ---------- */
const cv=$('#gl'),hero=$('#hero'),gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});
const FS=`#version 300 es
precision highp float;uniform vec2 S;uniform vec3 B[4];uniform float R,K,V,D;uniform vec4 P;uniform sampler2D s0,s1,s2,p0,p1,p2;out vec4 o;
const vec3 LI=vec3(.788,1.,.302),IN=vec3(.031,.157,.106);
float cap(vec2 p,vec3 b){float y=clamp(p.y,min(b.y+R,b.z-R),b.z-R);return length(p-vec2(b.x,y))-R;}
float sm(float a,float b){float h=max(K-abs(a-b),0.)/K;return min(a,b)-h*h*K*.25;}
float sd(vec2 p){return sm(sm(cap(p,B[0]),cap(p,B[1])),sm(cap(p,B[2]),cap(p,B[3])));}
float inP(vec2 p){vec2 q=abs(p-P.xy-P.zw*.5)-P.zw*.5;return smoothstep(.8,-.8,max(q.x,q.y));}
/* one endless strip: three pages under each other with a lime gap; every page is read with its own unbroken coordinate so the joins stay clean */
const float L=1.04;
vec2 at(vec2 p){vec2 u=(p-P.xy)/P.z*vec2(1.,.6667);u.y+=V;return u;}
float on(float y){return step(0.,y)*step(y,1.);}
vec3 paper(vec2 p){vec2 u=at(p),e=vec2(0.,L);float y=u.y,k0=texture(p0,u).r,k1=texture(p1,u-e).r,k2=texture(p2,u-e*2.).r,a=on(y),b=on(y-L),d=on(y-L*2.);vec3 c=mix(LI,mix(IN,mix(LI,vec3(1.),.42),k0*a+k1*b+k2*d),a+b+d);
 vec2 q=abs(p-P.xy-P.zw*.5)-P.zw*.5;float l=smoothstep(1.4*D,.6*D,abs(max(q.x,q.y)));return mix(mix(LI,c,inP(p)),IN,l*step(max(q.x,q.y),2.*D));}
vec3 site(vec2 p){vec2 u=at(p),e=vec2(0.,L);float y=u.y;vec3 c0=texture(s0,u).rgb,c1=texture(s1,u-e).rgb,c2=texture(s2,u-e*2.).rgb,c=LI;c=mix(c,c0,on(y));c=mix(c,c1,on(y-L));c=mix(c,c2,on(y-L*2.));return mix(mix(LI,vec3(1.),.55),c,inP(p));}
void main(){vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y);float d=sd(p);vec3 c=paper(p);
 float sh=smoothstep(60.*D,-30.*D,sd(p-vec2(-16.,30.)*D));c=mix(c,IN,sh*.26);
 if(d<1.){vec2 e=vec2(1.5,0.);vec2 g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));g/=max(length(g),1e-4);
  float t=clamp(1.+d/R,0.,1.),z=sqrt(max(1.-t*t,0.));vec3 n=vec3(g*t,z);vec2 f=-g*pow(t,3.2)*R*1.15;
  vec3 r=vec3(site(p+f*.86).r,site(p+f).g,site(p+f*1.16).b);
  float fr=pow(1.-z,2.6);vec3 env=mix(vec3(1.),mix(LI,vec3(.23,.12,1.),smoothstep(-.1,.9,n.x)),smoothstep(-.7,.8,n.y));
  r=mix(r,env,fr*.62);r*=1.-.22*smoothstep(.55,.97,t)*smoothstep(-.3,.8,n.y);
  vec3 L=normalize(vec3(-.55,-.62,.56));r+=pow(max(dot(n,L),0.),46.)*.95;r+=pow(max(dot(n,normalize(vec3(.62,.5,.6))),0.),60.)*.3;
  r+=smoothstep(-2.6*D,-.4*D,d)*.5*smoothstep(.6,-.8,n.y);
  c=mix(c,r,smoothstep(.8,-.8,d));}
 o=vec4(c,1.);}`;
const spot=()=>{const o=hero.getBoundingClientRect(),q=document.createRange();q.selectNodeContents($('.hc h1'));const bottom=Math.max($('.go').getBoundingClientRect().bottom,$('.two').getBoundingClientRect().bottom)-o.top;hero.style.setProperty('--pt',bottom+'px');return{side:getComputedStyle(hero).getPropertyValue('--side').trim()==='1',right:Math.max(...[...q.getClientRects()].map(r=>r.right))-o.left,bottom,cap:$('.cap').getBoundingClientRect().top-o.top}};
/* the sample websites scroll by without end: one page every PAGE seconds, L is a page plus the gap below it */
const order=[6,2,10,4,9,1,0,3,8,11,7,5],PAGE=40,L=1.04,site=i=>W[order[i%order.length]];
let paused=false,onPlay=()=>{};
const name=(i,tap)=>{const n=$('#nm');n.setAttribute('aria-live',tap?'polite':'off');if(n.textContent!==site(i).title)n.textContent=site(i).title};
$('#pz').hidden=calm;$('#pz').onclick=e=>{paused=!paused;const b=e.currentTarget;b.innerHTML=icon(paused?'play':'pause');b.setAttribute('aria-label',paused?'เลื่อนต่อ':'หยุดเลื่อน');onPlay()};
const start=()=>{
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');gl.useProgram(pr);
  const U=n=>gl.getUniformLocation(pr,n),u={};['S','B','R','K','V','D','P','s0','s1','s2','p0','p1','p2'].forEach(n=>u[n]=U(n));gl.bindVertexArray(gl.createVertexArray());
  const tex=src=>new Promise((ok,no)=>{const im=new Image;im.src=src;im.decode().then(()=>{if(dead)return;try{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);ok(t)}catch(e){no(e)}},no)});
  const pair=k=>Promise.all([tex(`/studio/img/${k}.webp`),tex(`/studio/img/s-${k}.webp`)]);
  let at=0,strip=[],pos=0,dash=false,loading=false,vis=true,last=0,t0=performance.now(),dpr,w,h,pan,unit,home=[],hold=-1,off=[0,0],mouse=null,auto=true,low=false,scale=1,seen=0,late=0,stuck=0,huge=0;
  /* a device that cannot keep up gets a smaller picture first, then a still one that only redraws when touched */
  const rest=()=>calm||low,weak=()=>{if(!low){low=true;flat(at)}},pace=gap=>{if(rest())return;if(gap>400&&++huge>1){weak();return}if(++seen%900===0)huge=0;if(seen<5)return;stuck=gap>120?stuck+1:0;late=Math.max(0,late+(gap>55?1:-1));if(stuck>2||late>9&&scale<1)weak();else if(late>9){scale=.55;late=0;size()}};
  let top=0;const HX=[10,34.6,59.2,84],HH=[64,37,52,64],b=HX.map(()=>({x:0,y:0,h:0,vx:0,vy:0,vh:0}));
  /* the picture is placed from where the words really end, never from guessed numbers */
  const size=()=>{const m=spot(),s=!m.side;w=hero.clientWidth;h=hero.clientHeight;dpr=scale*Math.min(devicePixelRatio||1,innerWidth<900?1.75:2,Math.sqrt(5.2e6/(w*h)));cv.width=w*dpr;cv.height=h*dpr;
    const bar=innerWidth<=900?76:0,x0=Math.max(w*.52,m.right+24),base=s?m.cap-22:bar?h-26:h*.82,room=s?base-m.bottom-50:base-bar-34;top=s?m.bottom+14:bar?bar+8:60;
    pan=s?{x:w*.045,y:m.bottom+26,w:w*1.05}:{x:x0,y:bar?bar+12:h*.1,w:Math.min(w*.56,1100)};pan.h=h*1.4;unit=s?Math.min(w*.88/95,room/58):Math.min((bar?room*.72:h*.66)/64,(w-x0-w*.05)/95);
    const gx=s?(w-94*unit)/2:x0+w*.015,st=s?Math.min(1.3,room/(64*unit)):1.38;home=HX.map((x,i)=>({x:gx+x*unit,y:base,h:HH[i]*unit*st}));if(!b[0].h)b.forEach((q,i)=>Object.assign(q,{x:home[i].x,y:base+(calm?0:h*.5),h:calm?home[i].h:unit*20}))};
  /* keep the page on show and the two below it ready; pages that have gone past are thrown away */
  const fill=async()=>{if(loading||low)return;loading=true;try{while(strip.length<4&&!dead)strip.push(await pair(site(at+strip.length).key))}catch(e){console.warn(e)}loading=false;kick()};
  const turn=()=>{strip.shift().forEach(t=>gl.deleteTexture(t));at++;pos=Math.max(0,pos-L);fill()};
  const next=()=>{if(calm){if(strip.length>3){pos=L;turn();name(at,true);kick()}return}if(dash&&strip.length>3){pos=L;turn()}dash=true;name(at+1,true);b.forEach((q,i)=>q.vh-=600+i*120);kick()};
  const glide=dt=>{if(rest()||strip.length<4)return;if(dash){pos+=(L-pos)*Math.min(1,dt*5)+.03*dt;if(L-pos<.002){pos=L;turn();dash=false}return}
    if(paused||hold>=0)return;pos+=dt/PAGE;if(pos>=L)turn();const mid=pos+(home[0].y-26*unit-pan.y)/(pan.w*1.5);name(at+(mid>L?1:0))};
  const draw=now=>{const dt=Math.min(.033,(now-last)/1000||.016);last=now;const T=(now-t0)/1000;glide(dt);
    b.forEach((q,i)=>{let tx=home[i].x,ty=home[i].y,th=home[i].h;if(!rest()){th*=1+.045*Math.sin(T*1.1+i*1.3);const sy=scrollY;ty+=sy*[.1,.42,.26,.02][i];th*=1+Math.min(.5,sy/h*[.9,.2,.5,1.2][i]);if(auto){const c=(T+1)%5;if(c>4&&i===2)tx+=Math.sin((c-4)*Math.PI*2)*unit*9}if(mouse&&hold<0){const d=(mouse[0]-tx)/(unit*30),k=Math.exp(-d*d);th*=1+.34*k;tx+=(mouse[0]-tx)*.1*k}}
      if(top)th=Math.min(th,ty-top);if(hold===i&&mouse){tx=mouse[0]+off[0];ty=mouse[1]+off[1];th=home[i].h}
      const k=hold===i?260:90,c=hold===i?26:11;if(rest()){q.x=tx;q.y=ty;q.h=th}else{q.vx+=((tx-q.x)*k-q.vx*c)*dt;q.vy+=((ty-q.y)*k-q.vy*c)*dt;q.vh+=((th-q.h)*k-q.vh*c)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.h+=q.vh*dt}});
    gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.S,cv.width,cv.height);const r=10*unit;gl.uniform3fv(u.B,b.flatMap(q=>[q.x*dpr,(q.y-Math.max(q.h,r*2))*dpr,q.y*dpr]));gl.uniform1f(u.R,r*dpr);gl.uniform1f(u.K,unit*7*dpr);gl.uniform1f(u.V,pos);gl.uniform1f(u.D,dpr);gl.uniform4f(u.P,pan.x*dpr,(pan.y-(rest()?0:scrollY*.18))*dpr,pan.w*dpr,pan.h*dpr);
    [0,1].flatMap(k=>[0,1,2].map(i=>(strip[i]??strip[0])[k])).forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[['s0','s1','s2','p0','p1','p2'][i]],i)});gl.drawArrays(gl.TRIANGLES,0,3)};
  let on=false;const loop=n=>{pace(n-last);draw(n);on=vis&&!rest()&&!document.hidden;if(on)requestAnimationFrame(loop)},kick=()=>{if(!on){on=true;last=performance.now();requestAnimationFrame(loop)}};
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||hold>=0){mouse=pt(e);const q=mouse,hit=b.some(x=>Math.abs(q[0]-x.x)<10*unit&&q[1]>x.y-x.h&&q[1]<x.y);cv.style.cursor=hold>=0?'grabbing':hit?'grab':''}if(rest())kick()});hero.addEventListener('pointerleave',()=>{if(hold<0)mouse=null});
  cv.addEventListener('pointerdown',e=>{const p=pt(e);let i=-1,m=1e9;b.forEach((x,k)=>{const d=Math.abs(p[0]-x.x);if(d<12*unit&&p[1]>x.y-x.h-20&&p[1]<x.y+20&&d<m){m=d;i=k}});if(i<0)return;hold=i;mouse=p;off=[b[i].x-p[0],b[i].y-p[1]];auto=false;cv.setPointerCapture(e.pointerId)});
  const drop=()=>{hold=-1;if(matchMedia('(pointer:coarse)').matches)mouse=null};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
  $('#nx').onclick=next;onPlay=()=>kick();
  const heroIO=watch(e=>{vis=e[0].isIntersecting;if(vis&&strip.length)kick()});heroIO.observe(hero);document.addEventListener('visibilitychange',()=>!document.hidden&&vis&&strip.length&&kick(),{signal});
  const ro=resize(()=>{size();if(strip.length)kick()});ro.observe(hero);ro.observe($('.hc'));
  cv.addEventListener('webglcontextlost',()=>dead||weak());
  size();fill().then(()=>strip.length||weak());
};
/* without glass the same strip scrolls behind the logo bars */
const flat=(at=0)=>{root.classList.add('nogl');spot();resize(spot).observe($('.hc'));const run=$('#fall div');let an,mv;
  const img=i=>{const m=new Image(760,1140);m.alt='';m.src=`/studio/img/${site(i).key}.webp`;return m};
  const step=()=>{run.replaceChildren(...[0,1,2].map(k=>run.querySelector(`[data-i="${at+k}"]`)??img(at+k)));[...run.children].forEach((m,k)=>m.dataset.i=at+k);if(calm)return;
    an=run.animate([{transform:'none'},{transform:`translateY(${-100/3}%)`}],{duration:PAGE*1000,fill:'forwards'});if(paused||!mv)an.pause();an.onfinish=()=>{if(dead)return;const o=an;at++;name(at);step();o.cancel()}};
  $('#nx').onclick=()=>{if(calm){at++;step()}else{an.playbackRate=PAGE/1.2;an.play();name(at+1,true);return}name(at,true)};
  onPlay=()=>paused?an?.pause():an?.play();name(at);step();
  watch(e=>{mv=e[0].isIntersecting;if(!an||calm)return;mv&&!paused?an.play():an.pause()}).observe(hero)};
/* glass drawn by the processor instead of a graphics chip would freeze the page: use the plain bars there */
const soft=()=>/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)||'');
try{gl&&!soft()?start():flat()}catch(e){console.warn(e);flat()}

return()=>{dead=true;delete document.documentElement.dataset.sec;ac.abort();observers.forEach(o=>o.disconnect());gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}
