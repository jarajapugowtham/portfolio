import React, { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness,
  CalendarDays, Check, ChevronDown, Code2, Download, ExternalLink,
  Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Phone,
  Sparkles, X, Zap
} from "lucide-react";
import profileImage from "./profile.jpg";

const skills = [
  { name: "JavaScript", group: "Languages", level: "Working with" },
  { name: "Python", group: "Languages", level: "Working with" },
  { name: "Java", group: "Languages", level: "Working with" },
  { name: "C", group: "Languages", level: "Working with" },
  { name: "C#", group: "Languages", level: "Basics" },
  { name: "HTML5", group: "Frontend", level: "Working with" },
  { name: "CSS3", group: "Frontend", level: "Working with" },
  { name: "React.js", group: "Frontend", level: "Project experience" },
  { name: "React Router", group: "Frontend", level: "Project experience" },
  { name: "Tailwind CSS", group: "Frontend", level: "Working with" },
  { name: "Bootstrap", group: "Frontend", level: "Working with" },
  { name: "Vite", group: "Frontend", level: "Project experience" },
  { name: "Node.js", group: "Backend", level: "Learning & building" },
  { name: "Express.js", group: "Backend", level: "Learning & building" },
  { name: "REST APIs", group: "Backend", level: "Project experience" },
  { name: "JWT Authentication", group: "Backend", level: "Project experience" },
  { name: "MongoDB", group: "Databases", level: "Project experience" },
  { name: "MySQL", group: "Databases", level: "Working with" },
  { name: "Git", group: "Tools", level: "Working with" },
  { name: "GitHub", group: "Tools", level: "Working with" },
  { name: "VS Code", group: "Tools", level: "Daily tool" },
  { name: "Vercel", group: "Tools", level: "Deployment" },
  { name: "Render", group: "Tools", level: "Deployment" },
  { name: "OpenWeather API", group: "Tools", level: "Integration" }
];

const projects = [
  {
    n: "01", name: "PharmaVexa", category: "PHARMACY MANAGEMENT UI",
    description: "A responsive pharmacy management interface with dashboard, medicine catalogue, inventory, sales, analytics, alerts and profile sections.",
    stack: ["React.js", "JavaScript", "Vite", "React Router", "CSS3"],
    live: "https://pharma-vexa.vercel.app/",
    github: "https://github.com/jarajapugowtham/PharmaVexa",
    art: "pharma"
  },
  {
    n: "02", name: "Sky Cast", category: "WEATHER APPLICATION",
    description: "A real-time weather application using the OpenWeather API, with city search, geolocation, favourite cities, forecast information and unit settings.",
    stack: ["JavaScript", "HTML5", "CSS3", "OpenWeather API"],
    live: "https://sky-cast-gamma-steel.vercel.app",
    github: "https://github.com/jarajapugowtham/Sky-cast-",
    art: "sky"
  },
  {
    n: "03", name: "DigiWallet", category: "TEAM PROJECT",
    description: "A digital wallet team project. Contributed to frontend and backend components, API integration and MongoDB data management.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    live: "",
    github: "https://github.com/jarajapugowtham/DigiWallet",
    art: "wallet"
  }
];

const certifications = [
  { title: "JavaScript", issuer: "Infosys Springboard", mark: "I", category: "Development" },
  { title: "GitHub Foundations", issuer: "Microsoft Learn", mark: "MS", category: "Development" },
  { title: "Get Started with C#", issuer: "Microsoft Learn", mark: "MS", category: "Development" },
  { title: "Get Started with AI-Assisted Development", issuer: "Microsoft Learn", mark: "MS", category: "AI" },
  { title: "C Essentials 1 and 2", issuer: "Cisco Networking Academy", mark: "C", category: "Programming" },
  { title: "Python Essentials 1 and 2", issuer: "Cisco Networking Academy", mark: "C", category: "Programming" },
  { title: "Introduction to Artificial Intelligence", issuer: "Infosys Springboard", mark: "I", category: "AI" },
  { title: "AI and ML Research Program", issuer: "ULearn · Participation", mark: "U", category: "AI" },
  { title: "MePro Level 10 (English)", issuer: "Pearson", mark: "P", category: "Communication" }
];

