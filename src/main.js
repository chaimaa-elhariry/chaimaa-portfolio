const i=document.getElementById('intro');document.getElementById('skip').onclick=()=>i.remove();addEventListener('keydown',e=>e.key==='Escape'&&i.remove());setTimeout(()=>i.remove(),3400);if(location.hash)i.remove();
if('IntersectionObserver'in window&&Element.prototype.animate){
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm){
const E='cubic-bezier(.22,1,.36,1)';
const kind=el=>el.matches('h2,.abig')?[{clipPath:'inset(0 100% 0 0)',translate:'-40px 0'},{clipPath:'inset(0 0% 0 0)'}]:el.matches('.ptext>*,.abrow,.row')?[{translate:'-70px 0',filter:'blur(6px)'},{filter:'blur(0px)'}]:el.matches('aside,.contact .links')?[{translate:'80px 0'},{}]:el.matches('.fields>div,.psnr>p')?[{translate:'0 60px',transform:'perspective(600px) rotateX(-55deg)'},{transform:'none'}]:[{translate:'0 50px'},{}];
const play=(el,d)=>{const[a,z]=kind(el);el.classList.remove('an');el.animate([{opacity:0,...a},{opacity:1,translate:'0 0',...z}],{duration:1000,delay:d,easing:E,fill:'backwards'})};
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);play(e.target,Math.min(n++*130,650))}})},{threshold:.08});
const later=document.querySelectorAll('main section:not(.hero) h2,.head,.abig,.abrow,aside,.sub,.fields>div,.cap,.ptext>*,.psnr>p,.row,.contact .links');
later.forEach(el=>{el.classList.add('an');io.observe(el)});
const hero=[...document.querySelectorAll('.hero .copy>:not(h1)')];hero.forEach(el=>el.classList.add('an'));
const h1=document.querySelector('h1');h1.setAttribute('aria-label','Chaimaa El Hariry');
h1.innerHTML=['Chaimaa','<br>','El','Hariry'].map(w=>w==='<br>'?w:'<span class="wd" aria-hidden="true">'+[...w].map(c=>'<span class="ch an">'+c+'</span>').join('')+'</span> ').join('');
let done=false;const go=()=>{if(done)return;done=true;h1.querySelectorAll('.ch').forEach((c,k)=>{c.classList.remove('an');c.animate([{opacity:0,translate:'0 .8em',rotate:'12deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:800,delay:k*55,easing:E,fill:'backwards'})});hero.forEach((el,k)=>play(el,k*140))};
if(document.getElementById('intro')){setTimeout(go,2600);document.getElementById('skip').addEventListener('click',go);addEventListener('keydown',e=>e.key==='Escape'&&go())}else go();
}
const links=[...document.querySelectorAll('nav div a')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -54% 0px'});
document.querySelectorAll('main>header,main>section').forEach(s=>spy.observe(s));
}
;
const bar=document.getElementById('bar'),up=()=>bar.style.transform='scaleX('+Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight||1))+')';addEventListener('scroll',up,{passive:true});up()
