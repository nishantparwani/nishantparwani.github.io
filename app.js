(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function el(tag,css='',text=''){
 const e=document.createElement(tag);e.className=css;e.textContent=text;return e;
}
const icon=(name='ne',cls='')=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class',cls);svg.setAttribute('aria-hidden','true');
 const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#'+name);svg.append(use);return svg;
};
if(window.pageName!=='projects')return;
const github='https://github.com/nishantparwani/',known=window.portfolioProjects;
// Count every public repository, but only offer curated projects in search and navigation.
let projects=[],expanded=true;
function loadProjects(repos){
 const allPublic=fromGitHub(repos);
 projects=allPublic.filter(window.listedProject);
 $('#sync').textContent=allPublic.length+' public repositories · GitHub';
 drawRows();
}
const peek=el('div','peek');peek.setAttribute('aria-hidden','true');document.body.append(peek);
const list=$('#list'),query=$('#query'),dialog=$('#detail'),sheet=$('#sheet');
const count=n=>String(n).padStart(2,'0');
function image(p,i){
 const img=el('img');img.src=window.picture(p.images[i]);img.alt=p.title+' — '+(p.visual||(p.images[i]==='sonar.png'?'working prototype':'screen '+(i+1)));
 img.draggable=false;return img;
}
function drawRows(){
 const term=query.value.trim().toLowerCase();
 const found=projects.filter(p=>[p.title,p.kind,p.repo,...p.tools].join(' ').toLowerCase().includes(term));
 $('#count').textContent=count(found.length);list.replaceChildren();
 peek.classList.remove('active');
 const more=$('#more'),limit=99999;
 more.hidden=!!term||found.length<=limit;
 more.textContent=expanded?'Show fewer':'Show all '+found.length+' repositories';
 more.setAttribute('aria-expanded',String(expanded));
 more.onclick=()=>{
   expanded=!expanded;drawRows();
   if(expanded)list.children[limit]?.focus({preventScroll:true});
   else $('.archive').scrollIntoView();
 };
 found.slice(0,expanded||term?found.length:limit).forEach((p,i)=>{
   const row=el('a','row');
   row.append(el('span','mono',count(i+1)),el('strong','',p.title),el('span','',p.kind),icon());
   const study=[...window.studies,window.archiveStudy].find(s=>s.repo===p.repo);
   row.href=study?window.route(study.slug):github+encodeURIComponent(p.repo);
   if(!study){
     row.setAttribute('aria-haspopup','dialog');
     row.onclick=e=>{
       if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
       e.preventDefault();open(p,row);
     };
   }
   list.append(row);
   if(p.images.length){
     row.onpointerenter=e=>{
       if(e.pointerType!=='mouse')return;
       peek.replaceChildren(image(p,0));peek.classList.add('active');
     };
     row.onpointermove=e=>{peek.style.left=innerWidth*.53+'px';peek.style.top=Math.max(130,Math.min(innerHeight-130,e.clientY))+'px'};
     row.onpointerleave=()=>peek.classList.remove('active');
   }
 });
 if(!found.length)list.append(el('p','','No matches. Try a project name or technology.'));
}
query.addEventListener('input',drawRows);
function open(p,source){
 peek.classList.remove('active');
 const box=source.getBoundingClientRect();
 dialog.style.transformOrigin=Math.max(0,Math.min(innerWidth,box.left+box.width/2))/innerWidth*100+'% '+Math.max(0,Math.min(innerHeight,box.top+box.height/2))/innerHeight*100+'%';
 sheet.replaceChildren();
 const title=el('h3','',p.title);title.id='project-title';
 sheet.append(title,el('div','mono',p.kind));
 if(p.images.length){
   const img=image(p,0);sheet.append(img);
   if(p.visual)sheet.append(el('span','mono',p.visual));
   img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-pressed','false');
   img.title='Toggle image size';
   img.onclick=()=>img.setAttribute('aria-pressed',String(img.classList.toggle('large')));
   img.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();img.click()}};
   if(p.images.length>1){
     let i=0;const controls=el('div','controls'),label=el('span','mono','01 / '+count(p.images.length));
     label.setAttribute('aria-live','polite');
     for(const dir of [-1,1]){
       const btn=el('button','round');btn.setAttribute('aria-label',dir>0?'Next image':'Previous image');
       btn.append(icon('arr',dir<0?'left':''));
       btn.onclick=()=>{
         i=(i+p.images.length+dir)%p.images.length;
         img.classList.remove('large');img.setAttribute('aria-pressed','false');img.src=window.picture(p.images[i]);img.alt=p.title+' — screen '+(i+1);
         label.textContent=count(i+1)+' / '+count(p.images.length);
         if(!reduced.matches)img.animate([{opacity:.3,transform:'translateX('+dir*12+'px)'},{opacity:1,transform:'none'}],{duration:380});
       };
       controls.append(btn);if(dir<0)controls.append(label);
     }
     sheet.append(controls);
   }
 }
 if(p.description)sheet.append(el('p','',p.description));
 if(p.note)sheet.append(el('p','',p.note));
 if(p.stats)sheet.append(el('div','meta mono',p.stats));
 const a=el('a','pill primary','View on GitHub');a.append(icon());a.href=github+encodeURIComponent(p.repo);
 a.target='_blank';a.rel='noopener';sheet.append(a);
 // On wide screens the source link should stay beside the preview.
 const info=el('div','info'),media=el('div','media');
 for(const child of [...sheet.children]){
   if(child.matches('img,.controls,span.mono'))media.append(child);
   else info.append(child);
 }
 if(media.children.length)sheet.append(media);
 sheet.append(info);
 const pager=el('div','pager');
 const index=projects.findIndex(item=>item.repo===p.repo);
 if(index!==-1&&projects.length>1){
   for(const direction of [-1,1]){
     const next=projects[(index+direction+projects.length)%projects.length];
     const button=el('button','',direction===-1?'Previous project':'Next project');
     button.title=next.title;
     if(direction===1)button.append(icon('arr'));else button.prepend(icon('arr','left'));
     button.onclick=()=>{
       open(next,dialog);
       sheet.querySelector(direction===1?'.pager button:last-child':'.pager button:first-child')?.focus({preventScroll:true});
     };
     pager.append(button);
   }
   sheet.append(pager);
 }
 if(!dialog.open)dialog.showModal();
 else if(!reduced.matches)sheet.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:350});
 dialog.scrollTop=0;
}
function dismiss(){
 if(!dialog.open||dialog.classList.contains('closing'))return;
 if(reduced.matches)return dialog.close();
 dialog.classList.add('closing');
 setTimeout(()=>{dialog.close();dialog.classList.remove('closing')},190);
}
$('#close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')sheet.querySelector('[aria-label="Next image"]')?.click();
 if(e.key==='ArrowLeft')sheet.querySelector('[aria-label="Previous image"]')?.click();
};
let touch;
dialog.addEventListener('touchstart',e=>{
 touch=e.target.matches('img')&&e.touches.length===1?e.touches[0]:null;
},{passive:true});
dialog.addEventListener('touchend',e=>{
 if(!touch)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6){
   sheet.querySelector(dx<0?'[aria-label="Next image"]':'[aria-label="Previous image"]')?.click();
 }
 touch=null;
},{passive:true});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss();
});
// Keep unreviewed README text, biographies, images and contact details out of the site.
function fromGitHub(repos){
 const indexed=new Map(known.map((p,i)=>[p.repo.toLowerCase(),{...p,rank:i}]));
 const used=new Set(),out=[];
 for(const r of repos){
   const name=r.name;
   if(r.owner?.login?.toLowerCase()!=='nishantparwani'||r.private!==false||r.visibility!=='public'||
     !/^[\w.-]{1,100}$/.test(name)||used.has(name.toLowerCase()))continue;
   used.add(name.toLowerCase());
   const saved=indexed.get(name.toLowerCase());
   const lang=/^[a-zA-Z][a-zA-Z+.# -]{0,30}$/.test(r.language||'')?r.language:'';
   const kind=r.fork?'Fork':lang||'Repository';
   const project=saved||{title:name.replace(/[-_]/g,' '),kind,tools:[],images:[],rank:999};
   const date=new Date(r.pushed_at);
   const stats=[r.fork?'Fork':'',r.archived?'Archived':'',Number.isFinite(date.getTime())?'Updated '+date.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'',r.stargazers_count>0?r.stargazers_count+' stars':''].filter(Boolean).join(' · ');
   out.push({...project,repo:name,stats,tools:[...new Set([...project.tools,lang].filter(Boolean))]});
 }
 return out.sort((a,b)=>a.rank-b.rank);
}
async function refresh(){
 $('#retry').hidden=true;
 try{
   const repos=[];
   for(let page=1;;page++){
     const res=await fetch('https://api.github.com/users/nishantparwani/repos?per_page=100&page='+page,{credentials:'omit',signal:AbortSignal.timeout(9000)});
     if(!res.ok)throw Error('GitHub unavailable');
     const batch=await res.json();if(!Array.isArray(batch))throw Error('Invalid response');
     repos.push(...batch);if(batch.length<100)break;
   }
   loadProjects(repos);
 }catch{
   $('#retry').hidden=false;
 }
}
$('#retry').onclick=refresh;
loadProjects(window.publicRepos);refresh();
})();