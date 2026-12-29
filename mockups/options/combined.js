const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const INOUT='cubic-bezier(.77,0,.175,1)'
history.scrollRestoration='manual'

// Lotus: reaching it starts the opening, which then runs to the end by itself, once.
const fan=$('.fan'),leaves=$$('g:first-child path',fan)
leaves.forEach(p=>{const a=+(p.getAttribute('transform')?.match(/-?\d+/)?.[0]||0);p.removeAttribute('transform');p.style.transformBox='view-box';p.style.transformOrigin='0 0';p.style.transform=`rotate(${a}deg)`;p.dataset.a=a})
if(!calm){
  const parts=leaves.map(p=>p.animate([{transform:'rotate(0deg)'},{transform:p.style.transform}],{duration:1700,easing:INOUT,fill:'backwards'}))
  parts.push($('.lab',fan).animate([{opacity:0},{opacity:1}],{duration:500,delay:1050,fill:'backwards'}))
  parts.forEach(a=>a.pause())
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();parts.forEach(a=>a.play())}},{threshold:.5});io.observe(fan)
}

// Coins: one short pour once the emblem has risen.
if(!calm){const e=$('.emblem'),box=e.parentElement;for(let i=0;i<18;i++){const c=document.createElement('i');c.className='coin';c.style.width='1.4%';box.append(c);const x=e.offsetLeft+e.offsetWidth*.62,y=e.offsetTop+e.offsetHeight*.7,dx=(Math.sin(i*2.4)*.06+.04)*e.offsetWidth;c.animate([{transform:`translate(${x}px,${y}px)`,opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.8},{transform:`translate(${x+dx}px,${y+e.offsetHeight*.32}px)`,opacity:0}],{duration:1000+i%4*130,delay:1350+i*95+i%3*35,easing:'cubic-bezier(.4,.1,.8,.6)',fill:'both'}).finished.then(()=>c.remove(),()=>{})}}

// Slideshow: runs by itself. Each picture rests for 3 seconds once it has swept in.
const show=$('.show'),stage=$('.stage'),slides=$$('.slide'),thumbs=$$('.thumbs button'),n=slides.length,STAY=3000,SWEEP=850
let cur=0,seen=false,keys=false,timer=0,moving=[]
// Waits while off screen, in a hidden tab, or while someone is using the keyboard here.
function begin(wait=STAY){clearTimeout(timer);if(!calm&&seen&&!keys&&!document.hidden)timer=setTimeout(()=>go(cur+1,1),wait)}
function mark(){slides.forEach((s,i)=>{s.classList.toggle('on',i===cur);s.setAttribute('aria-hidden',i!==cur)});thumbs.forEach((t,i)=>i===cur?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current'))}
function go(to,dir){
  to=(to+n)%n;if(to===cur)return
  moving.forEach(a=>a.finish());moving=[]
  slides.forEach(s=>s.classList.remove('was'))
  const old=slides[cur],now=slides[to];old.classList.add('was');cur=to;mark();begin(STAY+SWEEP)
  if(calm)return old.classList.remove('was')
  const from=dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'
  const wipe=now.animate([{clipPath:from},{clipPath:'inset(0 0 0 0)'}],{duration:SWEEP,easing:INOUT})
  wipe.onfinish=()=>old.classList.remove('was')
  moving=[wipe,$('img',now).animate([{transform:`translateX(${dir*9}%) scale(1.04)`},{transform:'none'}],{duration:SWEEP,easing:INOUT}),old.animate([{transform:'none'},{transform:`translateX(${-dir*9}%)`}],{duration:SWEEP,easing:INOUT})]
}
mark()
new IntersectionObserver(([e])=>{seen=e.isIntersecting;begin()},{threshold:.35}).observe(stage)
document.addEventListener('visibilitychange',()=>begin())
show.addEventListener('focusin',e=>{keys=e.target.matches(':focus-visible');begin()});show.addEventListener('focusout',()=>{keys=false;begin()})
$('.next').onclick=()=>go(cur+1,1);$('.prev').onclick=()=>go(cur-1,-1)
thumbs.forEach((t,i)=>t.onclick=()=>go(i,i>cur?1:-1))
let down=null
stage.addEventListener('pointerdown',e=>{if(!e.button&&!e.target.closest('button')){down={x:e.clientX,id:e.pointerId};stage.setPointerCapture(e.pointerId)}})
stage.addEventListener('pointerup',e=>{if(down?.id!==e.pointerId)return;const d=e.clientX-down.x;down=null;if(Math.abs(d)>40)go(cur+(d<0?1:-1),d<0?1:-1)})
stage.addEventListener('pointercancel',()=>down=null)

$('.again').onclick=()=>{scrollTo({top:0,behavior:'instant'});location.reload()}

// Phone menu
const burger=$('.burger'),sheet=$('.sheet'),top_=$('.top'),behind=[$('main'),$('footer')],root=document.documentElement
function menu(o){root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Menu');behind.forEach(b=>b.inert=o)}
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true')
sheet.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){menu(false);burger.focus()}})
matchMedia('(min-width: 861px)').addEventListener('change',e=>e.matches&&menu(false))
const solid=()=>top_.classList.toggle('solid',scrollY>24);solid();addEventListener('scroll',solid,{passive:true})

// Footer
$$('[data-todo]').forEach(a=>a.addEventListener('click',e=>e.preventDefault())) // pages and profiles still to come
const copy=$('[data-copy]');let copied;copy.setAttribute('aria-live','polite')
copy.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(copy.dataset.copy)}catch{ok=false;getSelection().selectAllChildren($('.upi strong'))}
  copy.textContent=ok?'Copied':'Selected';clearTimeout(copied);copied=setTimeout(()=>copy.textContent='Copy',2000)}
