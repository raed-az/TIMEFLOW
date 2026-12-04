(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='timeflow.v1',pad=n=>String(n).padStart(2,'0');
const ymd=d=>{d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const def=()=>({name:'',lang:(navigator.language||'en').slice(0,2)==='fr'?'fr':'en',theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',sound:true,dur:{focus:25,short:5,long:15},tasks:[],blocks:[],sessions:[],goals:{d:'',items:[]},seen:false,cyc:0});
let S;
function norm(){S.dur=Object.assign({focus:25,short:5,long:15},S.dur);['tasks','blocks','sessions'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});if(!S.goals||!Array.isArray(S.goals.items))S.goals={d:'',items:[]};if(S.lang!=='fr')S.lang='en';if(S.goals.d!==ymd())S.goals={d:ymd(),items:[]}}
try{S=Object.assign(def(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=def()}
norm();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const t=k=>(I18N[S.lang]&&I18N[S.lang][k])||I18N.en[k]||k;
const IC={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',check:'<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',timer:'<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2 2M9 2h6"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',bars:'<path d="M3 3v18h18M8 17v-5M13 17V7M18 17v-9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'};
const svg=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[i]+'</svg>';
const V=[['dashboard','home'],['tasks','check'],['timer','timer'],['week','cal'],['stats','bars'],['discover','compass'],['settings','gear']];
const CATS=['math','physics','programming','personal','other'],PRI=['high','medium','low'],PR={high:0,medium:1,low:2};
const BC={study:'#0B7A75',course:'#3B6FD4',personal:'#8A5CC7',break:'#D98A1B'};
const fmt=m=>m>=60?Math.floor(m/60)+'h '+pad(m%60)+'m':m+' min';
const fdate=s=>new Date(s+'T00:00').toLocaleDateString(S.lang,{day:'numeric',month:'short'});
const opts=(arr,fn,sel)=>arr.map(v=>`<option value="${v}"${v===sel?' selected':''}>${fn(v)}</option>`).join('');
let tt=0;function toast(k){const e=$('#toast');e.textContent=t(k);e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)}
let cb=null;function ask(k,fn){$('#cMsg').textContent=t(k);cb=fn;$('#dConf').showModal()}
$('#cOk').onclick=()=>{$('#dConf').close();const f=cb;cb=null;f&&f()};$('#cNo').onclick=()=>$('#dConf').close();
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());

/* nav & views */
$('#links').innerHTML=V.map(([v,i])=>`<a href="#${v}" data-v="${v}">${svg(i)}<span data-i="n_${v}"></span></a>`).join('');
function show(){let v=location.hash.slice(1);if(!V.some(x=>x[0]===v))v='dashboard';$$('.view').forEach(s=>s.hidden=s.id!=='v-'+v);$$('#links a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));render();scrollTo(0,0)}
addEventListener('hashchange',show);

/* i18n */
function applyI18n(){document.documentElement.lang=S.lang;document.documentElement.dataset.theme=S.theme;
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));
 $('#bLang').textContent=S.lang==='fr'?'EN':'FR';$('#bTheme').innerHTML=svg(S.theme==='dark'?'sun':'moon');
 $('#quick').innerHTML=V.slice(1,5).map(([v,i])=>`<a href="#${v}">${svg(i)}${t('n_'+v)}</a>`).join('');
 $('#tipList').innerHTML=[1,2,3,4].map(i=>`<li>${t('tip'+i)}</li>`).join('');
 $('#princ').innerHTML=[['plan','plan_d'],['org','org_d'],['foc','foc_d']].map(([a,b])=>`<div class="card princ"><h2>${t(a)}</h2><p>${t(b)}</p></div>`).join('');
 $('#legend').innerHTML=Object.keys(BC).map(k=>`<span><i style="--c:${BC[k]}"></i>${t('b_'+k)}</span>`).join('');
 $('#fStat').innerHTML=opts(['all','active','done'],v=>t('st_'+v),$('#fStat').value||'all');
 $('#fCat').innerHTML='<option value="all">'+t('all_cat')+'</option>'+opts(CATS,v=>t('c_'+v),$('#fCat').value);
 $('#fSort').innerHTML=opts(['pri','due'],v=>t('sort_'+v),$('#fSort').value||'pri');
 $('#modes').dataset.x=1;rQuote()}
$('#bLang').onclick=()=>{S.lang=S.lang==='fr'?'en':'fr';save();all()};
$('#bTheme').onclick=()=>{S.theme=S.theme==='dark'?'light':'dark';save();all()};

/* dashboard */
let qi=Math.floor(Math.random()*6);
function rQuote(){$('#quote').textContent='“'+t('quotes')[qi%t('quotes').length]+'”'}
$('#quote').onclick=()=>{qi++;rQuote()};setInterval(()=>{qi++;rQuote()},45000);
const cmp=(a,b)=>PR[a.pri]-PR[b.pri]||(a.due||'9999').localeCompare(b.due||'9999');
function rDash(){
 if(S.goals.d!==ymd()){S.goals={d:ymd(),items:[]}}
 const h=new Date().getHours();$('#hello').textContent=t(h<12?'g1':h<18?'g2':'g3')+(S.name?', '+S.name:'');
 $('#today').textContent=new Date().toLocaleDateString(S.lang,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const td=ymd(),done=S.tasks.filter(x=>x.done).length,pend=S.tasks.length-done,tot=S.sessions.reduce((a,x)=>a+x.m,0);
 const day=S.tasks.filter(x=>x.due===td||(x.done&&x.doneAt&&ymd(new Date(x.doneAt))===td)),p=day.length?Math.round(day.filter(x=>x.done).length/day.length*100):0;
 $('#dStats').innerHTML=`<div class="stat hero"><b>${p}%</b><span>${t('s_prog')}</span><div class="meter"><i style="width:${p}%"></i></div></div><div class="stat"><b>${done}</b><span>${t('s_done')}</span></div><div class="stat"><b>${pend}</b><span>${t('s_pend')}</span></div><div class="stat"><b>${fmt(tot)}</b><span>${t('s_focus')}</span></div>`;
 const top=S.tasks.filter(x=>!x.done).sort(cmp).slice(0,3);
 $('#top').innerHTML=top.length?top.map(x=>`<li><button class="chk" data-a="tg" data-id="${x.id}" aria-label="${t('toggle')}"></button><span>${esc(x.title)}</span><span class="pill">${t('p_'+x.pri)}</span></li>`).join(''):`<li class="muted">${t('none')}</li>`;
 $('#goals').innerHTML=S.goals.items.map(g=>`<li class="${g.done?'done':''}"><button class="chk" data-a="gt" data-id="${g.id}" aria-label="${t('toggle')}">${g.done?svg('check'):''}</button><span>${esc(g.text)}</span><button class="x" data-a="gd" data-id="${g.id}" aria-label="${t('del')}">${svg('x')}</button></li>`).join('');
}
$('#fGoal').onsubmit=e=>{e.preventDefault();const v=$('#goalIn').value.trim();if(!v)return;S.goals.items.push({id:uid(),text:v,done:false});$('#goalIn').value='';save();render()};

/* tasks */
function tItem(x){const late=!x.done&&x.due&&x.due<ymd();
 return `<li class="task p-${x.pri}${x.done?' done':''}"><button class="chk" data-a="tg" data-id="${x.id}" aria-label="${t('toggle')}">${x.done?svg('check'):''}</button><div class="tb"><b>${esc(x.title)}</b>${x.desc?`<p>${esc(x.desc)}</p>`:''}<small><span class="pill">${t('c_'+x.cat)}</span> ${t('p_'+x.pri)}${x.due?` · <span class="${late?'late':''}">${fdate(x.due)}</span>`:''}</small></div><div class="acts"><button data-a="ed" data-id="${x.id}" aria-label="${t('edit')}">${svg('edit')}</button><button data-a="dl" data-id="${x.id}" aria-label="${t('del')}">${svg('trash')}</button></div></li>`}
function rTasks(){
 const q=$('#q').value.trim().toLowerCase(),st=$('#fStat').value,c=$('#fCat').value,so=$('#fSort').value;
 let a=S.tasks.filter(x=>(st==='all'||(st==='done')===x.done)&&(c==='all'||x.cat===c)&&(!q||(x.title+' '+(x.desc||'')).toLowerCase().includes(q)));
 a.sort(so==='due'?(x,y)=>(x.due||'9999').localeCompare(y.due||'9999')||PR[x.pri]-PR[y.pri]:cmp);
 $('#taskList').innerHTML=a.map(tItem).join('');
 $('#taskEmpty').hidden=S.tasks.length>0;
}
['#q','#fStat','#fCat','#fSort'].forEach(s=>$(s).addEventListener('input',rTasks));
function openTask(id){const x=S.tasks.find(a=>a.id===id)||{pri:'medium',cat:'other'},f=$('#fTask').elements;
 $('#tHead').textContent=t(id?'edit_task':'new_task');f.tI.value=id||'';f.tT.value=x.title||'';f.tD.value=x.desc||'';f.tU.value=x.due||'';
 f.tP.innerHTML=opts(PRI,v=>t('p_'+v),x.pri);f.tC.innerHTML=opts(CATS,v=>t('c_'+v),x.cat);$('#dTask').showModal()}
$('#fTask').onsubmit=e=>{e.preventDefault();const f=e.target.elements,o={title:f.tT.value.trim(),desc:f.tD.value.trim(),pri:f.tP.value,cat:f.tC.value,due:f.tU.value};if(!o.title)return;
 const x=S.tasks.find(a=>a.id===f.tI.value);if(x)Object.assign(x,o);else S.tasks.push(Object.assign({id:uid(),done:false,created:Date.now()},o));
 save();$('#dTask').close();toast('saved');render()};

/* week */
const dayName=i=>new Date(2024,0,1+i).toLocaleDateString(S.lang,{weekday:'long'});
function rWeek(){const now=(new Date().getDay()+6)%7;
 $('#weekGrid').innerHTML=[0,1,2,3,4,5,6].map(i=>{const b=S.blocks.filter(x=>x.day===i).sort((a,c)=>a.s.localeCompare(c.s));
  return `<div class="day${i===now?' now':''}"><h3>${dayName(i)}</h3>${b.map(x=>`<button class="blk" style="--c:${BC[x.cat]}" data-a="be" data-id="${x.id}"><span><b>${esc(x.title)}</b><small>${x.s}–${x.e}</small></span><span class="x" data-a="bd" data-id="${x.id}" role="button" aria-label="${t('del')}">${svg('x')}</span></button>`).join('')||`<p class="muted">${t('free')}</p>`}</div>`}).join('')}
function openBlock(id){const x=S.blocks.find(a=>a.id===id)||{day:(new Date().getDay()+6)%7,cat:'study',s:'09:00',e:'10:00'},f=$('#fBlock').elements;
 $('#bHead').textContent=t(id?'edit_block':'new_block');f.bI.value=id||'';f.bT.value=x.title||'';f.bS.value=x.s;f.bE.value=x.e;
 f.bDay.innerHTML=opts([0,1,2,3,4,5,6],v=>dayName(v),x.day);f.bC.innerHTML=opts(Object.keys(BC),v=>t('b_'+v),x.cat);
 [...f.bDay.options].forEach(o=>o.selected=+o.value===x.day);$('#dBlock').showModal()}
$('#fBlock').onsubmit=e=>{e.preventDefault();const f=e.target.elements,o={title:f.bT.value.trim(),day:+f.bDay.value,cat:f.bC.value,s:f.bS.value,e:f.bE.value};
 if(!o.title)return;if(o.e<=o.s){toast('bad_time');return}
 const x=S.blocks.find(a=>a.id===f.bI.value);if(x)Object.assign(x,o);else S.blocks.push(Object.assign({id:uid()},o));
 save();$('#dBlock').close();toast('saved');render()};

/* stats */
function rStats(){
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return d}),
 f=days.map(d=>S.sessions.filter(x=>x.d===ymd(d)).reduce((a,x)=>a+x.m,0)),k=days.map(d=>S.tasks.filter(x=>x.done&&x.doneAt&&ymd(new Date(x.doneAt))===ymd(d)).length);
 const tot=S.sessions.reduce((a,x)=>a+x.m,0),sum=a=>a.reduce((x,y)=>x+y,0);
 $('#stCards').innerHTML=[[S.tasks.filter(x=>x.done).length,'st_tasks'],[S.sessions.length,'st_sess'],[fmt(tot),'st_time'],[fmt(sum(f)),'st_7f'],[sum(k),'st_7t']].map(([v,l])=>`<div class="stat"><b>${v}</b><span>${t(l)}</span></div>`).join('');
 const bars=a=>{const m=Math.max(1,...a);return a.map((v,i)=>`<div class="bar"><b>${v}</b><i style="height:${Math.round(v/m*80)}%"></i><span>${days[i].toLocaleDateString(S.lang,{weekday:'short'})}</span></div>`).join('')};
 $('#chart1').innerHTML=bars(f);$('#chart2').innerHTML=bars(k);
 const ev=S.sessions.map(x=>({t:x.t||0,s:t('ev_sess')+' · '+x.m+' min'})).concat(S.tasks.filter(x=>x.done&&x.doneAt).map(x=>({t:x.doneAt,s:t('ev_task')+esc(x.title)}))).sort((a,b)=>b.t-a.t).slice(0,12);
 $('#hist').innerHTML=ev.length?ev.map(e=>`<li><span>${e.s.replace(/&amp;/g,'&')===e.s?e.s:e.s}</span><small class="muted x">${e.t?new Date(e.t).toLocaleDateString(S.lang,{day:'numeric',month:'short'}):''}</small></li>`).join(''):`<li class="muted">${t('hist_empty')}</li>`}

/* timer */
let mode='focus',left=S.dur.focus*60,end=0,iv=0;
const tot=()=>S.dur[mode]*60;
function drawT(){$('#clock').textContent=pad(Math.floor(left/60))+':'+pad(left%60);$('#ring').style.strokeDashoffset=(1-left/tot())*565.5;
 $('#sess').textContent=mode==='focus'?t('session')+' '+(S.cyc%4+1)+'/4':t('m_'+mode);$('#bStart').textContent=t(iv?'pause':'start');
 $$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$('#cnt').textContent=t('done_sessions')+S.sessions.length;
 document.title=iv?pad(Math.floor(left/60))+':'+pad(left%60)+' · TimeFlow':'TimeFlow'}
const stop=()=>{clearInterval(iv);iv=0};
function setMode(m){stop();mode=m;left=tot();drawT()}
function beep(){if(!S.sound)return;try{const c=new(window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(d=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(c.destination);o.start(c.currentTime+d);o.stop(c.currentTime+d+.15)})}catch(e){}}
function fin(){stop();let nx='focus';if(mode==='focus'){S.sessions.push({d:ymd(),m:S.dur.focus,t:Date.now()});S.cyc++;nx=S.cyc%4===0?'long':'short'}save();beep();toast('sess_end');setMode(nx);render()}
function tick(){left=Math.max(0,Math.round((end-Date.now())/1000));if(!left)return fin();drawT()}
$('#bStart').onclick=()=>{if(iv){stop();drawT();return}end=Date.now()+left*1000;iv=setInterval(tick,250);drawT()};
$('#bReset').onclick=()=>setMode(mode);
$$('#modes button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
document.addEventListener('visibilitychange',()=>{if(iv)tick()});

/* settings */
function rSet(){$('#sName').value=S.name;$('#sTheme').value=S.theme;$('#sLang').value=S.lang;$('#dF').value=S.dur.focus;$('#dS').value=S.dur.short;$('#dL').value=S.dur.long;$('#sSound').checked=S.sound}
$('#sName').oninput=e=>{S.name=e.target.value.trim();save();rDash()};
$('#sTheme').onchange=e=>{S.theme=e.target.value;save();all()};
$('#sLang').onchange=e=>{S.lang=e.target.value;save();all()};
$('#sSound').onchange=e=>{S.sound=e.target.checked;save()};
[['#dF','focus',180],['#dS','short',60],['#dL','long',120]].forEach(([s,k,mx])=>$(s).onchange=e=>{const v=Math.min(mx,Math.max(1,parseInt(e.target.value,10)||S.dur[k]));e.target.value=v;S.dur[k]=v;save();if(!iv&&k===mode){left=tot()}drawT();toast('saved')});
$('#bExp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download='timeflow-'+ymd()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('exported')};
$('#bImp').onclick=()=>$('#fImp').click();
$('#fImp').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();
 r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(x){}if(!d||typeof d!=='object'||!Array.isArray(d.tasks)||!Array.isArray(d.blocks)){toast('bad_file');return}
  ask('c_import',()=>{S=Object.assign(def(),d);norm();save();setMode('focus');all();toast('imported')})};r.readAsText(f)};
$('#bRes').onclick=()=>ask('c_reset',()=>{stop();try{localStorage.removeItem(KEY)}catch(e){}S=def();S.seen=true;norm();save();setMode('focus');all();toast('reset_ok')});

/* actions */
const find=(arr,id)=>arr.find(x=>x.id===id);
const A={
 nt:()=>openTask(),ed:d=>openTask(d.id),bn:()=>openBlock(),be:d=>openBlock(d.id),
 tg:d=>{const x=find(S.tasks,d.id);if(!x)return;x.done=!x.done;x.doneAt=x.done?Date.now():null;save();render()},
 dl:d=>ask('c_del_task',()=>{S.tasks=S.tasks.filter(x=>x.id!==d.id);save();toast('deleted');render()}),
 bd:d=>ask('c_del_block',()=>{S.blocks=S.blocks.filter(x=>x.id!==d.id);save();toast('deleted');render()}),
 gt:d=>{const g=find(S.goals.items,d.id);if(g){g.done=!g.done;save();render()}},
 gd:d=>{S.goals.items=S.goals.items.filter(x=>x.id!==d.id);save();render()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A[b.dataset.a])return;e.stopPropagation();A[b.dataset.a](b.dataset)},true);

function render(){rDash();rTasks();rWeek();rStats();drawT()}
function all(){applyI18n();rSet();render()}
$('#obGo').onclick=()=>{S.seen=true;save();$('#dOnb').close()};
$('#dOnb').addEventListener('cancel',()=>{S.seen=true;save()});
all();show();
if(!S.seen)$('#dOnb').showModal();
})();
