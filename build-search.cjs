// Run node build-search.cjs from the repository after changing page content.
// Uses only Node's built-in modules. The browser enhances the same HTML.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n');
const write=(f,s)=>fs.writeFileSync(path.join(__dirname,f),s.trim()+'\n');
const base='https://nishantparwani.com/',author='Nishant Parwani';
const url=slug=>base+(slug==='index'?'':slug+'.html');
const gh='https://github.com/nishantparwani';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pages={
 index:['Nishant Parwani | Fintech, Machine Learning & Data Science','Explore Nishant Parwani’s work on Indian mutual funds, UPI fraud detection and payment systems, plus research and campus life at NMIMS Mumbai.'],
 projects:['Fintech, AI & Data Science Projects | Nishant Parwani','Explore six interactive case studies and selected GitHub projects by Nishant Parwani, from mutual fund benchmarking to Android payments and computer vision.'],
 campus:['NMIMS Mumbai | Campus Life & Achievements | Nishant Parwani','Nishant Parwani’s experience at NMIMS Mumbai spans the research poster symposium, Smart India Hackathon, Taqneeq TechFest and the 4C Marketing Cell.'],
 phishlens:['PhishLens | Bank & UPI Phishing Detection | Nishant Parwani','See how PhishLens detected 83.4% of phishing links in a test of 19,303 URLs from unseen sites. Explore how the share of scams affects false alarms.'],
 fintech:['FinTech Intelligence OS | Financial Modelling | Nishant Parwani','Explore an offline Python workspace for portfolio analysis, credit risk and fraud detection. Trace financial model outputs back to the assumptions behind them.'],
 kairos:['Kairos | Android Tutoring & Payments App | Nishant Parwani','Explore the Kotlin and Firebase wallet I co-developed for a campus tutoring exchange. See how Kairos tracks time credits and pending Razorpay payments.'],
 'global-supply-chain':['Global Supply Chain | Maritime Trade Risk | Nishant Parwani','Explore how shipping news, traffic and A* route planning help compare detours when a disruption affects one of five major maritime passages.'],
 craterscope:['CraterScope 2.0 | AI Pothole Detection | Nishant Parwani','We tested 3,000+ road images to investigate whether combining classical image processing and AI could improve pothole detection speed and precision.'],
 donna:['Donna | Google Calendar Scheduling | Nishant Parwani','When a deadline moves, Donna suggests where to reschedule work in Google Calendar. Try reviewing and undoing a proposed change in the interactive demo.'],
 retroavatarquest:['RetroAvatarQuest | 3D Scan to Playable Sprite | Nishant Parwani','Follow a scanned character into a retro platform game built with Python and Pygame. See how a neural network and a proximity sensor shape gameplay.']
};
const template=read('index.html');
const head=template.slice(0,template.indexOf('<title>'));
const shared=template.slice(template.indexOf('<meta name="theme-color"'),template.indexOf('</svg>\n',template.indexOf('<body'))+6)
 .replace(/<noscript>[\s\S]*?<\/noscript>\n/g,'');
const scripts=template.slice(template.indexOf('<script src="layout.js">'));
assert(shared.includes('class="defs"')&&scripts.includes('experience.js'));
const person={'@type':'Person','@id':base+'#nishant',name:author,url:base,
 image:base+'assets/nishant.jpg',sameAs:[gh,'https://www.linkedin.com/in/nishant-parwani/','https://orcid.org/0009-0009-3400-0475'],
 affiliation:{'@type':'CollegeOrUniversity',name:'NMIMS Mumbai'},
 knowsAbout:['Fintech','Machine learning','Data science','Indian mutual funds','Payment fraud detection']};