const hackathons = [
  { title: "Campus Innovation Challenge — Cybersecurity", date: "21–25 Sep 2026", org: "Adhoc Network Tech India & Aditya Degree College", note: "Worked in a four-member team on real-world problem statements and cybersecurity-focused challenges." },
  { title: "Adhoc Aditya Ideastorm Hackathon", date: "7–11 Feb 2026", org: "Advanced Web Technologies", note: "Participated in live projects and challenges focused on advanced web technologies." },
  { title: "Adhoc Aditya Tech Fusion Hackathon", date: "12–15 Nov 2024", org: "Web Development", note: "Participated in live projects and web development challenges." }
];

const navItems = ["Home", "About", "Projects", "Stack", "Journey", "Credentials", "Contact"];

const techLogos = {
  "JavaScript":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "Python":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "Java":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "C":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
  "C#":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  "HTML5":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "CSS3":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "React.js":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "React Router":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg",
  "Tailwind CSS":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "Bootstrap":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  "Vite":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  "Node.js":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "Express.js":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "REST APIs":"https://cdn.simpleicons.org/openapiinitiative/6BA539",
  "JWT Authentication":"https://cdn.simpleicons.org/jsonwebtokens/FFFFFF",
  "MongoDB":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "MySQL":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  "Git":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "GitHub":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  "VS Code":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  "Vercel":"https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  "Render":"https://cdn.simpleicons.org/render/FFFFFF",
  "OpenWeather API":"https://cdn.simpleicons.org/openweathermap/EB6E4B"
};

const issuerLogos = {
  "Infosys Springboard": "https://cdn.simpleicons.org/infosys/007CC3",
  "Microsoft Learn": "https://cdn.simpleicons.org/microsoft/FFFFFF",
  "Cisco Networking Academy": "https://cdn.simpleicons.org/cisco/049FD9",
  "Pearson": "https://cdn.simpleicons.org/pearson/FFFFFF",
  "ULearn · Participation": ""
};

function IssuerLogo({ issuer, mark }) {
  const [failed, setFailed] = useState(false);
  const src = issuerLogos[issuer];
  return src && !failed
    ? <img className="issuer-logo-image" src={src} alt={issuer + " logo"} loading="lazy" onError={() => setFailed(true)} />
    : <span className="issuer-mark issuer-mark-fallback">{mark}</span>;
}

function TechLogo({ name, className = "" }) {
  return <img className={className} src={techLogos[name]} alt={name + " logo"} loading="lazy" onError={e => { e.currentTarget.style.opacity = "0"; }} />;
}

