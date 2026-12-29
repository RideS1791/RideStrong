/* FitJoy: quiz, daily habits, body tracking, challenges, badges, meals, breathing, tips */
(function(){
const css=`
#quiz,#breath{position:fixed;inset:0;z-index:70;background:var(--bg);display:none;flex-direction:column}
#quiz.open,#breath.open{display:flex}
.q-top{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 14px) 18px 6px}
.q-top button{border:0;background:#ffffff;color:#15161c;width:40px;height:40px;border-radius:50%;font-size:20px}
.q-bar{flex:1;height:6px;border-radius:6px;background:#efeff3;overflow:hidden}.q-bar i{display:block;height:100%;background:var(--grad);transition:width .3s}
.q-body{flex:1;overflow:auto;padding:18px 18px 24px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}
.q-body h2{font-size:27px;line-height:1.15;letter-spacing:-.6px;margin:6px 0 18px}
.q-foot{padding:10px 18px calc(env(safe-area-inset-bottom) + 16px);max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}
.qopt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:18px;padding:19px 16px;min-height:72px;margin-bottom:10px;font-size:16px;font-weight:800}
.qopt .em{font-size:26px;width:34px;text-align:center}.qopt small{display:block;font-weight:600;color:var(--muted);font-size:12px;margin-top:2px}
.qopt.on{border-color:var(--lime);background:#EAF3FE}
.qgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qgrid .qopt{flex-direction:column;justify-content:center;text-align:center;margin:0;min-height:96px;gap:6px}
.stepper{display:flex;align-items:center;justify-content:center;gap:18px;margin:30px 0 10px}
.stepper button{width:76px;height:76px;border-radius:50%;border:0;background:#ffffff;color:#15161c;font-size:30px;font-weight:700}
.stepper .v{white-space:nowrap;font-size:58px;font-weight:900;letter-spacing:-2px;min-width:150px;text-align:center}.stepper .v.long{font-size:40px;letter-spacing:-1px;min-width:0;flex:1}.stepper .v small{font-size:18px;color:var(--muted);letter-spacing:0;margin-left:4px}
.ready-row{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.ready-row:last-child{border:0}.ready-row .em{font-size:24px;width:32px;text-align:center}.ready-row b{display:block;font-size:15px}.ready-row small{color:var(--muted);font-size:12px}
.spin{width:90px;height:90px;border-radius:50%;border:6px solid #efeff3;border-top-color:var(--lime);margin:60px auto 20px;animation:rot 1s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}
.habit{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.habit:last-child{border:0}
.habit .ic{width:42px;height:42px;border-radius:14px;background:#ffffff;display:flex;align-items:center;justify-content:center;font-size:21px;flex:none}
.habit .tx{flex:1;min-width:0}.habit .tx b{display:block;font-size:14px}.habit .tx small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.habit .tick{width:26px;height:26px;border-radius:50%;border:2px solid #efeff3;flex:none;display:flex;align-items:center;justify-content:center;font-size:13px;color:#15161c}.habit .tick.on{background:var(--lime);border-color:var(--lime)}
.glasses{display:flex;gap:5px;margin-top:8px;flex-wrap:wrap}.glasses button{width:26px;height:32px;border:0;border-radius:6px 6px 9px 9px;background:#efeff3;padding:0;position:relative;overflow:hidden}.glasses button.on{background:linear-gradient(#5ab0ff,#2f7bff)}
.hbar{height:6px;border-radius:6px;background:#efeff3;margin-top:7px;overflow:hidden}.hbar i{display:block;height:100%;background:var(--grad)}
.moods{display:flex;gap:6px;margin-top:6px}.moods button{flex:1;border:1px solid var(--line);background:#ffffff;border-radius:14px;font-size:26px;padding:10px 0;min-height:52px}.moods button.on{border-color:var(--lime);background:#EAF3FE}
.chcard{flex:none;width:200px;border-radius:20px;overflow:hidden;background:var(--paper);border:1px solid var(--line);cursor:pointer;scroll-snap-align:start}
.chcard .tile{height:110px;position:relative;background:#ffffff;display:flex;align-items:center;justify-content:center}.chcard .tile img{height:100%;width:100%;object-fit:contain}
.chcard .tile .pill{position:absolute;left:8px;top:8px}.chcard .tx{padding:10px 12px 12px}.chcard b{display:block;font-size:14px;line-height:1.25}.chcard small{color:var(--muted);font-size:11px}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:12px 0}
.cal button{aspect-ratio:1;border-radius:12px;border:1px solid var(--line);background:#ffffff;color:var(--muted);font-weight:900;font-size:13px;padding:0}
.cal button.done{background:var(--grad);color:#fff;border:0}.cal button.next{border:2px solid #fff;color:#15161c}.cal button.rest{font-size:15px}
.badges{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.badge{text-align:center}.badge .bx{width:58px;height:58px;margin:0 auto 6px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:#ffffff;filter:grayscale(1);opacity:.35}
.badge.on .bx{filter:none;opacity:1;background:radial-gradient(circle at 30% 30%,#EAF3FE,#EAF3FE);box-shadow:0 0 0 2px var(--lime)}.badge small{font-size:10px;line-height:1.25;display:block;color:var(--muted)}.badge.on small{color:var(--ink)}
.wchart{width:100%;height:150px;display:block;margin-top:8px}
.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.photos div{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#ffffff}.photos img{width:100%;height:100%;object-fit:cover}.photos span{position:absolute;left:6px;bottom:6px;font-size:10px;font-weight:800;background:#000a;padding:3px 6px;border-radius:8px}
.photos button{position:absolute;right:4px;top:4px;border:0;background:#000a;color:#15161c;border-radius:50%;width:24px;height:24px}
.compare{display:grid;grid-template-columns:1fr 1fr;gap:8px}.compare div{text-align:center}.compare img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px}.compare small{color:var(--muted);font-size:11px}
.recipe{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}.recipe:last-child{border:0}.recipe .em{width:52px;height:52px;border-radius:14px;background:#ffffff;display:flex;align-items:center;justify-content:center;font-size:26px;flex:none}.recipe b{display:block;font-size:14px}.recipe small{color:var(--muted);font-size:12px}
.recipe .eaten{margin-left:auto;font-size:11px;font-weight:900;color:var(--lime)}
.facts3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.facts3 div{background:#ffffff;border-radius:14px;padding:10px;text-align:center}.facts3 b{display:block;font-size:16px;white-space:nowrap}.facts3 small{color:var(--muted);font-size:10px}
.ol{padding-left:20px;margin:6px 0}.ol li{margin:6px 0;line-height:1.45}
.b-wrap{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:20px}
.b-circle{width:min(70vw,300px);height:min(70vw,300px);border-radius:50%;background:radial-gradient(circle,#ff3b4f55 0%,#ff3b4f22 55%,transparent 72%);display:flex;align-items:center;justify-content:center;transform:scale(.55);transition:transform 4s ease-in-out}
.b-circle span{width:46%;height:46%;border-radius:50%;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#fff;letter-spacing:1px}
.b-left{font-size:44px;font-weight:900;letter-spacing:-1px}
.bigtap{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.bigtap button{border:0;border-radius:14px;padding:20px 0;background:#ffffff;color:#15161c;font-weight:900;font-size:16px}

.dayrings{display:flex;justify-content:space-around;gap:6px;padding:16px 8px}
.dring{flex:1;border:0;background:none;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:4px;padding:0}
.dring .rg{position:relative;width:min(24vw,96px);height:min(24vw,96px)}.dring svg{width:100%;height:100%}
.dring .rg span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900}.dring .rg span i{font-style:normal;font-size:13px;color:var(--muted);font-weight:700}
.dring b{font-size:14px;margin-top:4px}.dring small{font-size:11px;color:var(--muted)}
.pcard{display:flex;align-items:center;gap:12px;width:100%;text-align:left;color:var(--ink)}.pcard div{flex:1}.pcard b{display:block}.pcard small{display:block;color:var(--muted);font-size:12px;margin-top:2px}.pcard .chev{color:var(--muted);font-size:22px}
.tcard{display:flex;align-items:center;gap:12px;cursor:pointer}.tcard .ti{font-size:26px}.tcard .tx{flex:1;min-width:0}.tcard b{display:block;font-size:15px;margin-top:2px}.tcard small{color:var(--muted);font-size:12px}
.tiles2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.tile2{border:1px solid var(--line);background:var(--paper);border-radius:20px;padding:14px;text-align:left;color:var(--ink);display:flex;flex-direction:column;gap:4px;min-height:110px}
.tile2 .em{font-size:28px}.tile2 b{font-size:14px}.tile2 small{color:var(--muted);font-size:12px;line-height:1.3}
.mcard b{display:block;margin-bottom:6px}
.icb{width:44px;height:44px;border-radius:14px;background:#ffffff;border:1px solid #efeff3;display:flex;align-items:center;justify-content:center;color:#1666C5;flex:none}
.dring .rg span .ico{color:#15161c}
.tile2 .icb{margin-bottom:4px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- containers ---------- */
const add=(sel,pos,html)=>{const el=document.querySelector(sel);if(el)el.insertAdjacentHTML(pos,html)};
add(".go-hero","afterend",'<div id="lifeToday"></div>');
add("#catChips","beforebegin",'<div id="lifeChallenges"></div>');
add("#progStats","afterend",'<div id="lifeBody"></div>');
add("#bests","afterend",'<div id="lifeBadges"></div>');
{const ps=document.getElementById("planSummary");if(ps)ps.closest(".card").insertAdjacentHTML("afterend",'<div id="lifeSettings"></div>')}
document.body.insertAdjacentHTML("beforeend",'<div id="quiz"></div><div id="breath"></div><div class="modal" id="lifeModal" onclick="if(event.target===this)closeModal(\'lifeModal\')"><div class="sheet" id="lifeSheet"></div></div><input type="file" id="photoIn" accept="image/*" style="display:none">');

const IC={dumb:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',steps:'<path d="M4 16l3-9 4 2 2 4 6 2v3H4z"/><path d="M4 19h15"/>',food:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M12 3v4M8 4v3M16 4v3"/>',wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.7.700 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z"/>',cup:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>',spark:'<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/>',ruler:'<path d="M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>'};
const ic=(n,sz)=>'<svg class="ico" viewBox="0 0 24 24"'+(sz?' style="width:'+sz+'px;height:'+sz+'px"':'')+'>'+IC[n]+'</svg>';
/* ---------- data ---------- */
let daily=store.get("rs2Daily",{}),body=store.get("rs2Body",{w:[],m:[]}),chal=store.get("rs2Ch",{cur:null,fin:[]}),seenBadges=store.get("rs2Badges",null);
const saveDaily=()=>store.set("rs2Daily",daily),saveBody=()=>store.set("rs2Body",body),saveCh=()=>store.set("rs2Ch",chal);
const today=()=>dayKey(new Date());
const D=k=>daily[k||today()]||(daily[k||today()]={});
const prof=()=>settings.profile||null;
const goalsOf=p=>p?(p.goals&&p.goals.length?p.goals:(p.goal?[p.goal]:[])):[];
const hasGoal=g=>goalsOf(prof()).includes(g);
const mods=()=>(prof()&&prof().mods)||{water:false,steps:false,meals:false,mind:false,tips:false,body:false};

/* ---------- units ---------- */
const kgToLb=k=>k*2.20462;
function wtTxt(kg){if(kg==null||isNaN(kg))return"";if(settings.bodyUnit==="st"){const lb=Math.round(kgToLb(kg)),s=Math.floor(lb/14);return s+" st "+(lb%14)+" lb"}return(Math.round(kg*10)/10)+" kg"}
function diffTxt(kg){const s=kg>0?"+":kg<0?"−":"";const a=Math.abs(kg);if(settings.bodyUnit==="st"){const lb=Math.round(kgToLb(a));return s+(lb>=14?Math.floor(lb/14)+" st "+(lb%14)+" lb":lb+" lb")}return s+(Math.round(a*10)/10)+" kg"}
function htTxt(cm){if(settings.hUnit==="ft"){const i=Math.round(cm/2.54);return Math.floor(i/12)+" ft "+(i%12)+" in"}return Math.round(cm)+" cm"}

/* ---------- targets ---------- */
function targets(){const p=prof();if(!p||!p.wt)return{water:2000,steps:8000,kcal:0};
 const water=Math.min(3500,Math.max(1500,Math.round(p.wt*33/250)*250));
 const steps=[6000,8000,10000,10000][p.act||0]+(goalsOf(p).includes("lose")?1000:0);
 const base=10*p.wt+6.25*p.h-5*p.age+(p.sex==="m"?5:p.sex==="f"?-161:-78),tdee=base*[1.2,1.375,1.55,1.725][p.act||0]*1.05;
 const gs=goalsOf(p),adj=gs.includes("lose")?-450:gs.includes("abs")?-300:gs.includes("tone")?-200:gs.includes("strong")?200:0;let kcal=tdee+adj;kcal=Math.max(p.sex==="m"?1500:1200,Math.round(kcal/50)*50);
 return{water:water,steps:Math.min(12000,steps),kcal:kcal}}
function bmi(){const p=prof(),w=latestWeight();if(!p||!p.h||!w)return null;return w/Math.pow(p.h/100,2)}
function bmiBand(b){return b<18.5?"below the healthy range":b<25?"in the healthy range":b<30?"above the healthy range":"well above the healthy range"}
function latestWeight(){return body.w.length?body.w[body.w.length-1].kg:(prof()?prof().wt:null)}

/* ---------- plan from goal ---------- */
const GOALPLANS={lose:["w_circuit","w_legs","w_full","w_abs","w_lean","w_core10"],tone:["w_full","w_lean","w_legs","w_abs","w_circuit","w_obliques"],abs:["w_abs","w_legs","w_upcore","w_obliques","w_full","w_core"],posture:["w_upper","w_core","w_full","w_legs","w_upcore","w_abs"],fit:["w_full","w_upcore","w_legs","w_circuit","w_abs","w_core"]};
const GOALS=[["lose","🔥","Lose weight","Burn fat and feel lighter"],["tone","✨","Tone up","Firmer and more defined"],["strong","💪","Get stronger","Build real strength"],["abs","🎯","Flat stomach","Core and abs focus"],["posture","🧍","Better posture","Back, shoulders and core"],["fit","❤️","Feel fitter","More energy every day"]];
const _pt=planTemplate;
window.planTemplate=planTemplate=function(){const p=prof(),gs=goalsOf(p);if(!gs.length||(gs.length===1&&!GOALPLANS[gs[0]]))return _pt();const n=Math.min(6,Math.max(1,settings.days.length)),lists=gs.map(g=>GOALPLANS[g]||TEMPLATES[6]),out=[];for(let i=0;i<6&&out.length<n;i++)lists.forEach(l=>{if(l[i]&&!out.includes(l[i])&&out.length<n)out.push(l[i])});return out};

/* ---------- quiz ---------- */
let Q=null;
const QSTEPS=["goal","sex","age","height","weight","goalw","act","focus","level","equip","days","mods"];
function openQuiz(){const p=prof()||{};Q={i:0,d:{goals:goalsOf(p).slice(),kit:(p.kit||(settings.setupDone?(settings.equip==="bw"?["none"]:["db"]):[])).slice(),goal:p.goal||"",sex:p.sex||"",age:p.age||40,h:p.h||175,wt:p.wt||latestWeight()||80,gw:p.gw||null,act:p.act!=null?p.act:null,focus:(p.focus||[]).slice(),level:settings.setupDone?settings.level:"",equip:settings.setupDone?settings.equip:"",days:settings.setupDone?settings.days.slice():[0,2,4],mods:Object.assign({water:false,steps:false,meals:false,mind:false,tips:false,body:false},p.mods||{})}};document.getElementById("quiz").classList.add("open");renderQuiz()}
function closeQuiz(){document.getElementById("quiz").classList.remove("open")}
function opt(on,em,t,sub,click){return'<button class="qopt'+(on?" on":"")+'" onclick="'+click+'"><span class="em">'+em+'</span><span>'+t+(sub?'<small>'+sub+'</small>':'')+'</span></button>'}
function stepper(val,unit,minus,plus){return'<div class="stepper"><button onpointerdown="L.hold(event,\''+btoa(minus)+'\')">−</button><div class="v'+(String(val).length>4?" long":"")+'">'+val+'<small>'+unit+'</small></div><button onpointerdown="L.hold(event,\''+btoa(plus)+'\')">+</button></div>'}
function renderQuiz(){const d=Q.d,k=QSTEPS[Q.i],n=QSTEPS.length;let h="",next=false,nextTxt="Next",skip="";
 if(k==="goal"){h='<h2>What are your goals?</h2><p class="tiny" style="margin:-8px 0 16px">Pick as many as you like.</p>'+GOALS.map(g=>opt(d.goals.includes(g[0]),g[1],g[2],g[3],"L.qmulti('goals','"+g[0]+"')")).join("");next=d.goals.length>0}
 else if(k==="sex"){h='<h2>Which best describes you?</h2><p class="tiny" style="margin:-8px 0 16px">Only used to estimate your daily calories.</p>'+[["m","👨","Male"],["f","👩","Female"],["x","🙂","Prefer not to say"]].map(o=>opt(d.sex===o[0],o[1],o[2],"","L.qset('sex','"+o[0]+"',1)")).join("")}
 else if(k==="age"){h='<h2>How old are you?</h2>'+stepper(d.age,"years","L.qn('age',-1,14,95)","L.qn('age',1,14,95)");next=true}
 else if(k==="height"){const ft=settings.hUnit==="ft";h='<h2>How tall are you?</h2><div class="seg" style="max-width:220px;margin:0 auto"><button class="'+(!ft?"active":"")+'" onclick="L.unit(\'hUnit\',\'cm\')">cm</button><button class="'+(ft?"active":"")+'" onclick="L.unit(\'hUnit\',\'ft\')">ft and in</button></div>'+stepper(ft?htTxt(d.h).replace(" in",""):Math.round(d.h),ft?"in":"cm","L.qn('h',"+(ft?-2.54:-1)+",120,220)","L.qn('h',"+(ft?2.54:1)+",120,220)");next=true}
 else if(k==="weight"||k==="goalw"){const key=k==="weight"?"wt":"gw";if(d[key]==null)d[key]=d.goals.includes("lose")?Math.round(d.wt-5):Math.round(d.wt);const s=settings.bodyUnit==="st",inc=s?0.4536:1;
  h='<h2>'+(k==="weight"?"What do you weigh now?":"What weight would you like to get to?")+'</h2><div class="seg" style="max-width:220px;margin:0 auto"><button class="'+(!s?"active":"")+'" onclick="L.unit(\'bodyUnit\',\'kg\')">kg</button><button class="'+(s?"active":"")+'" onclick="L.unit(\'bodyUnit\',\'st\')">st and lb</button></div>'+stepper(s?wtTxt(d[key]).replace(" lb",""):Math.round(d[key]),s?"lb":"kg","L.qn('"+key+"',"+(-inc)+",35,250)","L.qn('"+key+"',"+inc+",35,250)");
  if(k==="goalw"){const diff=d.gw-d.wt;h+='<p class="tiny" style="text-align:center">'+(Math.abs(diff)<0.5?"Keep your weight where it is":diffTxt(diff)+" from today")+'</p>';skip='<button class="linkbtn" style="display:block;margin:10px auto 0" onclick="Q.d.gw=Q.d.wt;L.qnext()">I don\'t have a target</button>'}next=true}
 else if(k==="act"){h='<h2>How active is a normal day?</h2>'+[["🪑","Mostly sitting","Desk or car most of the day"],["🚶","On my feet some of the day","A bit of walking"],["🏃","Active","Lots of walking or a physical job"],["⚡","Very active","On the go all day"]].map((o,i)=>opt(d.act===i,o[0],o[1],o[2],"L.qset('act',"+i+",1)")).join("")}
 else if(k==="focus"){h='<h2>Any areas you want to work on?</h2><div class="qgrid">'+[["arms","💪","Arms"],["chest","🫁","Chest"],["belly","🎯","Belly"],["back","🧍","Back"],["glutes","🍑","Bum"],["legs","🦵","Legs"]].map(o=>opt(d.focus.includes(o[0]),o[1],o[2],"","L.qtog('"+o[0]+"')")).join("")+'</div>';next=true}
 else if(k==="level"){h='<h2>How fit are you right now?</h2>'+[["b","🌱","Beginner","New to it or coming back after a break"],["i","🌿","Intermediate","I train now and then"],["a","🌳","Advanced","I train most weeks"]].map(o=>opt(d.level===o[0],o[1],o[2],o[3],"L.qset('level','"+o[0]+"',1)")).join("")}
 else if(k==="equip"){h='<h2>What have you got at home?</h2><p class="tiny" style="margin:-8px 0 16px">Pick everything you have.</p><div class="qgrid">'+[["db","🏋️","Dumbbells"],["kb","🔔","Kettlebell"],["bands","➰","Resistance bands"],["bar","🚪","Pull up bar"],["bench","🪑","Bench or sturdy chair"],["none","🤸","Nothing, just me"]].map(o=>opt(d.kit.includes(o[0]),o[1],o[2],"","L.qmulti('kit','"+o[0]+"')")).join("")+'</div>';next=d.kit.length>0}
 else if(k==="days"){h='<h2>Which days will you train?</h2><p class="tiny" style="margin:-8px 0 16px">Most people do 3 or 4. Each session takes 15 to 25 minutes.</p><div class="daypick">'+DAYS.map((nm,i)=>'<button class="'+(d.days.includes(i)?"active":"")+'" style="padding:16px 0" onclick="L.qday('+i+')">'+nm.slice(0,2)+'</button>').join("")+'</div><p style="text-align:center;font-weight:900;font-size:18px;margin-top:18px">'+d.days.length+' day'+(d.days.length===1?"":"s")+' a week</p>';next=d.days.length>0}
 else if(k==="mods"){h='<h2>What else would you like on your Today screen?</h2>'+[["water","💧","Water","Tap a glass each time you drink"],["steps","👟","Steps","Daily step goal"],["meals","🥗","Meal ideas","Simple healthy recipes"],["mind","🌬️","Breathing and mood","Short calming sessions"],["tips","💡","Daily tip","One quick tip a day"]].map(o=>opt(d.mods[o[0]],o[1],o[2],o[3],"L.qmod('"+o[0]+"')")).join("");next=true;nextTxt="Build my plan"}
 const el=document.getElementById("quiz");
 el.innerHTML='<div class="q-top"><button onclick="L.qback()" aria-label="Back">‹</button><div class="q-bar"><i style="width:'+((Q.i+1)/n*100)+'%"></i></div>'+(settings.setupDone?'<button onclick="L.closeQuiz()" aria-label="Close">×</button>':'')+'</div><div class="q-body">'+h+skip+'</div>'+(next?'<div class="q-foot"><button class="btn lime full" style="padding:17px;font-size:16px;background:var(--grad);color:#fff" onclick="L.qnext()">'+nextTxt+'</button></div>':'')}
function qset(k,v,go){Q.d[k]=v;renderQuiz();if(go)setTimeout(qnext,180)}
function qn(k,dv,mn,mx){Q.d[k]=Math.max(mn,Math.min(mx,(+Q.d[k]||0)+dv));renderQuiz()}
function qtog(v){const a=Q.d.focus,i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);renderQuiz()}
function qday(i){const a=Q.d.days,k=a.indexOf(i);if(k>=0)a.splice(k,1);else{if(a.length>=6){toast("Up to 6 days");return}a.push(i)}a.sort((x,y)=>x-y);renderQuiz()}
function qmulti(key,v){const a=Q.d[key],i=a.indexOf(v);if(i>=0)a.splice(i,1);else{if(key==="kit"&&v==="none")a.length=0;else if(key==="kit"){const n=a.indexOf("none");if(n>=0)a.splice(n,1)}a.push(v)}renderQuiz()}
function qmod(k){Q.d.mods[k]=!Q.d.mods[k];renderQuiz()}
function unit(k,v){settings[k]=v;saveSet();renderQuiz()}
function qback(){if(Q.i>0){Q.i--;renderQuiz()}else if(settings.setupDone)closeQuiz()}
function qnext(){const k=QSTEPS[Q.i];if(["sex","act","level"].includes(k)&&(Q.d[k]===""||Q.d[k]==null)){toast("Tap an answer");return}if(Q.i<QSTEPS.length-1){Q.i++;renderQuiz();document.querySelector("#quiz .q-body").scrollTop=0}else qbuild()}
function qbuild(){const d=Q.d,first=!settings.setupDone;
 d.goal=d.goals[0];d.equip=d.kit.some(x=>x==="db"||x==="kb")?"db":"bw";settings.profile={goal:d.goals[0],goals:d.goals.slice(),kit:d.kit.slice(),sex:d.sex,age:d.age,h:d.h,wt:Math.round(d.wt*10)/10,gw:Math.round((d.gw==null?d.wt:d.gw)*10)/10,act:d.act,focus:d.focus,mods:d.mods,at:new Date().toISOString()};
 settings.level=d.level;settings.equip=d.equip;settings.days=d.days;delete settings.dayPlan;if(first||!settings.planStart)settings.planStart=monday(new Date()).toISOString();settings.setupDone=true;saveSet();
 if(!body.w.length||Math.abs(body.w[body.w.length-1].kg-d.wt)>0.05){addWeight(d.wt,true)}
 document.getElementById("quiz").innerHTML='<div class="q-body" style="text-align:center"><div class="spin"></div><h2>Building your plan</h2><p class="tiny" id="qmsg">Matching workouts to your goal</p></div>';
 const msgs=["Matching workouts to your goal","Setting your daily targets","Picking your training days"];let m=0;const t=setInterval(()=>{m++;const e=document.getElementById("qmsg");if(e&&msgs[m])e.textContent=msgs[m]},600);
 setTimeout(()=>{clearInterval(t);planReady(first)},1900)}
function planReady(first){const p=prof(),t=targets(),b=bmi(),gl=GOALS.filter(x=>goalsOf(p).includes(x[0])),slots=planSlots(),diff=p.gw-p.wt,weeks=Math.ceil(Math.abs(diff)/0.5);
 const rows=[[gl[0][1],gl.map(x=>x[2]).join(", "),gl.length>1?"Your goals":"Your goal"]];
 if(Math.abs(diff)>=0.5)rows.push(["📉","Target "+wtTxt(p.gw),diff<0?"Around "+weeks+" weeks at a steady 0.5 kg a week":"Gain slowly, about 0.25 kg a week"]);
 if(b)rows.push(["📏","BMI "+b.toFixed(1),"Your BMI is "+bmiBand(b)]);
 rows.push(["🗓️",slots.length+" workouts a week",slots.map(s=>DAYS[s.day]+" "+W[s.wid].name).join(" · ")]);
 if(p.mods.water)rows.push(["💧",litres(t.water)+" litres of water","About "+Math.round(t.water/250)+" glasses a day"]);
 if(p.mods.steps)rows.push(["👟",t.steps.toLocaleString("en-GB")+" steps","Your daily step goal"]);
 if(p.mods.meals)rows.push(["🥗","About "+t.kcal.toLocaleString("en-GB")+" kcal a day","An estimate to guide your meals"]);
 document.getElementById("quiz").innerHTML='<div class="q-body"><div class="eyebrow" style="text-align:center">YOUR PLAN IS READY</div><h2 style="text-align:center">'+(settings.name?esc(settings.name)+", here's":"Here's")+' your plan</h2><div class="card">'+rows.map(r=>'<div class="ready-row"><span class="em">'+r[0]+'</span><div><b>'+esc(r[1])+'</b><small>'+esc(r[2])+'</small></div></div>').join("")+'</div><p class="tiny" style="text-align:center">General guidance, not medical advice. Change any of this in Settings.</p></div><div class="q-foot"><button class="btn lime full" style="padding:17px;font-size:16px;background:var(--grad);color:#fff" onclick="L.closeQuiz();showPage(\'home\')">Start my plan</button></div>';
 renderHome();if(document.getElementById("settings").classList.contains("active"))renderSettings()}
window.openSetup=openSetup=(function(orig){return function(first){if(first){settings.setupDone=true;if(!settings.days||!settings.days.length)settings.days=[0,2,4];if(!settings.planStart)settings.planStart=monday(new Date()).toISOString();saveSet();renderHome();setTimeout(()=>L.progPick&&L.progPick(),300)}else orig(first)}})(openSetup);

/* ---------- weight and measurements ---------- */
function addWeight(kg,quiet){const k=today();body.w=body.w.filter(x=>dayKey(x.d)!==k);body.w.push({d:new Date().toISOString(),kg:Math.round(kg*10)/10});body.w.sort((a,b)=>a.d.localeCompare(b.d));saveBody();if(!quiet){toast("Weight saved");afterLife()}}
let wDraft=0;
function logWeight(){wDraft=latestWeight()||80;drawWeightSheet();openModal("lifeModal")}
function drawWeightSheet(){const s=settings.bodyUnit==="st";document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">LOG YOUR WEIGHT</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div class="seg" style="max-width:220px;margin:0 auto"><button class="'+(!s?"active":"")+'" onclick="L.bu(\'kg\')">kg</button><button class="'+(s?"active":"")+'" onclick="L.bu(\'st\')">st and lb</button></div>'+stepper(s?wtTxt(wDraft).replace(" lb",""):(Math.round(wDraft*10)/10),s?"lb":"kg","L.wd(-"+(s?0.4536:0.1)+")","L.wd("+(s?0.4536:0.1)+")")+'<div class="bigtap" style="grid-template-columns:repeat(4,1fr)">'+(s?[[-7,"−7 lb"],[-2,"−2 lb"],[2,"+2 lb"],[7,"+7 lb"]].map(b=>'<button onclick="L.wd('+(b[0]*0.4536)+')">'+b[1]+'</button>'):[[-1,"−1 kg"],[-0.5,"−0.5"],[0.5,"+0.5"],[1,"+1 kg"]].map(b=>'<button onclick="L.wd('+b[0]+')">'+b[1]+'</button>')).join("")+'</div>'+'<button class="btn full" style="background:var(--grad);color:#fff;padding:16px" onclick="L.saveW()">Save</button>'}
function bodyStats(){const w=body.w;if(!w.length)return null;const first=w[0].kg,last=w[w.length-1].kg,p=prof();return{first:first,last:last,change:last-first,goal:p?p.gw:null,left:p?last-p.gw:null}}
function weightChart(){const w=body.w.slice(-30);if(w.length<2)return'<p class="tiny" style="margin:8px 0 0">Log your weight once a week, same time of day, to see your line build up.</p>';
 const p=prof(),vals=w.map(x=>x.kg).concat(p&&p.gw?[p.gw]:[]),mn=Math.min(...vals)-1,mx=Math.max(...vals)+1,W2=320,H=140,x=i=>10+i*(W2-20)/(w.length-1),y=v=>10+(mx-v)/(mx-mn)*(H-30);
 const path=w.map((pt,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(pt.kg).toFixed(1)).join(" ");
 return'<svg class="wchart" viewBox="0 0 '+W2+' '+H+'" preserveAspectRatio="none">'+(p&&p.gw?'<line x1="0" x2="'+W2+'" y1="'+y(p.gw)+'" y2="'+y(p.gw)+'" stroke="#8b8d98" stroke-dasharray="4 5"/><text x="'+(W2-4)+'" y="'+(y(p.gw)-5)+'" fill="#8b8d98" font-size="10" text-anchor="end">Goal</text>':'')+'<path d="'+path+'" fill="none" stroke="#1E7BE6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+w.map((pt,i)=>'<circle cx="'+x(i)+'" cy="'+y(pt.kg)+'" r="3.5" fill="#fff"/>').join("")+'<text x="10" y="'+(H-4)+'" fill="#8b8d98" font-size="10">'+new Date(w[0].d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})+'</text><text x="'+(W2-10)+'" y="'+(H-4)+'" fill="#8b8d98" font-size="10" text-anchor="end">'+new Date(w[w.length-1].d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})+'</text></svg>'}
const MEAS=[["waist","Waist"],["chest","Chest"],["hips","Hips"],["arm","Arm"],["thigh","Thigh"]];
function openMeas(){const last=body.m[body.m.length-1]||{},firstM=body.m[0]||{};
 document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">MEASUREMENTS · CM</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div>'+MEAS.map(m=>'<div class="ready-row"><div style="flex:1"><b>'+m[1]+'</b><small>'+(last[m[0]]?"Last "+last[m[0]]+" cm"+(firstM[m[0]]&&body.m.length>1?" · "+(last[m[0]]-firstM[m[0]]>0?"+":"")+(Math.round((last[m[0]]-firstM[m[0]])*10)/10)+" since you started":""):"Not measured yet")+'</small></div><input id="m_'+m[0]+'" inputmode="decimal" style="width:90px;text-align:center;font-size:17px;font-weight:800" placeholder="'+(last[m[0]]||"cm")+'"></div>').join("")+'<button class="btn full" style="margin-top:14px;background:var(--grad);color:#fff;padding:16px" onclick="L.saveMeas()">Save</button>'+(body.m.length?'<p class="tiny" style="text-align:center;margin-top:10px">'+body.m.length+' check'+(body.m.length>1?"s":"")+' saved</p>':'');openModal("lifeModal")}
function saveMeas(){const e={d:new Date().toISOString()};let any=false;MEAS.forEach(m=>{const v=parseFloat((document.getElementById("m_"+m[0]).value||"").replace(",","."));if(v>0){e[m[0]]=v;any=true}});if(!any){toast("Add at least one measurement");return}body.m.push(e);saveBody();closeModal("lifeModal");toast("Measurements saved");afterLife()}

/* ---------- progress photos (kept on this phone) ---------- */
const PDB={db:null,open(){return new Promise((res,rej)=>{if(this.db)return res(this.db);if(!window.indexedDB)return rej("no db");const r=indexedDB.open("rsPhotos",1);r.onupgradeneeded=()=>r.result.createObjectStore("p",{keyPath:"id"});r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)})},
 tx(mode,fn){return this.open().then(db=>new Promise((res,rej)=>{const t=db.transaction("p",mode),s=t.objectStore("p"),q=fn(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}))},
 all(){return this.tx("readonly",s=>s.getAll()).then(a=>(a||[]).sort((x,y)=>x.d.localeCompare(y.d)))},put(o){return this.tx("readwrite",s=>s.put(o))},del(id){return this.tx("readwrite",s=>s.delete(id))}};
let photoCount=0;
function openPhotos(){PDB.all().then(list=>{photoCount=list.length;const cmp=list.length>1?'<div class="compare" style="margin-bottom:14px"><div><img src="'+list[0].img+'"><small>'+new Date(list[0].d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+'</small></div><div><img src="'+list[list.length-1].img+'"><small>'+new Date(list[list.length-1].d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+'</small></div></div>':"";
 document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">PROGRESS PHOTOS</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div>'+cmp+'<button class="btn full" style="background:var(--grad);color:#fff;padding:16px;margin-bottom:14px" onclick="document.getElementById(\'photoIn\').click()">📷 Add a photo</button>'+(list.length?'<div class="photos">'+list.slice().reverse().map(p=>'<div><img src="'+p.img+'"><span>'+new Date(p.d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})+'</span><button onclick="L.delPhoto(\''+p.id+'\')">×</button></div>').join("")+'</div>':'<p class="tiny" style="text-align:center">Photos stay on this phone only. Same spot, same light, once every couple of weeks works best.</p>');openModal("lifeModal")}).catch(()=>toast("Photos aren't available in this browser"))}
document.getElementById("photoIn").addEventListener("change",function(){const f=this.files[0];this.value="";if(!f)return;const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const sc=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);PDB.put({id:uid(),d:new Date().toISOString(),img:c.toDataURL("image/jpeg",.78)}).then(()=>{toast("Photo saved");openPhotos();afterLife()}).catch(()=>toast("Could not save the photo"))};img.onerror=()=>toast("Could not read that photo");img.src=u});
function delPhoto(id){if(!confirm("Delete this photo?"))return;PDB.del(id).then(openPhotos)}

/* ---------- water and steps ---------- */
const litres=ml=>(ml/1000).toFixed(2).replace(/\.?0+$/,"")||"0";
function water(i){const t=targets(),d=D(),g=Math.round(t.water/250),cur=Math.round((d.w||0)/250);d.w=(i===cur-1?i:i+1)*250;saveDaily();if(Math.round(d.w/250)===g&&cur<g){beep(1318,.2);toast("Water goal done")}renderLifeToday()}
function openSteps(){const d=D(),t=targets();document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">STEPS TODAY</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div style="text-align:center;font-size:52px;font-weight:900;letter-spacing:-2px;margin:10px 0 0" id="stepsBig">'+(d.s||0).toLocaleString("en-GB")+'</div><p class="tiny" style="text-align:center;margin:0">Goal '+t.steps.toLocaleString("en-GB")+'</p><div class="bigtap"><button onclick="L.stepAdd(500)">+500</button><button onclick="L.stepAdd(1000)">+1,000</button><button onclick="L.stepAdd(5000)">+5,000</button></div><label for="stepsIn">Or type the number from your phone\'s Health app</label><input id="stepsIn" inputmode="numeric" placeholder="e.g. 7420" style="font-size:18px;text-align:center"><button class="btn full" style="margin-top:12px;background:var(--grad);color:#fff;padding:16px" onclick="L.stepSet()">Save</button><button class="linkbtn" style="display:block;margin:10px auto 0" onclick="L.stepAdd(-(D().s||0))">Reset to 0</button>';openModal("lifeModal")}
function stepAdd(n){const d=D(),t=targets(),was=d.s||0;d.s=Math.max(0,was+n);saveDaily();const b=document.getElementById("stepsBig");if(b)b.textContent=d.s.toLocaleString("en-GB");if(was<t.steps&&d.s>=t.steps){beep(1318,.2);toast("Step goal done")}renderLifeToday()}
function stepSet(){const v=parseInt((document.getElementById("stepsIn").value||"").replace(/[^0-9]/g,""));if(v>=0&&document.getElementById("stepsIn").value!==""){D().s=v;saveDaily()}closeModal("lifeModal");renderLifeToday();afterLife()}
function mood(v){D().mood=D().mood===v?0:v;saveDaily();renderLifeToday()}

/* ---------- challenges ---------- */
const REST="rest";
const CH=[
 {id:"ch_abs",name:"28 Day Flat Stomach",pill:"Core",hero:"w_abs",wk:["w_core10","w_abs",REST,"w_obliques","w_core10","w_abs",REST],weeks:4,desc:"Short core sessions most days, building week by week."},
 {id:"ch_legs",name:"28 Day Strong Legs",pill:"Legs",hero:"w_legs",wk:["w_legs","w_core10","w_single",REST,"w_legs","w_abs",REST],weeks:4,desc:"Legs and bum three times a week with quick core in between."},
 {id:"ch_lean",name:"28 Day Lean Upper Body",pill:"Upper",hero:"w_lean",wk:["w_lean","w_core10","w_upcore",REST,"w_lean","w_abs",REST],weeks:4,desc:"Toned arms, shoulders and back without bulking up."},
 {id:"ch_full",name:"28 Day Full Body Reset",pill:"Full body",hero:"w_full",wk:["w_full","w_core10","w_circuit",REST,"w_full","w_bw",REST],weeks:4,desc:"A bit of everything to get you moving again."},
 {id:"ch_post",name:"21 Day Posture Fix",pill:"Posture",hero:"w_upper",wk:["w_upper","w_mob","w_core10","w_post","w_upper","w_core",REST],weeks:3,desc:"Open up your chest, strengthen your back and stand taller."},
 {id:"ch_kick",name:"14 Day Kickstart",pill:"Fat burn",hero:"w_circuit",wk:["w_circuit","w_core10","w_bw",REST,"w_circuit","w_full",REST],weeks:2,desc:"Two weeks to build the habit and burn some energy."}];
const chDays=c=>{let a=[];for(let i=0;i<c.weeks;i++)a=a.concat(c.wk);return a};
const chById=id=>CH.find(c=>c.id===id);
function chNext(){const cur=chal.cur;if(!cur)return-1;const days=chDays(chById(cur.id));for(let i=0;i<days.length;i++)if(!cur.done[i])return i;return-1}
function chCard(c){const days=chDays(c),wo=days.filter(x=>x!==REST).length,isCur=chal.cur&&chal.cur.id===c.id;return'<div class="chcard" onclick="L.openCh(\''+c.id+'\')"><div class="tile">'+media(heroEx(c.hero),"clear",true)+'<span class="pill">'+(isCur?"IN PROGRESS":c.pill.toUpperCase())+'</span></div><div class="tx"><b>'+esc(c.name)+'</b><small>'+wo+' workouts · '+days.length+' days</small></div></div>'}
function openCh(id){const c=chById(id),days=chDays(c),isCur=chal.cur&&chal.cur.id===id,nx=isCur?chNext():-1,done=isCur?Object.keys(chal.cur.done).length:0,times=chal.fin.filter(f=>f.id===id).length;
 let html='<div class="sheet-top"><span class="eyebrow">CHALLENGE</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div class="ex-fig" style="height:170px;background:#ffffff">'+media(heroEx(c.hero),"clear",true)+'</div><h2 style="margin:0 0 4px">'+esc(c.name)+'</h2><p class="tiny" style="margin:0">'+esc(c.desc)+(times?" · Completed "+times+"×":"")+'</p>';
 if(isCur)html+='<div class="hbar" style="margin-top:12px"><i style="width:'+(done/days.length*100)+'%"></i></div><p class="tiny" style="margin:6px 0 0">'+done+' of '+days.length+' days done</p>';
 html+='<div class="cal">'+days.map((w,i)=>{const d=isCur&&chal.cur.done[i];return'<button class="'+(d?"done ":"")+(i===nx?"next ":"")+(w===REST?"rest":"")+'" onclick="L.chDay(\''+id+'\','+i+')">'+(w===REST&&!d?"😴":(i+1))+'</button>'}).join("")+'</div>';
 if(isCur&&nx>=0){const w=days[nx];html+=w===REST?'<button class="btn full" style="background:var(--grad);color:#fff;padding:16px" onclick="L.chRest('+nx+')">Day '+(nx+1)+' · Rest day done ✓</button><button class="btn soft full" style="margin-top:8px" onclick="closeModal(\'lifeModal\');previewWorkout(\'w_post\')">Do a gentle stretch instead</button>':'<button class="btn full" style="background:var(--grad);color:#fff;padding:16px" onclick="L.chGo('+nx+')">GO · Day '+(nx+1)+' · '+esc(W[w].name)+'</button>';html+='<button class="linkbtn" style="display:block;margin:12px auto 0;color:var(--muted)" onclick="L.chQuit()">Leave this challenge</button>'}
 else if(!isCur)html+='<button class="btn full" style="background:var(--grad);color:#fff;padding:16px" onclick="L.chStart(\''+id+'\')">Start challenge</button>'+(chal.cur?'<p class="tiny" style="text-align:center">This will replace '+esc(chById(chal.cur.id).name)+'.</p>':'');
 document.getElementById("lifeSheet").innerHTML=html;openModal("lifeModal")}
function chStart(id){if(chal.cur&&chal.cur.id!==id&&!confirm("Leave "+chById(chal.cur.id).name+" and start this one?"))return;chal.cur={id:id,start:new Date().toISOString(),done:{}};saveCh();toast("Challenge started. Day 1 is ready.");openCh(id);afterLife()}
function chQuit(){if(!confirm("Leave this challenge? Your workouts stay in your history."))return;chal.cur=null;saveCh();closeModal("lifeModal");afterLife()}
function chDay(id,i){const isCur=chal.cur&&chal.cur.id===id,days=chDays(chById(id)),w=days[i];if(isCur&&chal.cur.done[i]){toast("Day "+(i+1)+" done ✓");return}if(isCur&&i===chNext()){if(w===REST)chRest(i);else chGo(i);return}if(w!==REST){closeModal("lifeModal");previewWorkout(w)}else toast("Rest day")}
function chRest(i){chal.cur.done[i]=REST;saveCh();toast("Rest day ticked off");chCheckEnd();if(chal.cur)openCh(chal.cur.id);afterLife()}
function chGo(i){const c=chById(chal.cur.id),w=chDays(c)[i];closeModal("lifeModal");startWorkout({wid:w,ch:{id:c.id,day:i}})}
function chCheckEnd(){if(!chal.cur)return;const c=chById(chal.cur.id);if(Object.keys(chal.cur.done).length>=chDays(c).length){chal.fin.push({id:c.id,date:new Date().toISOString()});chal.cur=null;saveCh();setTimeout(()=>{document.getElementById("lifeSheet").innerHTML='<div style="text-align:center;font-size:60px;margin-top:10px">🏆</div><h2 style="text-align:center">Challenge complete</h2><p class="tiny" style="text-align:center">'+esc(c.name)+'. Every single day done.</p><button class="btn full" style="background:var(--grad);color:#fff;padding:16px;margin-top:10px" onclick="closeModal(\'lifeModal\');showPage(\'train\')">Pick another</button>';openModal("lifeModal");beep(1318,.4)},400)}}

/* hook workouts so challenge days tick themselves */
const _start=startWorkout;window.startWorkout=startWorkout=function(o){_start(o);if(o&&o.ch&&active){active.ch=o.ch;saveActive()}};
const _finish=finishSession;window.finishSession=finishSession=function(){const a=active;if(!a)return;const id=a.id,ch=a.ch;_finish();const s=sessions.find(x=>x.id===id);if(!s)return;
 if(ch){s.ch=ch;saveSessions();if(chal.cur&&chal.cur.id===ch.id&&!chal.cur.done[ch.day]){chal.cur.done[ch.day]=id;saveCh();const c=chById(ch.id),n=chDays(c).length,dn=Object.keys(chal.cur.done).length;const sb=document.getElementById("summaryBody");if(sb)sb.insertAdjacentHTML("afterbegin",'<div class="card" style="background:#EAF3FE;border-color:var(--lime);text-align:center;margin-bottom:10px"><b>'+esc(c.name)+'</b><div class="tiny">Day '+(ch.day+1)+' done · '+dn+' of '+n+'</div></div>');chCheckEnd()}}
 else if(chal.cur){const c=chById(chal.cur.id),nx=chNext();if(nx>=0&&chDays(c)[nx]===s.src){chal.cur.done[nx]=id;saveCh();chCheckEnd()}}
 setTimeout(newBadges,900);afterLife()};

/* ---------- badges ---------- */
function bestStreak(){const days=[...new Set(sessions.filter(s=>!isRide(s)).map(s=>dayKey(s.date)))].map(k=>{const p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2]).getTime()}).sort((a,b)=>a-b);let best=0,run=0,prev=null;days.forEach(t=>{run=prev!=null&&Math.round((t-prev)/864e5)===1?run+1:1;best=Math.max(best,run);prev=t});return best}
function badgeList(){const n=sessions.filter(s=>!isRide(s)&&!s.legacy).length,bs=bestStreak(),t=targets(),dv=Object.values(daily),waterDays=dv.filter(d=>(d.w||0)>=t.water).length,stepMax=Math.max(0,...dv.map(d=>d.s||0)),breaths=dv.filter(d=>d.b>=60).length,bst=bodyStats(),p=prof(),hrs=sessions.filter(s=>!isRide(s)).map(s=>new Date(s.date).getHours());
 const wkMax=(()=>{const m={};sessions.filter(s=>!isRide(s)).forEach(s=>{const k=monday(s.date).getTime();m[k]=(m[k]||0)+1});return Math.max(0,...Object.values(m))})();
 return[["first","🎬","First workout",n>=1],["w5","🖐️","5 workouts",n>=5],["w10","🔟","10 workouts",n>=10],["w25","🥉","25 workouts",n>=25],["w50","🥈","50 workouts",n>=50],["w100","🥇","100 workouts",n>=100],
 ["s3","🔥","3 days in a row",bs>=3],["s7","⚡","7 days in a row",bs>=7],["wk3","📅","3 in one week",wkMax>=3],["wk5","🗓️","5 in one week",wkMax>=5],
 ["ch","🏆","Challenge complete",chal.fin.length>=1],["ch3","👑","3 challenges",chal.fin.length>=3],
 ["water","💧","Water goal 7 days",waterDays>=7],["steps","👟","10,000 steps",stepMax>=10000],["weigh","⚖️","4 weigh ins",body.w.length>=4],["goal","🎯","Goal weight",!!(bst&&p&&p.gw&&body.w.length>1&&Math.abs(p.gw-p.wt)>=0.5&&(p.gw<p.wt?bst.last<=p.gw:bst.last>=p.gw))],
 ["early","🌅","Before 7am",hrs.some(h=>h<7)],["late","🌙","After 9pm",hrs.some(h=>h>=21)],["calm","🌬️","10 breathing sessions",breaths>=10],["photo","📷","First photo",photoCount>0]]}
function newBadges(){const on=badgeList().filter(b=>b[3]).map(b=>b[0]);if(seenBadges===null){seenBadges=on;store.set("rs2Badges",on);return}const fresh=badgeList().filter(b=>b[3]&&!seenBadges.includes(b[0]));if(fresh.length){seenBadges=on;store.set("rs2Badges",on);toast("New badge: "+fresh.map(b=>b[1]+" "+b[2]).join(", "));beep(1318,.3)}}

/* ---------- meals ---------- */
const RECIPES=[
 {id:"b1",m:"b",em:"🥣",n:"Yoghurt pot with berries and oats",kcal:330,p:24,min:5,v:1,ing:["200 g Greek yoghurt (0% or 2%)","A handful of berries, fresh or frozen","30 g oats","5 walnut halves","1 tsp honey"],how:["Spoon the yoghurt into a bowl.","Top with the oats, berries and walnuts.","Finish with a little honey."]},
 {id:"b2",m:"b",em:"🍳",n:"Scrambled eggs and spinach on rye",kcal:390,p:26,min:10,v:1,ing:["3 eggs","A big handful of spinach","1 slice of rye bread","1 tsp butter","Salt and pepper"],how:["Toast the rye bread.","Melt the butter in a pan on a low heat and wilt the spinach.","Beat the eggs, pour them in and stir slowly until just set.","Season and pile onto the toast."]},
 {id:"b3",m:"b",em:"🍌",n:"Peanut butter overnight oats",kcal:430,p:20,min:5,v:1,ing:["50 g oats","150 ml milk","2 tbsp Greek yoghurt","1 tbsp peanut butter","Half a banana, sliced","A pinch of cinnamon"],how:["Stir the oats, milk, yoghurt and cinnamon together in a jar.","Swirl in the peanut butter.","Leave in the fridge overnight and top with banana in the morning."]},
 {id:"b4",m:"b",em:"🥑",n:"Smoked salmon and avocado toast",kcal:420,p:25,min:5,ing:["2 slices of wholemeal toast","Half an avocado","60 g smoked salmon","A squeeze of lemon","Black pepper"],how:["Mash the avocado with lemon and pepper.","Spread it on the toast.","Lay the salmon on top."]},
 {id:"l1",m:"l",em:"🥗",n:"Chicken, quinoa and roast veg bowl",kcal:520,p:40,min:25,ing:["120 g cooked chicken breast","60 g quinoa (dry weight)","1 pepper and 1 courgette, chopped","1 tsp olive oil","A handful of rocket","1 tbsp pesto"],how:["Roast the veg with the oil at 200°C for about 20 minutes.","Cook the quinoa while the veg roasts.","Pile everything into a bowl with the rocket and chicken.","Loosen the pesto with a splash of water and drizzle over."]},
 {id:"l2",m:"l",em:"🐟",n:"Tuna and butter bean salad",kcal:430,p:36,min:10,ing:["1 tin of tuna in spring water, drained","Half a tin of butter beans, rinsed","Cherry tomatoes, halved","Quarter of a red onion, finely sliced","1 tbsp olive oil and a squeeze of lemon","Mixed leaves"],how:["Mix the tuna, beans, tomatoes and onion.","Dress with the oil and lemon.","Serve on the leaves."]},
 {id:"l3",m:"l",em:"🍲",n:"Red lentil and tomato soup",kcal:360,p:20,min:30,v:1,ing:["80 g red lentils","1 tin of chopped tomatoes","1 onion and 1 carrot, chopped","1 tsp cumin","500 ml veg stock"],how:["Soften the onion and carrot in a pan for 5 minutes.","Add the cumin, lentils, tomatoes and stock.","Simmer for 20 minutes, then blend until smooth."]},
 {id:"l4",m:"l",em:"🌯",n:"Chicken and hummus wrap",kcal:470,p:35,min:5,ing:["1 large wholemeal wrap","100 g cooked chicken","2 tbsp hummus","Grated carrot and a few leaves","Sliced cucumber"],how:["Spread the hummus over the wrap.","Add the chicken and salad.","Roll it up tightly and cut in half."]},
 {id:"d1",m:"d",em:"🐠",n:"Salmon, new potatoes and greens",kcal:560,p:38,min:25,ing:["1 salmon fillet","200 g new potatoes","Green beans or tenderstem broccoli","1 tsp olive oil","Lemon wedge"],how:["Boil the potatoes for about 15 minutes.","Roast the salmon at 200°C for 12 to 15 minutes.","Steam the greens for the last 4 minutes.","Serve with lemon and a drizzle of oil."]},
 {id:"d2",m:"d",em:"🌶️",n:"Turkey chilli with brown rice",kcal:590,p:44,min:35,ing:["125 g lean turkey mince","Half a tin of kidney beans","Half a tin of chopped tomatoes","1 onion and 1 pepper, chopped","1 tsp chilli powder and 1 tsp cumin","60 g brown rice (dry weight)"],how:["Start the rice cooking.","Brown the mince with the onion and pepper.","Add the spices, tomatoes and beans and simmer for 20 minutes.","Serve over the rice."]},
 {id:"d3",m:"d",em:"🍛",n:"Chickpea and spinach curry",kcal:480,p:18,min:25,v:1,ing:["1 tin of chickpeas, drained","1 tin of chopped tomatoes","2 big handfuls of spinach","1 onion, chopped","1 tbsp curry paste","2 tbsp light coconut milk"],how:["Soften the onion, then stir in the curry paste for a minute.","Add the tomatoes and chickpeas and simmer for 15 minutes.","Stir in the spinach and coconut milk until wilted.","Lovely with a small portion of rice or a flatbread."]},
 {id:"d4",m:"d",em:"🥢",n:"Chicken stir fry with noodles",kcal:540,p:40,min:20,ing:["1 chicken breast, sliced","1 nest of egg noodles","A pack of stir fry veg","1 tbsp soy sauce","1 tsp honey and a little grated ginger","1 tsp oil"],how:["Cook the noodles and drain.","Stir fry the chicken in the oil until golden.","Add the veg for 3 minutes.","Toss in the noodles, soy, honey and ginger."]},
 {id:"d5",m:"d",em:"🥧",n:"Sweet potato cottage pie",kcal:520,p:36,min:50,ing:["125 g lean beef mince","1 sweet potato","1 onion and 1 carrot, chopped","A handful of frozen peas","200 ml beef stock","1 tsp Worcestershire sauce"],how:["Boil and mash the sweet potato.","Brown the mince with the onion and carrot.","Add the stock, sauce and peas and simmer for 10 minutes.","Top with the mash and bake at 200°C for 20 minutes."]},
 {id:"s1",m:"s",em:"🍎",n:"Apple and peanut butter",kcal:200,p:5,min:2,v:1,ing:["1 apple, sliced","1 tbsp peanut butter"],how:["Slice the apple and dip away."]},
 {id:"s2",m:"s",em:"🥒",n:"Cottage cheese, cucumber and oatcakes",kcal:220,p:18,min:3,v:1,ing:["150 g cottage cheese","Cucumber sticks","2 oatcakes"],how:["Spoon the cottage cheese onto the oatcakes and serve with cucumber."]},
 {id:"s3",m:"s",em:"🥤",n:"Banana protein shake",kcal:330,p:30,min:3,v:1,ing:["250 ml milk","1 banana","1 scoop of protein powder","1 tbsp oats","A few ice cubes"],how:["Blend everything until smooth."]},
 {id:"s4",m:"s",em:"🥚",n:"Boiled eggs and cherry tomatoes",kcal:180,p:13,min:10,v:1,ing:["2 eggs","A handful of cherry tomatoes","Pinch of salt and pepper"],how:["Boil the eggs for 8 minutes, cool in cold water and peel.","Serve with the tomatoes."]}];
const MEALS={b:"Breakfast",l:"Lunch",d:"Dinner",s:"Snacks"};
let mealTab="b";
function todaysMeal(){const h=new Date().getHours(),m=h<11?"b":h<15?"l":h<20?"d":"s",list=RECIPES.filter(r=>r.m===m),n=Math.floor(Date.now()/864e5);return list[n%list.length]}
function openMeals(tab){if(tab)mealTab=tab;const t=targets(),eaten=(D().m||[]).map(id=>RECIPES.find(r=>r.id===id)).filter(Boolean),kc=eaten.reduce((a,r)=>a+r.kcal,0),pr=eaten.reduce((a,r)=>a+r.p,0);
 document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">MEAL IDEAS</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div class="facts3"><div><b>'+kc.toLocaleString("en-GB")+'</b><small>KCAL TODAY</small></div><div><b>'+(t.kcal?t.kcal.toLocaleString("en-GB"):"")+'</b><small>ROUGH TARGET</small></div><div><b>'+pr+' g</b><small>PROTEIN</small></div></div><div class="seg">'+Object.entries(MEALS).map(([k,v])=>'<button class="'+(mealTab===k?"active":"")+'" onclick="L.openMeals(\''+k+'\')">'+v+'</button>').join("")+'</div><div style="margin-top:8px">'+RECIPES.filter(r=>r.m===mealTab).map(r=>'<div class="recipe" onclick="L.recipe(\''+r.id+'\')"><span class="em">'+r.em+'</span><div><b>'+esc(r.n)+'</b><small>'+r.kcal+' kcal · '+r.p+' g protein · '+r.min+' min'+(r.v?" · veggie":"")+'</small></div>'+((D().m||[]).includes(r.id)?'<span class="eaten">✓ HAD IT</span>':'')+'</div>').join("")+'</div><p class="tiny" style="text-align:center;margin-top:10px">Rough figures per portion. General guidance, not medical or dietary advice.</p>';openModal("lifeModal")}
function recipe(id){const r=RECIPES.find(x=>x.id===id),had=(D().m||[]).includes(id);document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><button class="linkbtn" onclick="L.openMeals()">‹ Meals</button><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div style="font-size:64px;text-align:center">'+r.em+'</div><h2 style="text-align:center;margin:4px 0">'+esc(r.n)+'</h2><div class="facts3"><div><b>'+r.kcal+'</b><small>KCAL</small></div><div><b>'+r.p+' g</b><small>PROTEIN</small></div><div><b>'+r.min+'</b><small>MINUTES</small></div></div><h3>You need</h3><ul class="ol">'+r.ing.map(i=>'<li>'+esc(i)+'</li>').join("")+'</ul><h3>Method</h3><ol class="ol">'+r.how.map(i=>'<li>'+esc(i)+'</li>').join("")+'</ol><button class="btn full" style="margin-top:14px;padding:16px;'+(had?"":"background:var(--grad);color:#fff")+'" onclick="L.ate(\''+id+'\')">'+(had?"✓ Had it today (tap to undo)":"I had this today")+'</button>';openModal("lifeModal")}
function ate(id){const d=D(),a=d.m||(d.m=[]),i=a.indexOf(id);if(i>=0)a.splice(i,1);else{a.push(id);toast("Added to today")}saveDaily();recipe(id);renderLifeToday()}

/* ---------- breathing ---------- */
const BREATHS={calm:{n:"Calm",sub:"In 4, hold 7, out 8",ph:[["In",4],["Hold",7],["Out",8]]},box:{n:"Focus",sub:"In 4, hold 4, out 4, hold 4",ph:[["In",4],["Hold",4],["Out",4],["Hold",4]]},reset:{n:"Quick reset",sub:"In 4, out 6",ph:[["In",4],["Out",6]]}};
let B=null;
function openBreath(){document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">BREATHE</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div>'+Object.entries(BREATHS).map(([k,b])=>'<div class="recipe" onclick="L.breathLen(\''+k+'\')"><span class="em">'+({calm:"🌙",box:"🔲",reset:"🌬️"})[k]+'</span><div><b>'+b.n+'</b><small>'+b.sub+'</small></div></div>').join("");openModal("lifeModal")}
function breathLen(k){document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><button class="linkbtn" onclick="L.openBreath()">‹ Back</button><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="text-align:center">'+BREATHS[k].n+'</h2><div class="bigtap"><button onclick="L.breathGo(\''+k+'\',60)">1 min</button><button onclick="L.breathGo(\''+k+'\',180)">3 min</button><button onclick="L.breathGo(\''+k+'\',300)">5 min</button></div>';openModal("lifeModal")}
function breathGo(k,secs){closeModal("lifeModal");unlockAudio();keepAwake(true);const el=document.getElementById("breath");el.innerHTML='<div class="q-top"><span style="flex:1"></span><button onclick="L.breathStop()" aria-label="Close">×</button></div><div class="b-wrap"><div class="b-circle" id="bC"><span id="bP">Ready</span></div><div class="b-left" id="bL">'+fmtTime(secs)+'</div></div>';el.classList.add("open");
 B={k:k,total:secs,left:secs,i:-1,phLeft:0,start:Date.now(),int:null};setTimeout(()=>{if(!B)return;bPhase();B.int=setInterval(bTick,1000)},800)}
function bPhase(){const ph=BREATHS[B.k].ph;B.i=(B.i+1)%ph.length;const p=ph[B.i];B.phLeft=p[1];const c=document.getElementById("bC"),t=document.getElementById("bP");if(!c)return;c.style.transitionDuration=p[1]+"s";c.style.transform=p[0]==="In"?"scale(1)":p[0]==="Out"?"scale(.55)":c.style.transform;t.textContent=p[0];if(settings.voice)say(p[0]==="In"?"In":p[0]==="Out"?"Out":"Hold");else beep(p[0]==="In"?660:520,.06)}
function bTick(){if(!B)return;B.left--;B.phLeft--;const l=document.getElementById("bL");if(l)l.textContent=fmtTime(B.left);if(B.left<=0){const done=B.total;breathStop(true);D().b=(D().b||0)+done;saveDaily();beep(1046,.3);toast("Nicely done");renderLifeToday();return}if(B.phLeft<=0)bPhase()}
function breathStop(fin){if(!B)return;clearInterval(B.int);const used=B.total-B.left;if(!fin&&used>=30){D().b=(D().b||0)+used;saveDaily()}B=null;keepAwake(false);try{speechSynthesis.cancel()}catch(e){}document.getElementById("breath").classList.remove("open");renderLifeToday()}

/* ---------- tips ---------- */
const TIPS=["Drink a glass of water as soon as you get up.","Have some protein with every meal. It keeps you fuller for longer and helps your muscles recover.","Seven to nine hours of sleep does more for your body than any supplement.","If your last set felt easy, go up a little in weight next time.","A ten minute walk after your biggest meal helps your body handle it.","Slow down the lowering part of each rep. It's where a lot of the work happens.","Lay your kit out the night before. It makes starting much easier.","Breathe out as you push or lift, and in as you lower.","Fill half your plate with vegetables or salad.","Missed a day? Just do the next one. One gap is nothing, two in a row is where habits slip.","Stand up and move for a couple of minutes every hour you sit.","Keep a water bottle where you can see it.","Brace your stomach before every rep, as if someone is about to poke you.","Progress photos and a tape measure tell you more than the scales.","Weigh yourself at the same time of day, ideally first thing in the morning.","Cut back on sugary drinks before you cut back on food.","Shoulders down and back, chin tucked. Good posture starts with that.","Soreness a day or two after a new workout is normal. Sharp pain is not, so stop.","A short workout is always better than no workout.","Eat slowly. It takes about twenty minutes for your stomach to tell your brain it's full.","Take the stairs whenever you can. It all adds up.","Plan your workouts like appointments and put them in your calendar.","Stretch your hips and chest if you sit a lot.","Good form first, then heavier weights.","Keep healthy snacks ready so you're not grabbing biscuits.","Track the wins that aren't on the scales: sleep, energy, how your clothes fit.","Warm up for a few minutes. Your joints will thank you.","Swap one takeaway a week for a home cooked version.","Rest days are part of the plan, not a break from it.","Small changes kept up for months beat big changes kept up for a week."];
let tipOff=0;
function tip(){const n=Math.floor(Date.now()/864e5)+tipOff;return TIPS[((n%TIPS.length)+TIPS.length)%TIPS.length]}

/* ---------- Today ---------- */
function ring(pct,inner,label,sub,click,id){const C=2*Math.PI*42,v=Math.max(0,Math.min(1,pct));return'<button class="dring" '+(id?'id="'+id+'" ':'')+'onclick="'+click+'"><div class="rg"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#efeff3" stroke-width="10"/>'+(v?'<circle cx="50" cy="50" r="42" fill="none" stroke="'+(v>=1?"#34d27b":"#1E7BE6")+'" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+(C*v).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 50 50)"/>':'')+'</svg><span>'+inner+'</span></div><b>'+label+'</b><small>'+sub+'</small></button>'}
function renderLifeToday(){const el=document.getElementById("lifeToday");if(!el)return;const p=prof(),m=mods(),t=targets(),d=D();let h="";
 const hs=document.getElementById("homeStats");if(hs)hs.style.display="none";
  const tk=today(),doneToday=sessions.some(s=>!isRide(s)&&dayKey(s.date)===tk),rings=[];
 rings.push(ring(doneToday?1:0,doneToday?ic("check",30):ic("dumb",30),"Workout",doneToday?"Done today":"Tap GO above","document.getElementById('heroBtn').click()"));
 if(m.water){const g=Math.round(t.water/250),cur=Math.round((d.w||0)/250);rings.push(ring(cur/g,cur+'<i>/'+g+'</i>',"Water","Tap to add a glass","L.water("+cur+")","ringWater"))}
 if(m.steps){const s=d.s||0;rings.push(ring(s/t.steps,s>=1000?(s/1000).toFixed(1).replace(/\.0$/,"")+"k":s,"Steps","of "+t.steps.toLocaleString("en-GB"),"L.openSteps()"))}
 if(rings.length>1)h+='<div class="section-head"><h2>Your day</h2>'+(m.water&&(d.w||0)>0?'<button class="linkbtn" onclick="L.water('+(Math.round((d.w||0)/250)-1)+')">Undo glass</button>':'')+'</div><div class="card dayrings">'+rings.join("")+'</div>';
 if(chal.cur){const c=chById(chal.cur.id),days=chDays(c),nx=chNext(),dn=Object.keys(chal.cur.done).length,w=days[nx];h+='<div class="card tcard" onclick="L.openCh(\''+c.id+'\')"><div class="icb">'+ic("cup",24)+'</div><div class="tx"><span class="eyebrow">DAY '+(nx+1)+' OF '+days.length+'</span><b>'+esc(c.name)+'</b><small>'+(w===REST?"Rest day":"Today: "+esc(W[w].name))+'</small><div class="hbar"><i style="width:'+(dn/days.length*100)+'%"></i></div></div><button class="btn small" style="background:var(--grad);color:#fff;flex:none" onclick="event.stopPropagation();'+(w===REST?"L.chRest("+nx+")":"L.chGo("+nx+")")+'">'+(w===REST?"✓":"GO")+'</button></div>'}
 const tiles=[];
 if(m.meals){const r=todaysMeal();tiles.push('<button class="tile2" onclick="L.recipe(\''+r.id+'\')"><span class="icb">'+ic("food",22)+'</span><b>'+MEALS[r.m]+' idea</b><small>'+esc(r.n)+'</small></button>')}
 if(m.mind){const b=d.b||0;tiles.push('<button class="tile2" onclick="L.openBreath()"><span class="icb">'+ic("wind",22)+'</span><b>Breathe</b><small>'+(b?Math.round(b/60)+" min done today":"1 minute to reset")+'</small></button>')}
 if(tiles.length)h+='<div class="tiles2">'+tiles.join("")+'</div>';
 if(m.mind)h+='<div class="card mcard"><b>How are you feeling?</b><div class="moods">'+["😫","😕","😐","🙂","😄"].map((e,i)=>'<button class="'+(d.mood===i+1?"on":"")+'" onclick="L.mood('+(i+1)+')">'+e+'</button>').join("")+'</div></div>';
 if(m.tips)h+='<button class="card pcard" onclick="L.nextTip()"><span class="icb">'+ic("bulb",22)+'</span><div><small style="color:var(--ink2);font-size:14px;line-height:1.4">'+esc(tip())+'</small></div><span class="chev">›</span></button>';
 el.innerHTML=h}

/* ---------- Workouts page: challenges ---------- */
function renderLifeTrain(){const el=document.getElementById("lifeChallenges");if(!el)return;el.innerHTML='<div class="section-head" style="margin-top:6px"><h2>Challenges</h2></div><div class="hscroll" style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;margin-bottom:8px">'+CH.slice().sort((a,b)=>(chal.cur&&b.id===chal.cur.id)-(chal.cur&&a.id===chal.cur.id)).map(chCard).join("")+'</div>'}

/* ---------- Progress page: body, habits, badges ---------- */
function renderLifeProgress(){const el=document.getElementById("lifeBody");if(!el)return;if(!mods().body){el.innerHTML="";return}const s=bodyStats(),p=prof(),b=bmi(),t=targets(),m=mods();
 let h='<div class="card"><div class="row"><h3>Body</h3><button class="btn small" style="background:var(--grad);color:#fff" onclick="L.logWeight()">+ Weight</button></div>';
 h+=s?'<div class="facts3"><div><b>'+wtTxt(s.last)+'</b><small>NOW</small></div><div><b>'+(body.w.length>1?diffTxt(s.change):"·")+'</b><small>SINCE START</small></div><div><b>'+(p&&p.gw&&Math.abs(s.left)>=0.1?diffTxt(-s.left).replace(/^[+−]/,""):p&&p.gw?"✓":"·")+'</b><small>'+(p&&p.gw?"TO GOAL":"NO GOAL SET")+'</small></div></div>':'<p class="tiny">Log your weight to start your chart.</p>';
 h+=weightChart();if(b)h+='<p class="tiny" style="margin:8px 0 0">BMI '+b.toFixed(1)+', '+bmiBand(b)+'. BMI is a rough guide and doesn\'t know about muscle.</p>';
 h+='<div class="row" style="gap:8px;margin-top:12px"><button class="btn soft" style="flex:1" onclick="L.openMeas()">'+ic("ruler")+' Measurements</button><button class="btn soft" style="flex:1" onclick="L.openPhotos()">'+ic("cam")+' Photos</button></div></div>';
 if(m.water||m.steps){const days=[];for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);days.push({l:DAYS[dow(dt)].slice(0,1),d:daily[dayKey(dt)]||{}})}
  const bar=(v,g)=>'<span style="display:block;height:'+Math.max(4,Math.min(1,v/g)*60)+'px;border-radius:6px;background:'+(v>=g?"var(--grad)":"#efeff3")+'"></span>';
  h+='<div class="card"><h3>Last 7 days</h3>'+(m.water?'<div class="tiny" style="margin:10px 0 4px">Water</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:64px">'+days.map(x=>bar(x.d.w||0,t.water)).join("")+'</div>':'')+(m.steps?'<div class="tiny" style="margin:12px 0 4px">Steps</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:64px">'+days.map(x=>bar(x.d.s||0,t.steps)).join("")+'</div>':'')+'<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;margin-top:4px">'+days.map(x=>'<small class="tiny">'+x.l+'</small>').join("")+'</div></div>'}
 el.innerHTML=h;
 const bl=badgeList(),on=bl.filter(x=>x[3]).length;document.getElementById("lifeBadges").innerHTML='<div class="section-head"><h2>Badges</h2><span class="tiny">'+on+' of '+bl.length+'</span></div><div class="card"><div class="badges">'+bl.map(x=>'<div class="badge'+(x[3]?" on":"")+'"><div class="bx">'+x[1]+'</div><small>'+x[2]+'</small></div>').join("")+'</div></div>'}

/* ---------- Settings ---------- */
function renderLifeSettings(){const el=document.getElementById("lifeSettings");if(!el)return;const p=prof(),m=mods(),gn=p?GOALS.filter(x=>goalsOf(p).includes(x[0])).map(x=>x[2]).join(", "):"";
 const tog=(k,lbl)=>'<label>'+lbl+'</label><div class="seg"><button class="'+(m[k]?"active":"")+'" onclick="L.mod(\''+k+'\',true)">On</button><button class="'+(!m[k]?"active":"")+'" onclick="L.mod(\''+k+'\',false)">Off</button></div>';
 el.innerHTML='<div class="card"><h3>Units</h3>'+
 '<label>Body weight in</label><div class="seg"><button class="'+(settings.bodyUnit!=="st"?"active":"")+'" onclick="L.su(\'bodyUnit\',\'kg\')">kg</button><button class="'+(settings.bodyUnit==="st"?"active":"")+'" onclick="L.su(\'bodyUnit\',\'st\')">st and lb</button></div><label>Height in</label><div class="seg"><button class="'+(settings.hUnit!=="ft"?"active":"")+'" onclick="L.su(\'hUnit\',\'cm\')">cm</button><button class="'+(settings.hUnit==="ft"?"active":"")+'" onclick="L.su(\'hUnit\',\'ft\')">ft and in</button></div></div>'+
 '<div class="card"><h3>Extras</h3><p class="tiny" style="margin:0 0 6px">Switch on anything you want to use.</p>'+tog("body","Body tracking")+tog("water","Water")+tog("steps","Steps")+tog("meals","Meal ideas")+tog("mind","Breathing and mood")+tog("tips","Daily tip")+'</div>'}
function setMod(k,v){if(!settings.profile)settings.profile={mods:mods()};settings.profile.mods=Object.assign(mods(),{[k]:v});saveSet();renderLifeSettings();renderLifeToday()}
function su(k,v){settings[k]=v;saveSet();renderLifeSettings();afterLife()}

/* ---------- wiring ---------- */
function afterLife(){renderLifeToday();if(document.getElementById("progress").classList.contains("active"))renderLifeProgress();if(document.getElementById("train").classList.contains("active"))renderLifeTrain()}
const _sp=showPage;window.showPage=showPage=function(p){document.body.dataset.page=p;_sp(p)};document.body.dataset.page="home";
const _rh=renderHome;window.renderHome=renderHome=function(){_rh();renderLifeToday()};
const _rt=renderTrain;window.renderTrain=renderTrain=function(){_rt();renderLifeTrain()};
const _rp=renderProgress;window.renderProgress=renderProgress=function(){_rp();renderLifeProgress()};
const _rs=renderSettings;window.renderSettings=renderSettings=function(){_rs();renderLifeSettings()};
window.exportData=exportData=function(){PDB.all().catch(()=>[]).then(ph=>{const data={app:"FitJoy",version:6,exported:new Date().toISOString(),sessions:sessions,custom:custom,settings:settings,daily:daily,body:body,challenges:chal,photos:ph};const a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));a.href=u;a.download="fitjoy-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)})};
window.importData=importData=function(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.sessions))throw 0;if(!confirm("Replace everything on this phone with the backup from "+(d.exported?new Date(d.exported).toLocaleDateString("en-GB"):"that file")+"?"))return;sessions=d.sessions;custom=d.custom||[];settings=Object.assign(settings,d.settings||{});daily=d.daily||{};body=d.body||{w:[],m:[]};chal=d.challenges||{cur:null,fin:[]};saveSessions();saveCustom();saveSet();saveDaily();saveBody();saveCh();(d.photos||[]).forEach(p=>PDB.put(p).catch(()=>{}));renderSettings();renderHome();toast("Backup restored")}catch(e){toast("That file isn't a FitJoy backup")}inp.value=""};r.readAsText(f)};
window.wipeAll=wipeAll=function(){if(!confirm("Delete all workouts, history, body data, photos and settings on this phone? This cannot be undone."))return;["rs2Sessions","rs2Custom","rs2Settings","rs2Active","rs2Daily","rs2Body","rs2Ch","rs2Badges"].forEach(k=>localStorage.removeItem(k));try{indexedDB.deleteDatabase("rsPhotos")}catch(e){}location.reload()};

let holdT=null,holdI=null;function stopHold(){clearTimeout(holdT);clearInterval(holdI);holdT=holdI=null}
['pointerup','pointercancel','blur'].forEach(e=>window.addEventListener(e,stopHold));
function hold(e,code){e.preventDefault();stopHold();const f=new Function(atob(code));f();holdT=setTimeout(()=>{holdI=setInterval(f,90)},420)}
window.L={hold,qmulti,openQuiz,closeQuiz,qset,qn,qtog,qday,qmod,unit,qback,qnext,water,openSteps,stepAdd,stepSet,mood,openCh,chStart,chQuit,chDay,chRest,chGo,logWeight,openMeas,saveMeas,openPhotos,delPhoto,openMeals,recipe,ate,openBreath,breathLen,breathGo,breathStop,mod:setMod,su,
 wd(dv){wDraft=Math.max(30,Math.min(250,wDraft+dv));drawWeightSheet()},bu(v){settings.bodyUnit=v;saveSet();drawWeightSheet()},saveW(){addWeight(wDraft);closeModal("lifeModal")},nextTip(){tipOff++;renderLifeToday()}};
window.D=D;
PDB.all().then(a=>{photoCount=a.length}).catch(()=>{});
setTimeout(newBadges,1500);
})();
/* ---------- one exercise, as and when ---------- */
(function(){
const st=document.createElement("style");st.textContent=".qgrid2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.qx{border:1px solid #efeff3;background:#ffffff;border-radius:18px;overflow:hidden;padding:0;color:var(--ink);text-align:left}.qx .im{height:104px;background:#fff;display:flex;align-items:center;justify-content:center}.qx .im img{height:100%;width:100%;object-fit:contain}.qx b{display:block;padding:10px 12px 12px;font-size:14px;line-height:1.25}.onecard{display:flex;align-items:center;gap:14px;width:100%;text-align:left;color:var(--ink);margin:4px 0 14px}.onecard div{flex:1}.onecard b{display:block;font-size:17px}.onecard small{display:block;color:var(--muted);font-size:13px;margin-top:2px}";document.head.appendChild(st);
let qf="";
const AREAS=[["","All"],["back","Back"],["abdominals","Core"],["legs","Legs"],["arms","Arms and shoulders"],["stretch","Stretches"]];
function match(e){if(!qf)return true;const m=e.pm.concat(e.sm).join(" ");if(qf==="back")return /back|lats/.test(m);if(qf==="legs")return /quadriceps|hamstrings|glutes|calves/.test(m);if(qf==="arms")return /shoulders|biceps|triceps|chest|forearms/.test(m);if(qf==="stretch")return e.cat==="stretching";return m.includes(qf)}
function quick(f){if(f!=null)qf=f;const list=EX.filter(e=>EDB.gif[e.id]&&!/jump|bound/i.test(e.n)&&match(e)).sort((a,b)=>exName(a.id).localeCompare(exName(b.id))).filter((e,i,arr)=>!i||exName(arr[i-1].id)!==exName(e.id));
 document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">ONE EXERCISE</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="margin:0 0 10px">Pick a move</h2><div class="chips" style="margin-bottom:0">'+AREAS.map(a=>'<button class="chip'+(qf===a[0]?" active":"")+'" onclick="L.quick(\''+a[0]+'\')">'+a[1]+'</button>').join("")+'</div><div class="qgrid2">'+list.map(e=>'<button class="qx" onclick="L.quickPick(\''+e.id+'\')"><div class="im"><img loading="lazy" src="'+GIF(e.id)+'" alt=""></div><b>'+esc(exName(e.id))+'</b></button>').join("")+'</div>';openModal("lifeModal");document.getElementById("lifeSheet").scrollTop=0}
function quickPick(id){const t=typeOf(ex(id));document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><button class="linkbtn" onclick="L.quick()">‹ Back</button><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><div class="ex-fig" style="height:220px;background:#fff;border-radius:18px;overflow:hidden"><img src="'+GIF(id)+'" style="width:100%;height:100%;object-fit:contain" alt=""></div><h2 style="text-align:center;margin:14px 0 4px">'+esc(exName(id))+'</h2><p class="tiny" style="text-align:center;margin:0 0 6px">How many sets?</p><div class="bigtap">'+[1,2,3].map(n=>'<button style="background:var(--grad);padding:24px 0;font-size:20px" onclick="L.quickGo(\''+id+'\','+n+')">'+n+' set'+(n>1?"s":"")+'</button>').join("")+'</div><p class="tiny" style="text-align:center">'+(t==="time"?"Timed hold with a countdown.":"Tap Done after each set.")+' It is saved to your history.</p>';openModal("lifeModal")}
function quickGo(id,n){closeModal("lifeModal");startWorkout({free:true,ids:[id]});if(!active)return;active.name=exName(id);const it=active.items[0];if(it){it.sets=Array.from({length:n},()=>({kg:"",reps:"",secs:"",done:false}))}if(it&&id==="edb_legs_up_wall")it.target=60;saveActive();if(typeof renderGuide==="function"&&document.getElementById("guide").classList.contains("open"))renderGuide(true)}
Object.assign(window.L,{quick,quickPick,quickGo});
const _rt2=renderTrain;window.renderTrain=renderTrain=function(){_rt2();const el=document.getElementById("lifeChallenges");if(el&&!document.getElementById("oneCard"))el.insertAdjacentHTML("afterbegin",'<button class="card onecard" id="oneCard" onclick="L.quick(\'\')"><span class="icb"><svg class="ico" viewBox="0 0 24 24" style="width:24px;height:24px"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg></span><div><b>Just one exercise</b><small>Pick any move and go. No plan needed.</small></div><span style="color:var(--muted);font-size:22px">›</span></button>')};
})();
/* ---------- choose my workout for each day ---------- */
(function(){
const st=document.createElement("style");st.textContent=".wkrow{display:flex;align-items:center;gap:14px;width:100%;border:1px solid #efeff3;background:#ffffff;border-radius:18px;padding:14px;margin-bottom:10px;color:var(--ink);text-align:left;min-height:72px}.wkrow .dn{width:54px;flex:none;font-weight:900;font-size:17px}.wkrow .dn small{display:block;font-size:11px;color:var(--muted);font-weight:700;margin-top:2px}.wkrow .tx{flex:1;min-width:0}.wkrow .tx b{display:block;font-size:16px}.wkrow .tx small{display:block;color:var(--muted);font-size:13px;margin-top:2px}.wkrow.rest .tx b{color:var(--muted)}.wkrow .chg{font-size:14px;font-weight:800;color:#1666C5;flex:none}.wkpick{display:flex;align-items:center;gap:12px;width:100%;border:1px solid #efeff3;background:#ffffff;border-radius:16px;padding:12px;margin-bottom:8px;color:var(--ink);text-align:left;min-height:64px}.wkpick.on{border-color:var(--lime);background:#EAF3FE}.wkpick img{width:48px;height:48px;border-radius:12px;object-fit:contain;flex:none}.wkpick b{display:block;font-size:15px}.wkpick small{display:block;color:var(--muted);font-size:12px;margin-top:2px}.wkpick .wtick{margin-left:auto;color:var(--lime);font-weight:900;font-size:18px}.wkgrp{font-size:11px;letter-spacing:1.6px;font-weight:800;color:#8b8d98;margin:16px 2px 8px}";document.head.appendChild(st);
const FULL=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
function current(){const m={};const sl=_ps();sl.forEach(x=>m[x.day]=x.wid);return m}
const _ps=planSlots;
window.planSlots=planSlots=function(){const dp=settings.dayPlan;if(!dp||!Object.keys(dp).length)return _ps();return Object.keys(dp).map(Number).filter(d=>W[dp[d]]).sort((a,b)=>a-b).map(d=>({day:d,wid:dp[d]}))};
function save(m){settings.dayPlan=m;settings.days=Object.keys(m).map(Number).sort((a,b)=>a-b);if(!settings.planStart)settings.planStart=monday(new Date()).toISOString();saveSet();renderHome();if(document.getElementById("plan").classList.contains("active"))renderPlan()}
function myWeek(){const m=settings.dayPlan&&Object.keys(settings.dayPlan).length?settings.dayPlan:current(),n=Object.keys(m).length,tot=Object.values(m).reduce((a,w)=>a+(W[w]?estMins(resolve(w)):0),0);
 document.getElementById("lifeSheet").innerHTML='<div class="sheet-top"><span class="eyebrow">MY WEEK</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="margin:0 0 4px">Choose your workouts</h2><p class="tiny" style="margin:0 0 14px">Tap a day to pick a workout or make it a rest day. '+n+' workout'+(n===1?"":"s")+', about '+tot+' minutes a week.</p>'+
 FULL.map((d,i)=>{const w=m[i]&&W[m[i]];return'<button class="wkrow'+(w?"":" rest")+'" onclick="L.pickDay('+i+')"><div class="dn">'+DAYS[i]+'</div><div class="tx"><b>'+(w?esc(w.name):"Rest day")+'</b><small>'+(w?CATS[w.cat]+" · about "+estMins(resolve(m[i]))+" min":"Recover and recharge")+'</small></div><span class="chg">Change</span></button>'}).join("")+
 '<button class="btn soft full" style="margin-top:6px" onclick="L.resetWeek()">Use the suggested plan</button>';openModal("lifeModal");document.getElementById("lifeSheet").scrollTop=0}
function pickDay(i){const m=Object.assign({},settings.dayPlan&&Object.keys(settings.dayPlan).length?settings.dayPlan:current()),cur=m[i]||"";
 const groups={};Object.keys(W).forEach(id=>{const c=W[id].cat;(groups[c]=groups[c]||[]).push(id)});
 let h='<div class="sheet-top"><button class="linkbtn" onclick="L.myWeek()">‹ My week</button><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="margin:0 0 12px">'+FULL[i]+'</h2>'+
 '<button class="wkpick'+(cur?"":" on")+'" onclick="L.setDay('+i+',\'\')"><span class="icb" style="width:48px;height:48px">'+'<svg class="ico" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span><div><b>Rest day</b><small>No workout</small></div>'+(cur?"":'<span class="wtick">✓</span>')+'</button>';
 Object.keys(CATS).forEach(c=>{if(!groups[c])return;h+='<div class="wkgrp">'+CATS[c].toUpperCase()+'</div>'+groups[c].map(id=>{const w=W[id],hx=heroEx(id),g=hx&&GIF(hx);return'<button class="wkpick'+(cur===id?" on":"")+'" onclick="L.setDay('+i+',\''+id+'\')">'+(g?'<img src="'+g+'" alt="">':'')+'<div><b>'+esc(w.name)+'</b><small>About '+estMins(resolve(id))+' min · '+resolve(id).length+' exercises</small></div>'+(cur===id?'<span class="wtick">✓</span>':'')+'</button>'}).join("")});
 document.getElementById("lifeSheet").innerHTML=h;document.getElementById("lifeSheet").scrollTop=0}
function setDay(i,wid){const m=Object.assign({},settings.dayPlan&&Object.keys(settings.dayPlan).length?settings.dayPlan:current());if(wid)m[i]=wid;else delete m[i];if(!Object.keys(m).length){toast("Keep at least one workout day");return}save(m);toast(wid?DAYS[i]+": "+W[wid].name:DAYS[i]+": rest day");myWeek()}
function resetWeek(){delete settings.dayPlan;saveSet();renderHome();if(document.getElementById("plan").classList.contains("active"))renderPlan();toast("Back to the suggested plan");myWeek()}
Object.assign(window.L,{myWeek,pickDay,setDay,resetWeek});
const _rt3=renderTrain;window.renderTrain=renderTrain=function(){_rt3();const one=document.getElementById("oneCard");if(one&&!document.getElementById("weekCard"))one.insertAdjacentHTML("afterend",'<button class="card onecard" id="weekCard" onclick="L.myWeek()"><span class="icb"><svg class="ico" viewBox="0 0 24 24" style="width:24px;height:24px"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span><div><b>My week</b><small>Choose which workout you do on each day.</small></div><span style="color:var(--muted);font-size:22px">›</span></button>')};
})();

/* ---------- line icons in place of emojis ---------- */
(function(){
const P={
dumb:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.5 1 2.5 2 3 0-3 .5-5.5.5-8z"/>',
spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
person:'<circle cx="12" cy="6" r="2.5"/><path d="M12 9v6M8 11h8M12 15l-3 6M12 15l3 6"/>',
walk:'<circle cx="13" cy="4.5" r="2"/><path d="M11 9l-2 5 3 2 1 5M11 9l3 1 2 3M9 14l-2 7"/>',
run:'<circle cx="15" cy="4.5" r="2"/><path d="M8 10l4-2 3 3 3 1M12 8l-2 6 4 2-1 5M10 14l-4 3"/>',
lvl1:'<path d="M5 19v-4"/><path d="M12 19v-8" opacity=".25"/><path d="M19 19V5" opacity=".25"/>',
lvl2:'<path d="M5 19v-4M12 19v-8"/><path d="M19 19V5" opacity=".25"/>',
lvl3:'<path d="M5 19v-4M12 19v-8M19 19V5"/>',
chair:'<path d="M7 3v10h10M7 13v8M17 13v8M17 3v10"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
steps:'<path d="M4 16l3-9 4 2 2 4 6 2v3H4z"/><path d="M4 19h15"/>',
food:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M12 3v4M8 4v3M16 4v3"/>',
wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
cup:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>',
chest:'<path d="M4 7c3-2 5-2 8 0 3-2 5-2 8 0v6c-3 3-5 3-8 1-3 2-5 2-8-1z"/>',
circle:'<circle cx="12" cy="12" r="7"/>',
leg:'<path d="M10 3v9l-2 8h6M14 3v9"/>',
bolt:'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
moon:'<path d="M19 14A8 8 0 1 1 10 5a6 6 0 0 0 9 9z"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
door:'<path d="M6 21V3h12v18M4 21h16M14 12h.01"/>',
star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
down:'<path d="M3 6l6 6 4-4 8 8M21 11v5h-5"/>',
ruler:'<path d="M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2"/>',
play:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
hand:'<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5M10 11V4a1.5 1.5 0 0 1 3 0v7M13 11V5a1.5 1.5 0 0 1 3 0v7M16 12V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-12 5l-3-4a1.5 1.5 0 0 1 2.5-1.5L7 15"/>',
ten:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 9v6M12 10a2 2 0 0 1 4 0v4a2 2 0 0 1-4 0z"/>',
medal:'<circle cx="12" cy="15" r="5"/><path d="M8 3l3 7M16 3l-3 7"/>',
crown:'<path d="M4 18h16M4 8l4 4 4-7 4 7 4-4-1 10H5z"/>',
scale:'<path d="M12 4v16M6 20h12M4 8h16M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
leaf:'<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8-8"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
face1:'<circle cx="12" cy="12" r="9"/><path d="M8 16c2.5-2 5.5-2 8 0M8.5 9.5l2 1M15.5 9.5l-2 1"/>',
face2:'<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5c2-1 5-1 7 0M9 10h.01M15 10h.01"/>',
face3:'<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7M9 10h.01M15 10h.01"/>',
face4:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14c2 2 5 2 7 0M9 10h.01M15 10h.01"/>',
face5:'<circle cx="12" cy="12" r="9"/><path d="M8 13.5c2 3.5 6 3.5 8 0zM9 9.5h.01M15 9.5h.01"/>'};
const M={"💪":"dumb","🏋":"dumb","🔥":"flame","✨":"spark","🎯":"target","👨":"person","👩":"person","🧍":"person","🚶":"walk","🏃":"run","🚴":"run","🌱":"lvl1","🌿":"lvl2","🌳":"lvl3","🪑":"chair","💧":"drop","👟":"steps","🥗":"food","🥣":"food","🍳":"food","🍲":"food","🍛":"food","🌯":"food","🌬":"wind","💡":"bulb","🏆":"cup","🫁":"chest","🍑":"circle","🦵":"leg","⚡":"bolt","🗓":"cal","📅":"cal","📷":"cam","🌙":"moon","😴":"moon","❤":"heart","🔔":"bell","🚪":"door","🤸":"star","🎉":"check","📉":"down","📏":"ruler","🎬":"play","🖐":"hand","🔟":"ten","🥇":"medal","🥈":"medal","🥉":"medal","👑":"crown","⚖":"scale","🌅":"sun","🍌":"leaf","🥑":"leaf","🐟":"leaf","🐠":"leaf","🌶":"leaf","➰":"star","😫":"face1","😕":"face2","😐":"face3","🙂":"face4","😄":"face5"};
const RE=new RegExp("("+Object.keys(M).join("|")+")\\uFE0F?","gu");
const svg=n=>'<svg class="ico ei" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[n]+'</svg>';
function walk(root){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{RE.lastIndex=0;return n.parentNode&&!/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|TITLE)$/.test(n.parentNode.nodeName)&&RE.test(n.nodeValue)?1:2}});const list=[];while(tw.nextNode())list.push(tw.currentNode);
 list.forEach(t=>{const sp=document.createElement("span");sp.className="eiw";RE.lastIndex=0;sp.innerHTML=t.nodeValue.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])).replace(RE,(m,e)=>svg(M[e]));t.parentNode.replaceChild(sp,t)})}
let busy=false;const mo=new MutationObserver(ms=>{if(busy)return;busy=true;try{ms.forEach(m=>{m.addedNodes.forEach(n=>{if(n.nodeType===1)walk(n);else if(n.nodeType===3&&n.parentNode)walk(n.parentNode)});if(m.type==="characterData"&&m.target.parentNode)walk(m.target.parentNode)})}finally{busy=false}});
function start(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
const st=document.createElement("style");st.textContent=".ei{width:1.15em;height:1.15em;vertical-align:-.2em;display:inline-block}.eiw{display:contents}.moods .ei{width:30px;height:30px;color:#6b6e7b}.moods button.on .ei{color:var(--lime)}.qgrid .ei,.qopt .ei{width:26px;height:26px;color:var(--lime)}.bx .ei{width:26px;height:26px}";document.head.appendChild(st);
})();

/* ---------- 30, 60 and 90 day programmes ---------- */
(function(){
const PROGS={
 abs:{n:"Flat Stomach",d:"Core and abs, a little harder each phase.",r:["w_core","w_abs","w_obliques","w_core10"],hx:"w_abs"},
 strength:{n:"Strength",d:"Full body, legs and upper body with dumbbells.",r:["w_full","w_legs","w_upcore","w_power","w_lean","w_single"],hx:"w_full"},
 posture:{n:"Posture",d:"Upper back, shoulders and core to stand taller.",r:["w_upper","w_back","w_core"],hx:"w_upper"},
 mobility:{n:"Mobility",d:"Looser hips, hamstrings and spine.",r:["w_mob","w_post"],hx:"w_mob"},
 back:{n:"Back Care",d:"Gentle moves to ease and strengthen your back.",r:["w_back","w_back","w_mob"],hx:"w_back"},
 knee:{n:"Knee Care",d:"Wall moves to build the muscles around your knees.",r:["w_knee","w_knee","w_post"],hx:"w_knee"},
 stretch:{n:"Stretching",d:"Short daily stretches for the whole body.",r:["w_post","w_mob"],hx:"w_post"}};
const PAT={3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],7:[0,1,2,3,4,5,6]};
const DAYMS=864e5;
const day0=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
function P(){const p=settings.prog;return p&&PROGS[p.f]?p:null}
function dayNo(p,d){return Math.floor((day0(d)-day0(p.start))/DAYMS)}
function isTrain(p,d){const n=dayNo(p,d);return n>=0&&n<p.len&&PAT[p.dpw].includes(dow(d))}
function wkIndex(p,d){let k=0;for(let i=0;i<dayNo(p,d);i++){const x=new Date(day0(p.start).getTime()+i*DAYMS+3600e3*12);if(isTrain(p,x))k++}return k}
function widOn(p,d){const r=PROGS[p.f].r;return r[wkIndex(p,d)%r.length]}
function lvlOn(p,d){const f=dayNo(p,d)/p.len;return f<1/3?"b":f<2/3?"i":"a"}
function totalTrain(p){let k=0;for(let i=0;i<p.len;i++){const x=new Date(day0(p.start).getTime()+i*DAYMS+3600e3*12);if(isTrain(p,x))k++}return k}
function doneCount(p){const st=day0(p.start);return sessions.filter(s=>!s.legacy&&new Date(s.date)>=st&&PROGS[p.f].r.includes(s.src)).length}
window.progState=function(){const p=P();if(!p)return null;const n=dayNo(p,new Date());return{p:p,day:n+1,len:p.len,over:n>=p.len,name:PROGS[p.f].n,lv:lvlOn(p,new Date()),done:doneCount(p),total:totalTrain(p)}};
const _ps2=planSlots;
window.planSlots=planSlots=function(){const p=P();if(!p||dayNo(p,new Date())>=p.len)return _ps2();const m=monday(new Date()),out=[];for(let i=0;i<7;i++){const d=new Date(m.getTime()+i*DAYMS+3600e3*12);if(isTrain(p,d))out.push({day:i,wid:widOn(p,d)})}return out};
const _rh2=renderHome;
window.renderHome=renderHome=function(){const st=progState();if(st&&!st.over)settings.level=st.lv;_rh2();
 const pill=document.getElementById("heroPill");if(st&&pill)pill.textContent=st.over?"PROGRAMME COMPLETE":"DAY "+Math.max(1,st.day)+" OF "+st.len+" · "+st.name.toUpperCase();
 const el=document.getElementById("lifeToday");if(!el)return;let c=document.getElementById("progCard");if(c)c.remove();
 const h=st?'<button class="card onecard" id="progCard" onclick="L.progPick()"><img src="'+GIF(({abs:"Reverse_Crunch",strength:"Goblet_Squat",posture:"Reverse_Flyes",mobility:"Worlds_Greatest_Stretch",back:"rep_bird_dog",knee:"rep_box_squat",stretch:"edb_butterfly"})[st.p.f])+'" alt="" width="56" height="50" style="width:56px;height:50px;object-fit:contain;border-radius:12px;background:#fff"><div style="flex:1;min-width:0"><b>'+esc(st.name)+' · '+st.len+' days</b><small>'+(st.over?"Finished. Tap to choose your next programme.":"Day "+Math.max(1,st.day)+" of "+st.len+" · "+st.done+" of "+st.total+" workouts done · "+LEVELS[st.lv])+'</small><div class="hbar"><i style="width:'+Math.min(100,st.done/Math.max(1,st.total)*100)+'%"></i></div></div><span style="color:var(--muted);font-size:22px">›</span></button>'
 :'<button class="card onecard" id="progCard" onclick="L.progPick()"><span class="icb">'+ICO.cal+'</span><div><b>Start a 30, 60 or 90 day programme</b><small>Flat stomach, strength, posture, mobility, back, knees or stretching.</small></div><span style="color:var(--muted);font-size:22px">›</span></button>';
 el.insertAdjacentHTML("afterbegin",h)};
const ICO={cal:'<svg class="ico" viewBox="0 0 24 24" style="width:24px;height:24px" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'};
let draft={f:"abs",len:30,dpw:3};
function progPick(){const st=progState();if(st&&!st.over&&!progPick._new)return progView();progPick._new=false;
 const S=document.getElementById("lifeSheet");
 let h='<div class="sheet-top"><span class="eyebrow">PROGRAMMES</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="margin:0 0 4px">Choose your programme</h2><p class="tiny" style="margin:0 0 12px">Pick a focus, how long and how many days a week. It gets harder as you go.</p>';
 h+=Object.entries(PROGS).map(([k,v])=>{const g=GIF(({abs:"Reverse_Crunch",strength:"Goblet_Squat",posture:"Reverse_Flyes",mobility:"Worlds_Greatest_Stretch",back:"rep_bird_dog",knee:"rep_box_squat",stretch:"edb_butterfly"})[k]);return'<button class="wkpick'+(draft.f===k?" on":"")+'" onclick="L.progSet(\'f\',\''+k+'\')"><img src="'+g+'" alt=""><div><b>'+v.n+'</b><small>'+v.d+'</small></div>'+(draft.f===k?'<span class="wtick">✓</span>':'')+'</button>'}).join("");
 h+='<div class="wkgrp">HOW LONG</div><div class="pv-lv">'+[30,60,90].map(n=>'<button class="'+(draft.len===n?"on":"")+'" onclick="L.progSet(\'len\','+n+')">'+n+' days</button>').join("")+'</div>';
 h+='<div class="wkgrp">DAYS A WEEK</div><div class="pv-lv">'+[3,4,5,7].map(n=>'<button class="'+(draft.dpw===n?"on":"")+'" onclick="L.progSet(\'dpw\','+n+')">'+(n===7?"Every day":n)+'</button>').join("")+'</div>';
 h+='<p class="tiny" style="margin:4px 2px 12px">'+PAT[draft.dpw].map(i=>DAYS[i]).join(", ")+'. Beginner for the first third, then Intermediate, then Advanced.</p><button class="btn lime full big-start" style="min-height:56px;font-size:17px" onclick="L.progStart()">Start '+PROGS[draft.f].n+' · '+draft.len+' days</button>';
 S.innerHTML=h;openModal("lifeModal");S.scrollTop=0}
function progView(){const st=progState(),p=st.p,S=document.getElementById("lifeSheet"),m=monday(new Date());
 let h='<div class="sheet-top"><span class="eyebrow">MY PROGRAMME</span><button class="close" onclick="closeModal(\'lifeModal\')">×</button></div><h2 style="margin:0 0 4px">'+esc(st.name)+' · '+st.len+' days</h2><p class="tiny" style="margin:0 0 12px">Day '+Math.max(1,st.day)+' of '+st.len+' · '+st.done+' of '+st.total+' workouts done · now at '+LEVELS[st.lv]+'</p><div class="hbar" style="margin:0 0 16px"><i style="width:'+Math.min(100,st.done/Math.max(1,st.total)*100)+'%"></i></div><div class="wkgrp">THIS WEEK</div>';
 for(let i=0;i<7;i++){const d=new Date(m.getTime()+i*DAYMS+3600e3*12),tr=isTrain(p,d),w=tr&&W[widOn(p,d)];h+='<div class="wkrow'+(w?"":" rest")+'"'+(w?' onclick="closeModal(\'lifeModal\');previewWorkout(\''+widOn(p,d)+'\')"':'')+'><div class="dn">'+DAYS[i]+'</div><div class="tx"><b>'+(w?esc(w.name):"Rest day")+'</b><small>'+(w?LEVELS[lvlOn(p,d)]+" · about "+estMins(resolve(widOn(p,d),lvlOn(p,d)))+" min":dayNo(p,d)<0||dayNo(p,d)>=p.len?"Outside your programme":"Recover and recharge")+'</small></div>'+(w?'<span class="chg">View</span>':'')+'</div>'}
 h+='<button class="btn soft full" style="margin-top:10px" onclick="L.progNew()">Change programme</button><button class="btn soft full" style="margin-top:8px;color:#1666C5!important" onclick="L.progEnd()">End programme</button>';
 S.innerHTML=h;openModal("lifeModal");S.scrollTop=0}
function progSet(k,v){draft[k]=v;progPick._new=true;progPick()}
function progNew(){const p=P();if(p)draft={f:p.f,len:p.len,dpw:p.dpw};progPick._new=true;progPick()}
function progStart(){const p=P();if(p&&dayNo(p,new Date())<p.len&&!confirm("Replace your current programme?"))return;settings.prog={f:draft.f,len:draft.len,dpw:draft.dpw,start:day0(new Date()).toISOString()};settings.days=PAT[draft.dpw].slice();delete settings.dayPlan;saveSet();closeModal("lifeModal");renderHome();if(typeof renderTrain==="function"&&document.getElementById("train").classList.contains("active"))renderTrain();toast(PROGS[draft.f].n+" programme started")}
function progEnd(){if(!confirm("End this programme? Your workouts stay saved."))return;delete settings.prog;saveSet();closeModal("lifeModal");renderHome();toast("Programme ended")}
Object.assign(window.L,{progPick,progSet,progStart,progEnd,progNew});
const _rt4=renderTrain;window.renderTrain=renderTrain=function(){_rt4();const one=document.getElementById("oneCard");if(one&&!document.getElementById("progTrain")){const st=progState();one.insertAdjacentHTML("beforebegin",'<button class="card onecard" id="progTrain" onclick="L.progPick()"><span class="icb">'+ICO.cal+'</span><div><b>'+(st&&!st.over?esc(st.name)+" · day "+Math.max(1,st.day)+" of "+st.len:"Programmes")+'</b><small>'+(st&&!st.over?"See this week or change programme.":"30, 60 or 90 days. Flat stomach, strength, posture and more.")+'</small></div><span style="color:var(--muted);font-size:22px">›</span></button>')}
 const wk=document.getElementById("weekCard");if(wk)wk.style.display=progState()&&!progState().over?"none":""};
})();

/* ---------- one time switch to the simple setup ---------- */
(function(){if(settings.simple1)return;if(settings.profile&&settings.profile.mods)Object.assign(settings.profile.mods,{water:false,steps:false,meals:false,mind:false,tips:false,body:false});settings.simple1=true;saveSet();try{renderHome()}catch(e){}})();

/* ---------- Morning 15 and Night 15 on Today ---------- */
(function(){
function doneToday(w){const t=new Date().toDateString();return sessions.some(s=>!s.legacy&&s.src===w&&new Date(s.date).toDateString()===t)}
const _rh3=renderHome;
window.renderHome=renderHome=function(){_rh3();const el=document.getElementById("lifeToday");if(!el)return;let c=document.getElementById("mnCard");if(c)c.remove();
 const am=new Date().getHours()<14;
 const tile=(w,t,sub,on)=>{const d=doneToday(w);return'<button class="mntile'+(on?" on":"")+'" onclick="startWorkout({wid:\''+w+'\'})"><img src="'+GIF(heroEx(w))+'" alt=""><div><b>'+t+'</b><small>'+(d?"Done today ✓":sub)+'</small></div></button>'};
 const h='<div id="mnCard"><div class="section-head"><h2>Extra 15 minutes</h2></div><div class="mnrow">'+tile("w_morning","Morning 15","Wake up and burn",am)+tile("w_night","Night 15","Stretch before bed",!am)+'</div></div>';
 const pc=document.getElementById("progCard");if(pc)pc.insertAdjacentHTML("afterend",h);else el.insertAdjacentHTML("afterbegin",h)};
const st=document.createElement("style");st.textContent="#mnCard{margin:4px 0 14px}.mnrow{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mntile{display:flex;flex-direction:column;align-items:flex-start;gap:8px;background:#fff;border:1px solid #ececf0;border-radius:18px;padding:10px;text-align:left;box-shadow:var(--shadow);font-family:inherit;color:var(--ink);touch-action:manipulation;min-height:150px}.mntile img{width:100%;height:84px;object-fit:contain;background:#fff;border-radius:12px}.mntile b{font-size:16px;display:block}.mntile small{color:var(--muted);font-size:13px}.mntile.on{border:2px solid var(--lime)}";document.head.appendChild(st);
try{renderHome()}catch(e){}
})();

/* ---------- accessibility layer ---------- */
(function(){
const LBL={"×":"Close","✕":"Close","‹":"Back","‹ List":"Exercise list","›":"Next","↑":"Move up","↓":"Move down","+":"Add","−":"Less","-":"Less","▶":"Start timer","✓":"Done"};
function fix(root){if(!root||!root.querySelectorAll)return;
 root.querySelectorAll('button:not([aria-label])').forEach(b=>{const t=b.textContent.trim();if(LBL[t])b.setAttribute("aria-label",LBL[t]);else if(!t&&b.querySelector("svg"))b.setAttribute("aria-label",b.title||(b.closest("header")?"Settings":"Button"))});
 root.querySelectorAll('[onclick]:not(button):not(a):not(input):not([role])').forEach(e=>{e.setAttribute("role","button");e.tabIndex=0});
 root.querySelectorAll('img:not([alt])').forEach(i=>i.alt="");
 root.querySelectorAll('img:not([decoding])').forEach(i=>{i.decoding="async";if(!i.closest(".g-media,.go-hero"))i.loading="lazy"});
 root.querySelectorAll('svg.ico:not([aria-hidden]),svg.ei:not([aria-hidden])').forEach(v=>v.setAttribute("aria-hidden","true"));
 root.querySelectorAll('input[type=number]:not([inputmode])').forEach(i=>{i.inputMode="decimal";i.autocomplete="off"})}
document.addEventListener("keydown",e=>{const t=e.target;if((e.key==="Enter"||e.key===" ")&&t&&t.getAttribute&&t.getAttribute("role")==="button"&&t.tagName!=="BUTTON"){e.preventDefault();t.click()}});
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){fix(n);if(n.parentElement)fix(n.parentElement)}}))).observe(document.body,{childList:true,subtree:true});
fix(document.body);
})();

/* ---------- streak, weekly summary, workout calendar, reminders ---------- */
(function(){
const DMS=864e5;
const done=()=>new Set(sessions.filter(s=>!s.legacy).map(s=>dayKey(s.date)));
const planned=d=>(settings.days||[0,2,4]).includes(dow(d));
function streakRule(){const ds=done();let d=new Date(),n=0;d.setHours(12,0,0,0);if(!ds.has(dayKey(d)))d=new Date(d.getTime()-DMS);
 for(let i=0;i<400;i++){if(ds.has(dayKey(d)))n++;else if(planned(d))break;d=new Date(d.getTime()-DMS)}return n}
function bestStreak(){const ds=done();if(!ds.size)return 0;const first=new Date(Math.min(...sessions.filter(s=>!s.legacy).map(s=>+new Date(s.date))));first.setHours(12,0,0,0);
 let d=first,run=0,best=0;const end=new Date();end.setHours(12,0,0,0);while(d<=end){if(ds.has(dayKey(d))){run++;best=Math.max(best,run)}else if(planned(d)&&dayKey(d)!==dayKey(end))run=0;d=new Date(d.getTime()+DMS)}return best}
window.streak=streak=streakRule;
function weekStats(){const m=monday(new Date());const list=sessions.filter(s=>!s.legacy&&new Date(s.date)>=m);return{n:list.length,mins:Math.round(list.reduce((a,s)=>a+(s.durationSec||0),0)/60),days:new Set(list.map(s=>dayKey(s.date))).size}}
/* Today streak chip */
const _rh4=renderHome;window.renderHome=renderHome=function(){_rh4();const el=document.getElementById("lifeToday");if(!el)return;let c=document.getElementById("streakChip");if(c)c.remove();const n=streakRule(),w=weekStats();
 el.insertAdjacentHTML("afterbegin",'<div id="streakChip" class="card"><div class="sc"><span class="scn">🔥 '+n+'</span><small>day streak</small></div><div class="sc"><span class="scn">'+w.n+'</span><small>workouts this week</small></div><div class="sc"><span class="scn">'+w.mins+'</span><small>minutes this week</small></div></div>')};
/* Progress: weekly summary + calendar */
let calM=null;
function calHTML(){const now=new Date();if(!calM)calM=new Date(now.getFullYear(),now.getMonth(),1);const y=calM.getFullYear(),mo=calM.getMonth(),ds=done();
 const first=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate(),lead=dow(first);let h='<div class="card" id="wkCal"><div class="row"><button class="calnav" aria-label="Previous month" onclick="L.calMove(-1)">‹</button><h3 style="margin:0">'+first.toLocaleDateString("en-GB",{month:"long",year:"numeric"})+'</h3><button class="calnav" aria-label="Next month" onclick="L.calMove(1)">›</button></div><div class="calg">'+DAYS.map(d=>'<span class="calh">'+d[0]+'</span>').join("");
 for(let i=0;i<lead;i++)h+='<span></span>';
 for(let d=1;d<=dim;d++){const dt=new Date(y,mo,d,12),k=dayKey(dt),has=ds.has(k),today=k===dayKey(now);h+='<button class="calc'+(has?" has":"")+(today?" today":"")+'" '+(has?'onclick="openDay(\''+k+'\')" aria-label="'+d+' '+first.toLocaleDateString("en-GB",{month:"long"})+', workout done"':'tabindex="-1" aria-hidden="true"')+'>'+d+'</button>'}
 return h+'</div><p class="tiny" style="margin:8px 2px 0">Tap a highlighted day to see or delete what you did.</p></div>'}
function sumHTML(){const w=weekStats();return'<div class="card" id="wkSum"><h3 style="margin:0 0 10px">This week</h3><div class="sumg"><div><b>'+w.n+'</b><small>Workouts</small></div><div><b>'+w.mins+'</b><small>Minutes</small></div><div><b>'+streakRule()+'</b><small>Day streak</small></div><div><b>'+bestStreak()+'</b><small>Best streak</small></div></div></div>'}
function paintProg(){const st=document.getElementById("progStats");if(!st)return;["wkSum","wkCal"].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});st.insertAdjacentHTML("afterend",sumHTML()+calHTML())}
const _rp=renderProgress;window.renderProgress=renderProgress=function(){_rp();paintProg()};
function calMove(n){calM=new Date(calM.getFullYear(),calM.getMonth()+n,1);paintProg()}
/* Calendar reminders */
function pad(n){return String(n).padStart(2,"0")}
function ics(){const r=settings.remind||{am:"07:00",pm:"21:00"};const t=new Date();t.setDate(t.getDate()+1);const ds=t.getFullYear()+pad(t.getMonth()+1)+pad(t.getDate());
 const ev=(id,tm,title,desc)=>{const [h,m]=tm.split(":");return["BEGIN:VEVENT","UID:fitjoy-"+id+"@fitjoy","DTSTAMP:"+ds+"T000000","DTSTART:"+ds+"T"+pad(h)+pad(m)+"00","DURATION:PT15M","RRULE:FREQ=DAILY","SUMMARY:"+title,"DESCRIPTION:"+desc,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+title,"TRIGGER:PT0M","END:VALARM","END:VEVENT"].join("\r\n")};
 return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//FitJoy//EN","CALSCALE:GREGORIAN",ev("am",r.am,"FitJoy Morning 15","Open FitJoy and tap Morning 15"),ev("pm",r.pm,"FitJoy Night 15","Open FitJoy and tap Night 15"),"END:VCALENDAR"].join("\r\n")}
function remindGo(){const am=document.getElementById("remAm"),pm=document.getElementById("remPm");settings.remind={am:am?am.value||"07:00":"07:00",pm:pm?pm.value||"21:00":"21:00"};saveSet();
 const url=URL.createObjectURL(new Blob([ics()],{type:"text/calendar"}));const a=document.createElement("a");a.href=url;a.download="FitJoy reminders.ics";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast("Tap Add All in Calendar")}
function remCard(){const r=settings.remind||{am:"07:00",pm:"21:00"};return'<div class="card" id="remCard"><h3>Reminders</h3><p class="tiny" style="margin:0 0 10px">Adds two daily reminders to your iPhone Calendar.</p><label class="remrow" for="remAm"><span>Morning 15</span><input id="remAm" name="remAm" type="time" value="'+r.am+'" autocomplete="off"></label><label class="remrow" for="remPm"><span>Night 15</span><input id="remPm" name="remPm" type="time" value="'+r.pm+'" autocomplete="off"></label><button class="btn lime full" style="min-height:52px;margin-top:8px" onclick="L.remindGo()">Add Reminders to My Calendar</button><p class="tiny" style="margin:8px 2px 0">To change the times later, delete the old reminders in Calendar, pick new times and tap again.</p></div>'}
function addRem(){const el=document.getElementById("lifeSettings");if(el&&!document.getElementById("remCard"))el.insertAdjacentHTML("afterbegin",remCard())}
new MutationObserver(()=>addRem()).observe(document.getElementById("lifeSettings")||document.body,{childList:true});addRem();
Object.assign(window.L,{calMove,remindGo});
const st=document.createElement("style");st.textContent="#streakChip{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:14px 10px;margin-bottom:14px}.sc{text-align:center}.scn{display:block;font-size:24px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}.sc small{color:var(--muted);font-size:12px}#streakChip .ei{color:var(--lime)}.sumg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}.sumg b{display:block;font-size:22px;font-variant-numeric:tabular-nums}.sumg small{color:var(--muted);font-size:12px}#wkCal .row{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.calnav{min-width:44px;min-height:44px;border:0;background:#efeff3;border-radius:12px;font-size:22px;color:var(--ink)}.calg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.calh{font-size:12px;color:var(--muted);padding:4px 0}.calc{min-height:44px;border:0;border-radius:12px;background:transparent;font-size:15px;color:var(--ink);font-variant-numeric:tabular-nums;font-family:inherit}.calc.has{background:var(--lime);color:#fff;font-weight:700}.calc.today{box-shadow:inset 0 0 0 2px var(--lime)}.remrow{display:flex;justify-content:space-between;align-items:center;min-height:52px;border-bottom:1px solid #ececf0;font-weight:600}.remrow span{text-transform:none;font-size:16px;letter-spacing:0;color:var(--ink);white-space:nowrap}.remrow input{font-size:17px;min-height:44px;border:1px solid #e6e6eb;border-radius:10px;padding:0 10px;background:#fff}";document.head.appendChild(st);
try{renderHome()}catch(e){}
})();

/* ---------- CT block on Workouts and Today ---------- */
(function(){
const CT=[["w_ct_morning","CT Morning"],["w_ct_back","CT Back Stretch"],["w_ct_db","CT Dumbbells"],["w_ct_cycle","CT Abs and Cycling"],["w_ct_knee","CT Knee and Stretch"],["w_ct_night","CT Night"]];
function block(id){const t=new Date().toDateString();return'<div id="'+id+'" class="ctblock"><div class="section-head"><h2>CT</h2><span class="tiny">My workouts · about 30 min</span></div><div class="mnrow">'+CT.map(([w,n])=>{const d=sessions.some(s=>!s.legacy&&s.src===w&&new Date(s.date).toDateString()===t);return'<button class="mntile" onclick="previewWorkout(\''+w+'\')"><img src="'+GIF(heroEx(w))+'" alt=""><div><b>'+n+'</b><small>'+(d?"Done today ✓":"About "+estMins(resolve(w))+" min")+'</small></div></button>'}).join("")+'</div></div>'}
const _rt5=renderTrain;window.renderTrain=renderTrain=function(){_rt5();const e=document.getElementById("ctTrain");if(e)e.remove();const a=document.getElementById("progTrain")||document.getElementById("oneCard");if(a)a.insertAdjacentHTML("beforebegin",block("ctTrain"))};
const ROT=[null,["w_ct_knee","Knee strength"],["w_ct_knee","Knee strength"],null,["w_back","Back care"],["w_ct_knee","Knee strength"],null];
function day(){const t=new Date().toDateString(),dn=w=>sessions.some(s=>!s.legacy&&s.src===w&&new Date(s.date).toDateString()===t);const m=ROT[new Date().getDay()];const L3=m?[["w_ct_morning","Morning","When you get up"],["w_ct_back","Back stretch","Any time, ideal after sitting"],...(m[0]!=="w_ct_knee"?[["w_ct_knee","Knee strength","Every training day"]]:[]),[m[0],m[1],"Main session"],["w_ct_db","Dumbbells","Upper body"],["w_ct_night","Night","Before bed, hips and legs"]]:[["w_ct_back","Back stretch","Optional, if you feel stiff"]];const tot=L3.reduce((a,[w])=>a+estMins(resolve(w)),0),done=L3.filter(([w])=>dn(w)).length;
 return'<div id="ctToday" class="ctblock"><div class="section-head"><h2>My CT day</h2><span class="tiny">'+done+' of '+L3.length+' done · about '+tot+' min</span></div>'+(m?'':'<p class="tiny" style="margin:0 2px 10px">Rest day. Training days are Monday, Tuesday, Thursday and Friday.</p>')+'<div class="ctday">'+L3.map(([w,n,when])=>{const d=dn(w);return'<button class="ctrow'+(d?' done':'')+'" onclick="previewWorkout(\''+w+'\')"><img src="'+GIF(heroEx(w))+'" alt=""><div><small>'+when+'</small><b>'+n+'</b><small>'+(d?"Done ✓":"About "+estMins(resolve(w))+" min")+'</small></div><span class="ctgo">›</span></button>'}).join("")+'</div><p class="tiny" style="margin:8px 2px 0">Knee strength every training day, plus back care on Thursday. Dumbbells on all four days. Do cycling and abs whenever you like from Workouts.</p></div>'}
const _rh5=renderHome;window.renderHome=renderHome=function(){_rh5();const e=document.getElementById("ctToday");if(e)e.remove();const m=document.getElementById("mnCard");if(m){m.insertAdjacentHTML("afterend",day());m.style.display="none"}};
const st=document.createElement("style");st.textContent=".ctday{display:grid;gap:10px}.ctrow{display:flex;align-items:center;gap:12px;width:100%;min-height:76px;padding:8px 12px 8px 8px;border:0;border-radius:18px;background:#fff;box-shadow:0 2px 10px rgba(20,40,80,.08);text-align:left;font-family:inherit;color:var(--ink)}.ctrow img{width:60px;height:60px;object-fit:cover;border-radius:12px;background:#f3f5f9}.ctrow div{flex:1;display:flex;flex-direction:column}.ctrow b{font-size:17px}.ctrow small{font-size:12px;color:var(--muted)}.ctrow.done{opacity:.6}.ctgo{font-size:26px;color:#1E7BE6}.ctblock{margin:4px 0 16px}.ctblock .mnrow{grid-template-columns:1fr 1fr}";document.head.appendChild(st);
try{renderHome()}catch(e){}
})();
