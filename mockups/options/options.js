const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const out='cubic-bezier(.23,1,.32,1)'
// Coins: one short pour per visit, starting once the emblem is in view.
function pour(){
  if(calm||document.body.classList.contains('paper'))return
  const box=$('.emblem').parentElement,e=$('.emblem')
  $$('.coin',box).forEach(c=>c.remove())
  const wait=document.body.classList.contains('silk')?1750:1300
  for(let i=0;i<18;i++){
    const c=document.createElement('i');c.className='coin';box.append(c)
    const x0=e.offsetLeft+e.offsetWidth*.62,y0=e.offsetTop+e.offsetHeight*.7,h=e.offsetHeight*.32
    const dx=(Math.sin(i*2.4)*.06+.04)*e.offsetWidth
    c.animate([{transform:`translate(${x0}px,${y0}px)`,opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.8},{transform:`translate(${x0+dx}px,${y0+h}px)`,opacity:0}],{duration:1000+i%4*130,delay:wait+i*95+i%3*35,easing:'cubic-bezier(.4,.1,.8,.6)',fill:'both'}).finished.then(()=>c.remove(),()=>{})
  }
}
pour()
// Photos and lotus settle once, when they are first seen.
const seen=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){seen.unobserve(x.target);x.target.play()}}),{threshold:.25})
function settle(){
  if(calm)return
  $$('.print').forEach((p,i)=>{const a=p.animate([{opacity:0,transform:`translateY(-46px) rotate(${i%2?9:-9}deg) scale(1.06)`},{opacity:1,transform:'none'}],{duration:620,delay:[0,90,160,215,260][i],easing:out,fill:'backwards'});a.pause();p.play=()=>a.play();seen.observe(p)})
  const f=$('.fan');if(f){
    const as=$$('g:first-child path',f).map(p=>{const m=p.getAttribute('transform')||'';p._a=p._a??(+m.match(/-?\d+/)?.[0]||0);p.removeAttribute('transform');p.style.transformOrigin='0 0';p.style.transformBox='view-box';p.style.transform=`rotate(${p._a}deg)`;return p.animate([{transform:'rotate(0deg)'},{transform:`rotate(${p._a}deg)`}],{duration:1100,easing:out,fill:'backwards'})})
    as.push($('.lab',f).animate([{opacity:0},{opacity:1}],{duration:400,delay:600,fill:'backwards'}))
    as.forEach(a=>a.pause());f.play=()=>as.forEach(a=>a.play());seen.observe(f)}
}
settle()
// Option 3: the reader's scroll opens the lotus, and closes it again on the way back.
const bl=$('.bloom')
if(bl){
  const ps=$$('.petal',bl)
  const set=t=>ps.forEach(p=>{const a=p.dataset.a*t;p.setAttribute('transform',`rotate(${a})`);$('image',p).setAttribute('transform',`rotate(${-a*.85} 0 -190)`)})
  let q=0;const tick=()=>{q=0;const r=bl.getBoundingClientRect(),v=innerHeight;const t=Math.min(1,Math.max(0,(v*.35-r.top)/(r.height-v*.95)));set(calm?1:1-(1-t)**2)}
  tick();addEventListener('scroll',()=>{q||=requestAnimationFrame(tick)},{passive:true});addEventListener('resize',tick)
}
const reel=$('.reel');if(reel)$$('.arrows button').forEach((b,i)=>b.onclick=()=>reel.scrollBy({left:(i?1:-1)*reel.clientWidth*.6,behavior:calm?'auto':'smooth'}))
$('.again').onclick=()=>{scrollTo({top:0,behavior:'instant'});location.reload()}
history.scrollRestoration='manual'
const m=$('.menu');m.addEventListener('click',e=>{if(e.target.closest('a'))m.open=false});m.addEventListener('keydown',e=>{if(e.key==='Escape'){m.open=false;m.firstElementChild.focus()}})
