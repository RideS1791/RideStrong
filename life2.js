/* FitJoy look 2: blue and yellow, five tabs, Plans, Builder, Workouts and Exercises screens */
(function(){
const $=id=>document.getElementById(id);
const BLUE="#1E7BE6",YEL="#FFC629";
const SV=(p,s)=>'<svg viewBox="0 0 24 24" width="'+(s||24)+'" height="'+(s||24)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const ICON={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 plans:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l7-7M16 5h3v3"/>',
 builder:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M7 9l5 2 5-2M9 21l3-7 3 7"/>',
 train:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
 library:'<path d="M5 3h10l4 4v14H5z"/><circle cx="11" cy="13" r="3"/><path d="M13.5 15.5L16 18"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 fire:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.5 1 2.5 2 3 0-3 .5-5.5.5-8z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'};
window.FJICON=ICON;window.FJSV=SV;

/* ---------- calories ---------- */
const MET={daily:4,ct:4.5,complete:5.5,legs:5,power:6,core:4,upper:4.5,full:5.5,mob:2.5,back:2.8,knee:3,gen:4.5,custom:4.5};
function kg(){const p=settings.profile;return p&&p.wt?+p.wt:80}
function kcal(mins,cat){return Math.round((MET[cat]||4)*3.5*kg()/200*mins)}
window.fjKcal=kcal;

/* ---------- levels for workout lists ---------- */
const LVLOF={daily:"b",mob:"b",back:"b",knee:"b",core:"i",legs:"i",upper:"i",ct:"i",full:"a",power:"a",complete:"a"};
const LVNAME={b:"Beginner",i:"Intermediate",a:"Advanced"},LVCOL={b:"#22B45A",i:"#FFC629",a:"#E5333D"};

/* ---------- tabs ---------- */
const TABS=[["home","Today"],["plans","Plans"],["builder","Builder"],["train","Workouts"],["library","Exercises"]];
const TITLES={home:"Today",plans:"Plans",builder:"Builder",train:"Workouts",library:"Exercises",progress:"Progress",settings:"Settings",plan:"My plan"};
function buildTabs(){const n=document.querySelector("nav.tabs");if(!n)return;n.innerHTML=TABS.map(([p,t])=>'<button data-page="'+p+'" onclick="showPage(\''+p+'\')">'+SV(ICON[p])+'<span>'+t+'</span></button>').join("")}
function addPages(){const after=$("library");if(!$("plans")){const s=document.createElement("section");s.className="page";s.id="plans";after.parentNode.insertBefore(s,after)}if(!$("builder")){const s=document.createElement("section");s.className="page";s.id="builder";after.parentNode.insertBefore(s,after)}
 const hd=document.querySelector("header .top");if(hd&&!$("pgTitle")){const t=document.createElement("div");t.id="pgTitle";hd.appendChild(t)}
 const lb=document.querySelector("#library .backbtn");if(lb)lb.style.display="none";
 const pg=$("progress");if(pg&&!pg.querySelector(".fjback"))pg.insertAdjacentHTML("afterbegin",'<button class="backbtn fjback" onclick="showPage(\'home\')">‹ Today</button>')}
const _sp=showPage;
window.showPage=showPage=function(p){if(p==="plans"||p==="builder"){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===p));window.scrollTo(0,0);(p==="plans"?renderPlans:renderBuilder)()}else _sp(p);
 const tp={plan:"home",progress:"home",settings:"home"}[p]||p;document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.page===tp));
 const t=$("pgTitle");if(t)t.textContent=TITLES[p]||"";document.body.dataset.page=p};

