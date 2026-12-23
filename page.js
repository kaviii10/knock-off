{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const app=$('#app'),post=m=>app.contentWindow&&app.contentWindow.postMessage(m,'*');
const cf=$('#crmf'),cp=m=>cf.contentWindow&&cf.contentWindow.postMessage(m,'*');
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
/* their name on everything */
let BIZ='';
const setBiz=n=>{BIZ=n.replace(/\s+/g,' ').trim().slice(0,40);$$('.biz0').forEach(e=>e.textContent=BIZ||'your business');post({biz:BIZ});cp({biz:BIZ});$('#mined').textContent=BIZ?'Done. Keep scrolling, your name is on everything.':'Type it once. This whole page becomes yours.';if(last)slip()};
$('#mine').addEventListener('submit',e=>{e.preventDefault();setBiz($('#bn').value);$('#bn').blur()});
/* business screen and the phone beside it */
$('#ld').textContent=new Date().toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long'}).replace(',','');
const ping=(t,b)=>{const N=$('#nt'),d=document.createElement('div'),h=document.createElement('b');h.textContent=t;d.append(h,b);N.append(d);while(N.children.length>(innerWidth<901?1:3))N.firstChild.remove()};
const tick=()=>$('#lt').textContent=new Date().toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit',hour12:true}).replace(/\s?[ap]m/i,'');tick();setInterval(tick,20000);
ping('New email','It reads like an order');if(innerWidth>900)ping('One bill is 9 days late','Your reminder is written');
addEventListener('message',e=>{if(e.source!==cf.contentWindow||!e.data||!e.data.crm)return;if(e.data.ready)cp({biz:BIZ,trade:TK});else ping(String(e.data.t),String(e.data.b))});
$$('.tour button').forEach(b=>b.addEventListener('click',()=>cp({view:b.dataset.g})));
/* desk film: autoplay, muted, loops */
const v=$('#vid');v.src=matchMedia('(max-aspect-ratio:4/5)').matches?'desk-v.mp4':'desk.mp4';
const ab=$$('.ab button');let want=null;
const mark=d=>ab.forEach(b=>b.setAttribute('aria-pressed',(b.dataset.t==='d')===d));
v.addEventListener('timeupdate',()=>{const t=v.currentTime;mark(t>3.2&&t<v.duration-.6);if(want!==null&&Math.abs(t-want)<.3){v.pause();want=null}});
v.addEventListener('playing',()=>v.classList.add('on'));
v.addEventListener('ended',()=>{v.currentTime=0;v.play().catch(()=>{})});
if(!calm)v.play().catch(()=>{});
ab.forEach(b=>b.addEventListener('click',()=>{const d=b.dataset.t==='d';mark(d);if(calm||v.readyState<2){v.classList.remove('on');$('#still').src=d?'day.jpg':'night.jpg';$('#sv').srcset=d?'day-v.jpg':'night-v.jpg';return}
 if(d){want=5.6;v.currentTime=1;v.play()}else{want=null;v.currentTime=.1;v.pause()}}));
new IntersectionObserver(([e])=>{if(calm)return;e.isIntersecting?(want===null&&v.paused&&v.currentTime>.2&&v.currentTime<5&&v.play().catch(()=>{})):v.pause()}).observe($('.hero'));
/* the race. times come from counting these words */
const HAND=68/60,THUMB=36.2*5/60,TAP=2.45,CHECK=10;
const TP=[[5,0,0],[2,4,CHECK],[2,0,0],[3,0,0],[0,0,0]],sum=a=>a.reduce((x,y)=>x+y,0);
let TK='make',PAPER,pT,aT,PT,AT,pR;
const cut=(t,n,typed)=>{if(typed)return t.slice(0,n);let k=0,i=0;for(;i<t.length&&k<n;i++)if(/\S/.test(t[i]))k++;return t.slice(0,i)};
let raf=0;
const frame=s=>{const p=Math.min(s,PT),a=Math.min(s,AT);$('#pt').textContent=clock(p);$('#at').textContent=clock(a);let c=0;
 $$('.sh').forEach((e,i)=>{const u=p-c;e.classList.toggle('w',u>0&&u<pT[i]);e.querySelector('p').textContent=u<=0?'':cut(PAPER[i][1],Math.ceil(u*pR[i]),PAPER[i][2]);e.querySelector('i').textContent=u>=pT[i]-.01?Math.round(pT[i])+' sec':'';c+=pT[i]});
 let q=0;$$('#taps li').forEach((e,i)=>{e.classList.toggle('on',a>=q&&(a>q||s>=AT));q+=aT[i]});
 const w=$('#won');w.hidden=s<AT;w.textContent=s<PT?`Finished at ${clock(AT)}. The paper is still going.`:`${clock(PT-AT)} saved on one ${TRADES[TK].unit}.`};
const race=()=>{cancelAnimationFrame(raf);if(calm)return frame(PT);const t0=performance.now(),go=t=>{const s=(t-t0)/1000*12;frame(s);if(s<PT)raf=requestAnimationFrame(go);else frame(PT)};raf=requestAnimationFrame(go)};
const setRace=()=>{const T=TRADES[TK];cancelAnimationFrame(raf);PAPER=T.paper;pR=PAPER.map(p=>p[2]?THUMB:HAND);pT=PAPER.map((p,i)=>(p[2]?p[1].length:p[1].replace(/\s/g,'').length)/pR[i]);aT=TP.map(p=>p[0]*TAP+p[1]/THUMB+p[2]);PT=sum(pT);AT=sum(aT);
 $('#sheets').innerHTML=PAPER.map(p=>`<div class="sh${p[2]?' ty':''}"><b>${p[0]}<i></i></b><p></p></div>`).join('');$('#taps').innerHTML=T.phone.map((p,i)=>`<li><span>${p}</span><span>${Math.round(aT[i])} sec</span></li>`).join('');window.__t={PT,AT,pT,aT};frame(PT)};
$('#run').addEventListener('click',race);setRace();
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();race()}},{threshold:.35}).observe($('.lanes'));
/* the year */
let pads=-1;
const year=()=>{const o=+$('#oq').value,h=+$('#hr').value,w=o*(PT-AT)/3600,y=w*48,d=y/8;$('#oqv').textContent=o;$('#hrv').textContent='$'+h;$('#yd').textContent=d<10?(Math.round(d*10)/10):Math.round(d);const wm=Math.round(w*60);$('#yw').textContent=wm<60?wm+'m':Math.floor(wm/60)+'h '+(wm%60?wm%60+'m':'');$('#yh').textContent=Math.round(y)+'h';$('#ym').textContent='$'+(Math.round(y*h/100)*100).toLocaleString('en-AU');
 const n=Math.ceil(d-.02);if(n!==pads){const P=$('#pads');while(P.children.length>n)P.lastChild.remove();while(P.children.length<n){const i=document.createElement('i');i.style.animationDelay=Math.min(P.children.length-Math.max(pads,0),20)*30+'ms';P.append(i)}pads=n}
 [...$('#pads').children].forEach((e,i)=>{const f=i===n-1&&d<n;e.classList.toggle('f',f);e.style.setProperty('--c',f?(n-d)*100+'%':'0%')})};
