const $ = s => document.querySelector(s)
const legacy = ['#sinhala','#hindu','#muslim']
function restoreDemo(){if(legacy.includes(location.hash.toLowerCase())) location.replace('invitations.html'+location.hash.toLowerCase())}
restoreDemo()
addEventListener('hashchange',restoreDemo)
const dialog=$('dialog'), form=$('#brief'), review=$('#review'), service=$('#service'), pkg=$('#package'), design=$('#design')
let active='Web', chosen
function options(){
  design.replaceChildren(new Option('Help me choose'))
  designs.filter(d=>d[pkg.value]).forEach(d=>design.add(new Option(d.name)))
}
pkg.onchange=options
formats.forEach(([key,name,price,desc])=>{
  pkg.add(new Option(name,key))
  const b=document.createElement('button')
  b.innerHTML='<strong>'+name+'</strong><span>From LKR '+price+'</span>'+desc
  b.dataset.key=key
  b.onclick=()=>render(key)
  $('#formats').append(b)
})
function card(d){
  if(d.cover)return '<img loading="lazy" alt="" src="'+d.cover+'">'
  return '<div class="print '+d.theme+'"><em>'+d.couple+'</em><span>'+d.event+'</span></div>'
}
function render(key){
  active=key
  document.querySelectorAll('#formats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key))
  $('#gallery').replaceChildren()
  designs.filter(d=>d[key]).forEach(d=>{
    const inline=key!=='Web'||d.theme
    const a=document.createElement(inline?'button':'a')
    if(inline)a.onclick=()=>preview(d)
    else a.href=d.Web
    a.innerHTML='<div class="frame">'+card(d)+'<small>Web Hub · Sample</small></div><span>'+d.style+'</span><strong>'+d.name+'</strong>'+({Web:'Open invitation',Video:'Play video',Image:'View card'})[key]+' →'
    $('#gallery').append(a)
  })
  pkg.value=active
  options()
}
function preview(d){
  chosen=d
  $('#previewTitle').textContent=d.name+' · Sample'
  const media=$('#media')
  if(active==='Web'){
    media.innerHTML=card(d)
    const art=media.firstChild
    art.insertAdjacentHTML('afterbegin','<small>Web Hub · Sample</small>')
    art.insertAdjacentHTML('beforeend','<button class="reveal" aria-expanded="false">Reveal details ↓</button><p hidden>Join us in '+d.venue+'<br>at 4 pm for our celebration.</p>')
    $('.reveal').onclick=e=>{
      const p=art.lastChild
      p.hidden=!p.hidden
      e.target.setAttribute('aria-expanded',!p.hidden)
      e.target.textContent=p.hidden?'Reveal details ↓':'Hide details ↑'
    }
  }else if(active==='Video')media.innerHTML='<video controls playsinline autoplay src="'+d.Video+'" aria-label="'+d.style+' wedding sample"></video>'
  else media.innerHTML='<img src="'+d.Image+'" alt="'+d.style+' sample wedding card for '+d.name+'">'
  dialog.showModal()
}
$('.bar button').onclick=()=>dialog.close()
dialog.onclose=()=>$('#media').replaceChildren()
$('#choose').onclick=()=>{dialog.close();start('invitation');design.value=chosen.name}
$('#projects').innerHTML=projects.map(([name,desc,id])=>'<a target="_blank" rel="noopener noreferrer" href="https://'+id+'.vercel.app/"><div class="frame">'+(id==='cv4u-studio'?'<div class="resume" aria-hidden="true"><b>CV4U</b><i></i></div>':'<img loading="lazy" src="'+id+'.webp" alt="">')+'</div><strong>'+name+' ↗</strong>'+desc+'</a>').join('')
function change(){
  const web=service.value==='website'
  $('#invite').disabled=$('#invite').hidden=web
  $('#web').disabled=$('#web').hidden=!web
}
function start(s){
  review.hidden=true
  form.hidden=false
  service.value=s
  change()
  if(s==='invitation'){pkg.value=active;options()}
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
    if(key==='Format')value=pkg.selectedOptions[0].text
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
render(active)