/* ---------- Plans ---------- */
let planTab="all";
const PL={abs:["Flat Stomach",["w_core","w_abs","w_obliques","w_core10"]],strength:["Strength",["w_full","w_legs","w_upcore","w_power","w_lean","w_single"]],posture:["Posture",["w_upper","w_back","w_core"]],mobility:["Mobility",["w_mob","w_post"]],back:["Back Care",["w_back","w_mob"]],knee:["Knee Care",["w_knee","w_post"]],stretch:["Stretching",["w_post","w_mob"]]};
function minsRange(list){let lo=99,hi=0;list.forEach(w=>{if(!W[w])return;["b","a"].forEach(l=>{const m=estMins(resolve(w,l));lo=Math.min(lo,m);hi=Math.max(hi,m)})});return lo===hi?lo+" min":lo+" to "+hi+" min"}
function renderPlans(){const el=$("plans");const st=window.progState?progState():null;
 const keys=Object.keys(PL).filter(k=>planTab==="all"||(st&&!st.over&&st.p.f===k));
 let h='<div class="fjchips"><button class="'+(planTab==="started"?"on":"")+'" onclick="FJ.planTab(\'started\')">Started</button><button class="'+(planTab==="all"?"on":"")+'" onclick="FJ.planTab(\'all\')">All</button></div>';
 if(!keys.length)h+='<div class="empty" style="padding:40px 10px;text-align:center">No plan started yet. Tap All and pick one.</div>';
 keys.forEach(k=>{const [name,list]=PL[k];const on=st&&!st.over&&st.p.f===k;const len=on?st.len:30;const wk=Math.ceil(len/7);const done=on?st.done:0,total=on?st.total:Math.round(len/7*3);const seg=Math.min(wk,13);let bars="";for(let i=0;i<seg;i++){const f=Math.max(0,Math.min(1,done/total*seg-i));bars+='<i><b style="width:'+Math.round(f*100)+'%"></b></i>'}
  h+='<button class="plcard" onclick="FJ.openPlan(\''+k+'\')"><div class="plimg"><img src="img/prog/'+k+'.webp" alt=""></div><div class="plbody"><h3>'+name+'</h3><div class="plpills"><span class="py">'+(on?wk+" Weeks":"30, 60 or 90 days")+'</span><span class="pd">'+minsRange(list)+' / session</span></div><div class="pldays">'+(on?done+"/"+total+" Days":"Not started")+'</div><div class="plbar">'+bars+'</div></div></button>'});
 el.innerHTML=h}
function openPlan(k){const st=window.progState?progState():null;if(st&&!st.over&&st.p.f===k){L.progPick();return}L.progSet("f",k)}

/* ---------- Workouts ---------- */
let wkTab="all";
function wcard(id,name,mins,cat,img,onclick){return'<button class="wkc" onclick="'+onclick+'"><span class="wki"><img src="'+img+'" alt=""></span><span class="wkt"><b>'+esc(name)+'</b><small>'+SV(ICON.clock,14)+' '+mins+' min &nbsp;'+SV(ICON.fire,14)+' '+kcal(mins,cat)+' kcal</small></span></button>'}
function renderWk(){const page=$("train");let box=$("fjWk");if(!box){box=document.createElement("div");box.id="fjWk";page.insertBefore(box,page.firstChild)}
 [...page.children].forEach(c=>{if(c!==box)c.style.display="none"});
 let h='<div class="fjchips"><button class="'+(wkTab==="all"?"on":"")+'" onclick="FJ.wkTab(\'all\')">All</button><button class="'+(wkTab==="mine"?"on":"")+'" onclick="FJ.wkTab(\'mine\')">My workouts</button></div>';
 h+='<div class="fjquick"><button onclick="L.quick(\'\')">Just one exercise</button><button onclick="L.myWeek()">My week</button><button onclick="openBuilder()">Make my own</button></div>';
 if(wkTab==="all"){const groups={b:[],i:[],a:[]};Object.entries(W).forEach(([k,w])=>{if(w.hidden||k==="w_gen")return;const l=LVLOF[w.cat]||"i";groups[l].push(k)});
  ["b","i","a"].forEach(l=>{h+='<div class="lvhead"><span class="dot" style="background:'+LVCOL[l]+'"></span><h3>'+LVNAME[l]+'</h3><button class="seeall" onclick="FJ.seeAll(\''+l+'\')">See All</button></div><div class="wkrowx">'+groups[l].map(k=>{const r=resolve(k,l);return wcard(k,W[k].name,estMins(r),W[k].cat,GIF(heroEx(k)),"previewWorkout('"+k+"')")}).join("")+'</div>'})}
 else{h+='<div class="lvhead"><span class="dot" style="background:'+BLUE+'"></span><h3>CT</h3></div><div class="wkcol">'+Object.keys(W).filter(k=>W[k].cat==="ct").map(k=>wcard(k,W[k].name,estMins(resolve(k)),"ct",GIF(heroEx(k)),"previewWorkout('"+k+"')")).join("")+'</div>';
  h+='<div class="lvhead"><span class="dot" style="background:'+YEL+'"></span><h3>Made by me</h3></div>';
  h+=custom.length?'<div class="wkcol">'+custom.map(c=>{const m=estMins(c.items.map(i=>({type:i.type,target:i.target,sets:i.sets,rest:30})));return wcard(c.id,c.name,m,"custom",GIF(c.items[0]&&c.items[0].id)||"icons/icon-192-v4.png","previewCustom('"+c.id+"')")}).join("")+'</div>':'<div class="empty" style="padding:14px 4px">Nothing yet. Use the Builder tab or Make my own.</div>'}
 box.innerHTML=h}