function SectionTitle({ index, eyebrow, title, note }) {
  return <div className="section-title"><div><span className="eyebrow">{index} / {eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [filter, setFilter] = useState("All");
  const groups = ["All", "Frontend", "Backend", "Databases", "Languages", "Tools"];
  const shownSkills = filter === "All" ? skills : skills.filter(s => s.group === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(navItems.find(n => n.toLowerCase() === entry.target.id) || "Home");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(el => observer.observe(el));
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
    return () => { observer.disconnect(); revealObserver.disconnect(); };
  }, []);

  const goTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const open = url => { if (url) window.open(url, "_blank", "noopener,noreferrer"); };

  return (
    <div className="site-shell">
      <div className="ambient ambient-a" /><div className="ambient ambient-b" />
      <div className="grid-overlay" />
      <header className="topbar">
        <button className="wordmark" onClick={() => goTo("home")} aria-label="Back to home"><span className="mark">JG<span>.</span></span><span className="wordmark-name">GOWTHAM JARAJAPU<small>DEVELOPER PORTFOLIO</small></span></button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navItems.map(item => <button key={item} className={active === item ? "nav-active" : ""} onClick={() => goTo(item.toLowerCase())}>{item}</button>)}
        </nav>
        <button className="nav-cta" onClick={() => goTo("contact")}>LET'S CONNECT <ArrowUpRight size={15}/></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy reveal">
            <div className="availability"><span className="pulse-dot"/> OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Jarajapu<br/><em>Gowtham<span>.</span></em></h1>
            <div className="role-line"><span>MERN STACK DEVELOPER</span><i/> <span>ENTRY-LEVEL SOFTWARE DEVELOPER</span></div>
            <p className="hero-description">I build practical web experiences with JavaScript, React and modern web technologies — turning ideas into responsive, useful applications.</p>
            <div className="hero-actions">
              <button className="button-primary" onClick={() => goTo("projects")}>EXPLORE MY WORK <ArrowUpRight size={16}/></button>
              <a className="button-secondary" href="mailto:Jarajapugowtham0851@gmail.com">GET IN TOUCH <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-socials">
              <button onClick={() => open("https://github.com/jarajapugowtham")}><Github size={17}/> GitHub</button>
              <button onClick={() => open("https://www.linkedin.com/in/jarajapu-gowtham-b304112ab")}><Linkedin size={17}/> LinkedIn</button>
              <span><MapPin size={15}/> VISAKHAPATNAM, INDIA</span>
            </div>
          </div>
          <div className="hero-stage reveal">
            <div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/><div className="stage-orbit orbit-three"/>
            <div className="stage-index">PORTFOLIO <b>2026</b></div>
            <div className="portrait-card"><div className="portrait-top"><span>JG / PROFILE</span><span>01—04</span></div><img src={profileImage} alt="Jarajapu Gowtham"/><div className="portrait-bottom"><strong>BUILD. LEARN. CREATE.</strong><span>SOFTWARE DEVELOPMENT</span></div></div>
            <div className="float-chip chip-stack"><Code2 size={15}/><span>JAVASCRIPT<br/><b>REACT · NODE</b></span></div>
            <div className="float-chip chip-status"><span className="pulse-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
            <div className="stage-caption">DESIGNING THE NEXT<br/>LINE OF CODE <span>↗</span></div>
          </div>
          <button className="scroll-cue" onClick={() => goTo("about")}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
        </section>

        <section className="intro-band"><div><span>01</span><strong>CURIOUS BY NATURE.</strong></div><div><span>02</span><strong>BUILT THROUGH PROJECTS.</strong></div><div><span>03</span><strong>ALWAYS LEARNING.</strong></div></section>

        <section className="section-wrap content-section" id="about">
          <SectionTitle index="01" eyebrow="ABOUT ME" title={<>A developer in<br/><em>the making.</em></>} note="A little about my background, what I enjoy building and where I’m heading."/>
          <div className="about-layout">
            <article className="about-lead reveal">
              <div className="about-role-label"><span className="pulse-dot"/> DEVELOPER PROFILE <i/> MERN STACK DEVELOPER</div>
              <div className="about-lead-topline"><span>01 / WHO I AM</span><span>VISAKHAPATNAM, INDIA</span></div>
              <h3 className="about-headline">Building useful<br/><em>digital experiences.</em></h3>
              <div className="about-summary">
                <p>I'm <b>Jarajapu Gowtham</b>, a BCA Honours student and MERN Stack Developer focused on building responsive and user-friendly web applications. I have hands-on project experience with <b>React.js, JavaScript, Node.js, Express.js and MongoDB</b>, along with REST API integration and database management.</p>
                <p>I enjoy turning ideas into functional applications, solving development challenges and continuously improving my technical skills. I'm looking forward to contributing to real-world projects through software development internships and entry-level opportunities.</p>
              </div>
              <div className="about-mern-feature">
                <div className="mern-orbit"><span className="mern-core">MERN</span><i className="mern-node mern-react">R</i><i className="mern-node mern-nodejs">N</i><i className="mern-node mern-express">E</i><i className="mern-node mern-mongo">M</i></div>
                <div><span className="about-mini-label">PRIMARY DEVELOPMENT STACK</span><strong>MongoDB · Express.js · React.js · Node.js</strong><small>Building responsive interfaces and connected web applications.</small></div>
              </div>
              <div className="about-availability"><span className="pulse-dot"/> OPEN TO SOFTWARE DEVELOPMENT INTERNSHIPS & ENTRY-LEVEL ROLES</div>
            </article>
            <aside className="about-side reveal">
              <div className="about-side-heading"><span>PROFILE SNAPSHOT</span><b>JG / 2026</b></div>
              <div className="about-stat"><span><GraduationCap size={15}/> EDUCATION</span><strong>BCA Honours</strong><small>Aditya Degree College · 2024—2027</small></div>
              <div className="about-stat"><span><Code2 size={15}/> DEVELOPMENT FOCUS</span><strong>MERN Stack Developer</strong><small>Frontend · Backend · Database integration</small></div>
              <div className="about-stat"><span><MapPin size={15}/> BASED IN</span><strong>Visakhapatnam</strong><small>Andhra Pradesh, India</small></div>
              <div className="about-stat"><span><BriefcaseBusiness size={15}/> CAREER DIRECTION</span><strong>Internships & Entry-level roles</strong><small>Contributing to real-world software projects</small></div>
              <div className="about-strengths"><span>DEVELOPMENT APPROACH</span><div><b>01</b> Build through practical projects</div><div><b>02</b> Learn by solving problems</div><div><b>03</b> Improve through consistent practice</div></div>
            </aside>
          </div>
          <div className="about-stack-panel reveal">
            <div className="about-stack-heading"><div><span>THE TECHNOLOGY ECOSYSTEM</span><h3>My complete <em>toolkit.</em></h3></div><p>Technologies and tools I've studied or used across my projects.</p></div>
            <div className="about-logo-grid">{skills.map((skill,i)=><div className="about-logo-card" key={skill.name} style={{"--logo-index":i}}><div className="about-logo-image"><TechLogo name={skill.name}/></div><span>{skill.name}</span><small>{skill.group}</small></div>)}</div>
          </div>
        </section>

        <section className="section-wrap content-section projects-section" id="projects">
          <SectionTitle index="02" eyebrow="SELECTED PROJECTS" title={<>Ideas made<br/><em>interactive.</em></>} note="A selection of applications and collaborative work. Explore the live builds and source code."/>
          <div className="projects-grid">{projects.map(project => <article className={project.featured ? "project-card project-featured reveal" : "project-card reveal"} key={project.n}>
            <div className={"project-visual " + project.art}><div className="visual-top"><span>PROJECT / {project.n}</span><span>{project.category}</span></div>
              {project.art === "pharma" && <div className="pharma-visual"><div className="pharma-symbol">✚</div><strong>PHARMA<span>VEXA</span></strong><small>SMART PHARMACY WORKSPACE</small><div className="pharma-orbit"/></div>}
              {project.art === "sky" && <div className="weather-visual"><span>VISAKHAPATNAM</span><div className="weather-sun">☼</div><strong>28°</strong><small>PARTLY CLOUDY</small><div className="weather-foot"><i/><i/><i/><i/></div></div>}
              {project.art === "wallet" && <div className="wallet-visual"><div className="wallet-card-art"><span>DIGIWALLET</span><b>◈</b><small>YOUR DIGITAL WALLET</small><strong>•••• &nbsp;•••• &nbsp;••••</strong></div><div className="wallet-disc"/></div>}
              <span className="visual-corner">↗</span>
            </div>
            <div className="project-info"><div className="project-heading"><span>{project.n} / CASE STUDY</span><h3>{project.name}</h3></div><p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.live ? <a href={project.live} target="_blank" rel="noreferrer">LIVE PREVIEW <ExternalLink size={14}/></a> : <span className="no-demo">NO LIVE DEMO</span>}<a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE <Github size={14}/></a></div></div>
          </article>)}</div>
        </section>

        <section className="section-wrap content-section stack-section" id="stack">
          <SectionTitle index="03" eyebrow="TECHNICAL TOOLKIT" title={<>The tools behind<br/><em>the builds.</em></>} note="Technologies and tools I have studied or used across my projects. Skill levels are described honestly."/>
          <div className="stack-toolbar reveal">{groups.map(group => <button key={group} onClick={() => setFilter(group)} className={filter === group ? "filter-active" : ""}>{group}</button>)}</div>
          <div className="stack-grid">{shownSkills.map((skill, i) => <div className="stack-item reveal" key={skill.name}><span className="stack-number">{String(i + 1).padStart(2, "0")}</span><div className="skill-logo-wrap"><TechLogo name={skill.name} className="skill-logo" /><div><strong>{skill.name}</strong><small>{skill.group} · {skill.level}</small></div></div><ArrowUpRight size={15}/></div>)}</div>
          <div className="stack-note"><Zap size={16}/> I’m continuously strengthening these skills through practice, projects and learning.</div>
        </section>

        <section className="section-wrap content-section journey-section" id="journey">
          <SectionTitle index="04" eyebrow="EXPERIENCE & EDUCATION" title={<>Every step<br/><em>counts.</em></>} note="Training, industry exposure and education that have shaped my learning journey."/>
          <div className="journey-columns">
            <div className="journey-column reveal"><div className="column-label"><BriefcaseBusiness size={17}/> INTERNSHIPS</div>
              <article className="journey-item"><span className="journey-date">MAY 2026 — JUN 2026</span><h3>MERN Stack Developer Intern / Trainee</h3><b>Adhoc Network Tech Company · Visakhapatnam</b><p>Built a responsive personal portfolio with dynamic project sections and a contact form; integrated REST APIs and connected frontend components to backend services. Completed structured MERN training using Git, GitHub, Vercel and Render.</p></article>
              <article className="journey-item"><span className="journey-date">JAN 2023 — JUL 2023</span><h3>Industrial Trainee</h3><b>Visakhapatnam Port Authority · Visakhapatnam</b><p>Completed industrial training covering port infrastructure and mechanical and electrical engineering operations.</p></article>
            </div>
            <div className="journey-column reveal"><div className="column-label"><GraduationCap size={17}/> EDUCATION</div>
              <article className="journey-item"><span className="journey-date">2024 — 2027 (EXPECTED)</span><h3>Bachelor of Computer Applications (BCA Honours)</h3><b>Aditya Degree College, Visakhapatnam</b><p>80%</p></article>
              <article className="journey-item"><span className="journey-date">2023 — 2024</span><h3>Intermediate (XII)</h3><b>Andhra Pradesh Open School Society</b><p>65%</p></article>
              <article className="journey-item"><span className="journey-date">2020 — 2023</span><h3>Diploma in Mechanical Engineering</h3><b>Sivani Engineering College (Polytechnic)</b><p>Not completed.</p></article>
              <article className="journey-item"><span className="journey-date">2016 — 2020</span><h3>SSC</h3><b>Ravindra Bharathi School</b><p>94%</p></article>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section credentials-section" id="credentials">
          <SectionTitle index="05" eyebrow="BEYOND THE CODE" title={<>Learning, competing<br/><em>and growing.</em></>} note="Certifications, hackathon participation and academic achievements."/>
          <div className="credential-layout">
            <div className="credential-panel credential-gallery-panel reveal"><div className="panel-heading"><Award size={18}/><h3>Certifications</h3><span>09 CREDENTIALS</span></div><p className="credential-intro">A growing record of technical learning, programming fundamentals and professional development.</p><div className="credential-grid">{certifications.map((c,i) => <article className="credential-card" key={c.title}><div className="credential-card-top"><IssuerLogo issuer={c.issuer} mark={c.mark} /><span className="credential-index">CREDENTIAL / {String(i+1).padStart(2,"0")}</span></div><div className="credential-card-body"><span className="credential-category">{c.category}</span><h4>{c.title}</h4><p>{c.issuer}</p></div><div className="credential-card-foot"><span>COMPLETED LEARNING</span><Award size={16}/></div></article>)}</div><p className="credential-footnote">Credential titles and issuing organizations are listed as provided. Verification links can be added when certificate URLs are available.</p></div>
            <div className="credential-right"><div className="credential-panel reveal"><div className="panel-heading"><Sparkles size={18}/><h3>Hackathons</h3></div>{hackathons.map((h,i)=><article className="hack-item" key={h.title}><span>{h.date}</span><h4>{h.title}</h4><b>{h.org}</b><p>{h.note}</p></article>)}</div><div className="achievement-panel reveal"><span>ACHIEVEMENTS</span><div><strong>1st</strong><p>Winner, Aditya Degree College Quiz (2025)</p></div><div><strong>1st</strong><p>First Place, Aditya Degree College Quiz — National Librarians Week (2024)</p></div></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="contact-inner section-wrap reveal"><span className="eyebrow">06 / CONTACT</span><h2>Have a good<br/><em>idea? Let's talk.</em></h2><p>I'm open to connecting about internships, entry-level opportunities and collaborative projects.</p><a className="contact-email" href="mailto:Jarajapugowtham0851@gmail.com">Jarajapugowtham0851@gmail.com <ArrowUpRight size={18}/></a><div className="contact-details"><a href="tel:+916305243360"><Phone size={15}/> +91 6305243360</a><span><MapPin size={15}/> Visakhapatnam, Andhra Pradesh</span><a href="https://www.linkedin.com/in/jarajapu-gowtham-b304112ab" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a><a href="https://github.com/jarajapugowtham" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a></div></div></section>
      </main>
      <footer className="footer"><button className="wordmark" onClick={() => goTo("home")}><span className="mark">JG<span>.</span></span><span className="wordmark-name">GOWTHAM JARAJAPU<small>BUILT WITH CURIOSITY</small></span></button><span>© 2026 JARAJAPU GOWTHAM. ALL RIGHTS RESERVED.</span><button className="back-top" onClick={() => goTo("home")}>BACK TO TOP ↑</button></footer>
    </div>
  );
}

export default App;
