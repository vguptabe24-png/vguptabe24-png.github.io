const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const shapes={
 file:'M14 2H5v20h14V7z M14 2v6h5 M8 12h8 M8 16h6',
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
{title:'HealthBot AI',color:'#61edc0',glyph:'heart',type:'Generative AI',date:'Nov 2026',desc:'A public health chatbot that cites WHO and CDC sources across 15 diseases.',tags:['Python','FastAPI','ChromaDB'],url:'https://github.com/Mani-gemini/ucs503p-202627_Health_chatbot',
parts:[['When to answer','I indexed 217 passages with S-PubMedBERT embeddings. Each question retrieves four candidate passages. If none is relevant enough, the app declines to answer without calling a language model.'],['Handling emergencies','A three-tier rules engine checks emergency queries before retrieval. It can display helpline information even when the model API is unavailable.'],['What testing caught','I fixed an ingestion bug that skipped roughly 45% of the source data. The project passed all 22 steps across four system tests.']]},
{title:'WebKiosk',color:'#88baff',glyph:'college',type:'Backend engineering',date:'Aug 2026',desc:'A campus portal for tracking attendance, exam marks, notices and timetables.',tags:['Java','JSP','MySQL'],url:github+'/WebKiosk-Academic-Management-System',
parts:[['Two views of campus life','Administrators register students, record marks, update attendance and post notices. Students see their own results, subject attendance percentages and a weekly timetable.'],['From request to dashboard','I connected nine Java servlets to seven JSP pages on Apache Tomcat. An authentication filter checks login sessions, and the servlets check roles before processing restricted requests.'],['Keeping records consistent','The six-table MySQL schema links marks and attendance to students through foreign keys. JDBC prepared statements handle reads and writes.']]},
{title:'Customer Churn',color:'#ffb875',glyph:'chart',type:'Machine learning',date:'Feb 2026',desc:'A telecom churn model that identifies customers at risk of leaving and the factors behind predictions.',tags:['Python','scikit-learn','pandas'],url:github,
parts:[['Comparing models','I prepared telecom customer records, handled outliers and engineered features. I compared logistic regression, a decision tree and a random forest.'],['Model performance','I tuned the random forest with GridSearchCV. It achieved 81.2% accuracy and a ROC-AUC of 0.857.'],['Interpreting the predictions','Contract type and customer tenure ranked highest in feature importance. These offer a starting point for investigating retention across customer groups.']]}
]
function cover(p,i){
let lines=''
for(let j=0;j<6;j++){
const path=i===0?'M-5 100H48l12 -10 15 18 18 -56 18 85 14 -37h130l15 -15 12 20 20 -50 12 76 13 -31H425':i===1?'M0 160L210 27l210 133M0 185L210 52l210 133':'M0 147l46 -35 35 8 54 -44 85 26 70 -36 29 18 50 -52 60 14'
lines+='<path d="'+path+'" transform="translate(0 '+j*(i===1?9:5)+')" opacity="'+(.55/(j+1))+'"/>'
}
return '<div class="cover" aria-hidden="true"><svg viewBox="0 0 420 200" fill="none" stroke="currentColor">'+lines+'</svg><div class="glyph">'+icon(p.glyph)+'</div></div>'
}
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'
$('#cards').innerHTML=projects.map((p,i)=>'<article class="card" style="--accent:'+p.color+';--tint:'+p.color+'38">'+cover(p,i)+'<div class="body"><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+tags(p)+'<button class="open" aria-label="View '+p.title+' project">View project <i aria-hidden="true">+</i></button></div></article>').join('')
const dialog=$('dialog')
all('.open').forEach((btn,i)=>btn.onclick=()=>{
 const p=projects[i]
 $('#detail').innerHTML='<small>'+p.type+' · '+p.date+'</small><h2 id="projectName">'+p.title+'</h2><p>'+p.desc+'</p>'+tags(p)+p.parts.map(([h,s])=>'<h3>'+h+'</h3><p>'+s+'</p>').join('')+'<a class="btn" target="_blank" rel="noopener" href="'+p.url+'"><i>'+icon('GitHub')+'</i>'+(p.url===github?'My GitHub profile':'View repository')+'</a>'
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

// A tubular trefoil, projected into the hero canvas. Sort strips back to front.
const canvas=$('canvas'),ctx=canvas.getContext('2d'),play=$('#play')
const tau=2*Math.PI,N=236,M=36,{sin,cos}=Math
function knot(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.24*sin(3*t)]}
function normalize(v){let length=Math.hypot(...v);return v.map(x=>x/length)}
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const rings=Array.from({length:N},(_,i)=>{
 const t=tau*i/N,center=knot(t),prev=knot(t-.001),tangent=normalize(knot(t+.001).map((x,k)=>x-prev[k]))
 const a=normalize(cross(tangent,[0,0,1])),b=cross(tangent,a)
 return Array.from({length:M},(_,j)=>{
  const v=tau*j/M+t*2,normal=a.map((x,k)=>x*cos(v)+b[k]*sin(v))
  return [...center.map((x,k)=>x+.76*normal[k]),...normal]
 })
})
let yaw=.32,pitch=-.25,roll=-.28,drag=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
function draw(){
 const w=canvas.width,h=canvas.height,scale=Math.min(w/8.2,h/8.18)
 const sy=sin(yaw),cy=cos(yaw),sx=sin(pitch),cx=cos(pitch),sr=sin(roll),cr=cos(roll)
 function rotate(x,y,z){
  const a=x*cy+z*sy,b=z*cy-x*sy,c=y*cx-b*sx
  return [a*cr-c*sr,c*cr+a*sr,b*cx+y*sx]
 }
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 const points=rings.map(r=>r.map(([x,y,z,u,v,n])=>{
  const [a,b,c]=rotate(x,y,z),[d,e,f]=rotate(u,v,n)
  left=Math.min(left,a);right=Math.max(right,a);top=Math.min(top,b);bottom=Math.max(bottom,b)
  return [a,b,c,d,e,f]
 }))
 const order=points.map((r,i)=>[i,r.reduce((s,p)=>s+p[2],0)/M]).sort((a,b)=>a[1]-b[1])
 ctx.clearRect(0,0,w,h)
 ctx.save()
 ctx.translate(w/2-scale*(left+right)/2,h*.485-scale*(top+bottom)/2)
 ctx.scale(scale,scale)
 ctx.lineJoin='round'
 const line=1/Math.max(43,scale/devicePixelRatio)
 for(const [i,z] of order){
  let row=points[i],next=points[(i+1)%N]
  for(let j=0;j<M;j++){
   const k=(j+1)%M,p=row[j],q=row[k],r=next[k],s=next[j]
   if(p[5]+q[5]+r[5]+s[5]<-.24)continue
   let light=Math.max(.06,Math.min(1,.46+.145*z-.22*p[3]-.33*p[4]+.22*(1-p[5])))
   const color='rgb('+Math.floor(65+147*light)+','+Math.floor(110+145*light)+','+Math.floor(26+103*light)+')'
   ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.lineTo(r[0],r[1]);ctx.lineTo(s[0],s[1]);ctx.closePath()
   ctx.fillStyle='rgb('+Math.floor(8+26*light)+','+Math.floor(15+44*light)+',12)'
   ctx.fill()
   ctx.strokeStyle=color;ctx.globalAlpha=.28+light*.32;ctx.lineWidth=line*.52;ctx.stroke()
   ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1])
   ctx.globalAlpha=.52+.48*light;ctx.lineWidth=line*(.75+light*.55);ctx.stroke();ctx.globalAlpha=1
  }
 }
 ctx.restore()
}
function resize(){let density=Math.min(2,devicePixelRatio);canvas.width=Math.round(canvas.clientWidth*density);canvas.height=Math.round(canvas.clientHeight*density);draw()}
new ResizeObserver(resize).observe(canvas)
function updatePlay(){play.innerHTML=icon(playing?'pause':'play');play.setAttribute('aria-label',playing?'Pause animation':'Play animation')}
play.onclick=()=>{playing=!playing;updatePlay()}
updatePlay()
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.009;pitch-=(e.clientY-drag[1])*.009;drag=[e.clientX,e.clientY];draw()}
canvas.onlostpointercapture=canvas.onpointercancel=()=>drag=null
let last=0,phase=0,visible=true
new IntersectionObserver(entries=>visible=entries[0].isIntersecting).observe(canvas)
function tick(time){
 if(time-last>42){
  if(visible&&playing&&!drag){
   let dt=Math.min(time-last,90)*.001
   const old=phase;phase+=dt*.42
   yaw+=.31*(sin(phase)-sin(old));pitch+=.21*(cos(phase)-cos(old));roll+=.075*dt;draw()
  }
  last=time
 }
 requestAnimationFrame(tick)
}
resize();requestAnimationFrame(tick)