function seeAll(l){const list=Object.keys(W).filter(k=>(LVLOF[W[k].cat]||"i")===l&&k!=="w_gen");const S=$("lifeSheet");S.innerHTML='<div class="sheet-top"><span class="eyebrow">'+LVNAME[l].toUpperCase()+'</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div class="wkcol">'+list.map(k=>wcard(k,W[k].name,estMins(resolve(k,l)),W[k].cat,GIF(heroEx(k)),"closeModal('lifeModal');previewWorkout('"+k+"')")).join("")+'</div>';openModal("lifeModal")}
const _rt=renderTrain;window.renderTrain=renderTrain=function(){_rt();renderWk()};

/* ---------- Workout detail cards ---------- */
function cardsHTML(items,rest){return items.map((i,n)=>{const tgt=i.type==="time"?i.target+'<sup>″</sup><small>sec</small>':i.target+'<sup>×</sup><small>reps</small>';return(n?'<div class="recov">Recovery time <b>'+(i.rest||rest||20)+'</b> seconds</div>':'')+'<div class="excard" onclick="openDetail(\''+i.id+'\',true)"><div class="exh"><span class="exn">'+(n+1)+'</span><b>'+esc(exName(i.id))+'</b><span class="ext">'+(i.sets>1?'<em>'+i.sets+' sets</em>':'')+tgt+'</span></div>'+media(i.id,"",true)+'</div>'}).join("")}
const _rp=renderPreview;window.renderPreview=renderPreview=function(){_rp();const p=previewState,w=W[p.wid],items=resolve(p.wid,p.lv,{ver:p.ver}),mins=estMins(items),body=$("previewBody");if(!body)return;
 const h2=body.querySelector("h2"),facts=body.querySelector(".pv-facts");if(facts)facts.innerHTML='<span class="lvd"><i style="background:'+LVCOL[p.lv]+'"></i>'+LEVELS[p.lv]+'</span><span>'+SV(ICON.fire,15)+' '+kcal(mins,w.cat)+' kcal</span><span>'+SV(ICON.clock,15)+' '+mins+' min</span>';
 if(h2)h2.classList.add("pvname");const g=body.querySelector(".pv-grid");if(g){g.outerHTML='<div class="excards">'+cardsHTML(items,w.rest)+'</div>'}
 const sb=body.querySelector(".big-start");if(sb){sb.classList.add("fjstart");sb.textContent="START"}};
const _pc=previewCustom;window.previewCustom=previewCustom=function(id){_pc(id);const c=custom.find(x=>x.id===id);if(!c)return;const body=$("previewBody");const items=c.items.map(i=>({id:i.id,type:i.type,target:i.target,sets:i.sets,rest:c.rest||20}));const mins=estMins(items);
 body.innerHTML='<h2 class="pvname">'+esc(c.name)+'</h2><div class="pv-facts"><span>'+SV(ICON.fire,15)+' '+kcal(mins,"custom")+' kcal</span><span>'+SV(ICON.clock,15)+' '+mins+' min</span><span>'+items.length+' exercises</span></div><div class="row" style="gap:8px;margin:10px 0"><button class="btn soft" style="flex:1" onclick="closeModal(\'previewModal\');openBuilder(\''+id+'\')">Edit</button><button class="btn soft" style="flex:1;color:#E5333D!important" onclick="deleteCustom(\''+id+'\')">Delete</button></div><div class="excards">'+cardsHTML(items,c.rest||20)+'</div><button class="btn lime full big-start fjstart" onclick="closeModal(\'previewModal\');startWorkout({cid:\''+id+'\'})">START</button>'};

/* ---------- Exercises ---------- */
const _rl=renderLibrary;window.renderLibrary=renderLibrary=function(){_rl();const list=$("libList");if(!list)return;list.querySelectorAll(".item").forEach((it,n)=>{const img=it.querySelector("img");const b=it.querySelector("b");if(!b)return;it.className="exlib";const src=img?img.outerHTML.replace('class="','class="exlimg '):'';it.innerHTML='<div class="exlt"><span class="tagno">#'+(n+1)+'</span><b>'+b.textContent+'</b></div>'+src})};

