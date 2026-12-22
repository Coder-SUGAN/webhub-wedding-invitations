const $=s=>document.querySelector(s)
function restoreDemo(){
  const slug=location.hash.slice(1).toLowerCase()
  if(designs.some(d=>d[0]===slug))location.replace(slug+'.html')
}
restoreDemo()
addEventListener('hashchange',restoreDemo)
const form=$('#brief'),review=$('#review'),service=$('#service'),pkg=$('#package'),design=$('#design')
design.add(new Option('Help me choose'))
for(const [slug,name,style,cover,couple] of designs){
  design.add(new Option(name+' · '+style))
  const link=document.createElement('a')
  link.href=slug+'.html'
  link.innerHTML='<div class="frame"><img src="'+cover+'" alt="" loading="lazy"><em>'+couple+'</em><small>Web Hub · Sample</small></div><span>'+style+'</span><strong>'+name+'</strong>Open invitation →'
  $('#gallery').append(link)
}
$('#projects').innerHTML=projects.map(([name,desc,id])=>'<a target="_blank" rel="noopener noreferrer" href="https://'+id+'.vercel.app/"><div class="frame">'+(id==='cv4u-studio'?'<div class="resume" aria-hidden="true"><b>CV4U</b><i></i></div>':'<img loading="lazy" src="'+id+'.webp" alt="">')+'</div><strong>'+name+' ↗</strong>'+desc+'</a>').join('')
function change(){
  const web=service.value==='website'
  $('#invite').disabled=$('#invite').hidden=web
  $('#web').disabled=$('#web').hidden=!web
}
function start(s){
  review.hidden=true
  form.hidden=false
  service.value=s==="custom"?"invitation":s
  change()
  if(s!=='website')pkg.value=s==='custom'?'custom':'template'
}
service.onchange=change
document.querySelectorAll('[data-service]').forEach(a=>a.onclick=()=>start(a.dataset.service))
$('#date').min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Colombo'}).format(new Date())
const goal=$('#web textarea')
goal.oninput=()=>goal.setCustomValidity(goal.value.trim()?'':'Describe the goal of your site.')
const summary=$('#review textarea')
form.onsubmit=e=>{
  e.preventDefault()
  const lines=['Hello Web Hub! I’d like a quote for '+service.selectedOptions[0].text.toLowerCase()+'.']
  for(let [key,value] of new FormData(form)){
    if(key==='Service'||!value.trim())continue
    if(key==='Design')value=pkg.selectedOptions[0].text
    lines.push(key+': '+value.trim())
  }
  summary.value=lines.join('\n')
  $('#review [role=status]').textContent=''
  form.hidden=true
  review.hidden=false
  $('#review h3').focus()
}
$('#edit').onclick=()=>{review.hidden=true;form.hidden=false;service.focus()}
$('#copy').onclick=async()=>{
  const note=$('#review [role=status]')
  try{await navigator.clipboard.writeText(summary.value);note.textContent='Copied. Paste the message into Facebook to send it.'}
  catch{summary.focus();summary.select();note.textContent='Text selected. Use your device’s Copy command.'}
}
const chosen=designs.findIndex(d=>d[0]===new URLSearchParams(location.search).get('sample'))
if(chosen>=0){design.selectedIndex=chosen+1;$('#inquiry').scrollIntoView()}
