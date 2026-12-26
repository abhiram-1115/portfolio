import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import {motion,MotionConfig} from 'framer-motion'
import {info} from './projects'
import {initializePage} from './interactions'
import './style.css'

function Details({project:p,close}){
  const ref=useRef(null)
  useEffect(()=>{ref.current.showModal()},[])
  return <dialog ref={ref} id="project-dialog" aria-labelledby="dialog-title" onClose={close} onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
    <motion.div className="dialog-inner" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
      <button className="iconbtn close" aria-label="Close details" onClick={()=>ref.current.close()}>×</button>
      <p className="eyebrow">{p.category}</p><h2 id="dialog-title">{p.title}</h2><p>{p.intro}</p>
      <h3>{p.pointsLabel||'What it does'}</h3><ul>{p.points.map(t=><li key={t}>{t}</li>)}</ul>
      <h3>{p.techLabel||'Technology'}</h3><div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
      <div className="hero-actions flex flex-wrap items-center gap-3">{p.links.map(([label,url])=><a key={url} className="button secondary" href={url} target="_blank" rel="noopener">{label}</a>)}</div>
    </motion.div>
  </dialog>
}

function Projects({setSelected}){
  const [filter,setFilter]=useState('all')
  const cards=[
<motion.article key="card0" initial={{opacity:0}} animate={{opacity:1}} className="project panel featured" data-categories="ai web">
<div className="visual vision"><div className="visual-label">COMPUTER VISION PIPELINE</div><div className="vision-grid"><div className="mini-box"><span className="mini-icon">▧</span><b>Property<br/>image</b></div><div className="connection"></div><div className="mini-box"><span className="mini-icon">◎</span><b>ResNet50<br/>+ CLIP</b></div><div className="connection"></div><div className="mini-box"><span className="mini-icon">⌕</span><b>FAISS<br/>retrieval</b></div></div><div className="visual-caption">Classify · Extract metadata · Search semantically</div></div>
<div className="project-content"><div className="project-kicker"><span className="category">AI / Computer Vision</span><span className="award">✦ Hackathon prototype</span></div><h3>Vision Estate</h3><p>AI-powered real estate image intelligence — room classification, vision metadata, duplicate detection and natural-language image search.</p><div className="tags"><span>Python</span><span>PyTorch</span><span>FastAPI</span><span>CLIP</span><span>FAISS</span></div><div className="project-actions"><button className="textlink detail" data-project="vision" onClick={()=>setSelected(info.vision)}>Project details</button><a href="https://github.com/asrithtanniru/VisionEstate" target="_blank" rel="noopener" className="textlink">Team repository</a></div></div>
</motion.article>,
<motion.article key="card1" initial={{opacity:0}} animate={{opacity:1}} className="project panel featured" data-categories="web backend">
<div className="visual invoice"><div className="visual-label">MCP WORKFLOW</div><div className="invoicemock"><div><span className="mini-icon">✳</span><b>Claude</b><small>Natural-language request</small></div><span className="chain">···</span><div><span className="mini-icon">▤</span><b>InvoiceFlow</b><small>Review & publish</small></div></div><div className="invoice-line"><span>Draft invoice</span><span className="mock-status">Human review</span></div></div>
<div className="project-content"><div className="project-kicker"><span className="category">Full stack / MCP</span><span className="award">Live demo</span></div><h3>InvoiceFlow</h3><p>Invoicing workspace for freelancers and agencies, with Claude-powered draft creation through MCP, change orders and manual payment tracking.</p><div className="tags"><span>React</span><span>Cloudflare Workers</span><span>D1 / SQLite</span><span>MCP</span></div><div className="project-actions"><a href="https://invoiceflow-volopay.fairyjackrabbit5.chatgpt.site/" target="_blank" rel="noopener" className="textlink">Live demo</a><a href="https://github.com/abhiram-1115/InvoiceFlow" target="_blank" rel="noopener" className="textlink">GitHub</a><button className="textlink detail" data-project="invoice" onClick={()=>setSelected(info.invoice)}>Details</button></div></div>
</motion.article>,
<motion.article key="card2" initial={{opacity:0}} animate={{opacity:1}} className="project panel" data-categories="ai">
<div className="visual mtisa"><div className="visual-label">MULTI-TASK LEARNING</div><div className="task-node">Flan-T5</div><div className="branch"></div><div className="task-row"><span>Sentiment</span><span>Aspect</span><span>Opinion</span></div></div>
<div className="project-content"><span className="category">AI / NLP</span><h3>MT-ISA</h3><p>Implicit sentiment analysis with multi-task learning and LLM-generated auxiliary data, jointly predicting sentiment, aspect and opinion.</p><div className="tags"><span>Flan-T5</span><span>Ollama</span><span>PyTorch</span></div><div className="project-actions"><button className="textlink detail" data-project="mtisa" onClick={()=>setSelected(info.mtisa)}>Details</button><a className="textlink" href="https://github.com/abhiram-1115/MT-ISA" target="_blank" rel="noopener">GitHub</a></div></div>
</motion.article>,
<motion.article key="card3" initial={{opacity:0}} animate={{opacity:1}} className="project panel" data-categories="ai web">
<div className="visual pdf"><div className="visual-label">DOCUMENT INTELLIGENCE</div><div className="chat-illustration"><div className="bubble prompt">Ask a question about your PDF</div><div className="bubble answer"><span className="mini-icon">✦</span> Retrieve relevant passages<br/><span>Generate a contextual answer</span></div></div></div>
<div className="project-content"><span className="category">Generative AI</span><h3>PDF Chatbot</h3><p>Conversational PDF question answering and summarization with semantic retrieval and multilingual support through a Streamlit interface.</p><div className="tags"><span>Gemini</span><span>FAISS</span><span>Streamlit</span></div><div className="project-actions"><button className="textlink detail" data-project="pdf" onClick={()=>setSelected(info.pdf)}>Details</button><a className="textlink" href="https://github.com/abhiram-1115/chatbot" target="_blank" rel="noopener">GitHub</a></div></div>
</motion.article>,
<motion.article key="card4" initial={{opacity:0}} animate={{opacity:1}} className="project panel" data-categories="backend">
<div className="visual queue"><div className="visual-label">RELIABLE JOB PROCESSING</div><div className="terminal"><span><b>$</b> queuectl status</span><span><i>●</i> pending → processing</span><span><i>●</i> completed / retry / DLQ</span><span className="terminal-comment">SQLite · worker leases</span></div></div>
<div className="project-content"><span className="category">Backend / Systems</span><h3>QueueCTL</h3><p>A Python CLI task queue with multi-worker execution, configurable retries, dead-letter queues and crash recovery using SQLite.</p><div className="tags"><span>Python</span><span>SQLite</span><span>CLI</span></div><div className="project-actions"><button className="textlink detail" data-project="queue" onClick={()=>setSelected(info.queue)}>Details</button><a className="textlink" href="https://github.com/abhiram-1115/queueCTL" target="_blank" rel="noopener">GitHub</a></div></div>
</motion.article>
  ]
  const visible=cards.filter(card=>filter==='all'||card.props['data-categories'].split(' ').includes(filter))
  return <>
    <div className="flex flex-wrap gap-2 mb-[23px]" role="group" aria-label="Filter projects">
      {Object.entries({all:'All projects',ai:'AI & ML',web:'Full stack',backend:'Backend'}).map(([key,label])=>
        <button key={key} className={filter===key?'filter active':'filter'} aria-pressed={filter===key} data-filter={key} onClick={()=>setFilter(key)}>{label}</button>)}
    </div>
    <div className="projects grid grid-cols-6 gap-[17px] items-stretch" data-filtered={filter!=='all'} data-count={visible.length}>{visible}</div>
    <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
  </>
}