/* ---------- Builder ---------- */
const REG={shoulders:["Shoulders",["shoulders","traps"]],chest:["Chest",["chest"]],arms:["Arms",["biceps","triceps","forearms"]],abs:["Abs",["abdominals"]],obliques:["Obliques",["obliques","abdominals"]],legs:["Thighs",["quadriceps","adductors","abductors","hip flexors"]],back:["Back",["lats","middle back","traps","lower back"]],glutes:["Glutes",["glutes"]],hams:["Hamstrings",["hamstrings"]],calves:["Calves",["calves","shins"]]};
let B={view:"front",sel:[],lv:"i",mins:15};
function shape(id,d,front){const on=B.sel.includes(id);return'<g class="bzg" onclick="FJ.toggle(\''+id+'\')" role="button" aria-label="'+REG[id][0]+'"><path class="bz'+(on?" on":"")+'" d="'+d+'"/><path class="bzhit" d="'+d+'"/></g>'}
function mir(d){return d.replace(/([ML]|Q)\s*([\d.]+)\s+([\d.]+)(?:\s+([\d.]+)\s+([\d.]+))?/g,(m,c,a,b,x,y)=>c+(200-a)+' '+b+(x?' '+(200-x)+' '+y:''))}
function bodySVG(){const f=B.view==="front";const P=(d)=>d+' '+mir(d);
 let s='<svg viewBox="0 0 200 410" class="bodysvg">';
 const out=['M100 10 Q118 10 118 34 Q118 56 100 58 Q82 56 82 34 Q82 10 100 10 Z','M92 56 L108 56 L109 68 L91 68 Z','M58 80 Q60 68 76 66 L124 66 Q140 68 142 80 L146 122 L138 182 L134 202 L66 202 L62 182 L54 122 Z',P('M56 78 L42 84 L34 142 L48 146 L56 112 Z'),P('M34 146 L47 149 L42 204 L30 202 Z'),P('M66 202 L99 206 L97 300 L93 392 L77 392 L72 300 Z')];
 out.forEach(d=>s+='<path class="bout" d="'+d+'"/>');
 s+='<circle class="bout" cx="35" cy="212" r="7"/><circle class="bout" cx="165" cy="212" r="7"/>';
 if(f){s+=shape("shoulders",P('M58 80 Q60 70 74 70 L74 96 Q62 98 56 92 Z'));
  s+=shape("chest",P('M77 74 L98 74 L98 106 Q86 112 76 104 Z'));
  s+=shape("arms",P('M47 96 L55 98 L51 138 L41 136 Z')+' '+P('M37 152 L45 154 L41 196 L33 194 Z'));
  s+=shape("abs",'M88 112 L98 112 L98 128 L88 128 Z M102 112 L112 112 L112 128 L102 128 Z M88 132 L98 132 L98 148 L88 148 Z M102 132 L112 132 L112 148 L102 148 Z M88 152 L98 152 L98 172 L88 172 Z M102 152 L112 152 L112 172 L102 172 Z');
  s+=shape("obliques",P('M75 112 L84 112 L84 172 L72 166 L70 140 Z'));
  s+=shape("legs",P('M71 210 L96 212 L94 292 L77 292 L73 250 Z'));
  s+=shape("calves",P('M78 304 L93 304 L91 382 L80 382 Z'))}
 else{s+=shape("shoulders",P('M58 80 Q60 70 74 70 L74 96 Q62 98 56 92 Z'));
  s+=shape("back",'M77 74 L123 74 L120 150 L110 176 L90 176 L80 150 Z');
  s+=shape("arms",P('M47 96 L55 98 L51 138 L41 136 Z'));
  s+=shape("glutes",P('M69 184 L98 186 L98 218 L70 216 Z'));
  s+=shape("hams",P('M72 224 L96 226 L94 292 L77 292 L73 250 Z'));
  s+=shape("calves",P('M78 304 L93 304 L91 382 L80 382 Z'))}
 return s+'</svg>'}
