(()=>{
const items=[
 ['experience','2024 – 2029 · Expected','NMIMS Mumbai','Computer engineering + MBA','I’m studying for an integrated BTech and MBA at the Mukesh Patel School of Technology Management & Engineering. I also serve as Class Representative and Student Council Contingent Leader.'],
 ['experience','Dec 2024 – Mar 2026','4C Marketing Cell','PR Core','I joined the PR core team within six months. Together, we planned and ran outreach for Wings and Roots.'],
 ['experience','Aug 2025 – Feb 2026','Taqneeq TechFest','Outreach Core Member','For the 18th edition, I coordinated partnerships and recruited students from other colleges. That meant finding a reason for someone outside NMIMS to make the trip.'],
 ['experience','May – Jun 2025','Sant Hirdaram Swami Basantram Sewa Trust','Technical volunteer','I maintained beneficiary registration records and supported digital outreach. The job made the value of clear, usable records tangible.'],
 ['experience','Campus events','Hackathons and ideathons','Participant and organising committee member','I’ve taken part in several hackathons and ideathons. I’ve also worked on the organising committee, helping other teams take part.'],
 ['achievement','2025 · Research','NMIMS Research Poster Symposium','Second place among 80 participants','A poster leaves little room for a long explanation. Preparing one pushed me to decide which result a reader should understand first.'],
 ['achievement','College selection · Round 2','Smart India Hackathon','Second in our domain','Our team placed second in its domain in the second round of the college selection.'],
 ['achievement','2022 – 2024 · Debate','Model United Nations','Verbal Commendation and two Special Mentions','Debating a position meant anticipating the strongest objection to it. I use that habit now when someone asks what could invalidate a model.'],
 ['coursework','IUCEE · Coursework','Entrepreneurship Thinking','A property services concept','Two teammates and I developed and pitched a property services idea as part of this course.']
];
function pass(){
 return '<figure class="campusPass" aria-label="Campus highlights"><div class="passTitle">NMIMS &nbsp; / &nbsp; Mumbai <span>2024 – 29</span></div><div class="passBody"><div><strong>4C</strong><span>Marketing Cell · PR team</span></div><div><strong>2nd</strong><span>Research poster symposium · 80 participants</span></div></div><div class="perforation"></div><div class="stub">Computer engineering + MBA <i aria-hidden="true"></i></div></figure>';
}
window.campusPreview=href=>'<section id="campus" class="wrap"><div class="section-label mono"><span>02B &nbsp; / &nbsp; Campus life</span><span>NMIMS Mumbai</span></div><div class="campusGrid reveal"><div><h2>Outside the<br>classroom<em>.</em></h2><p>Explaining a research result on a single poster and convincing another college to join a tech festival have something in common. Both start with figuring out what matters to the person in front of you.</p><a class="pill outlined" href="'+href+'">Experience &amp; achievements <svg><use href="#ne"/></svg></a></div>'+pass()+'</div></section>';
window.campusPage=route=>'<article class="wrap college"><div class="campusGrid"><div><a class="mono" href="'+route('index')+'#campus">← Portfolio &nbsp; / &nbsp; 02B</a><h1>Campus life<em>.</em></h1><p>Between engineering and business classes at NMIMS Mumbai, I’ve organised outreach, presented research and worked with students across colleges.</p></div>'+pass()+'</div><h2 class="campusTitle">Experience &amp; achievements<em>.</em></h2><div class="filters" role="group" aria-label="Filter campus entries">'+['All','Experience','Achievements','Coursework'].map((name,i)=>'<button data-group="'+['all','experience','achievement','coursework'][i]+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+'</div><div class="recordList">'+items.map(([group,when,where,role,body])=>'<section class="record" data-category="'+group+'"><div class="mono">'+when+'</div><div><h3>'+where+'</h3><strong>'+role+'</strong></div><p>'+body+'</p></section>').join('')+'</div><a class="campusLink" href="'+route('index')+'#research">Read the research ↗</a></article>';
document.addEventListener('click',event=>{
 const selected=event.target.closest('.filters button');
 if(!selected)return;
 const group=selected.dataset.group;
 document.querySelectorAll('.filters button').forEach(button=>button.setAttribute('aria-pressed',selected===button));
 let order=0;
 for(const entry of document.querySelectorAll('.record')){
  entry.hidden=group!=='all'&&group!==entry.dataset.category;
  if(!entry.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   entry.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:380,delay:order++*45,fill:'backwards'});
 }
});
})();
