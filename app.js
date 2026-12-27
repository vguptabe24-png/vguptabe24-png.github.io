const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const shapes={

 code:'M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18',
 mail:'M2 4h20v16H2z M2 5l10 8L22 5',
 menu:'M2 6h20M2 12h20M2 18h20',
 GitHub:'M9 22v-4c-4 1-4-2-6-2.5 M15 22v-4.5c0-1-.2-1.7-.8-2.2 3.6-.4 7.3-1.7 7.3-7 0-1.4-.5-2.6-1.5-3.5.2-.7.5-1.9-.2-3.1 0 0-1.4-.3-4.1 1.4a14 14 0 0 0-7.4 0C5.6 1.4 4.2 1.7 4.2 1.7c-.7 1.2-.4 2.4-.2 3.1a5 5 0 0 0-1.5 3.5c0 5.3 3.7 6.6 7.3 7-.6.5-.8 1.3-.8 2.2',
 LinkedIn:'M3 8h3v13H3z M10 21V8h3v2c3-4 8-2 8 3v8h-3v-7c0-4-5-4-5 0v7z M6.3 3.8a1.8 1.8 0 1 0-3.6 0 1.8 1.8 0 1 0 3.6 0',
 LeetCode:'M15 2 4 13q-2 2 0 4l4 4q2 2 5 0l3-3 M8 9q3-4 7-1l2 2 M10 14h11',
 pause:'M8 5v14 M16 5v14',play:'M6 4l13 8-13 8z',
 heart:'M12 21C-9 7 6-2 12 6c6-8 21 1 0 15Z M2 12h6l2-4 3 8 2-4h7',
 college:'M2 8 12 2l10 6H2z M5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
 chart:'M3 3v18h18 M8 16v-4 M13 16V7 M18 16V3'
}
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='pause'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[name]+'"/></svg>'}
all('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const github='https://github.com/vguptabe24-png'
const links={GitHub:github,LinkedIn:'https://www.linkedin.com/in/vyom-gupta-07387b363/',LeetCode:'https://leetcode.com/u/Vyom_guptaa/'}
all('.social').forEach(el=>el.innerHTML=Object.entries(links).map(([n,url])=>'<a href="'+url+'" aria-label="'+n+'" title="'+n+'" target="_blank" rel="noopener">'+icon(n)+'</a>').join(''))
const projects=[
{title:'HealthBot AI',color:'#46ead3',glyph:'heart',type:'Generative AI',date:'Nov 2026',desc:'A public health chatbot that cites WHO and CDC sources across 15 diseases.',tags:['Python','FastAPI','ChromaDB'],url:'https://github.com/vguptabe24-png/HealthBot-AI',
parts:[['When to answer','I indexed 217 passages with S-PubMedBERT embeddings. Each question retrieves four candidate passages. If none is relevant enough, the app declines to answer without calling a language model.'],['Handling emergencies','A three-tier rules engine checks emergency queries before retrieval. It can display helpline information even when the model API is unavailable.'],['What testing caught','I fixed an ingestion bug that skipped roughly 45% of the source data. The project passed all 22 steps across four system tests.']]},
{title:'WebKiosk',color:'#89aaff',glyph:'college',type:'Backend engineering',date:'Aug 2026',desc:'A campus portal for tracking attendance, exam marks, notices and timetables.',tags:['Java','JSP','MySQL'],url:github+'/WebKiosk-Academic-Management-System',
parts:[['Two views of campus life','Administrators register students, record marks, update attendance and post notices. Students see their own results, subject attendance percentages and a weekly timetable.'],['From request to dashboard','I connected nine Java servlets to seven JSP pages on Apache Tomcat. An authentication filter checks login sessions, and the servlets check roles before processing restricted requests.'],['Keeping records consistent','The six-table MySQL schema links marks and attendance to students through foreign keys. JDBC prepared statements handle reads and writes.']]},
{title:'Customer Churn',color:'#c2a0ff',glyph:'chart',type:'Machine learning',date:'Feb 2026',desc:'A random forest model that predicts telecom churn with a ROC-AUC of 0.857.',tags:['Python','scikit-learn','pandas'],url:github,
parts:[['Comparing models','I prepared telecom customer records, handled outliers and engineered features. I compared logistic regression, a decision tree and a random forest.'],['Model performance','I tuned the random forest with GridSearchCV. It achieved 81.2% accuracy and a ROC-AUC of 0.857.'],['Interpreting the predictions','Contract type and customer tenure ranked highest in feature importance. These offer a starting point for investigating retention across customer groups.']]}
]
function cover(p,i){
 const art=['health','campus','churn'][i]
 return '<div class="cover" aria-hidden="true"><img src="'+art+'.svg?v=4" alt=""><span>'+p.type+'</span></div>'
}
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'
$('#cards').innerHTML=projects.map((p,i)=>'<article class="card" style="--accent:'+p.color+';--tint:'+p.color+'38">'+cover(p,i)+'<div class="body"><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+tags(p)+'<button class="open" aria-label="View '+p.title+' project">Project details <i aria-hidden="true">+</i></button></div></article>').join('')
const dialog=$('dialog')
all('.open').forEach((btn,i)=>btn.onclick=()=>{
 const p=projects[i]
 $('#detail').innerHTML='<small>'+p.type+' — '+p.date+'</small><h2 id="projectName">'+p.title+'</h2><p>'+p.desc+'</p>'+tags(p)+p.parts.map(([h,s])=>'<h3>'+h+'</h3><p>'+s+'</p>').join('')+'<a class="btn" target="_blank" rel="noopener" href="'+p.url+'"><i>'+icon('GitHub')+'</i>'+(p.url===github?'My GitHub profile':'View repository')+'</a>'
 dialog.showModal();dialog.scrollTop=0
})
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}
const menu=$('.menu'),nav=$('nav')
function toggleMenu(open){nav.classList.toggle('shown',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggleMenu(!nav.classList.contains('shown'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function track(){
 let current='#home'
 all('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.38)current='#'+s.id})
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current='#contact'
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash===current))
}
addEventListener('scroll',track,{passive:true});track()
$('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText('vyomgupta.aiims@gmail.com');this.textContent='Email copied'}catch{window.prompt('Copy my email address','vyomgupta.aiims@gmail.com')}
 setTimeout(()=>this.textContent='Copy email',2000)
}


const filters=all('.filters button')
filters.forEach((b,k)=>b.onclick=()=>{
 filters.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
 all('.card').forEach((card,i)=>card.hidden=k!==0&&(k===1?i===1:i!==1))
})
const art=$('.art img')
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 $('.hero').onpointermove=e=>{
 const b=$('.hero').getBoundingClientRect()
 art.style.transform='translate('+((e.clientX-b.left)/b.width-.5)*16+'px,'+((e.clientY-b.top)/b.height-.5)*12+'px)'
 }
 $('.hero').onpointerleave=()=>art.style.transform=''
}

// HealthBot AI - Live Demo
const healthBotDemo =
  'https://healthbot-ai-production.up.railway.app/';

function createDemoButton() {
  const link = document.createElement('a');

  link.href = healthBotDemo;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.className = 'btn primary';

  link.innerHTML = `
    Live Demo
    <svg width="17" height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true">
      <path d="M14 3h7v7"/>
      <path d="M21 3L10 14"/>
      <path d="M10 4H5a2 2 0 0 0-2 2v13
      a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5"/>
    </svg>
  `;

  return link;
}

// Add demo link to HealthBot project card
const healthCard = document.querySelector('#cards .card');

if (healthCard) {
  const detailsButton = healthCard.querySelector('.open');

  const demoButton = createDemoButton();

  demoButton.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    margin-top: 14px;
    padding: 10px 16px;
    font-size: 14px;
    align-self: flex-start;
  `;

  detailsButton.after(demoButton);

  // Add demo button inside project details
  detailsButton.addEventListener('click', () => {
    const detail = document.querySelector('#detail');
    const repository = detail.querySelector('a.btn');

    if (repository) {
      const actions = document.createElement('div');

      actions.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        margin-top: 24px;
      `;

      repository.style.margin = '0';

      const modalDemo = createDemoButton();
      modalDemo.style.margin = '0';

      repository.replaceWith(actions);
      actions.append(repository, modalDemo);
    }
  });
}
