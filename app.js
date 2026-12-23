const root=document.documentElement;
const theme=document.querySelector('#theme');
function updateTheme(){const isDark=root.dataset.theme==='dark';theme.textContent=isDark?'☀':'☾';theme.setAttribute('aria-label',isDark?'Switch to light theme':'Switch to dark theme');document.querySelector('meta[name="theme-color"]').content=isDark?'#090b13':'#f3f5fa';}
updateTheme();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('abhiram-theme',root.dataset.theme)}catch{}updateTheme()});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='×'}});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
window.addEventListener('resize',()=>{if(innerWidth>700)closeNav()});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;document.querySelectorAll('.project').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&!card.dataset.categories.split(' ').includes(button.dataset.filter);if(!card.hidden)count++});document.querySelector('.projects').dataset.filtered=button.dataset.filter==='all'?'false':'true';document.querySelector('.projects').dataset.count=String(count);document.querySelector('#filter-count').textContent=count+' projects shown'}));
const info={
vision:{title:'Vision Estate',category:'COMPUTER VISION · TEAM HACKATHON PROTOTYPE',intro:'AI-powered real estate image analysis and semantic search. A team project that connects image models and vector retrieval to a practical property-search workflow.',points:['Classifies room types with a fine-tuned ResNet50 model.','Extracts image metadata and generates CLIP embeddings, then uses FAISS to retrieve matching images and identify duplicates.','Exposes upload and natural-language search endpoints through FastAPI, with a Next.js interface.'],tech:['Python','PyTorch','ResNet50','OpenCLIP','FAISS','FastAPI','Next.js'],links:[['Team repository','https://github.com/asrithtanniru/VisionEstate']]},
invoice:{title:'InvoiceFlow',category:'FULL STACK · MCP INTEGRATION',intro:'An invoicing MVP for freelancers and small businesses. Claude turns natural-language requests into structured drafts through remote MCP tools; InvoiceFlow handles validation, records and the review workflow.',points:['React dashboard for invoice editing, search and status tracking.','Change-order drafts, review links and approved change-order conversion to invoices.','Cloudflare Worker backend with D1 persistence, workspace-scoped access and server-side validation.','Manual payment status tracking; no payment processing or AI inference built into the app.'],tech:['React','JavaScript','Cloudflare Workers','D1 / SQLite','MCP'],links:[['View source','https://github.com/abhiram-1115/InvoiceFlow'],['Open live demo','https://invoiceflow-volopay.fairyjackrabbit5.chatgpt.site/']]},
mtisa:{title:'MT-ISA',category:'NLP · RESEARCH PROJECT',intro:'Implicit sentiment analysis using LLM-assisted data generation and multi-task learning.',points:['Jointly predicts sentiment polarity, aspect and opinion.','Uses Ollama for auxiliary training data generation, prompt engineering and self-refinement.','Learns data-level and task-level weights and fine-tunes Flan-T5 for sentiment classification.'],tech:['Python','PyTorch','Hugging Face','Flan-T5','Ollama','Multi-task learning'],links:[['View source','https://github.com/abhiram-1115/MT-ISA']]},
pdf:{title:'PDF Chatbot',category:'GENERATIVE AI · DOCUMENT Q&A',intro:'A conversational interface that lets users ask questions about PDF content and generate summaries.',points:['Retrieves relevant document information using FAISS.','Uses Gemini 1.5 Flash to generate answers and summaries.','Supports multilingual interaction via Deep Translator and a Streamlit interface.'],tech:['Python','Gemini 1.5 Flash','FAISS','Streamlit','Deep Translator'],links:[['View source','https://github.com/abhiram-1115/chatbot']]},
queue:{title:'QueueCTL',category:'BACKEND · RELIABLE TASK EXECUTION',intro:'A local CLI-based job queue built around a three-tier architecture: command interface, service and repository.',points:['Uses SQLite with WAL mode and transactions for atomic job persistence and job claiming.','Supports worker lifecycle management, configurable retries and dead-letter queue management.','Includes worker lease recovery and multiple concurrent workers without an external message broker.'],tech:['Python 3.11+','SQLite','Argparse','Threading','Integration tests'],links:[['View source','https://github.com/abhiram-1115/queueCTL']]},
research:{title:'Research Intern',category:'SRM UNIVERSITY, AP · JUN – AUG 2025',intro:'Few-shot intent detection for voice assistants, exploring how to classify intents accurately with limited labeled examples.',pointsLabel:'Research focus',techLabel:'Methods and tools',points:['Built a few-shot intent classification system using SimCSE and MAML.','Applied NLP embeddings and cross-domain adaptation.','Trained and evaluated models using Banking77 and SNIPS datasets.'],tech:['Python','PyTorch','SimCSE','MAML','Banking77','SNIPS'],links:[['Research repository','https://github.com/abhiram-1115/few_shot_intent_detection']]},
community:{title:'Next Tech Lab · Associate',category:'TECHNICAL COMMUNITY · APR 2025 – PRESENT',intro:'Associate at Next Tech Lab, a QS-awarded, student-run technology community.',pointsLabel:'Community focus',techLabel:'Interests',points:['Exploring technology through a student-led community.','Learning alongside peers with an interest in collaborative engineering.'],tech:['Collaborative learning','Engineering','Student community'],links:[]}
};
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{const p=info[b.dataset.project];document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-category').textContent=p.category;document.querySelector('#dialog-intro').textContent=p.intro;document.querySelector('#dialog-points-label').textContent=p.pointsLabel||'What it does';document.querySelector('#dialog-tech-label').textContent=p.techLabel||'Technology';document.querySelector('#dialog-points').replaceChildren(...p.points.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));document.querySelector('#dialog-tags').replaceChildren(...p.tech.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));document.querySelector('#dialog-links').replaceChildren(...p.links.map(([label,url])=>{const a=document.createElement('a');a.className='button secondary';a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener';return a}));dialog.showModal()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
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
