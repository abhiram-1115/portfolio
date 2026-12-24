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
<a className="brand" href="#home" aria-label="Abhiram home"><span className="monogram">A<span>.</span></span> abhiram<span className="brand-dot">.</span></a>
<div className="navlinks" id="navlinks"><a href="#about">About</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div>
<div className="nav-actions"><button id="theme" className="iconbtn" type="button" aria-label="Switch to light theme">☀</button><a className="nav-resume" href="Abhiram_Resume.pdf" target="_blank" rel="noopener">Resume</a><button id="menu" className="iconbtn menu" aria-label="Open navigation" aria-controls="navlinks" aria-expanded="false">☰</button></div>
</nav>
</header>
<main id="main" className="wrap">
<section id="home" className="hero">
<motion.div className="hero-copy" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.45}}>
<p className="eyebrow">B.TECH CSE · CLASS OF 2027</p>
<h1 className="hero-title" aria-label="Hi, I'm Abhiram. I enjoy building AI projects, web apps and useful tools."><span className="hero-greeting" aria-hidden="true">Hi, I'm <span className="name">Abhiram<span className="brand-dot">.</span></span></span><span className="hero-intro" aria-hidden="true">I enjoy building</span><span className="hero-phrases" aria-hidden="true"><span className="hero-phrase gradient-text">AI projects.</span><span className="hero-phrase gradient-text">web apps.</span><span className="hero-phrase gradient-text">useful tools.</span></span></h1>
<p className="lede">I'm studying Computer Science at SRM University, AP. I'm curious about how technology works and love learning through hands-on projects. Here's what I've been working on.</p>
<div className="hero-actions flex items-center flex-wrap gap-3"><a className="button primary" href="#work">Explore my work</a><a className="button secondary" href="Abhiram_Resume.pdf" download={true}>Download CV</a></div>
<div className="socials"><a href="https://github.com/abhiram-1115" target="_blank" rel="noopener">GitHub</a><span></span><a href="https://www.linkedin.com/in/sri-krishna-abhiram" target="_blank" rel="noopener">LinkedIn profile</a><span></span><a href="mailto:abhiramsrikrishna@gmail.com">Email</a></div>
</motion.div>
<div className="hero-art" id="hero-art" data-motion="playing">
<div className="hero-motion" aria-hidden="true">
<div className="ambient"></div>
<div className="hero-particles"><i style={{"--x": "13%", "--y": "20%", "--duration": "5.7s", "--delay": "-2s"}}></i><i style={{"--x": "33%", "--y": "8%", "--duration": "7.3s", "--delay": "-4s"}}></i><i style={{"--x": "75%", "--y": "10%", "--duration": "6.1s", "--delay": "-1s"}}></i><i style={{"--x": "88%", "--y": "26%", "--duration": "8s", "--delay": "-3s"}}></i><i style={{"--x": "17%", "--y": "42%", "--duration": "6.6s", "--delay": "-5s"}}></i><i style={{"--x": "78%", "--y": "67%", "--duration": "7s", "--delay": "-4s"}}></i><i style={{"--x": "25%", "--y": "80%", "--duration": "6.4s", "--delay": "-1s"}}></i><i style={{"--x": "48%", "--y": "75%", "--duration": "8.3s", "--delay": "-3s"}}></i><i style={{"--x": "93%", "--y": "71%", "--duration": "7.6s", "--delay": "-6s"}}></i><i style={{"--x": "55%", "--y": "5%", "--duration": "6s", "--delay": "-2s"}}></i></div>
<div className="orbit-field">
<div className="orbit orbit-a"><i className="satellite"></i><i className="satellite satellite-trailing"></i></div>
<div className="orbit orbit-b"><i className="satellite"></i><i className="satellite satellite-trailing"></i></div>
<div className="orbit orbit-c"><i className="satellite"></i></div>
<div className="orbit-halo"></div>
</div>
<div className="core"><div className="inner-core"></div><span>AK</span></div>
<div className="float-tag t-one"><i></i> AI / ML</div><div className="float-tag t-two"><i></i> Full Stack</div><div className="float-tag t-three"><i></i> NLP</div>
<div className="code-card"><div className="code-head"><span className="lights">● ● ●</span><span>developer.py</span></div><div className="code-body"><div><b className="code-word">class</b> <span className="code-word"><em>Developer</em>:</span></div><div className="indent"><span className="code-word">name</span> <span className="code-word">=</span> <strong className="code-word">"Abhiram"</strong></div><div className="indent"><span className="code-word">focus</span> <span className="code-word">=</span> <span className="code-word">[<strong>"AI"</strong>,</span> <span className="code-word"><strong>"Web"</strong>]</span></div><div className="indent"><span className="code-word">mindset</span> <span className="code-word">=</span> <strong><span className="code-word">"Keep</span> <span className="code-word">learning"</span></strong></div><div className="indent comment"><span className="code-word">#</span> <span className="code-word">Build.</span> <span className="code-word">Learn.</span> <span className="code-word">Repeat.</span></div></div></div>
</div>
</div>
</section>
<section id="about" className="section">
<div className="section-title"><div><p className="eyebrow">ABOUT ME</p><h2>A little about me.</h2></div></div>
<div className="bento">
<article className="panel about-card"><p className="small-label">WHO I AM</p><h3>From ideas to meaningful applications.</h3><p>I'm Abhiram Sri Krishna Gowravajjula, a Computer Science and Engineering student at SRM University, AP. I'm interested in building end-to-end applications, designing reliable backends, and making AI useful through practical software.</p><p>My work spans computer vision, natural language processing, LLM integrations, data processing, and full-stack development.</p></article>
<article className="panel edu-card"><span className="small-label">EDUCATION</span><div className="stat">8.22<span> CGPA</span></div><h3>B.Tech · Computer Science & Engineering</h3><p>SRM University, AP<br/>Aug 2023 – May 2027</p></article>
<article className="panel achievement-card"><div className="medal" aria-hidden="true">✦</div><div><span className="small-label">ACHIEVEMENT</span><h3>2nd Runner-Up</h3><p>Datathon 2026 · National-level hackathon</p></div></article>
<article className="panel github-card"><div><span className="small-label">GITHUB</span><div className="stat">21<span> repos</span></div><p>Public GitHub repositories at time of review.</p></div><a href="https://github.com/abhiram-1115?tab=repositories" target="_blank" rel="noopener" className="textlink">View GitHub profile</a></article>
</div>
</section>
<section id="work" className="section">
<div className="section-title"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects with purpose.</h2></div><a className="textlink" href="https://github.com/abhiram-1115?tab=repositories" target="_blank" rel="noopener">All repositories</a></div>
<Projects setSelected={setSelected}/>
</section>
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
<section id="skills" className="section">
<div className="section-title"><div><p className="eyebrow">TECHNICAL TOOLKIT</p><h2>What I work with.</h2></div></div>
<div className="skill-grid">
<article className="panel skill"><span className="skill-icon">{'{ }'}</span><h3>Languages</h3><div className="tags"><span>Python</span><span>Java</span><span>C</span><span>C++</span><span>SQL</span><span>JavaScript</span></div></article>
<article className="panel skill"><span className="skill-icon">✦</span><h3>AI & Data</h3><div className="tags"><span>PyTorch</span><span>Hugging Face</span><span>Scikit-learn</span><span>NumPy</span><span>Pandas</span><span>FAISS</span><span>Ollama</span></div></article>
<article className="panel skill"><span className="skill-icon">▤</span><h3>Web & Backend</h3><div className="tags"><span>React</span><span>Node.js</span><span>Express.js</span><span>FastAPI</span><span>MongoDB</span><span>HTML</span><span>CSS</span></div></article>
<article className="panel skill"><span className="skill-icon">⌘</span><h3>CS Fundamentals</h3><div className="tags"><span>DSA</span><span>DBMS</span><span>OOP</span><span>Operating Systems</span><span>Computer Networks</span><span>Data Warehousing</span><span>NLP</span></div></article>
</div>
</section>
<section id="contact" className="section contact panel">
<div><p className="eyebrow">GET IN TOUCH</p><h2>Let's build<br/><span className="gradient-text">something meaningful.</span></h2><p>Feel free to reach out about software engineering, AI/ML opportunities or interesting projects.</p><div className="contact-actions flex items-center flex-wrap gap-3"><a className="button primary" href="mailto:abhiramsrikrishna@gmail.com">Say hello</a><button className="button secondary" id="copy-email">Copy email</button></div><span id="copy-status" role="status"></span></div>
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