function renderBuilder(){const el=$("builder");const names=B.sel.map(k=>REG[k][0]).join(", ");
 el.innerHTML='<div class="fjchips"><button class="'+(B.view==="front"?"on":"")+'" onclick="FJ.view(\'front\')">Front</button><button class="'+(B.view==="back"?"on":"")+'" onclick="FJ.view(\'back\')">Back</button></div><p class="bhint">Tap the areas you want to work</p><div class="bodywrap">'+bodySVG()+'</div><p class="bsel">'+(names||"Nothing picked yet")+'</p>'+
 '<h3 class="bh">Intensity</h3><div class="intens">'+["b","i","a"].map((l,n)=>'<button class="'+(["b","i","a"].indexOf(B.lv)>=n?"on":"")+'" onclick="FJ.lv(\''+l+'\')" aria-label="'+LVNAME[l]+'"></button>').join("")+'</div><p class="bsub">'+LVNAME[B.lv]+'</p>'+
 '<h3 class="bh">Duration</h3><div class="durrow"><button class="dbtn" onclick="FJ.mins(-5)" aria-label="Less time">−</button><div class="dclock"><b>'+B.mins+'</b></div><button class="dbtn" onclick="FJ.mins(5)" aria-label="More time">+</button></div><p class="bsub">Minutes</p>'+
 '<button class="btn lime full fjstart fjgen" onclick="FJ.generate()"'+(B.sel.length?'':' disabled')+'>GENERATE</button>'}
function pool(){const kit=(settings.profile&&settings.profile.kit)||["db"];const okEq=["body only","none","other",""].concat(kit.includes("db")?["dumbbell"]:[]).concat(kit.includes("kb")?["kettlebells"]:[]);
 const mus=[...new Set(B.sel.flatMap(k=>REG[k][1]))];
 return Object.keys(EDB.gif).filter(id=>{const e=ex(id);if(!e||!e.n)return false;if(/jump|hop|burpee|skip|plyo/i.test(e.n))return false;if(!okEq.includes(e.eq||""))return false;if(e.cat==="stretching")return false;return(e.pm||[]).some(m=>mus.includes(m))})}
function generate(){if(!B.sel.length)return;let p=pool();if(!p.length){toast("No moves for that area with your kit");return}
 p=p.sort(()=>Math.random()-.5);const sets=B.lv==="b"?2:3,reps={b:10,i:12,a:15}[B.lv],secs={b:20,i:30,a:40}[B.lv],rest={b:30,i:25,a:20}[B.lv];
 const items=[];let n=0;while(n<60){const id=p[n%p.length];const t=typeOf(ex(id));const it={id:id,type:t,sets:sets,target:t==="time"?secs:reps,rest:rest};items.push(it);if(estMins(items)>=B.mins||(n>=p.length-1&&estMins(items)>=B.mins*0.8))break;n++;if(n>=p.length){items.forEach(x=>x.sets++);if(estMins(items)>=B.mins)break}}
 while(items.length>2&&estMins(items)>B.mins+2)items.pop();
 const nm="My "+B.sel.map(k=>REG[k][0]).slice(0,2).join(" and ")+" "+B.mins;const c={id:"c_"+uid(),name:nm,rest:rest,items:items.map(i=>({id:i.id,sets:i.sets,target:i.target,type:i.type}))};custom.push(c);saveCustom();previewCustom(c.id);toast("Saved to My workouts")}
window.FJ={planTab:t=>{planTab=t;renderPlans()},openPlan:openPlan,wkTab:t=>{wkTab=t;renderWk()},seeAll:seeAll,toggle:k=>{B.sel=B.sel.includes(k)?B.sel.filter(x=>x!==k):B.sel.concat(k);renderBuilder()},view:v=>{B.view=v;renderBuilder()},lv:l=>{B.lv=l;renderBuilder()},mins:d=>{B.mins=Math.max(5,Math.min(45,B.mins+d));renderBuilder()},generate:generate};

/* ---------- Today: progress shortcut ---------- */
const _rh=renderHome;window.renderHome=renderHome=function(){_rh();const sc=$("streakChip");if(sc&&!sc.dataset.fj){sc.dataset.fj=1;sc.setAttribute("role","button");sc.tabIndex=0;sc.onclick=()=>showPage("progress");sc.insertAdjacentHTML("beforeend",'<span class="scmore">See progress ›</span>')}};