['oq','hr'].forEach(i=>$('#'+i).addEventListener('input',year));year();
/* boss and worker */
let dayA=false;
const days=a=>{dayA=a;const D=$('#days'),DAY=TRADES[TK].day;D.classList.toggle('a',a);D.innerHTML='<span class="hd"></span><span class="hd">The boss</span><span class="hd">'+TRADES[TK].worker+'</span>'+DAY.map(r=>`<time>${r[0]}</time>`+[r[a?3:1],r[a?4:2]].map(c=>`<p>${c[0]}<s>${c[1]}</s></p>`).join('')).join('')};days(false);
$$('.sw button').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.d==='a';$$('.sw button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#days').classList.add('sw1');setTimeout(()=>{days(a);$('#days').classList.remove('sw1')},calm?0:170)}));
/* paste a real order */
const EX=['Hi mate, can I get 4 vanity tops, 900 x 460, 20mm. Need them Tuesday at 4 Example Rd. Thanks','hey need 12 sheets of plasterboard 2400x1200x10 to 12 Sample St tomorrow please','Can you do 2 tonnes of washed sand for Friday, deliver to 88 Demo Ave','Morning, 6 trays of bread rolls for Saturday to 9 Test Lane. $84 like last time?'];
$('#mg').value=EX[0];$$('[data-x]').forEach(b=>b.addEventListener('click',()=>{$('#mg').value=EX[b.dataset.x]}));
const show=()=>{if(innerWidth<901)$('.ph').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})};
$('#send').addEventListener('click',()=>{post({msg:$('#mg').value,fill:1});show()});
$$('.nx button').forEach(b=>b.addEventListener('click',()=>{post({step:+b.dataset.s});show()}));
let last=null;const row=(a,b)=>{const t=document.createElement('dt'),d=document.createElement('dd');t.textContent=a;d.textContent=b;return[t,d]};
const slip=()=>{const S=$('#slip');S.textContent='';const h=document.createElement('h4'),n=document.createElement('b'),dl=document.createElement('dl'),r=document.createElement('div');h.append('Delivery docket',n);n.textContent=last.id;[['From',BIZ||'Example Stone & Joinery'],['To',last.to],['Site',last.site],['Date',last.date],['Goods',last.goods+(last.size?', '+last.size+' mm':'')]].forEach(x=>dl.append(...row(...x)));r.textContent='Received by';S.append(h,dl,r)};
addEventListener('message',e=>{if(e.source!==app.contentWindow||!e.data||!e.data.app)return;const m=e.data;if(m.ready)post({biz:BIZ});if(m.done)$$('.nx li').forEach((l,i)=>l.classList.toggle('dn',m.done.includes(i+1)));if(m.docket){last=m.docket;slip();$('#keep').hidden=false}});
let framed=true;try{framed=window.top!==window}catch(_){}if(framed)$('#pr').remove();else $('#pr').addEventListener('click',()=>print());
$('#cp').addEventListener('click',()=>{const t=$('#slip');const x=['Delivery docket '+last.id,...[...t.querySelectorAll('dt')].map(d=>d.textContent+': '+d.nextSibling.textContent)].join('\n');navigator.clipboard.writeText(x).then(()=>$('#cpd').textContent='Copied',()=>$('#cpd').textContent='Copy was blocked by your browser')});
/* pick a trade: every sample on the page changes with it */
$('#tr').innerHTML=Object.entries(TRADES).map(([k,t])=>`<button data-k="${k}">${t.label}</button>`).join('');
const FULL={kids:['s-kids','It rings right on nap time.','50% 60%'],clin:['s-clin','It rings while you’re with a patient.','50% 40%'],make:['s-make','It rings while the saw is running.','62% 50%'],car:['s-car','It rings while you’re under a car.','50% 55%'],hair:['s-hair','It rings halfway through a fade.','50% 20%'],gym:['s-gym','It rings in the middle of class.','62% 50%'],food:['s-food','It rings in the middle of the rush.','52% 50%'],gro:['s-gro','It rings while you’re serving.','60% 45%'],spa:['s-spa','It rings in the middle of a massage.','60% 62%']};
const full=k=>{const F=FULL[k],T=TRADES[k],m=$('#f1'),w=T.unit,an=(/^[aeiou]/.test(w)?'an ':'a ')+w,$$$=n=>'$'+Math.round(n).toLocaleString('en-AU'),dy=(n,o={weekday:'long'})=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-AU',o)},fl=t=>t.replace(/\{(\d+)\}/g,(_,n)=>dy(+n));
m.src=F[0]+'.jpg';m.style.objectPosition=F[2];$('#l1').textContent=F[1];const book=['hair','spa','car','gym','kids','clin'].includes(k);$('#p1').textContent=k==='kids'?'They book a tour on your website instead. You stay in the room.':book?'They book on your website instead. You keep working.':'They order on your website instead. You keep working.';
const J=T.J[0],M=T.M[0],N=T.N.filter(x=>!x[4]);
$('#x1').innerHTML=`<div class="pop"><b>New ${w}</b><i>now</i><strong>${J[1]}</strong><span>${J[0]}, ${$$$(J[2])}</span><em>From your website</em></div>`;
$('#l2').textContent=`An email turns into ${an}.`;
$('#x2').innerHTML=`<div class="em"><header><u>${M[0].split(' ').map(x=>x[0]).join('')}</u><div><b>${M[0]}</b><span>${M[1]}</span></div><i>7:12 am</i></header><p>${fl(M[2]).replace(/^Hi,\s*/,'').replace(/\s*(Thanks|Cheers)[^]*$/,'').replace(/\n/g,'<br>')}</p><div class="sg"><b>${M[3]}</b><span>${fl(M[4])}</span><em>${M[5]}</em></div></div>`;
$('#l3').innerHTML=WK[k][1];$('#x3').innerHTML=weekHTML(k);$('#p3').textContent=book?'Whoever books, however they book, it lands here.':'However the order comes in, it lands here.';
const R={kids:'Hi, just a reminder your tour is tomorrow at 9:30. Parking is at the front. See you then.',clin:'Hi, just a reminder you’re in tomorrow at 10:30. Reply if you can’t make it.',hair:`Hi, just a reminder you’re in tomorrow at 10:30 for a ${J[1].toLowerCase()}. Reply if you can’t make it.`,spa:`Hi, just a reminder you’re in tomorrow at 10:30 for a ${J[1].toLowerCase()}. Reply if you can’t make it.`,car:'Hi, just a reminder your car is in tomorrow at 8:00 for front brakes. Keys through the slot is fine.',gym:'Hi, your free trial is tomorrow at 6:00. Bring water, we have spare gloves. See you there.'}[k]||`Hi, invoice ${N[0][0]} for ${$$$(N[0][2])} was due last ${dy(-9)}. Can you let me know when it’s going through? Thanks`;
$('#x4').innerHTML=`<div class="phn"><header>${book?J[0]:N[0][1]}</header><div class="bb">${R}</div><div class="bb in2">${book?'Thanks, see you then':'Sorry, paying it tonight'}</div><footer><span>Message</span><i></i></footer></div>`;
$('#safe').textContent={kids:'It holds tours, the waitlist and fees. Children’s records stay in the system you use now.',clin:'It holds bookings and invoices. Patient notes stay in the system you use now.'}[k]||'';
$('#x5').innerHTML=`<div class="ow"><header><span>Owed to you</span><b>${$$$(N.reduce((a,x)=>a+x[2],0))}</b></header>${N.map(x=>`<div><span><b>${x[1]}</b><i class="${x[3]<0?'lt':''}">${x[3]<0?-x[3]+' days late':'Due '+dy(x[3],{day:'numeric',month:'short'})}</i></span><strong>${$$$(x[2])}</strong></div>`).join('')}</div>`};
const trade=k=>{const T=TRADES[TK=k];full(k);$$('#tr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#un').textContent=T.unit;$('#uns').textContent=T.units;$('#intro').textContent=T.intro;$('#wk').textContent=T.worker.replace('The ','');$('#cta').textContent=T.cta;$('#bn').placeholder=T.ph;$('#oq').value=T.week;['try','paid'].forEach(i=>$('#'+i).hidden=T.hide.includes(i));setRace();year();days(dayA);cp({trade:k});tourText()};
const tourText=()=>{$('[data-g=mail]').textContent='Turn an email into '+({make:'an order',food:'an order',gro:'an order',gym:'a sign up'}[TK]||'a '+TRADES[TK].unit)};
$('#tr').addEventListener('click',e=>{const b=e.target.closest('button');if(b)trade(b.dataset.k)});
trade('make');
/* a link made for one business: page#smith-joinery, or page#smith-barbers--hair */
{const [h,k]=decodeURIComponent(location.hash.slice(1)).split('--');if(k&&Object.hasOwn(TRADES,k))trade(k);if(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(h)&&h.length<41&&!document.getElementById(h)){const n=h.split('-').map(w=>w==='and'?'&':w[0].toUpperCase()+w.slice(1)).join(' ');$('#bn').value=n;setBiz(n)}}
}
