
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=JSON.parse($('#data').textContent);
let cat='Semua',tag='',q='',cur=null;
const ov=$('#ov');
// ripple + getar
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.rd,.sos a');if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)/2,d=document.createElement('span');d.className='rip';d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(d);setTimeout(()=>d.remove(),600)});
document.addEventListener('click',e=>{if(e.target.closest('button,.card')&&navigator.vibrate)navigator.vibrate(10)});
// sakura
function petal(){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'vw';p.style.setProperty('--dx',(Math.random()*160-80)+'px');p.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),13500)}
setInterval(petal,1500);
$('.logo').onclick=()=>{for(let i=0;i<10;i++)setTimeout(petal,i*70)};
// sheet
function nav(id){$$('.nv button').forEach(b=>b.classList.toggle('on',b.dataset.s==(id||'home')))}
let pushed=false;const lk=a=>{document.documentElement.classList[a]('lk');document.body.classList[a]('lk')};
function openS(el){const first=!cur;if(cur)cur.classList.remove('on');cur=el;el.scrollTop=0;el.classList.add('on');ov.classList.add('on');lk('add');nav(el.dataset.n);if(first&&!pushed){history.pushState({s:1},'');pushed=true}}
function endS(){if(cur)cur.classList.remove('on');cur=null;ov.classList.remove('on');lk('remove');nav()}
function closeS(){if(pushed)history.back();else endS()}
addEventListener('popstate',()=>{pushed=false;endS()});
ov.onclick=closeS;$$('.back').forEach(b=>b.onclick=closeS);
$$('.nv button').forEach(b=>b.onclick=()=>{const s=b.dataset.s;if(s=='home'){closeS();scrollTo({top:0})}else openS($('#'+s))});
// geser turun untuk tutup
$$('.hd').forEach(h=>{const sh=h.parentElement;let y0=null;
h.onpointerdown=e=>{y0=e.clientY;h.setPointerCapture(e.pointerId);sh.style.transition='none'};
h.onpointermove=e=>{if(y0!==null)sh.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`};
h.onpointerup=e=>{const dy=e.clientY-y0;y0=null;sh.style.transition='';sh.style.transform='';if(dy>90)closeS()}});
// filter
function filt(){let n=0;$$('.card').forEach(c=>{const ok=(cat=='Semua'||c.dataset.cat==cat)&&(!tag||c.dataset.tags.split('|').includes(tag))&&c.dataset.s.includes(q);c.classList.toggle('hide',!ok);n+=ok});$('#empty').style.display=n?'none':'block'}
$$('.chip').forEach(c=>c.onclick=()=>{const t=c.classList.contains('tg');if(t){const w=tag==c.dataset.v;$$('.chip.tg').forEach(x=>x.classList.remove('on'));tag=w?'':c.dataset.v;if(!w)c.classList.add('on')}else{$$('.chip.ct').forEach(x=>x.classList.remove('on'));cat=c.dataset.v;c.classList.add('on')}filt()});
$('#q').oninput=e=>{q=e.target.value.toLowerCase();filt()};
$('#go').onclick=()=>{closeS();scrollTo({top:0})};
// detail episode (slide dari bawah)
const es=$('#s_ep');
$$('.card').forEach(c=>c.onclick=()=>{const i=+c.dataset.i,e=D[i];
es.className='sh on k'+(i%4);es.dataset.n='';
$('#et').textContent=e.title;const th=$('#eth');th.innerHTML=e.thumb?'<img src="'+e.thumb+'" alt="">':'';th.classList.toggle('no',!e.thumb);if(e.thumb)th.firstChild.onerror=function(){th.innerHTML='';th.classList.add('no')};$('#ei').textContent=e.ep+'  |  '+e.date+'  |  '+e.cat;$('#ed').textContent=e.desc;
$('#etg').textContent=e.tags.map(t=>'#'+t).join('  ');
[['soft','Softsub','Video + file subtitle'],['hard','Hardsub','Sub menempel di video']].forEach(([k,n,s])=>{const a=$('#d_'+k);a.href=e[k]||'#';a.classList.toggle('off',!e[k]);a.innerHTML=n+'<small>'+s+'</small>'});
cur=null;openS(es)});