/* ---------- styles ---------- */
const css=`
:root{--lime:${BLUE}!important;--lime2:${BLUE}!important;--grad:${BLUE}!important;--deep:#1666C5!important;--coral:${BLUE}!important}
.btn.lime,.big-start,.fjstart{background:${BLUE}!important;color:#fff!important;box-shadow:0 6px 16px rgba(30,123,230,.25)!important}
.fjstart{border-radius:16px!important;min-height:56px!important;font-weight:800!important;letter-spacing:.06em;font-size:18px!important}
.fjstart[disabled]{opacity:.45}
header .top{position:relative}
#pgTitle{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-weight:800;font-size:20px;color:${BLUE};pointer-events:none;white-space:nowrap}
body:not([data-page]) #pgTitle{display:none}
body[data-page] header .logo span,body[data-page] header .logo{font-size:0}
body[data-page] header .logo img{font-size:16px}
nav.tabs{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:2px;left:0!important;right:0!important;width:auto!important;max-width:none!important;padding:6px 6px calc(6px + env(safe-area-inset-bottom))!important}nav.tabs button{min-width:0!important;width:auto!important;flex:none!important}
nav.tabs button{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px!important;font-weight:600;color:#6b6e7b!important;border-radius:16px;padding:6px 0;min-height:52px;background:transparent;border:0}
nav.tabs button svg{width:22px;height:22px}
nav.tabs button.active{background:#E8F1FD!important;color:${BLUE}!important}nav.tabs button svg{color:inherit!important;stroke:currentColor!important}
nav.tabs button.active::before,nav.tabs button.active::after{display:none!important}
.fjchips{display:flex;gap:8px;margin:4px 0 14px}
.fjchips button{min-height:40px;padding:0 18px;border-radius:20px;border:0;background:#EEF0F4;color:#15161c;font-weight:700;font-size:14px;font-family:inherit}
.fjchips button.on{background:${BLUE};color:#fff}
.plcard{display:block;width:100%;text-align:left;border:0;padding:0;margin:0 0 16px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:var(--shadow);font-family:inherit;color:#15161c}
.plimg{background:linear-gradient(#F3F6FB,#E6EEF9);height:190px;display:flex;align-items:flex-end;justify-content:center}
.plimg img{height:180px;width:auto}
.plbody{padding:14px 16px 16px}
.plbody h3{margin:0 0 8px;font-size:22px;font-weight:900}
.plpills{display:flex;gap:6px;flex-wrap:wrap}
.py{background:${YEL};color:#15161c;font-weight:800;font-size:13px;padding:5px 12px;border-radius:14px}
.pd{background:#15161c;color:#fff;font-weight:700;font-size:13px;padding:5px 12px;border-radius:14px}
.pldays{margin:10px 0 6px;font-weight:600;color:#3a3d48}
.plbar{display:flex;gap:4px}
.plbar i{flex:1;height:6px;border-radius:3px;background:#E1E4EA;overflow:hidden}
.plbar b{display:block;height:100%;background:#22B45A}
.fjquick{display:flex;gap:8px;overflow-x:auto;margin:0 0 6px;padding-bottom:4px}
.fjquick button{flex:none;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid #E3E6EE;background:#fff;font-weight:700;font-size:14px;color:${BLUE};font-family:inherit}
.lvhead{display:flex;align-items:center;gap:8px;margin:18px 0 8px}
.lvhead h3{margin:0;font-size:19px;font-weight:800;flex:1}
.lvhead .dot{width:16px;height:16px;border-radius:50%}
.seeall{border:0;background:none;color:${BLUE};font-weight:700;font-size:14px;min-height:44px;font-family:inherit}
.wkrowx{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;margin:0 -2px}
.wkrowx .wkc{flex:0 0 78%;scroll-snap-align:start}
.wkcol{display:grid;gap:10px}
.wkc{display:flex;align-items:center;gap:12px;background:#F4F6F9;border:0;border-radius:18px;padding:10px;text-align:left;font-family:inherit;color:#15161c;min-height:76px}
.wki{flex:none;width:58px;height:58px;border-radius:14px;background:#fff;overflow:hidden;display:flex;align-items:center;justify-content:center}
.wki img{width:100%;height:100%;object-fit:contain}
.wkt b{display:block;font-size:16px;font-weight:800;line-height:1.2}
.wkt small{display:flex;align-items:center;gap:3px;color:#5b5e6b;font-size:13px;margin-top:4px}
.wkt small svg:last-of-type{color:#F07B1A}
.pvname{text-align:center;font-size:22px!important;font-weight:900}
.pv-facts{justify-content:center;gap:14px!important;flex-wrap:wrap}
.pv-facts span{display:inline-flex;align-items:center;gap:4px;font-weight:700}
.lvd i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:2px}
.excards{margin:14px 0 90px}
.excard{background:#fff;border:1px solid #E3E6EE;border-radius:18px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.05);cursor:pointer}
.exh{display:flex;align-items:center;gap:10px;padding:12px 12px 4px}
.exn{flex:none;min-width:34px;height:28px;border-radius:14px;background:#EEF0F4;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}
.exh b{flex:1;font-size:16px;font-weight:800}
.ext{text-align:right;font-size:22px;font-weight:900;line-height:1}
.ext sup{font-size:14px}.ext small{display:block;font-size:11px;color:#6b6e7b;font-weight:600}
.ext em{display:block;font-style:normal;font-size:11px;color:${BLUE};font-weight:700;margin-bottom:2px}
.excard img{width:100%;height:220px;object-fit:contain;background:#fff;display:block}
.recov{margin:10px 0;background:#E6E8EC;border-radius:12px;text-align:center;padding:10px;color:#5b5e6b;font-size:14px}
#previewModal .fjstart{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));z-index:5}
.exlib{display:block;background:#fff;border-radius:18px;margin:0 0 14px;padding:12px;box-shadow:var(--shadow);cursor:pointer}
.exlt{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.exlt b{font-size:17px;font-weight:800}
.tagno{background:${YEL};font-weight:800;font-size:13px;padding:4px 10px;border-radius:12px}
.exlib img{width:100%!important;height:230px!important;object-fit:contain;background:#fff;border-radius:12px;display:block}
#library > .eyebrow,#library > h2{display:none}
.bhint{text-align:center;color:#5b5e6b;margin:0}
.bodywrap{display:flex;justify-content:center;margin:6px 0}
.bodysvg{width:min(62vw,250px);height:auto}
.bout{fill:#F4F6FA;stroke:#8DBBF2;stroke-width:2;pointer-events:none}.bzg{cursor:pointer}.bzhit{fill:transparent;stroke:transparent;stroke-width:5;pointer-events:all}
.bz{fill:#DDE2EA;stroke:#fff;stroke-width:1.5;cursor:pointer}
.bz.on{fill:${YEL}}
.bsel{text-align:center;font-style:italic;color:#3a3d48;margin:4px 0 14px;min-height:22px}
.bh{text-align:center;margin:8px 0;font-size:18px;font-weight:800}
.intens{display:flex;gap:4px;max-width:260px;margin:0 auto}
.intens button{flex:1;height:26px;border:0;border-radius:0;background:#DDE2EA}
.intens button:first-child{border-radius:13px 0 0 13px}.intens button:last-child{border-radius:0 13px 13px 0}
.intens button.on{background:${YEL}}
.bsub{text-align:center;font-style:italic;color:#5b5e6b;margin:6px 0 14px}
.durrow{display:flex;align-items:center;justify-content:center;gap:18px}
.dbtn{width:52px;height:52px;border:0;background:none;color:${BLUE};font-size:34px;font-weight:300}
.dclock{width:72px;height:72px;border-radius:50%;border:5px solid #DDE2EA;display:flex;align-items:center;justify-content:center}
.dclock b{font-size:30px;color:${YEL};font-weight:900}
.fjgen{max-width:280px;margin:10px auto 30px;display:block}
.scmore{grid-column:1/-1;text-align:center;color:${BLUE};font-weight:700;font-size:14px;margin-top:6px}
#streakChip{cursor:pointer}
.tag{color:${BLUE}!important;border-color:#cfe2fb!important}
.mntile.on{border-color:${BLUE}!important}
.calc.has{background:${BLUE}!important}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
buildTabs();addPages();
document.body.dataset.page="home";const t=$("pgTitle");if(t)t.textContent="Today";
document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.page==="home"));
try{renderHome()}catch(e){}
})();

/* picture credit */
(function(){function add(){const el=document.getElementById("lifeSettings");if(el&&!document.getElementById("repCredit"))el.insertAdjacentHTML("beforeend",'<p id="repCredit" class="tiny" style="margin:14px 4px;text-align:center">Exercise data by <a href="https://repdb.co" rel="nofollow" target="_blank">RepDB (repdb.co)</a></p>')}
const t=document.getElementById("lifeSettings");if(t)new MutationObserver(add).observe(t,{childList:true});add()})();
