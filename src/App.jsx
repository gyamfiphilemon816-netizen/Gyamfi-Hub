import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, BriefcaseBusiness,
  Check, ChevronDown, ChevronRight, CirclePlay, Compass, GraduationCap,
  Menu, Search, ShieldCheck, Sparkles, Target, Trophy, X, Zap, Globe2,
  Calculator, Atom, Dna, Languages, NotebookPen, Flame
} from "lucide-react";

const subjects = [
  { name: "Mathematics", detail: "Build problem-solving confidence", icon: Calculator, tone: "violet", level: "SHS 1–3" },
  { name: "Chemistry", detail: "Understand the world of matter", icon: Atom, tone: "blue", level: "SHS 1–3" },
  { name: "Biology", detail: "Explore life and living systems", icon: Dna, tone: "green", level: "SHS 1–3" },
  { name: "English Language", detail: "Communicate with confidence", icon: Languages, tone: "orange", level: "All levels" }
];

const features = [
  { icon: BookOpen, title: "Learn deeply", text: "Clear lessons, detailed notes and examples that make difficult topics easier to understand." },
  { icon: BrainCircuit, title: "Study with AI", text: "Get guided explanations, ask questions and practise step by step with an AI study companion." },
  { icon: Target, title: "Prepare with purpose", text: "Build exam confidence with topic practice, revision tools and WASSCE-focused learning." },
  { icon: Compass, title: "Explore your future", text: "Discover career pathways, skills and subjects that connect to your ambitions." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [country, setCountry] = useState("Ghana");
  const [query, setQuery] = useState("");

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setMenuOpen(false);
  };

  const visibleSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Gyamfi Learning Hub home">
          <span className="brand-symbol">G<span>+</span></span>
          <span className="brand-name">GYAMFI <b>LEARNING HUB</b></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#subjects" onClick={() => setMenuOpen(false)}>Explore subjects</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#pathways" onClick={() => setMenuOpen(false)}>Career pathways</a>
          <div className="mobile-auth">
            <button className="button button-quiet" onClick={() => openAuth("login")}>Log in</button>
            <button className="button button-primary" onClick={() => openAuth("signup")}>Create account <ArrowRight size={16}/></button>
          </div>
        </nav>
        <div className="desktop-auth">
          <button className="button button-quiet" onClick={() => openAuth("login")}>Log in</button>
          <button className="button button-primary" onClick={() => openAuth("signup")}>Get started <ArrowRight size={16}/></button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Learn with purpose.<br/><em>Grow without limits.</em></h1>
            <p className="hero-lead">A smarter learning space to understand your subjects, strengthen your skills and prepare confidently for what comes next.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={() => openAuth("signup")}>Start learning <ArrowRight size={18}/></button>
              <a className="watch-link" href="#features"><span><CirclePlay size={19}/></span> Explore the hub</a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><GraduationCap size={19}/></div>
              <div><strong>Learn at your own pace</strong><small>From foundational knowledge to exam readiness</small></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Learning dashboard illustration">
            <div className="art-glow"/>
            <div className="art-orbit orbit-one"/>
            <div className="art-orbit orbit-two"/>
            <div className="floating-note note-top"><span className="mini-icon purple"><BrainCircuit size={17}/></span><span><b>Keep curious</b><small>Every question counts</small></span></div>
            <div className="learning-card">
              <div className="learning-card-top"><span className="card-kicker">YOUR LEARNING SPACE</span><span className="live-dot">● LIVE</span></div>
              <div className="card-heading">Make today<br/>a learning day.</div>
              <div className="progress-label"><span>Weekly momentum</span><b>4 of 7 days</b></div>
              <div className="progress-track"><span/></div>
              <div className="week-row">{["M","T","W","T","F","S","S"].map((d,i)=><span className={i<4?"week-done":""} key={i}>{i<4?<Check size={13}/>:d}</span>)}</div>
              <div className="card-divider"/>
              <div className="next-lesson"><div className="lesson-icon"><Atom size={20}/></div><div><small>UP NEXT</small><b>Understanding atoms</b></div><ChevronRight size={18}/></div>
            </div>
            <div className="floating-note note-bottom"><span className="mini-icon yellow"><Zap size={17}/></span><span><b>One step at a time</b><small>Progress you can be proud of</small></span></div>
            <div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✦</div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="section-wrap trust-inner"><span>BUILT FOR EVERY STAGE OF LEARNING</span><b><BookOpen size={16}/> Primary</b><b><GraduationCap size={17}/> JHS & SHS</b><b><Trophy size={16}/> WASSCE</b><b><Globe2 size={16}/> Global learning</b></div>
        </section>

        <section className="section-wrap subjects-section" id="subjects">
          <div className="section-heading">
            <div><div className="eyebrow">FIND YOUR STARTING POINT</div><h2>Explore what you can <em>learn.</em></h2><p>Build strong foundations, master new ideas and keep moving forward.</p></div>
            <div className="subject-tools">
              <label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a subject"/></label>
              <label className="country-box"><Globe2 size={16}/><select value={country} onChange={e=>setCountry(e.target.value)} aria-label="Select curriculum country"><option>Ghana</option><option>Nigeria</option><option>United Kingdom</option><option>United States</option></select><ChevronDown size={14}/></label>
            </div>
          </div>
          <div className="subject-grid">
            {visibleSubjects.map(({name,detail,icon:Icon,tone,level})=><article className="subject-card" key={name}><div className={"subject-icon "+tone}><Icon size={23}/></div><div className="subject-meta">{level}</div><h3>{name}</h3><p>{detail}</p><a href="#features" aria-label={"Explore "+name}>Explore subject <ArrowUpRight size={16}/></a></article>)}
            {visibleSubjects.length===0 && <div className="empty-search">No matching subject yet. Try another search.</div>}
          </div>
          <div className="curriculum-note"><ShieldCheck size={17}/><span>Curriculum selection: <b>{country}</b>. Official syllabus alignment will be clearly identified as content is reviewed and verified.</span></div>
        </section>

        <section className="feature-section" id="features">
          <div className="section-wrap">
            <div className="center-heading"><div className="eyebrow">MORE THAN A PLACE TO READ</div><h2>Everything you need to <em>move forward.</em></h2><p>Bring your lessons, revision and future goals into one focused learning space.</p></div>
            <div className="feature-grid">{features.map(({icon:Icon,title,text},i)=><article className="feature-card" key={title}><div className={"feature-icon feature-"+i}><Icon size={22}/></div><h3>{title}</h3><p>{text}</p><a href={i===3?"#pathways":"#subjects"}>Discover more <ArrowRight size={15}/></a></article>)}</div>
          </div>
        </section>

        <section className="section-wrap pathway-section" id="pathways">
          <div className="pathway-banner"><div className="pathway-decoration"><div className="pathway-ring ring-one"/><div className="pathway-ring ring-two"/><BriefcaseBusiness size={55}/></div><div className="pathway-copy"><div className="eyebrow light">YOUR FUTURE, IN FOCUS</div><h2>Learning today.<br/><em>Building tomorrow.</em></h2><p>Connect what you learn to real opportunities. Explore career directions and the skills that can help you get there.</p><button className="button button-light" onClick={() => openAuth("signup")}>Explore career pathways <ArrowRight size={17}/></button></div><div className="pathway-stats"><div><b>01</b><span>Discover interests</span></div><div><b>02</b><span>Build useful skills</span></div><div><b>03</b><span>Plan your next step</span></div></div></div>
        </section>

        <section className="final-cta"><div className="section-wrap cta-inner"><div><div className="eyebrow">YOUR LEARNING JOURNEY BEGINS</div><h2>Make room for your <em>potential.</em></h2><p>Show up curious. Keep practising. See how far you can go.</p></div><button className="button button-primary button-large" onClick={() => openAuth("signup")}>Join the learning hub <ArrowRight size={18}/></button></div></section>
      </main>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-symbol">G<span>+</span></span><span className="brand-name">GYAMFI <b>LEARNING HUB</b></span></a><span>Learn with purpose. Grow with confidence.</span><span>© {new Date().getFullYear()} Gyamfi Learning Hub</span></div></footer>

      {authOpen && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setAuthOpen(false)}}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="modal-close" onClick={()=>setAuthOpen(false)} aria-label="Close"><X size={20}/></button><div className="auth-mark"><GraduationCap size={24}/></div><div className="eyebrow">WELCOME TO YOUR LEARNING SPACE</div><h2 id="auth-title">{authMode==="login"?"Welcome back.":"Start your journey."}</h2><p>{authMode==="login"?"Sign in to continue learning.":"Create your learner profile to get started."}</p><form onSubmit={e=>{e.preventDefault();}}>{authMode==="signup"&&<label>Full name<input required placeholder="Enter your name" autoComplete="name"/></label>}<label>Email address<input type="email" required placeholder="you@example.com" autoComplete="email"/></label><label>Password<input type="password" required minLength="8" placeholder="At least 8 characters" autoComplete={authMode==="login"?"current-password":"new-password"}/></label><button className="button button-primary auth-submit" type="submit">{authMode==="login"?"Log in":"Create account"} <ArrowRight size={17}/></button></form><div className="auth-switch">{authMode==="login"?"New to Gyamfi Learning Hub?":"Already have an account?"} <button onClick={()=>setAuthMode(authMode==="login"?"signup":"login")}>{authMode==="login"?"Create an account":"Log in"}</button></div><div className="auth-demo-note"><ShieldCheck size={14}/> Interface preview — account services are not connected yet.</div></section></div>}
    </div>
  );
}

export default App;