function App(){
  const [selected,setSelected]=useState(null)
  return <MotionConfig reducedMotion="user">

<a href="#main" className="skip">Skip to content</a>
<header className="nav-shell">
<nav className="nav wrap" aria-label="Main navigation">
<a className="brand" href="#home" aria-label="Abhiram home">Abhiram<span className="brand-dot">.</span></a>
<div className="navlinks" id="navlinks"><a href="#about">Education</a><a href="#experience">Experience</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div>
<div className="nav-actions"><button id="theme" className="theme-toggle" type="button" role="switch" aria-label="Dark theme" aria-checked="false" title="Switch to dark theme">
  <span className="theme-indicator" aria-hidden="true"/>
  <svg className="theme-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
  <svg className="theme-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/></svg>
</button><a className="nav-resume" href="Abhiram_Resume.pdf" target="_blank" rel="noopener">Resume</a><button id="menu" className="iconbtn menu" aria-label="Open navigation" aria-controls="navlinks" aria-expanded="false">☰</button></div>
</nav>
</header>
<main id="main" className="wrap">
<section id="home" className="intro">
<div>
<h1>Hi, I’m Abhiram<span>.</span></h1>
<p>I’m a final-year <mark>Computer Science</mark> student at <mark>SRM University, AP</mark>. I like building web apps and figuring out how machines make sense of language and images.</p>
<p>Recently, I’ve worked on <a href="#work">searching property photos</a> and <a href="#work">turning conversations into invoices</a>. I also spend time at <a href="#experience">Next Tech Lab</a> building things with other students.</p>
<div className="socials"><a href="https://github.com/abhiram-1115">GitHub</a><span/><a href="https://www.linkedin.com/in/sri-krishna-abhiram">LinkedIn</a><span/><a href="mailto:abhiramsrikrishna@gmail.com">Email me</a></div>
</div>
<svg className="sketch" viewBox="0 0 320 280" aria-hidden="true" fill="none" stroke="#22232a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
<circle cx="163" cy="138" r="117" fill="#e6eaff" stroke="none"/>
<path fill="#7186ff" d="M60 240Q57 160 123 148L174 143Q243 137 252 240Z"/>
<path d="M110 152Q114 183 151 181Q175 179 185 148M87 207l-6 29"/>
<path fill="#fff9ed" d="M129 123L125 152Q146 177 169 152L167 129Z"/>
<path fill="#fff9ed" d="M105 78Q105 36 157 43Q207 47 201 105Q199 146 165 148Q133 150 117 121C88 126 87 92 110 99Z"/>
<path fill="#22232a" d="M109 101Q80 77 99 59Q79 42 113 40Q105 17 137 30Q156 4 174 28Q210 18 202 43Q228 54 203 74L190 57Q169 79 146 70L152 58Q140 74 123 74L117 105Z"/>
<g strokeWidth="3"><circle cx="149" cy="95" r="18"/><circle cx="191" cy="92" r="17"/><path d="M131 94L108 89M167 92Q170 89 174 92M172 102l4 9-6 2M157 122q9 8 19 0M102 109l6 3"/><path strokeWidth="5" d="M153 96v4M194 94v4"/></g>
<path fill="#fff" d="M128 235L112 165Q111 157 119 157H257Q265 157 263 166L247 236Z"/>
<path fill="#fff" d="M98 234H258Q257 245 244 245H112Q100 245 98 234Z"/>
<path stroke="#5065df" d="M179 193l-8 6 8 6m17-12 8 6-8 6m-6-15-6 18"/>
<path fill="#ffd584" d="M39 203h40l-3 31q-1 10-17 10t-17-10Z"/><path d="M39 209Q16 203 28 222Q32 227 41 226M16 245H302"/>
<path className="steam" d="M51 193q6-7 0-13t0-14M64 190q6-6 0-12"/>
<path stroke="#5164da" d="M250 53v25m-12-12h24M71 109v16m-8-8h16M266 108l10-8M271 120l12 1"/>
</svg>
</section>
<section id="about" className="journey section"><h2>Education &amp; recognition</h2><p>B.Tech in Computer Science and Engineering · SRM University, AP · 2023–2027 · 8.22 CGPA</p><article className="recognition-card" aria-labelledby="datathon-title">
  <div className="recognition-copy">
    <h3 id="datathon-title">Second Runner-up · Datathon 2K26</h3>
    <p>Coimbatore Institute of Technology · National hackathon</p>
    <p>₹15,000 team prize · Team Jalebi Rabdi</p>
  </div>
  <div className="datathon-gallery">
    {[
      ['datathon-award.webp','Holding the Datathon Second Runner-up award board at Coimbatore Institute of Technology','Award moment',2048,1536],
      ['datathon-team.webp','Team receiving the Datathon Second Runner-up award on stage','Team award ceremony',2048,1364]
    ].map(([file,alt,caption,width,height])=>(
      <figure key={file}>
        <a href={import.meta.env.BASE_URL+'images/'+file} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size photo: '+caption}>
          <img src={import.meta.env.BASE_URL+'images/'+file} alt={alt} width={width} height={height} loading="lazy" decoding="async"/>
        </a>
        <figcaption>{caption}</figcaption>
      </figure>
    ))}
  </div>
</article></section>
<section id="experience" className="section">
<div className="section-title"><div><p className="eyebrow">EXPERIENCE</p><h2>Research & community.</h2></div></div>
<div className="experience-grid">
<article className="panel experience-card">
<div className="visual research-visual"><div className="visual-label">FEW-SHOT INTENT DETECTION</div><div className="vision-grid"><div className="mini-box"><span className="mini-icon" aria-hidden="true">≋</span><b>Few labeled<br/>examples</b></div><div className="connection" aria-hidden="true"></div><div className="mini-box"><span className="mini-icon" aria-hidden="true">◎</span><b>SimCSE<br/>+ MAML</b></div><div className="connection" aria-hidden="true"></div><div className="mini-box"><span className="mini-icon" aria-hidden="true">⌕</span><b>Intent<br/>classification</b></div></div><div className="visual-caption">Banking77 · SNIPS · Cross-domain adaptation</div></div>
<div className="project-content"><div className="project-kicker"><span className="category">AI / NLP Research</span><span className="date">Jun – Aug 2025</span></div><h3>Research Intern</h3><p className="experience-org">SRM University, AP</p><p className="experience-description">Built a few-shot intent classification system for voice assistants using SimCSE and MAML. Applied NLP embeddings and cross-domain adaptation on Banking77 and SNIPS datasets.</p><div className="tags"><span>Python</span><span>PyTorch</span><span>SimCSE</span><span>MAML</span></div><div className="project-actions"><button className="textlink detail" data-project="research" onClick={()=>setSelected(info.research)}>Research details</button><a className="textlink" href="https://github.com/abhiram-1115/few_shot_intent_detection" target="_blank" rel="noopener">GitHub</a></div></div>
</article>
<article className="panel experience-card">
<div className="visual community-visual"><div className="visual-label">STUDENT TECH COMMUNITY</div><div className="community-mark"><span className="community-emblem" aria-hidden="true">✳</span><div><b>Next Tech Lab</b><small>QS-awarded student-run community</small></div></div><div className="community-focus"><span>Technology</span><span>Collaboration</span><span>Learning</span></div></div>
<div className="project-content"><div className="project-kicker"><span className="category">Technical Community</span><span className="date">Apr 2025 – Present</span></div><h3>Associate</h3><p className="experience-org">Next Tech Lab · SRM University, AP</p><p className="experience-description">Part of a QS-awarded, student-run tech community, exploring technology and collaborative engineering with peers.</p><div className="tags"><span>Collaborative learning</span><span>Engineering</span><span>Student community</span></div><div className="project-actions"><button className="textlink detail" data-project="community" onClick={()=>setSelected(info.community)}>Community details</button></div></div>
</article>
</div>
</section>
<section id="work" className="section">
<div className="section-title"><div><p className="eyebrow">SELECTED WORK</p><h2>Selected projects</h2></div><a className="textlink" href="https://github.com/abhiram-1115?tab=repositories" target="_blank" rel="noopener">All repositories</a></div>
<Projects setSelected={setSelected}/>
</section>
<section id="skills" className="section">
<div className="section-title"><div><p className="eyebrow">TECHNICAL TOOLKIT</p><h2>Skills</h2></div></div>
<div className="skill-grid">
<article className="panel skill"><span className="skill-icon">{'{ }'}</span><h3>Languages</h3><div className="tags"><span>Python</span><span>Java</span><span>C</span><span>C++</span><span>SQL</span><span>JavaScript</span></div></article>
<article className="panel skill"><span className="skill-icon">✦</span><h3>AI & Data</h3><div className="tags"><span>PyTorch</span><span>Hugging Face</span><span>Scikit-learn</span><span>NumPy</span><span>Pandas</span><span>FAISS</span><span>Ollama</span></div></article>
<article className="panel skill"><span className="skill-icon">▤</span><h3>Web & Backend</h3><div className="tags"><span>React</span><span>Node.js</span><span>Express.js</span><span>FastAPI</span><span>MongoDB</span><span>HTML</span><span>CSS</span></div></article>
<article className="panel skill"><span className="skill-icon">⌘</span><h3>CS Fundamentals</h3><div className="tags"><span>DSA</span><span>DBMS</span><span>OOP</span><span>Operating Systems</span><span>Computer Networks</span><span>Data Warehousing</span><span>NLP</span></div></article>
</div>
</section>
<section id="contact" className="section contact panel">
<div><p className="eyebrow">GET IN TOUCH</p><h2>Let’s talk.</h2><p>I’m open to software engineering and AI/ML internships. Have a role or project in mind? Send me a few details.</p><div className="contact-actions flex items-center flex-wrap gap-3"><a className="button primary" href="mailto:abhiramsrikrishna@gmail.com">Email me</a><button className="button secondary" id="copy-email">Copy email</button></div><span id="copy-status" role="status"></span></div>
<div className="contact-links"><a href="mailto:abhiramsrikrishna@gmail.com"><span>Email</span><b>abhiramsrikrishna@gmail.com</b></a><a href="https://www.linkedin.com/in/sri-krishna-abhiram" target="_blank" rel="noopener"><span>LinkedIn</span><b>linkedin.com/in/sri-krishna-abhiram</b></a><a href="https://github.com/abhiram-1115" target="_blank" rel="noopener"><span>GitHub</span><b>@abhiram-1115</b></a></div>
</section>
</main>
<footer className="footer wrap"><div><a className="brand" href="#home"><span className="monogram">A<span>.</span></span> abhiram<span className="brand-dot">.</span></a><p>Abhiram Sri Krishna Gowravajjula</p></div><div className="footer-links"><a className="textlink" href="https://www.linkedin.com/in/sri-krishna-abhiram" target="_blank" rel="noopener">LinkedIn</a><a className="textlink" href="#home">Back to top</a></div></footer>

  {selected && <Details project={selected} close={()=>setSelected(null)}/>}
  </MotionConfig>
}
const root=createRoot(document.getElementById('root'))
flushSync(()=>root.render(<App/>))
initializePage()