const site={'@type':'WebSite','@id':base+'#website',url:base,name:author,inLanguage:'en',publisher:{'@id':person['@id']}};
const ref=o=>({'@id':o['@id']});
const staticStyles=`<noscript><style>
#site button,#site .controls,#site .filters,#site .search,#site #model,#site .testSheet,#site .waterfront,#site .labLink,#site .to-archive,#site #demo{display:none!important}
#site .desk,#site .trial,#site .experiment{display:block}
#site .desk{max-width:1000px}#site .desk h1{font-size:clamp(54px,12vw,126px)}
#site .stack{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:22px}
#site .stack .feature{grid-area:auto;opacity:1;visibility:visible;transform:none}
#site .stack h3{display:block;font-size:1.55em;grid-row:1;grid-column:1}
#site .stack .feature-copy{display:block}#site .stack .feature-copy .mono{display:none}
#site .stack .study-button{margin-top:12px}
#site .bar{flex-wrap:wrap;height:auto;min-height:84px;gap:12px}#site header{position:relative}
#site .bar nav{position:static;transform:none;display:flex;flex-flow:row wrap;gap:12px;width:auto;height:auto;visibility:visible;opacity:1;background:none;padding:0;font-size:14px}
#site .bar nav a{opacity:1;transform:none;font-size:14px}
#site #home{padding:0;min-height:0}#site .folioEdge{position:static;transform:none}
#site .trial{max-width:850px}#site .quip{display:block}
#site .identity,#site .trial,#site .story-head,#site .reveal,#site .section-label,#site .contactTop,#site .portrait,#site .paper,#site .feature-copy{opacity:1;translate:none;transform:none}
</style></noscript>`;
for(const [slug,[title,description]] of Object.entries(pages)){
 let markup;
 const window={buildHTML:html=>markup=html};
 const context=vm.createContext({window,location:{protocol:'https:',search:''},URLSearchParams,matchMedia:()=>({matches:false}),
   document:{body:{dataset:{page:slug}},addEventListener(){}}});
 for(const file of ['layout','studies','projects','public','campus','experience']){
   vm.runInContext(read(file+'.js'),context,{filename:file+'.js'});
 }
 assert(markup.includes('<h1>'),slug);
 const studies=[...window.studies,window.archiveStudy],study=studies.find(s=>s.slug===slug);
 const link=url(slug),image=base+'assets/share/'+slug+'.jpg';
 const alt=slug==='index'?'Nishant Parwani’s portfolio and blue torus knot':study?study.title+' — '+study.tag+' by '+author:title;
 const type=slug==='index'?'ProfilePage':slug==='projects'?'CollectionPage':slug==='campus'?'AboutPage':'WebPage';
 const web={'@type':type,'@id':link+'#webpage',url:link,name:title,description,inLanguage:'en',isPartOf:ref(site),author:ref(person),
    primaryImageOfPage:{'@type':'ImageObject',url:image,width:1200,height:630}};
 const graph=[site,person,web];
 if(slug==='index'){
  web.mainEntity=ref(person);
  web.mentions=[...window.studies.map(s=>({'@type':'CreativeWork',name:s.title,url:url(s.slug)})),
   {'@type':'ScholarlyArticle',name:'Infrastructure and Growth in India',url:'https://doi.org/10.2139/ssrn.6289139',author:ref(person)},
   {'@type':'SoftwareSourceCode',name:'Alpha',codeRepository:gh+'/asli-alpha'}];
  markup=markup.replace('aria-atomic="true"></p>','aria-atomic="true">Hello from Mumbai, where even a five-minute ETA is a prediction problem.</p>');
 }else{
  const path=[['Home','index'],...(study?[['Projects','projects']]:[]),[study?.title||(slug==='projects'?'Projects':'Campus life'),slug]];
  const crumbs={'@type':'BreadcrumbList','@id':link+'#breadcrumbs',itemListElement:path.map(([name,key],i)=>({'@type':'ListItem',position:i+1,name,item:url(key)}))};
  graph.push(crumbs);web.breadcrumb=ref(crumbs);
  if(study){
   web.mainEntity={'@type':'CreativeWork','@id':link+'#study',name:study.title,description:study.intro,url:link,
    author:ref(person),image,keywords:study.tools,...(study.repo?{isBasedOn:gh+'/'+study.repo}:{})};
  }else if(slug==='projects'){
   const repos=window.publicRepos.filter(p=>p.private===false&&p.visibility==='public'&&p.owner.login.toLowerCase()==='nishantparwani');
   const projects=window.portfolioProjects.filter(p=>window.listedProject(p)&&repos.some(r=>r.name.toLowerCase()===p.repo.toLowerCase()));
   const href=p=>{const s=studies.find(s=>s.repo===p.repo);return s?s.slug+'.html':gh+'/'+p.repo};
   const rows=projects.map((p,i)=>`<a class="row" href="${href(p)}"><span class="mono">${String(i+1).padStart(2,'0')}</span><strong>${esc(p.title)}</strong><span>${esc(p.kind)}</span><span>↗</span></a>`).join('\n');
   markup=markup.replace('id="count"></sup>','id="count">'+projects.length+'</sup>').replace('id="list"></div>','id="list">'+rows+'</div>').replace('id="sync"></span>','id="sync">'+repos.length+' public repositories · GitHub</span>');
   web.mainEntity={'@type':'ItemList',name:'Interactive case studies',itemListElement:window.studies.map((s,i)=>({'@type':'ListItem',position:i+1,name:s.title,url:url(s.slug)}))};
  }else web.about=ref(person);
 }
 const tags=`<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${author}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${link}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${author}">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${link}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${esc(alt)}">
<script type="application/ld+json">
${JSON.stringify({'@context':'https://schema.org','@graph':graph},null,2).replaceAll('<','\\u003c')}
</script>`;
 const frame=shared.replace('data-page="index"','data-page="'+slug+'"').replace('</head>',staticStyles+'\n</head>');
 write(slug+'.html',head+tags+'\n'+frame+'\n<!-- rendered -->\n<div id="site">'+markup+'</div>\n<!-- end rendered -->\n'+scripts);
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 Object.keys(pages).map(slug=>'  <url><loc>'+url(slug)+'</loc></url>').join('\n')+'\n</urlset>');
