const clock=document.querySelector('.clock')
function tick(){
 let seconds=Math.floor((Date.parse(clock.dataset.date)-Date.now())/1000)
 if(seconds<=0){clock.textContent='With love and gratitude';return}
 clock.innerHTML=[86400,3600,60,1].map((unit,i)=>{
 const value=Math.floor(seconds/unit);seconds%=unit
 return '<span><b>'+String(value).padStart(2,'0')+'</b>'+['Days','Hours','Minutes','Seconds'][i]+'</span>'
 }).join('')
}
tick();setInterval(tick,1000)
document.querySelectorAll('#rsvp button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('#rsvp button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelector('#rsvp output').textContent='Sample reply: '+b.textContent+'. Nothing was sent or saved.'
})
