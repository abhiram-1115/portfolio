export function initializePage(){
const root=document.documentElement;
const theme=document.querySelector('#theme');
function updateTheme(){
  const isDark=root.dataset.theme==='dark';
  theme.setAttribute('aria-checked',String(isDark));
  theme.title=isDark?'Switch to light theme':'Switch to dark theme';
  document.querySelector('meta[name="theme-color"]').content=isDark?'#171819':'#faf9f6';
}
updateTheme();
theme.addEventListener('click',()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('abhiram-theme',root.dataset.theme)}catch{}
  updateTheme();
});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='×'}});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
window.addEventListener('resize',()=>{if(innerWidth>700)closeNav()});
const email='abhiramsrikrishna@gmail.com';document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(email);status.textContent='Email copied.'}catch{status.textContent=email}});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}})},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('main>section[id]').forEach(s=>observer.observe(s))}
}
