(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const {studies,layout}=window,motion=matchMedia('(prefers-reduced-motion: reduce)');
const requested=new URLSearchParams(location.search).get('page');
const portable=!!window.pictures;
const page=window.pageName=portable&&['projects','campus','retroavatarquest',...studies.map(s=>s.slug)].includes(requested)?requested:document.body.dataset.page;
const route=window.route=n=>portable?'?page='+n:n==='index'&&location.protocol.startsWith('http')?'./':n+'.html';
const picture=window.picture=n=>window.pictures?.[n]||'assets/projects/'+n;
const home=page==='index',archive=page==='projects',campus=page==='campus',study=[...studies,window.archiveStudy].find(s=>s.slug===page);
const link=(id)=>home?'#'+id:route('index')+'#'+id;
const icon=(name='ne')=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const github='https://github.com/nishantparwani/';
const num=n=>String(n).padStart(2,'0');
const button=(href,s,ext=false)=>'<a class="pill outlined" href="'+href+'" '+(ext?'target="_blank" rel="noopener"':'')+'>'+s+icon()+'</a>';
const section=s=>'<div class="section-label mono"><span>'+s+'</span></div>';
const pic=(name,alt='')=>'<img decoding="async" alt="'+alt+'" src="'+picture(name)+'" draggable="false">';

const modules=[
 ['Portfolio analytics','Trading backtests','Position sizing','Options pricing','Portfolio optimisation'],
 ['Credit risk','Fraud detection','Loan eligibility API','Risk factor comparison','Crypto arbitrage costs'],
 ['Financial statements','Yield curves and macroeconomics','Earnings call sentiment','News sentiment','Personal finance']
];
function visual(p){
 let art='';
 switch(p.slug){
  case 'phishlens':art='<div class="lensWidget"><div class="lensBrand"><i></i>PhishLens</div><small>PAYMENT MESSAGE &nbsp; / &nbsp; DEMO</small><div class="lensMessage">Your bank account needs verification.<br><b>Check details ↗</b></div><div class="lensScan"><span></span></div><div class="lensFlag">! &nbsp; Check the sender</div><div class="lensReason">The link points to a different domain.</div></div>';break;
  case 'donna':art='<div class="planner"><div><b>Donna</b><span>Thursday / Demo</span></div><div class="slots"><i>09 AM</i><i>10 AM</i><i>11 AM</i><i>12 PM</i><i>01 PM</i><div class="slot fixed">Team check-in</div><div class="slot shift">Review financial model<small>90 min · Focus</small></div></div><div class="suggestion">✳ &nbsp; Move to your high-energy window?</div></div>';break;
  case 'global-supply-chain':art='<div class="monitor">'+pic(p.images[0])+'<div class="ping"></div></div><div class="floating">◉ &nbsp; 5 passages monitored</div>';break;
  case 'kairos':art='<div class="pair">'+pic(p.images[0])+pic(p.images[1])+'</div>';break;
  case 'craterscope':art='<div class="detector">'+pic('road.jpg')+'<i></i></div><div class="floating">RDD2022 / India &nbsp; ▣</div>';break;
  case 'fintech':art='<div class="finance"><div>FinTech Intelligence OS</div><small>SIMULATED SERIES</small><svg viewBox="0 0 400 180">'+[0,1,2,3,4,5].map(j=>'<path pathLength="1" style="--j:'+j+'" d="'+Array.from({length:76},(_,i)=>(i?'L':'M')+(3+i*5.18)+' '+(143-i*(.44+j*.22)+Math.sin(i*.22+j*.1)*11+Math.cos(i*.47+j*.21)*9+Math.sin(i*3+.4*j)*5)).join(' ')+'"/>').join('')+'</svg><div class="axis">PORTFOLIO &nbsp; / &nbsp; RISK &nbsp; / &nbsp; RESEARCH</div></div>';break;
  case 'retroavatarquest':art='<div class="pixels"><div class="sun"></div><div class="tiles"></div><div class="coin">✦</div>'+pic('avatar.webp')+'</div>';break;
 }
 return '<div class="showpiece '+p.slug+'" style="--accent:'+p.color+'" aria-hidden="true"><div class="tilter">'+art+'</div></div>';
}
const title=(p)=>p.slug==='global-supply-chain'?'Global Supply <br>Chain':p.slug==='fintech'?'FinTech <br>Intelligence OS':p.slug==='retroavatarquest'?'RetroAvatar<wbr>Quest':p.title;
function feature(p,i){
 return '<article class="feature" id="feature-'+p.slug+'" style="--accent:'+p.color+';--idx:'+i+'"><a href="'+route(p.slug)+'" class="feature-link"><div class="feature-copy"><span class="mono">'+num(i+1)+' / 06 &nbsp; · &nbsp; '+p.tag+'</span><h3>'+title(p)+'</h3><p>'+p.line+'</p><span class="study-button">Read case study '+icon()+'</span></div>'+visual(p)+'</a></article>';
}
const research=[
 ['Infrastructure and Growth in India','Economics · SSRN preprint','We paired regression analysis with two contrasting case studies, the Golden Quadrilateral and the Morbi bridge collapse. The paper looks at how investment, maintenance and infrastructure quality shape economic growth in India.','https://doi.org/10.2139/ssrn.6289139','Read the preprint'],
 ['CraterScope 2.0','Computer vision · Conference submission','CraterScope 1.0 used classical image processing to detect potholes. For 2.0, we tested more than 3,000 road images to investigate whether combining classical methods with AI could reduce processing time and improve precision.',route('craterscope'),'Explore the experiment']
];
function landing(){
 return layout.hero+
 '<section id="work"><div class="wrap">'+section('01 &nbsp; / &nbsp; Six projects')+'<div class="heading reveal"><h2>Highlights<em>.</em></h2>'+button(route('projects'),'All projects')+'</div><div class="stack">'+studies.map(feature).join('')+'</div><div class="to-archive">'+button(route('projects'),'Explore the full project index')+'</div></div></section>'+
 '<section id="lab"><div class="wrap"><div class="section-label mono"><span>02A &nbsp; / &nbsp; Alpha · The forecast</span><span>Interactive notebook</span></div>'+
 '<div class="trial"><div><h2 class="reveal">Would you<br>ship it<em>?</em></h2><p>Can a machine learning model pick next year’s top Indian equity funds? I built Alpha to analyse 371 active mutual funds. In 11 walk-forward tests, I compared gradient boosting with a simple ranking by past excess return.</p><p>Which forecast would you put in the app? <a class="sourceLink" href="https://github.com/nishantparwani/asli-alpha" target="_blank" rel="noopener">View Alpha on GitHub ↗</a></p>'+
 '<div class="ballot"><button>Simple ranking</button><button>Boosted model</button><button>Neither</button></div><div id="verdict" aria-live="polite"></div></div>'+
 '<div class="testSheet"><div class="sheetTitle mono">Alpha &nbsp; / &nbsp; Walk-forward tests <span>ROC AUC</span></div><div class="key"><span>Simple ranking</span><span>Gradient boosting</span></div>'+
 '<svg id="results" viewBox="0 0 510 244" role="img" aria-label="Comparison of ROC AUC in eleven tests. Use the slider to inspect each test."></svg>'+
 '<input id="fold" type="range" min="0" max="10" value="0" aria-label="Inspect a test period"><div id="sample"></div>'+
 '<div class="hint">Drag to inspect each test. Higher scores are better. A score of 0.500 means chance-level ranking.</div></div></div></div></section>'+
 window.campusPreview(route('campus'))+
 '<section id="research" class="wrap">'+section('03 &nbsp; / &nbsp; Co-authored papers')+
 '<div class="heading reveal"><h2>Research<em>.</em></h2>'+button('https://orcid.org/0009-0009-3400-0475','ORCID',true)+'</div><div class="papers">'+research.map(([name,tag,desc,href,label],i)=>'<details class="paper reveal"  '+(i===0?'open':'')+'><summary><span class="mono">'+num(i+1)+' / '+tag+'</span><b>'+name+'</b></summary><div class="paper-body"><p>'+desc+'</p>'+(href?button(href,label,i===0):'')+'</div></details>').join('')+'</div></section>'+
 '<section id="about" class="wrap">'+section('04 &nbsp; / &nbsp; Field notes')+
 '<div class="bio"><div class="portrait reveal"><img loading="lazy" src="'+(window.faceSource||'assets/nishant.jpg')+'" alt="Nishant Parwani" width="1732" height="2222"></div><div><span class="mono status">NMIMS Mumbai &nbsp; / &nbsp; Class of 2029</span><h2 class="reveal">About me<em>.</em></h2><p class="reveal">I’m Nishant. I study computer engineering and business at NMIMS Mumbai. I’m drawn to fintech questions that sound deceptively simple. If a mutual fund has a great year, how much credit does the manager deserve? That’s the sort of puzzle I like exploring with data and machine learning.</p><p class="reveal">I’m a polyglot and a sports fan. I’ve taken part in several hackathons and ideathons. Sometimes I’m the one pitching with my team. Other times I’m on the organising committee helping the event run smoothly.</p>'+
 '<a class="pill primary resume" href="'+(window.pdfSource||'Nishant-Parwani-Resume.pdf')+'" download="Nishant-Parwani-Resume.pdf">Download résumé '+icon('arr')+'</a>'+
 '<div class="notes"><details><summary>Bloomberg Terminal, Python &amp; R</summary><p>I’ve learnt the basics of the Bloomberg Terminal. Learning Python helped me compare Indian equity funds with their benchmarks, and I’m picking up R for statistical analysis.</p></details><details><summary>Communication &amp; event planning</summary><p>At Taqneeq, I worked with partner organisations and invited students from other colleges. A potential partner wants to know who they’ll meet. A student wants to know why it’s worth the trip. I learnt to start each conversation differently.</p></details><a class="campusLink" href="'+route('campus')+'">Campus experience and achievements ↗</a></div></div></div></section>';
}
function projectIndex(){
 return '<section class="wrap library"><div class="mono">Portfolio / 2026</div><h1>Projects<em>.</em></h1><p class="lead">Explore six case studies, from payment fraud to portfolio risk, or search a selection of my public GitHub projects.</p><div class="covers">'+studies.map((p,i)=>'<a class="cover reveal" href="'+route(p.slug)+'">'+visual(p)+'<span>'+p.title+icon()+'</span><small>'+p.line+'</small></a>').join('')+'</div>'+
 '<div class="heading archive"><h3>GitHub projects <sup id="count"></sup></h3><label class="search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="query" type="search" placeholder="Search projects" aria-label="Search projects or technologies"></label></div><div id="list"></div><button id="more" hidden></button><div class="sync mono"><span id="sync"></span><button hidden id="retry">Refresh</button></div></section>';
}
function casePage(p){
 const i=studies.indexOf(p),next=studies[(i+1)%studies.length];
 const repoLink=p.repo?button(github+p.repo,'View on GitHub',true):'<span class="mono">Local project · Source forthcoming</span>';
 return '<article class="story" style="--accent:'+p.color+'"><div class="wrap"><div class="story-head"><div><a class="mono" href="'+route('projects')+'">← All projects &nbsp; / &nbsp; '+(i<0?'Game development':num(i+1))+'</a><h1>'+title(p)+'<em>.</em></h1><h3>'+p.line+'</h3><p>'+p.intro+'</p><div class="actions">'+repoLink+(p.phone&&p.slug==='kairos'?button(github+'Kairos/releases/latest','Demo APK',true):'')+'</div></div>'+visual(p)+'</div>'+
 section('01 / The gap')+'<div class="argument"><h2 class="reveal">'+p.gap+'</h2><div class="reveal"><p>'+p.problem+'</p><p>'+p.solution+'</p></div></div>'+
 '<div class="stats">'+p.facts.map(([n,s])=>'<div class="fact reveal"><strong>'+n+'</strong><span>'+s+'</span></div>').join('')+'</div><div class="mono fact-note">'+p.unit+'</div>'+
 section('02 / Interactive study')+'<div class="experiment"><div><h2 class="reveal">'+p.demo+'<em>.</em></h2><p>'+p.explain+'</p></div><div id="demo" class="reveal"></div></div>'+
 (p.images.length?'<figure class="screens reveal"><div class="shot">'+pic(p.images[0],p.title+' — '+p.tag)+'</div><figcaption><span class="mono">'+(p.slug==='retroavatarquest'?'Scan &amp; sprite':p.slug==='craterscope'?'Original detector interface':'Project screens')+'</span><div class="controls"><button class="round" id="previous-screen" aria-label="Previous image">←</button><span id="shotIndex"></span><button class="round" id="next-screen" aria-label="Next image">→</button></div></figcaption></figure>':'')+
 section('03 / What I learned')+'<div class="lesson reveal"><p>'+p.takeaway+'</p><div class="applied">'+p.application+'</div><ul class="methods" aria-label="Tools and methods">'+p.tools.map(tool=>'<li>'+tool+'</li>').join('')+'</ul></div>'+
 '<a class="next-study reveal" style="--accent:'+next.color+'" href="'+route(next.slug)+'"><span class="mono">Next case study</span><h2>'+next.title+icon('arr')+'</h2></a></div></article>';
}
if(portable)document.title=(home?'Nishant Parwani — Fintech, ML & Data Science':(campus?'Campus experience':archive?'Projects':study.title)+' — Nishant Parwani');
function renderPage(){return '<a class="skip" href="#content">Skip to content</a>'+layout.mast.replaceAll('index.html#',home?'#':route('index')+'#').replaceAll('projects.html',route('projects')).replaceAll('campus.html',route('campus')).replace('assets/np.svg',window.logoSource||'assets/np.svg')+
 '<main id="content">'+(home?landing():campus?window.campusPage(route):archive?projectIndex():casePage(study))+layout.foot+'</main>'+layout.dlg;
}
if(window.buildHTML){window.buildHTML(renderPage());return}
const site=$('#site');
if(portable||!site.firstElementChild)site.innerHTML=renderPage();
if(!portable&&location.protocol==='file:'){
 for(const a of all('a[href^="./#"]'))a.href='index.html'+a.hash;
}
const header=$('header'),menu=$('#menu');
header.insertAdjacentHTML('beforeend','<div class="progress"></div>');
function toggle(show){header.classList.toggle('open',show);menu.setAttribute('aria-expanded',String(show))}
menu.onclick=()=>toggle(!header.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
const nav=all('nav a'),sections=home?['home','work',null,'research','about'].map(n=>n&&$('#'+n)):[];

let queued=false;
function onScroll(){
 queued=false;header.classList.toggle('scrolled',scrollY>34);
 $('.progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 const at=home?sections.findLastIndex(s=>s&&s.getBoundingClientRect().top<=innerHeight*.32):campus?-1:2;
 nav.forEach((a,i)=>{a.classList.toggle('active',i===at);if(i===at)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});

}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.remove('pending');observer.unobserve(e.target);
 if(e.target.matches('.fact')&&!motion.matches){
  const n=e.target.querySelector('strong'),value=n.textContent,start=performance.now();
  function count(t){
   const f=Math.min(1,(t-start)/1050);
   n.textContent=f===1?value:(Number(value.replace(/[,％%+]/g,''))*(1-(1-f)**4)).toLocaleString('en-US',{maximumFractionDigits:value.split('.')[1]?.replace(/[^0-9]/g,'').length||0})+(value.match(/[%+]$/)?.[0]||'');
   if(f<1)requestAnimationFrame(count);
  }requestAnimationFrame(count);
 }
}),{threshold:.08});
all('.reveal').forEach(e=>{e.classList.add('pending');observer.observe(e)});
all('.showpiece').forEach(el=>{
 const parent=el.closest('a')||el;
 parent.addEventListener('pointermove',e=>{
   if(motion.matches||e.pointerType!=='mouse')return;
   const box=el.getBoundingClientRect();
   el.style.setProperty('--turn',Math.min(1,Math.max(-1,(e.clientX-box.left)/box.width-.5))*15+'deg');
   el.style.setProperty('--lean',((e.clientY-box.top)/box.height-.5)*-13+'deg');
 });
 parent.addEventListener('pointerleave',()=>{el.style.setProperty('--turn','0deg');el.style.setProperty('--lean','0deg')});
});
if(home){
 if(location.protocol==='file:'&&!portable){
   const resume=$('.resume');
   resume.removeAttribute('download');
   resume.setAttribute('target','_blank');resume.setAttribute('rel','noopener');
   resume.innerHTML='Open résumé '+icon();
 }
 // Each paper gets a different motion study in the left margin.
 const diagram=[
  '<svg viewBox="0 0 310 115"><path class="bridge" d="M4 83H306M71 83V19M239 83V19M5 83Q55 40 71 19Q155 139 239 19Q265 54 305 83"/>'+
  Array.from({length:15},(_,j)=>{const u=(j+1)/16;return '<path d="M'+(71+168*u)+' 83V'+(19+240*u*(1-u))+'"/>'}).join('')+
  '<path class="traffic" d="M5 90H305"/></svg>',
  '<div class="road-study">'+pic('road.jpg','')+'<i></i></div>',
 ];
 all('.paper-body').forEach((el,i)=>el.insertAdjacentHTML('beforeend','<div class="diagram" aria-hidden="true">'+diagram[i]+'</div>'));
 const profile=$('.portrait');
 profile.addEventListener('pointermove',e=>{
  if(motion.matches||e.pointerType!=='mouse')return;
  const b=profile.getBoundingClientRect();
  profile.style.setProperty('--shift-x',(e.clientX-b.left)/b.width*100+'%');
  profile.style.setProperty('--shift-y',(e.clientY-b.top)/b.height*100+'%');
 });
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const tick=()=>$('time').textContent=fmt.format(new Date())+' IST';tick();setInterval(tick,1000);
 let audio,enabled=false;
 function note(hz){
  if(!enabled)return;
  const t=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();osc.frequency.value=hz;
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.034,t+.026);
  gain.gain.exponentialRampToValueAtTime(.0001,t+.48);
  osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.5);
 }
 $('#sound').onclick=async()=>{
  if(!audio)audio=new AudioContext();enabled=!enabled;
  $('#sound').setAttribute('aria-pressed',String(enabled));$('#soundText').textContent=enabled?'Sound on':'Sound off';
  if(enabled){await audio.resume();note(330);setTimeout(()=>note(494),100)}else await audio.suspend();
 };
 document.addEventListener('click',e=>{if(e.target.closest('a,button:not(#sound),summary'))note(440)});
 let last=0;
 $('#glass').onmousemove=e=>{if(performance.now()-last>220){note(220+Math.round(e.offsetX/90)*36);last=performance.now()}};
}
// Carry the selected artwork across the page boundary in supporting browsers.
const nativeTransition=location.protocol.startsWith('http')&&'onpageswap' in window;
if(nativeTransition&&!motion.matches){
 const style=document.createElement('style');style.textContent='@view-transition{navigation:auto}';document.head.append(style);
}
window.addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(e.defaultPrevented||!a||motion.matches||a.target||a.download||e.altKey||e.shiftKey||e.ctrlKey||e.metaKey)return;
 if(!nativeTransition&&!e.defaultPrevented&&e.button===0&&!a.getAttribute('href').startsWith('#')&&a.protocol===location.protocol&&a.host===location.host){
   e.preventDefault();
   document.body.classList.add('leaving');
   setTimeout(()=>location.assign(a.href),320);
 }
 if(nativeTransition&&a.matches('.feature-link,.cover')){
   const art=a.querySelector('.showpiece');
   art.style.viewTransitionName='project-art';
   setTimeout(()=>art.style.removeProperty('view-transition-name'),1100);
 }
});
if(study)$('.story-head .showpiece').style.viewTransitionName='project-art';
if(study){
 const demo=$('#demo');
 const options=(names,render)=>{
  demo.innerHTML='<div class="choices">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div><div class="panel" aria-live="polite"></div>';
  const buttons=all('.choices button');
  function select(i){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   $('.panel').innerHTML=render(i);
   if(!motion.matches)$('.panel').animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:380});
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));select(0);
 };
 switch(page){
  case 'phishlens':{
   demo.innerHTML='<div class="mono">Illustration / 10,000 links</div><label for="mix">Phishing share <output id="share"></output></label><input id="mix" type="range" min="1" max="100" step="1" value="10"><div class="lossBar"><i></i></div><div class="counts" aria-live="polite"></div><p>Counts are estimates rounded to whole links.</p>';
   const mix=$('#mix');
   mix.oninput=()=>{
    const phishing=+mix.value*10,detected=Math.round(phishing*.834),falseAlarms=Math.round((10000-phishing)*.0111);
    $('#share').textContent=(+mix.value/10).toFixed(1)+'%';
    mix.setAttribute('aria-valuetext',$('#share').textContent);
    $('.lossBar i').style.width=100*detected/(detected+falseAlarms)+'%';
    $('.counts').innerHTML='<div><b>'+detected+'</b>Scams caught</div><div><b>'+falseAlarms+'</b>False alarms</div><div><b>'+(phishing-detected)+'</b>Scams missed</div>';
   };mix.oninput();break;
  }
  case 'donna':{
   demo.innerHTML='<div class="mono">Thursday · Example schedule</div><div class="day"><span>09:00</span><span>10:30</span><span>14:00</span><b>Model review · 90 min</b><i>Team check-in</i></div><p aria-live="polite"></p><button class="pill primary"></button>';
   let moved=false;function paint(){
    $('.day').classList.toggle('moved',moved);$('#demo p').textContent=moved?'Moved to 09:00. Your 10:30 check-in stays in place.':'You report higher morning energy. Move the review from 14:00 to 09:00?';
    $('#demo button').textContent=moved?'Undo change':'Move review';
   }paint();$('#demo button').onclick=()=>{moved=!moved;paint()};break;
  }
  case 'global-supply-chain':options(['Suez','Hormuz','Bab el-Mandeb','Panama','Malacca'],i=>'<h3>'+['Mediterranean ↔ Red Sea','Persian Gulf ↔ Gulf of Oman','Red Sea ↔ Gulf of Aden','Atlantic ↔ Pacific','Indian Ocean ↔ South China Sea'][i]+'</h3><p>'+['A closure can shift Europe–Asia traffic around southern Africa.','Energy cargoes make this narrow exit particularly relevant to the risk model.','A disruption here can affect ships using the Suez route even if the canal itself is open.','Draft restrictions can change how much cargo a ship can carry through the canal.','The model can compare passage through Malacca with longer routes through the Indonesian archipelago.'][i]+'</p>');break;
  case 'kairos':{
   let state=0;
   function ledger(){
    const available=[120,60,120,60][state];
    demo.innerHTML='<div class="mono" aria-live="polite">'+['Demo balance','Session reserved','Session cancelled','Session completed'][state]+'</div><div class="balance">'+available+' <small>available</small></div><div class="ledger"><i style="width:'+available/1.2+'%"></i></div><p>Reserved '+(state===1?60:0)+' · Transferred '+(state===3?60:0)+'</p><div class="choices">'+(state===1?'<button data-state="2">Cancel &amp; refund</button><button data-state="3">Both confirm</button>':state===0?'<button data-state="1">Reserve 60 min</button>':'<button data-state="0">Reset wallet</button>')+'</div>';
    all('[data-state]').forEach(b=>b.onclick=()=>{state=Number(b.dataset.state);ledger();$('#demo button').focus({preventScroll:true})});
   }ledger();break;
  }
  case 'craterscope':{
   demo.innerHTML='<div class="crop">'+pic('road.jpg','Example CraterScope detections on the RDD2022 India test set')+'<i></i></div><label for="crop-size">Keep lower <output>60%</output></label><input id="crop-size" type="range" min="10" max="100" step="5" value="60">';
   $('#crop-size').oninput=e=>{$('.crop i').style.height=100-e.target.value+'%';$('output').textContent=e.target.value+'%'};break;
  }
  case 'fintech':options(['Markets','Risk','Research'],i=>modules[i].map((s,j)=>'<div class="module"><span>'+num(i*5+j+1)+'</span>'+s+'</div>').join(''));break;
  case 'retroavatarquest':{
   demo.innerHTML='<button class="jump" aria-label="Jump"><span class="pixels"><span class="sun"></span><span class="tiles"></span><span class="coin">✦</span>'+pic('avatar.webp')+'</span></button><span class="mono" aria-live="polite">Tap to jump</span>';
   const b=$('.jump');let jumps=0;
   b.onclick=()=>{
    if(b.getAnimations({subtree:true}).some(a=>a.id==='jump'))return;
    if(!motion.matches){
     const keyframes=Array.from({length:31},(_,i)=>({translate:'0 '+(-4*(i/30)*(1-i/30)*b.offsetHeight*.47)+'px'}));
     $('.jump img').animate(keyframes,{duration:760,id:'jump'});
     $('.jump .coin').animate([{opacity:1},{opacity:0,scale:1.75},{opacity:1}],{duration:630,delay:260});
    }
    $('#demo>.mono').textContent='Jumps / '+ ++jumps;
   };break;
  }
 }
 if(study.images.length){
  let current=0;const img=$('.shot img');
  function slide(d){
   current=(current+d+study.images.length)%study.images.length;
   img.src=picture(study.images[current]);$('#shotIndex').textContent=num(current+1)+' / '+num(study.images.length);
   if(!motion.matches&&d)img.animate([{opacity:.1,translate:d*26+'px 0'},{opacity:1,translate:'0 0'}],{duration:380});
  }
  slide(0);$('#previous-screen').onclick=()=>slide(-1);$('#next-screen').onclick=()=>slide(1);
  let x=0;img.ontouchstart=e=>x=e.touches[0].clientX;img.ontouchend=e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>45)slide(Math.sign(d))};
 }
}
if(location.hash)requestAnimationFrame(()=>{const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView({behavior:'instant'})});
})();
