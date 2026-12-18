(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const home=$('#home'),body=document.body;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=v=>Math.min(1,Math.max(0,v));
const append=(el,html)=>el.insertAdjacentHTML('beforeend',html);

const root=document.documentElement,theme=$('#theme');
const isDark=()=>root.dataset.theme==='dark';
function applyTheme(dark){
 root.dataset.theme=dark?'dark':'light';
 $('meta[name=theme-color]').content=dark?'#090f1c':'#faf9f4';
 theme.title=dark?'Switch to light mode':'Switch to dark mode';
 theme.setAttribute('aria-label',theme.title);
 document.dispatchEvent(new Event('themechange'));
}
theme.onclick=()=>{
 applyTheme(!isDark());
 try {
  localStorage.setItem('np.theme',root.dataset.theme);
  if(location.protocol==='file:')sessionStorage.setItem('np.localTheme',root.dataset.theme);
 }catch{}
};
applyTheme(isDark());
addEventListener('storage',e=>{if(e.key==='np.theme')applyTheme(e.newValue!=='light')});
addEventListener('pageshow',e=>{
 if(!e.persisted)return;
 try {
  const saved=(location.protocol==='file:'&&sessionStorage.getItem('np.localTheme'))||localStorage.getItem('np.theme');
  applyTheme(saved!=='light');
 }catch{}
});
const frames=[];
let last=0;
function frame(t){
 const dt=Math.max(.001,Math.min(.055,(t-last)/1000));last=t;
 for(const fn of frames)fn(t,dt);
 requestAnimationFrame(frame);
}
function watch(el,run,hz=28){
 let seen=false,dirty=true,prev=-100;
 const io=new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;dirty=true});
 io.observe(el);
 reduced.addEventListener('change',()=>dirty=true);
 addEventListener('resize',()=>dirty=true);
 frames.push(t=>{
  if(!seen||(!dirty&&(reduced.matches||t-prev<1000/hz-1)))return;
  run(t,Math.min(.08,(t-prev)/1000));prev=t;dirty=false;
 });
 return ()=>dirty=true;
}
if(home){
 const intros=[
  "Hi, I’m Nishant. Tea, coffee, or a mildly suspicious bank notification?",
  "Welcome in. Your OTP is safe. Nobody here is going to ask for it.",
  "Hey, I’m Nishant. What’s the last thing your bank app made you Google?",
  "Hello from Mumbai, where even a five-minute ETA is a prediction problem.",
  "Hi there. Would you trust a stock tip from a group chat? What if it came with a chart?",
  "Welcome. No cookies to accept here. A biscuit with chai would be nice, though.",
  "Hey, I’m Nishant. If a spreadsheet and a prediction disagree, who gets the last word?",
  "Hello! Ever noticed how quickly “payment pending” turns into “did I pay twice?”",
  "Hi from Mumbai. Markets close at the end of the day. Curious people rarely do.",
  "Welcome! Feel free to look around. There’s no minimum balance.",
  "Hey there. How suspicious can one tiny link be? Depends on who sent it.",
  "Hi, I’m Nishant. Shall we see whether a fancy model can beat the sort button?",
  "Welcome. If you got here by opening one more tab, I understand.",
  "Hello! What would you check first in a fund’s performance chart? I’d start with the dates.",
  "Hi there. The best thing about a bad forecast is finding out before anyone uses it.",
  "Hey! If your bank called every payment suspicious, how long would you keep listening?",
  "Hello from Mumbai. Somewhere between the numbers and the noise is a decent question.",
  "Hi, I’m Nishant. You can skip the small talk and try a real model decision below."
];
 // Draw without replacement. Keep the last pick out of the next cycle’s first draw.
 const key='np.intros.v2',line=$('#oneLiner'),shuffle=$('#shuffle');
 let bag={};
 try {bag=JSON.parse(localStorage.getItem(key))||history.state?.npIntros||{}}
 catch {bag=history.state?.npIntros||{}}
 function nextLine(animate){
  if(!Array.isArray(bag.remaining)||!bag.remaining.length){
   bag.remaining=intros.map((_,i)=>i);
  }
  const pool=bag.remaining.filter(i=>i!==bag.last);
  const pick=pool[Math.floor(Math.random()*pool.length)];
  bag={last:pick,remaining:bag.remaining.filter(i=>i!==pick)};
  try {localStorage.setItem(key,JSON.stringify(bag))}
  catch {try{history.replaceState({...history.state,npIntros:bag},'')}catch{}}
  line.textContent=intros[pick];
  if(animate&&!reduced.matches){
   line.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:280});
   shuffle.querySelector('svg').animate([{rotate:'0deg'},{rotate:'180deg'}],{duration:370,easing:'ease-out'});
  }
 }
 nextLine(false);
 shuffle.onclick=()=>nextLine(true);
 // The surface can be redrawn three ways without losing the orientation.
 const art=$('#glass'),fig=$('#model'),render=glassRenderer(art,innerWidth<600?540:830);
 const pointer={x:0,y:0,force:0,speed:0,hit:0};
 let pitch=.22,yaw=.19,spin=0,mode=0,prevX=0,prevY=0,drag=false,travel=0,elapsed=0,hover=false;
 function paint(t,dt){
  if(!reduced.matches&&!drag){
   yaw+=spin*dt;spin*=Math.exp(-dt*5);
   elapsed+=dt;
  }
  pointer.force+=((hover&&!drag?.22:0)-pointer.force)*.22;
  pointer.hit*=.84;
  const s=reduced.matches?0:elapsed;
  render(pitch+Math.sin(s*.64)*.13,yaw+Math.sin(s*.57)*.29,.42+Math.sin(s*.84)*.09,
   reduced.matches||pointer.force+pointer.hit<.005?null:pointer,mode);
  art.classList.add('ready');
 }
 const redraw=watch(art,paint,30);paint(0,0);
 document.addEventListener('themechange',redraw);
 function burst(){
  if(!reduced.matches){pointer.hit=1.25;spin=.45}
  else {yaw+=.4;redraw()}
 }
 art.onpointerdown=e=>{
  if(e.button)return;
  art.setPointerCapture(e.pointerId);drag=true;prevX=e.clientX;prevY=e.clientY;spin=travel=0;
  fig.classList.add('handled');
 };
 art.onpointermove=e=>{
  const b=art.getBoundingClientRect();
  pointer.x=((e.clientX-b.left)/b.width-.535)*9.3;
  pointer.y=(.487-(e.clientY-b.top)/b.height)*9.3;
  hover=e.pointerType==='mouse';
  if(!drag)return;
  const dx=e.clientX-prevX,dy=e.clientY-prevY;
  yaw+=dx*.009;pitch+=dy*.007;travel+=Math.abs(dx)+Math.abs(dy);
  spin=Math.max(-3,Math.min(3,dx*.14));prevX=e.clientX;prevY=e.clientY;redraw();
 };
 art.onpointerup=()=>{drag=false;if(travel<7)burst()};
 art.onpointercancel=()=>{drag=hover=false};
 art.onpointerleave=()=>hover=false;
 art.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();burst()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.4:.4;redraw()}
 };
 const modes=all('.modes button');
 modes.forEach((b,i)=>b.onclick=()=>{
  mode=i;modes.forEach((el,j)=>el.setAttribute('aria-pressed',j===i));redraw();
  if(!reduced.matches){pointer.hit=.46;spin=1.1}
 });
 const cv=$('.resume').cloneNode(true);
 cv.innerHTML='Résumé <svg><use href="#ne"/></svg>';cv.className='cv';$('#cvslot').append(cv);
 const caption=$('#model figcaption span');
 caption.outerHTML='<button id="meaning" aria-controls="annotation" aria-expanded="false">'+caption.innerHTML+' <i>?</i></button>';
 append(fig,'<aside id="annotation" hidden><button aria-label="Close note">×</button><div class="mono">Fig. 01 / Torus knot</div><h3>Why this knot?</h3><p>It’s a trefoil, a (2, 3) torus knot. I see my own routine in its three turns.</p><p>Measure something. Build a model. Test it against the simplest idea I can think of.</p><p>Sometimes that last turn sends me straight back to the first.</p><a href="#lab">See what happened with Alpha ↓</a></aside>');
 const meaning=$('#meaning'),note=$('#annotation');
 function annotate(open){
  meaning.setAttribute('aria-expanded',open);
  note.hidden=!open;
  if(open)note.querySelector('button').focus({preventScroll:true});
 }
 meaning.onclick=()=>annotate(note.hidden);
 note.querySelector('button').onclick=()=>{annotate(false);meaning.focus({preventScroll:true})};
 document.addEventListener('click',e=>{if(!note.hidden&&!e.target.closest('#meaning,#annotation button'))annotate(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!note.hidden)note.querySelector('button').click()});
 // Case file index. An explicit link opens each study, so the preview works
 // the same way for a finger, keyboard or mouse.
 const stack=$('.stack'),cards=all('.feature');
 const work=$('#work .wrap');
 const index=document.createElement('div');index.className='projectIndex';index.setAttribute('aria-label','Select a project');
 stack.before(index);const catalog=document.createElement('div');catalog.className='catalog';work.append(catalog);catalog.append(index,stack);
 const controls=$('.to-archive');
 controls.innerHTML='<button aria-label="Previous project">←</button><span class="mono" aria-live="polite"></span><button aria-label="Next project">→</button>';
 stack.after(controls);
 index.innerHTML=window.studies.map((s,i)=>'<button aria-controls="feature-'+s.slug+'"><span class="mono">0'+(i+1)+'</span><span>'+s.title+'</span><svg><use href="#arr"/></svg></button>').join('');
 const rows=[...index.children];let current=-1,timer;
 const select=n=>{
  n=(n+cards.length)%cards.length;
  if(current===n)return;
  current=n;
  rows.forEach((row,i)=>{
   row.setAttribute('aria-pressed',n===i);
   cards[i].classList.toggle('current',i===n);
   cards[i].inert=i!==n;
  });
  $('.to-archive span').textContent='0'+(n+1)+' / 06';
 };
 rows.forEach((row,i)=>{
  row.onclick=()=>select(i);
  row.onpointerenter=e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>select(i),105)};
  row.onpointerleave=()=>clearTimeout(timer);
  row.onkeydown=e=>{
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();select(i+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1));rows[current].focus({preventScroll:true});
   }
  };
 });
 select(0);
 stack.tabIndex=0;
 stack.setAttribute('role','group');stack.setAttribute('aria-label','Case files. Arrow keys select a project. Enter opens it.');
 stack.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(current+(e.key==='ArrowLeft'?-1:1))}
  if(e.key==='Enter'&&e.target===stack)cards[current].querySelector('a').click();
 };
 $('.to-archive button').onclick=()=>select(current-1);
 $('.to-archive button:last-child').onclick=()=>select(current+1);
 let start=0,slid=false;
 stack.ondragstart=e=>e.preventDefault();
 stack.onpointerdown=e=>{start=e.clientX;slid=false};
 stack.onpointermove=e=>{
  if(e.buttons===1&&Math.abs(e.clientX-start)>12&&!slid){
   slid=true;stack.setPointerCapture(e.pointerId);
  }
 };
 stack.onpointerup=e=>{if(slid){if(Math.abs(e.clientX-start)>38)select(current+Math.sign(start-e.clientX));setTimeout(()=>slid=false,50)}};
 stack.addEventListener('click',e=>{if(slid){e.preventDefault();e.stopPropagation()}},true);
 // The entire decision uses the eleven stored walk-forward results.
 const folds=window.folds;
 const svg=$('#results'),range=$('#fold');
 const x=i=>48+44*i,y=v=>20+(.61-v)*900;
 const path=k=>folds.map((row,i)=>(i?'L':'M')+x(i)+' '+y(row[k])).join(' ');
 svg.innerHTML=[.4,.45,.5,.55,.6].map(v=>'<text x="0" y="'+(y(v)+4)+'">'+v.toFixed(2)+'</text><path d="M48 '+y(v)+'h440" class="'+(v===.5?'chance':'grid')+'"/>').join('')+
 [2,3].map(k=>'<path pathLength="1" class="score series'+k+'" d="'+path(k)+'"/>'+folds.map((r,i)=>'<circle class="series'+k+'" cx="'+x(i)+'" cy="'+y(r[k])+'" r="4.3"/>').join('')).join('')+
 '<path class="marker" d="M0 10V222"/>'+folds.map((r,i)=>'<text class="tick" x="'+x(i)+'" y="238" text-anchor="middle">'+(i+1)+'</text>').join('');
 const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 function inspect(i){
  const [stamp,n,a,b]=folds[i],day=date.format(new Date(stamp));
  range.value=i;range.setAttribute('aria-valuetext','Test '+(i+1)+', '+day+', simple ranking '+a.toFixed(3)+', gradient boosting '+b.toFixed(3));
  $('.marker').setAttribute('transform','translate('+x(i)+' 0)');
  all('#results circle').forEach((el,k)=>el.setAttribute('r',k%11===i?7:4));
  $('#sample').innerHTML='<div><small>'+n+' funds</small>'+day+'</div><div><small>Ranking</small>'+a.toFixed(3)+'</div><div><small>Boosting</small>'+b.toFixed(3)+'</div>';
 }
 range.oninput=()=>inspect(+range.value);inspect(0);
 const pick=e=>{const b=svg.getBoundingClientRect();inspect(Math.round(clamp(((e.clientX-b.left)*510/b.width-48)/440)*10))};
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);pick(e)};
 svg.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')pick(e)};
 const votes=all('.ballot button'),wins=folds.filter(r=>r[2]>r[3]).length;
 const mean=k=>(folds.reduce((sum,r)=>sum+r[k],0)/folds.length).toFixed(3);
 votes.forEach((el,i)=>el.onclick=()=>{
  votes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  const lead=['The ranking won head-to-head.','Boosting won twice, including March 2024.','That was my call, too.'][i];
  $('#verdict').innerHTML='<strong>Forecast held back</strong><p>'+lead+' The ranking beat boosting in '+wins+' of 11 tests, but its mean AUC was only '+mean(2)+' versus '+mean(3)+'. I shipped the scorecards and left both forecasts out.</p><a href="https://github.com/nishantparwani/asli-alpha" target="_blank" rel="noopener">Explore Alpha on GitHub ↗</a>';
  $('.testSheet').classList.add('reviewed');
 });
}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.add('in');observer.unobserve(entry.target);
 }
},{threshold:.08,rootMargin:'0px 0px -5%'});
for(const el of all('.catalog,.section-label,.testSheet,.contactTop,.portrait,.trial,.feature-copy,.paper,.fund-viz,.story-head,.experiment,.story .lesson'))observer.observe(el);
all('#links a').forEach((a,i)=>a.style.setProperty('--i',i));
const paper=$('.portrait');
if(paper){
 const sway=()=>{
  const b=paper.getBoundingClientRect();
  if(b.top<innerHeight&&b.bottom>0&&!reduced.matches)paper.style.setProperty('--sway',((b.top+b.height*.5)/innerHeight-.5)*7+'deg');
 };
 addEventListener('scroll',sway,{passive:true});sway();
}
// A Mumbai seafront drawn in pen strokes. The illustration compresses
// the Sea Link, a suburban railway and the Colaba waterfront into one view.
{
 const bay=$('#bay'),ctx=bay.getContext('2d'),footer=$('footer'),button=$('#light');
 let night=isDark(),city,elapsed=0,aim=.56,pan=.56,w=0,h=0;
 function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
 function pen(c){
  function line(a,b,x,y){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}
  function box(x,y,w,h){c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h)}
  function path(d,fill=false){const p=new Path2D(d);if(fill)c.fill(p);c.stroke(p)}
  function arc(x,y,r,fill=false){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill)c.fill();c.stroke()}
  return {line,box,path,arc};
 }
 function architecture(){
  city=document.createElement('canvas');city.width=2880;city.height=720;
  const c=city.getContext('2d');c.scale(2,2);
  const {line,box,path,arc}=pen(c),rnd=random(164);
  const ink=night?'#8ebeff':'#1443cd',wash=night?'#132953':'#dce7ff',paper=night?'#0c193c':'#edf2ff',lamp=night?'#ffe898':'#1443cd';
  c.strokeStyle=ink;c.fillStyle=paper;c.lineWidth=1;c.lineJoin='round';
  // Sun, moon and the fine pen strokes around the horizon.
  c.save();
  if(night){
   c.fillStyle='#ffeab0';c.strokeStyle='#ffeab0';arc(544,116,29,true);
   c.fillStyle='#0b1536';c.strokeStyle=c.fillStyle;arc(556,106,28,true);
   for(let i=0;i<78;i++){c.globalAlpha=.35+rnd()*.65;c.fillStyle='white';c.fillRect(rnd()*1440,18+rnd()*175,1.8,1.8)}
  }else{
   c.globalAlpha=.8;c.lineWidth=1.2;arc(544,116,50);
   c.beginPath();c.arc(544,116,50,0,Math.PI*2);c.clip();c.lineWidth=.85;
   for(let i=81;i<167;i+=4)line(490,i,600,i);
  }
  c.restore();
  c.save();c.globalAlpha=.4;c.lineWidth=.7;
  for(let i=0;i<60;i++){
   const x=rnd()*1440,y=78+rnd()*132;line(x,y,x+12+rnd()*78,y);
  }
  c.restore();
  // Distant skyline. Facades, roof setbacks and lit windows vary by block.
  function tower(x,y,b,kind){
   c.fillStyle=wash;box(x,y,b,279-y);
   c.fillStyle=paper;box(x,y,b*.7,279-y);
   if(kind===1){box(x+4,y-8,b*.62,8);line(x+b*.38,y-8,x+b*.38,y-22)}
   if(kind===2){path('M'+x+' '+y+'l'+(b*.68)+' -21v21z',true)}
   if(kind===0)box(x+2,y-3,b-4,3);
   c.save();c.lineWidth=.65;c.globalAlpha=.76;
   for(let j=y+5;j<270;j+=kind===2?6:9){
    if(kind===2||kind===0)line(x+1,j,x+b-2,j);
    for(let i=3;i<b-2;i+=5){
     if(rnd()<.42)continue;
     c.fillStyle=night&&rnd()>.64?lamp:ink;c.fillRect(x+i,j+1,kind===3?2.3:1.55,kind===1?4:2.4);
    }
   }
   c.restore();c.fillStyle=paper;
  }
  c.save();c.globalAlpha=.51;c.beginPath();c.rect(560,0,880,280);c.clip();
  for(let x=-3;x<=1440;){
   const b=17+rnd()*30;tower(x,189+rnd()*59,b,Math.floor(rnd()*4));x+=b+2;
  }
  c.restore();
  for(let x=598;x<1440;){
   const b=24+rnd()*34,y=220-rnd()*Math.max(7,139-Math.abs(846-x)*.52);
   tower(x,y,b,Math.floor(rnd()*4));x+=b+4;
  }
  // Twin cable fans over the water.
  c.lineWidth=1.15;
  for(const x of [180,394]){
   c.fillStyle=paper;path('M'+(x-22)+' 253L'+(x-4)+' 42h8l18 211h-9L'+x+' 86l-13 167z',true);
   box(x-4,38,8,7);line(x,38,x,30);box(x-24,253,48,8);
   c.save();c.lineWidth=.8;
   for(let i=0;i<17;i++){
    const y=49+i*5.4,d=101-i*4.3;
    line(x-4-i*.38,y,x-d,215);line(x+4+i*.38,y,x+d,215);
   }
   c.restore();
  }
  c.fillStyle=wash;
  for(let x=12;x<615;x+=55){box(x,219,6,56);box(x-4,268,14,8)}
  box(-4,215,641,6);line(0,211,630,211);
  for(let i=0;i<630;i+=13)line(i,211,i,215);
  // Colaba dome and arched windows.
  c.fillStyle=paper;
  function dome(x,y,r){
   path('M'+(x-r)+' '+y+'q'+(-r*.36)+' '+(-r*.85)+' '+r+' '+(-r*1.73)+'q'+(r*1.36)+' '+(r*.88)+' '+r+' '+(r*1.73)+'z',true);
   for(let k=-.65;k<=.7;k+=.32)path('M'+(x+r*k)+' '+y+'q'+(r*k*.17)+' '+(-r*.89)+' '+(-r*k)+' '+(-r*1.73));
   line(x,y-r*1.73,x,y-r*1.73-14);arc(x,y-r*1.73-6,1.6,true);
   box(x-r-2,y,r*2+4,4);
  }
  box(936,182,193,90);box(932,177,200,7);
  for(let i=0;i<15;i++)box(937+i*13,172,6,5);
  for(const x of [957,1031,1108]){
   let r=x===1031?26:14,y=x===1031?126:164;
   box(x-r,y,r*2,270-y);dome(x,y,r);
   for(let i=0;i<3;i++)box(x-r+4+i*(2*r-6)/3,y+10,(2*r-12)/3,17);
   box(x-r-3,y+30,2*r+6,4);
  }
  for(let y=195;y<245;y+=20)for(let x=941;x<1125;x+=12){
   c.fillStyle=night&&rnd()>.72?lamp:wash;path('M'+x+' '+(y+10)+'v-8q3-9 7 0v8z',true);
  }
  // The Gateway with its raised turrets and central arch.
  c.fillStyle=paper;box(1150,177,171,94);box(1189,151,93,119);
  for(const x of [1150,1190,1270,1309]){
   const y=x===1190||x===1270?136:160;
   box(x,y,12,270-y);dome(x+6,y,6);box(x-2,y+5,16,5);
   for(let k=3;k<12;k+=3)line(x+k,y+12,x+k,260);
  }
  box(1201,151,69,7);line(1202,163,1269,163);line(1202,168,1269,168);
  for(let x=1204;x<1269;x+=6)box(x,140,3,11);
  for(const x of [1166,1287])for(let y=188;y<246;y+=27)box(x,y,15,19);
  c.fillStyle=wash;
  path('M1209 268V213Q1209 191 1235 179Q1261 191 1261 213V268Z',true);
  path('M1215 268V213Q1215 197 1235 187Q1255 197 1255 213V268');
  box(1144,260,184,9);
  c.fillStyle=paper;box(579,260,345,6);
  for(let i=585;i<920;i+=28)box(i,266,5,12);
  box(574,275,866,5);
  line(0,280,1440,280);
 }
 
 const draw=(t,dt)=>{
  if(!city)architecture();
  if(!reduced.matches){elapsed+=dt;pan+=(aim-pan)*.05}
  const ink=night?'#9acaff':'#1746c9',lamp=night?'#ffe99a':'#1647ce';
  const W=bay.offsetWidth,H=bay.offsetHeight,dpr=Math.min(devicePixelRatio*1.3,2);
  if(W!==w||H!==h){w=W;h=H;bay.width=W*dpr;bay.height=H*dpr}
  const s=Math.max(w/1440,Math.min(w/760,h/365)),off=(w-1440*s)*(w<700?.06+pan*.15:.5);
  const y0=h-354*s;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  ctx.save();ctx.translate(off,y0);ctx.scale(s,s);
  const {line,box,path,arc}=pen(ctx);
  ctx.drawImage(city,0,0,1440,360);
  ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineWidth=1.2;
  // A moving local train, partly hidden by the waterfront buildings.
  ctx.save();ctx.beginPath();ctx.rect(580,232,339,29);ctx.clip();
  ctx.translate(938-elapsed*62%635,240);
  for(let i=0;i<5;i++){
   const x=i*56;ctx.fillStyle=night?'#102548':'#f1f5ff';box(x,0,54,17);
   ctx.fillStyle=lamp;
   for(let j=0;j<7;j++)ctx.fillRect(x+4+j*7.1,3,4,6);
   ctx.fillStyle=ink;ctx.fillRect(x,12,54,3);arc(x+9,18,2,true);arc(x+45,18,2,true);
  }
  ctx.restore();
  // Shuttle ferries and short broken reflections. The pointer ripples the sea.
  ctx.save();ctx.lineWidth=1;
  for(let i=0;i<188;i++){
   const x=((87.69*i+elapsed*(2+(i%6)))%1470)-22;
   const amp=(1-Math.min(1,Math.abs((off+x*s)/w-pan)*7))*5;
   const y=284+(i*17.91)%72+Math.sin(i+elapsed*2.7)*amp;
   ctx.globalAlpha=.21+i%7*.06;line(x,y,x+3+i%28,y);
  }
  ctx.restore();
  for(let i=0;i<2;i++){
   const x=(elapsed*(i?9:17)+i*550+74)%1580-64;
   ctx.save();ctx.translate(x,295+i*21+Math.cos(elapsed*1.65)*1.6);ctx.scale(i?.66:1,i?.66:1);
   ctx.fillStyle=night?'#152b5e':'#f6f7ff';box(6,-16,39,12);
   ctx.fillStyle=lamp;for(let j=0;j<5;j++)ctx.fillRect(10+j*7,-13,4,5);
   line(2,-17,50,-17);line(19,-17,19,-28);line(19,-28,28,-24);
   ctx.fillStyle=ink;path('M-3 -5H62L51 3H2Z',true);line(-27,4,64,4);line(-40,8,26,8);ctx.restore();
  }
   if(!night)for(let i=0;i<6;i++){
   ctx.save();ctx.translate(615+i*33+12*Math.sin(elapsed*.25+i),44+Math.sin(i*18+elapsed*.45)*11+i*3);
   ctx.scale(1,.6+.49*Math.sin(elapsed*3+i));path('M-8 -4Q-4 -5 0 0Q4 -6 9 -5');ctx.restore();
  }
  ctx.restore();
 };
 const wake=watch(bay,draw,27);
 bay.onpointermove=e=>{const b=bay.getBoundingClientRect();aim=(e.clientX-b.left)/b.width};
 function setSky(dark){
  night=dark;city=null;
  footer.classList.toggle('night',night);button.setAttribute('aria-pressed',night);
  button.textContent=night?'Mumbai by day ☼':'Mumbai after dark ☾';wake();
 }
 button.onclick=()=>setSky(!night);
 document.addEventListener('themechange',()=>setSky(isDark()));
 setSky(isDark());
}
requestAnimationFrame(frame);


})();
