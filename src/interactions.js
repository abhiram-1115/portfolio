export function initializePage(){
const root=document.documentElement;
const theme=document.querySelector('#theme');
function updateTheme(){const isDark=root.dataset.theme==='dark';theme.textContent=isDark?'☀':'☾';theme.setAttribute('aria-label',isDark?'Switch to light theme':'Switch to dark theme');document.querySelector('meta[name="theme-color"]').content=isDark?'#090b13':'#f3f5fa';}
updateTheme();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('abhiram-theme',root.dataset.theme)}catch{}updateTheme()});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='×'}});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
window.addEventListener('resize',()=>{if(innerWidth>700)closeNav()});
const email='abhiramsrikrishna@gmail.com';document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(email);status.textContent='Email copied.'}catch{status.textContent=email}});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}})},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('main>section[id]').forEach(s=>observer.observe(s))}


// The decorative hero uses CSS animations and pointer parallax only when motion is allowed.
const heroArt=document.querySelector('#hero-art');
if(heroArt){
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
  let inView=true,frame=0,point=null;
  const codeBody=heroArt.querySelector('.code-body');
  const words=[...codeBody.querySelectorAll('.code-word')];
  let wordIndex=0,typingTimer=null;
  const stopTyping=()=>{if(typingTimer!==null){clearTimeout(typingTimer);typingTimer=null}};
  const renderTyping=()=>{
    words.forEach((word,i)=>{
      word.classList.toggle('typed',i<wordIndex);
      word.classList.toggle('typing-cursor',i===wordIndex-1);
    });
  };
  const typeNext=()=>{
    typingTimer=null;
    if(reducedMotion.matches||!inView||document.hidden)return;
    wordIndex=wordIndex===words.length?1:wordIndex+1;
    renderTyping();
    typingTimer=setTimeout(typeNext,wordIndex===words.length?4000:200);
  };
  const updateTyping=()=>{
    if(reducedMotion.matches){
      stopTyping();
      codeBody.removeAttribute('data-typing');
      words.forEach(word=>word.classList.remove('typed','typing-cursor'));
      wordIndex=0;
      return;
    }
    codeBody.setAttribute('data-typing','');
    if(!inView||document.hidden){stopTyping();return;}
    if(typingTimer===null){
      if(wordIndex===0)typeNext();
      else typingTimer=setTimeout(typeNext,wordIndex===words.length?4000:200);
    }
  };
  const resetTilt=()=>{if(frame)cancelAnimationFrame(frame);frame=0;point=null;['--tilt-x','--tilt-y','--shift-x','--shift-y'].forEach(key=>heroArt.style.removeProperty(key))};
  const updateMotion=()=>{
    const paused=reducedMotion.matches;
    heroArt.dataset.motion=paused?'paused':'playing';
    heroArt.dataset.inView=String(inView&&!document.hidden);
    updateTyping();
    if(paused||!inView||document.hidden)resetTilt();
  };
  const onPreferenceChange=()=>updateMotion();
  if(reducedMotion.addEventListener)reducedMotion.addEventListener('change',onPreferenceChange);
  else if(reducedMotion.addListener)reducedMotion.addListener(onPreferenceChange);
  document.addEventListener('visibilitychange',updateMotion);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;updateMotion()},{threshold:.05});
    observer.observe(heroArt);
  }
  heroArt.addEventListener('pointermove',event=>{
    if(reducedMotion.matches||!finePointer.matches||!inView||document.hidden||event.target.closest('button'))return;
    point={x:event.clientX,y:event.clientY};
    if(!frame)frame=requestAnimationFrame(()=>{
      frame=0;
      if(!point)return;
      const bounds=heroArt.getBoundingClientRect();
      const x=Math.max(-1,Math.min(1,((point.x-bounds.left)/bounds.width-.5)*2));
      const y=Math.max(-1,Math.min(1,((point.y-bounds.top)/bounds.height-.5)*2));
      heroArt.style.setProperty('--tilt-x',(-y*7).toFixed(2)+'deg');
      heroArt.style.setProperty('--tilt-y',(x*9).toFixed(2)+'deg');
      heroArt.style.setProperty('--shift-x',(x*5).toFixed(2)+'px');
      heroArt.style.setProperty('--shift-y',(y*5).toFixed(2)+'px');
    });
  });
  heroArt.addEventListener('pointerleave',resetTilt);
  updateMotion();
}

}
