import { useState, useMemo, useEffect } from "react";

const ME = {
  name: "Rahab Mwanza",
  title: "Full Stack Developer",
  email: "mwanza.rahab@cs.unza.zm",
  github: "https://github.com/mwanzarahab-wq",
  linkedin: "https://www.linkedin.com/in/rahab-juvenalis-mwanza-543311261",
  cv: "/Rahab_Mwanza_CV.pdf",
};

const SKILLS = [["Frontend", 9], ["Backend", 6], ["DevOps", 5], ["Mobile", 3], ["UI/UX", 8]];

const PROJECTS = [
  { slug: "resolve-ai", title: "ResolveAI", kind: "AI", badge: "ZRA–Zamtel Innovation Challenge 2026 Finalist Prize Winner", link: null, linkNote: "Demo not public",
    desc: "A WhatsApp assistant that answers questions from an organisation’s own records in plain words.",
    tags: ["AI", "WhatsApp"],
    detail: {
      shots: [],
      sections: [
        { h: "The idea", text: "ResolveAI lets people ask questions on WhatsApp and get plain-language answers drawn from an organisation’s own records. We demonstrated it on simulated ZRA tax records." },
        { h: "Recognition", text: "My team, representing the University of Zambia, won the ZRA–Zamtel Innovation Challenge 2026." },
      ],
    } },
  { slug: "mitengo", title: "Mitengo", kind: "PWA", badge: "Girls in STEM Innovation Award", link: "https://m-tengo.vercel.app/",
    desc: "A price-checking PWA with basket, watchlist, wholesale and margin tools, receipts and price scouts.",
    tags: ["PWA", "Supabase", "JavaScript", "Vercel"],
    detail: {
      stack: "JavaScript, Supabase, PWA, Vercel",
      shots: [
        { src: "/screenshots/mitengo/best-buys.jpg", alt: "Mitengo best buys list with prices by store", caption: "Best buys" },
        { src: "/screenshots/mitengo/account.jpg", alt: "Mitengo account creation screen", caption: "Account" },
      ],
      sections: [
        { h: "The idea", text: "Mitengo helps people check and compare prices before they buy, so shoppers and small traders can make confident decisions. It won an award at the Girls in STEM innovation event." },
        { h: "What it does", items: ["Checks prices and builds a shopping basket.", "Keeps a watchlist of items you want to follow.", "Wholesale and margin tools for people who resell.", "Saves receipts.", "Price scouts for reporting what things cost."] },
        { h: "How it’s built", text: "An installable web app (PWA) written in JavaScript, with Supabase for data and Vercel for hosting." },
      ],
    } },
  { slug: "cbt-pal", title: "CBT Pal", kind: "HEALTH", link: "https://lebk.vercel.app/",
    desc: "A CBT companion for students: symptom check-in, thought-record journal, daily planner and learning articles.",
    tags: ["React", "Vercel", "PWA"],
    detail: {
      stack: "React, Vercel",
      shots: [
        { src: "/screenshots/cbt-pal/home.jpg", alt: "CBT Pal home screen with daily check-in options", caption: "Home" },
        { src: "/screenshots/cbt-pal/navigator.jpg", alt: "CBT Pal AI Navigator chat", caption: "AI Navigator" },
        { src: "/screenshots/cbt-pal/planner.jpg", alt: "CBT Pal wellness planner", caption: "Wellness planner" },
        { src: "/screenshots/cbt-pal/learn.jpg", alt: "CBT Pal Learn section with psychoeducation articles", caption: "Learn" },
      ],
      sections: [
        { h: "The idea", text: "CBT Pal is a companion for people doing cognitive behavioural therapy. It gives them one calm place to check in with how they feel, practise the exercises and learn the method between sessions." },
        { h: "What it does", items: ["Anxiety symptom check-in.", "AI Navigator chat for guidance.", "Thought-record journal.", "Wellness planner for the day.", "A Learn section with psychoeducation articles.", "Support and helpline contacts."] },
        { h: "How it’s built", text: "A React app with no build step, deployed on Vercel." },
      ],
    } },
  { slug: "neuroshift", title: "NeuroShift", kind: "MOBILE", link: "https://joyful-otter-fea0e6.netlify.app/",
    desc: "A habit-change app built on neuroscience. It interrupts the habit loop and counts “votes” for the person you’re becoming instead of streaks.",
    tags: ["React Native", "Expo", "TypeScript", "Netlify", "PostgreSQL", "PWA"],
    detail: {
      role: "Designer and full-stack developer",
      stack: "React Native, Expo, TypeScript, React Navigation, Netlify Functions, Postgres (Neon), JWT, PWA",
      shots: [
        { src: "/screenshots/neuroshift/landing.jpg", alt: "NeuroShift welcome screen: every check-in is a vote for who you are becoming", caption: "Welcome" },
        { src: "/screenshots/neuroshift/create-account.jpg", alt: "NeuroShift create account screen", caption: "Create account" },
        { src: "/screenshots/neuroshift/dashboard.jpg", alt: "NeuroShift home with the weekly consistency score chart", caption: "Consistency score" },
        { src: "/screenshots/neuroshift/brain-lab.jpg", alt: "NeuroShift Brain Rewiring Lab with five lessons", caption: "Brain Rewiring Lab" },
      ],
      sections: [
        { h: "The idea", text: "Most habit trackers reward streaks, and one missed day wipes out your progress, which often makes people quit. NeuroShift is built around ideas from Atomic Habits, The Power of Habit and Rewire Your Brain. Each check-in counts as a vote for the identity you’re building, so a bad day doesn’t erase the others. It helps people break habits such as procrastination and compulsive scrolling by interrupting the habit loop. The app starts with two habit areas: avoiding discomfort and instant gratification." },
        { h: "What it does", items: ["Walks you through the habit loop (cue, craving, response, reward) and a two-minute replacement action for each habit.", "Tracks check-ins on a weekly “consistency score” chart and a vote tally per habit.", "Includes a private cue log for recording the emotions and places that trigger urges.", "Teaches the method through the five-lesson Brain Rewiring Lab and a daily brain fact."] },
        { h: "What I built", items: ["Interface: I designed the UI myself and built it for any screen size, from small phones to desktop, with attention to accessibility.", "Installable web app: it works as a PWA with a manifest, a service worker and an offline page.", "Backend: a REST API on Netlify Functions with Postgres. Passwords are hashed with bcrypt, sessions use JWT, and cue-log entries are encrypted with AES-256-GCM, so the app’s most personal data is protected.", "Privacy: I wrote a privacy policy, and the API has data-export and account-deletion endpoints.", "Demo mode: a build mode that runs the whole app on sample data, so the product can be shown without any setup."] },
        { h: "What I learned", text: "Making the app responsive and installable on every device, and working out how to store sensitive personal data responsibly, were the two parts that taught me the most." },
      ],
    } },
  { slug: "great-finds", title: "Great Finds", kind: "PWA", link: "https://clever-lokum-7e1115.netlify.app/",
    desc: "A Zambian thrift marketplace and shoppable style feed. Bid in live auctions from local partner stores, or start from an outfit and go straight to the item.",
    tags: ["React", "Vite", "Supabase", "Zustand", "PWA", "Netlify"],
    detail: {
      stack: "React, Vite, Supabase (Postgres, Auth, Realtime), Zustand, React Router, PWA",
      shots: [
        { src: "/screenshots/great-finds/landing.jpg", alt: "Great Finds welcome screen with the marketplace and style feed", caption: "Welcome" },
        { src: "/screenshots/great-finds/marketplace.jpg", alt: "Great Finds thrift marketplace with live auction listings", caption: "Marketplace" },
      ],
      sections: [
        { h: "The idea", text: "Great Finds is a two-in-one shopping app for the Zambian secondhand fashion market. It combines auction-style buying with social discovery, and it is built as a PWA for low-bandwidth mobile users." },
        { h: "What it does", items: ["Thrift Marketplace: browse thrifted pieces from local partner stores. Every listing is a live auction, so you decide what you are willing to pay.", "Style Feed: a shoppable, Instagram-style feed of curated outfit posts. Each post links to the item, so you can go from a look you like to the piece itself.", "Installs like an app from the browser, with no app store step."] },
        { h: "How a bid works", items: ["Pick a listing and see the current price and whether the auction is still live.", "Place a higher bid. A bid at or below the current price is turned down before it is sent.", "Wait for confirmation. You only see a success message after the server accepts your bid."] },
        { h: "Design decisions", items: ["Real-time bidding: live bid updates flow through a single shared Zustand store per item, not a subscription per component, which keeps the app fast when many people bid at once.", "Non-optimistic bids: the app waits for the server to confirm a bid before showing success, so a bid price never rolls back.", "Offline-aware: a visible offline banner turns bidding off when the connection drops, instead of queuing actions against a stale price.", "Resilient by design: error boundaries wrap each section so one broken component cannot crash the app, and every data page handles loading, error and empty states.", "Cache-safe service worker: Supabase API, auth and realtime traffic is never cached, so bid prices and sign-in state are never stale."] },
        { h: "Demo mode", text: "The live demo runs on sample listings, and bids stay on your device." },
      ],
    } },
  { slug: "nyumba-yanga", title: "Nyumba Yanga", kind: "PROPTECH", link: null, status: "In progress",
    desc: "A rental PWA for Zambia with listings, landmark search, messaging and an offline mode. In progress.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    detail: {
      stack: "Next.js, Prisma, PostgreSQL, Tailwind, PWA",
      shots: [],
      sections: [
        { h: "The idea", text: "Nyumba Yanga is a rental and lodging app for the whole of Zambia. I studied the complaints people leave in reviews of an existing rental app and planned the product around fixing those problems." },
        { h: "What it does", items: ["Property listings.", "Landmark search, so people can look for places near somewhere they know.", "Messaging.", "An offline mode for weak connections."] },
        { h: "How it’s built", text: "A Next.js app with route handlers instead of a separate server, Prisma on PostgreSQL, and a full planning blueprint covering architecture, database schema, API and security, plus a quality-assurance plan." },
      ],
    } },
  { slug: "funn", title: "Funn", kind: "PWA", link: "https://classy-puppy-8a08d8.netlify.app/", status: "In progress",
    desc: "A places guide for Zambia with stays, restaurants, cafes and family days out, plus ratings, reviews, menus and sign-in. In progress.",
    tags: ["TanStack Start", "React", "PWA", "Netlify", "PostgreSQL", "Tailwind"],
    detail: {
      stack: "TanStack Start, React, Tailwind, Drizzle, Netlify DB (Postgres), Netlify Identity, PWA",
      shots: [
        { src: "/screenshots/funn/home.jpg", alt: "Funn home screen with search and place categories", caption: "Discover" },
        { src: "/screenshots/funn/login.jpg", alt: "Funn sign-in screen", caption: "Sign in" },
      ],
      sections: [
        { h: "The idea", text: "Funn is a mobile-first guide to places worth visiting in Zambia, from safari lodges to a quiet cafe in the city, with real photos and ratings from people who went." },
        { h: "What it does", items: ["Browse by type: stays, restaurants, cafes, parks, cool spots, culture and family fun.", "Search places by name or area.", "Place pages with photos, address, price or entry fee, menus and reviews.", "Star ratings and written reviews.", "An add-a-spot form so people can contribute places.", "Sign in and create an account with Netlify Identity."] },
        { h: "What I built", items: ["A rounded, app-style interface with a floating navigation bar, a welcome page, a login page and a privacy policy.", "An installable PWA with a manifest, service worker and offline page.", "A database of real Zambian places with photos, added through SQL migrations.", "Hosting and the database on Netlify."] },
      ],
    } },
  { slug: "todo-app", title: "To-Do Web App", kind: "WEB", link: "https://vermillion-pegasus-7b7462.netlify.app/",
    desc: "A schedule-planning to-do app with inline editing, timestamps, local storage and four widget styles.",
    tags: ["JavaScript", "HTML/CSS"],
    detail: {
      stack: "JavaScript, HTML, CSS",
      shots: [
        { src: "/screenshots/todo-app/sticky-note.jpg", alt: "To-do app in the sticky-note style", caption: "Sticky-note style" },
        { src: "/screenshots/todo-app/clean.jpg", alt: "To-do app in the clean style", caption: "Clean style" },
        { src: "/screenshots/todo-app/tasks.jpg", alt: "To-do app with pending and completed tasks", caption: "Pending and completed tasks" },
      ],
      sections: [
        { h: "The idea", text: "A simple planner for organising a day’s tasks, built during my Oasis Infobyte internship in plain JavaScript." },
        { h: "What it does", items: ["Add tasks and edit them inline.", "Timestamps on every task.", "Saves your list in the browser with local storage.", "Four widget styles to choose from."] },
      ],
    } },
];

const TIMELINE = [
  { when: "Nov 2026 - Jan 2027", role: "Full Stack Developer Intern @ Gladtidings Software Limited", text: "Building and shipping full stack web features end to end." },
  { when: "Nov 2026", role: "Full Stack Development Intern @ SaiKet Systems", text: "Completing full stack tasks, documented on GitHub with demo videos." },
  { when: "Oct 2026", role: "Web Development Intern @ Oasis Infobyte", text: "Built responsive apps in vanilla JavaScript, including a to-do app and a login authentication system." },
  { when: "Jan 2023 - Present", role: "Sales & Data Entry Secretary @ Mud Boutique Warehouse", text: "Serving customers and maintaining SQL and Excel inventory databases, with reports that support management decisions." },
  { when: "2023 - 2027", role: "BSc Software Engineering @ University of Zambia", text: "Studying software engineering while shipping real projects." },
  { when: "Aug - Oct 2022", role: "Enumerator @ Zambia 2022 Census of Population and Housing", text: "Collected and validated census data on tablets, meeting daily submission targets." },
];

const SERVICES = [
  ["</>", "Custom Web Apps", "End-to-end web applications with clean UI, secure auth and a solid database behind them."],
  ["PWA", "Progressive Web Apps", "Installable, offline-friendly apps that work well on slow networks and low-end phones."],
  ["UX", "UI Design to Code", "Turning a design reference into a pixel-careful, responsive interface."],
];

const TECH = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Supabase", "Tailwind", "Prisma", "NestJS", "React Native"];

function Radar() {
  const cx = 150, cy = 150, R = 100, n = SKILLS.length;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * (R * v) / 10, cy + Math.sin(a) * (R * v) / 10];
  };
  const ring = (v) => SKILLS.map((_, i) => pt(i, v).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 300" className="radar" role="img" aria-label="Proficiency radar chart">
      {[2, 4, 6, 8, 10].map((v) => <polygon key={v} points={ring(v)} className="ring" />)}
      {SKILLS.map((_, i) => { const [x, y] = pt(i, 10); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} className="ring" />; })}
      <polygon points={SKILLS.map(([, v], i) => pt(i, v).join(",")).join(" ")} className="area" />
      {SKILLS.map(([l, v], i) => { const [x, y] = pt(i, v); return <circle key={l} cx={x} cy={y} r="4" className="dot" />; })}
      {SKILLS.map(([l], i) => { const [x, y] = pt(i, 11.9); return <text key={l} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="rlabel">{l.toUpperCase()}</text>; })}
    </svg>
  );
}

function Bubbles({ filter, setFilter }) {
  const counts = useMemo(() => {
    const c = {};
    PROJECTS.forEach((p) => p.tags.forEach((t) => (c[t] = (c[t] || 0) + 1)));
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, []);
  return (
    <div className="bubbles">
      {counts.map(([t, c], i) => (
        <button key={t} onClick={() => setFilter(filter === t ? null : t)}
          className={"bubble" + (filter === t ? " on" : "")}
          style={{ width: 64 + c * 14, height: 64 + c * 14, "--h": (i * 47) % 360 }}>{t}</button>
      ))}
    </div>
  );
}

function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ b: true, t: "Hi! I'm Rahab's assistant. Ask me about her projects, skills, experience or how to contact her." }]);
  const [v, setV] = useState("");
  const answer = (q) => {
    const s = q.toLowerCase();
    if (/project|work|built|app/.test(s)) return "Rahab has built ResolveAI with her team (ZRA–Zamtel Innovation Challenge 2026 Winner), Mitengo (Girls in STEM Innovation Award), CBT Pal, NeuroShift, Nyumba Yanga, Funn, Great Finds and a To-Do web app. See Selected Work.";
    if (/skill|stack|tech|react/.test(s)) return "Strongest in frontend (React, Next.js) and UI, with backend work in Node.js, NestJS, Supabase and PostgreSQL.";
    if (/resume|cv|download/.test(s)) return "You can download Rahab's resume with the Download Resume button at the top of the page.";
    if (/contact|email|hire|call|reach/.test(s)) return "Email " + ME.email + " or message her on LinkedIn.";
    if (/intern|experience|educat|study|unza|school/.test(s)) return "Rahab studies Software Engineering at UNZA (2023-2027) and has interned at Oasis Infobyte, SaiKet Systems and Gladtidings Software Limited.";
    return "I can tell you about Rahab's projects, skills, experience or contact details. What would you like to know?";
  };
  const send = (e) => {
    e.preventDefault();
    if (!v.trim()) return;
    setMsgs((m) => [...m, { t: v }, { b: true, t: answer(v) }]);
    setV("");
  };
  return (
    <>
      {open && (
        <div className="chat" role="dialog" aria-label="Chat assistant">
          <div className="chat-h"><b>Rahab Assistant</b><button onClick={() => setOpen(false)} aria-label="Close chat">✕</button></div>
          <div className="chat-b">{msgs.map((m, i) => <p key={i} className={m.b ? "bot" : "me"}>{m.t}</p>)}</div>
          <form onSubmit={send}><input value={v} onChange={(e) => setV(e.target.value)} placeholder="Type a message..." aria-label="Message" /><button>➤</button></form>
        </div>
      )}
      <button className="fab" onClick={() => setOpen(!open)} aria-label="Open chat">💬<i /></button>
    </>
  );
}

function ProjectPage({ p }) {
  const d = p.detail || { sections: [], shots: [] };
  const next = PROJECTS[(PROJECTS.findIndex((x) => x.slug === p.slug) + 1) % PROJECTS.length];
  const facts = [["Role", d.role], ["Stack", d.stack], ["Status", p.status]].filter(([, v]) => v);
  return (
    <main className="wrap proj" id="top">
      <a className="back mono" href="#work">← Back to all work</a>
      <div><span className="kind mono">{p.kind}</span>{p.badge && <span className="award">🏆 {p.badge}</span>}</div>
      <h1>{p.title}</h1>
      <p className="lead">{p.desc}</p>
      {facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl>}
      <div className="btns left">
        {p.link ? <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">Live demo ↗</a> : <small className="muted">{p.linkNote || "Link coming soon"}</small>}
        {p.github && <a className="btn ghost" href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
      </div>
      <h2>Screenshots</h2>
      {d.shots && d.shots.length > 0 ? (
        <div className="shots">{d.shots.map((s) => (
          <figure key={s.src}><a href={s.src} target="_blank" rel="noopener noreferrer"><img src={s.src} alt={s.alt || p.title + " screenshot"} loading="lazy" /></a>{s.caption && <figcaption>{s.caption}</figcaption>}</figure>
        ))}</div>
      ) : <div className="shot-empty">Screenshots coming soon</div>}
      {d.sections.map((sec) => (
        <section key={sec.h}>
          <h2>{sec.h}</h2>
          {sec.text && <p>{sec.text}</p>}
          {sec.items && <ul>{sec.items.map((it) => <li key={it}>{it}</li>)}</ul>}
        </section>
      ))}
      <a className="next" href={"#/work/" + next.slug}>Next project: {next.title} →</a>
    </main>
  );
}

function useRoute() {
  const read = () => (window.location.hash.match(/^#\/work\/([\w-]+)/) || [])[1] || null;
  const [slug, setSlug] = useState(read);
  useEffect(() => {
    const on = () => setSlug(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return slug;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState(null);
  const slug = useRoute();
  const project = PROJECTS.find((x) => x.slug === slug) || null;
  useEffect(() => {
    document.title = project ? project.title + " | Rahab Mwanza" : "Rahab Mwanza | Full Stack Developer";
    const id = window.location.hash.slice(1);
    if (project || !id || id.startsWith("/")) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [project]);
  const shown = PROJECTS.filter((p) => !filter || p.tags.includes(filter));
  const go = () => setMenu(false);
  return (
    <>
      <header className="nav">
        <a className="logo" href="#top"><span>&gt;_</span> RAHAB</a>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>☰</button>
        <nav className={menu ? "links open" : "links"}>
          {[["work", "Work"], ["timeline", "Timeline"], ["services", "Services"], ["contact", "Contact"]].map(([id, l]) => <a key={id} href={"#" + id} onClick={go}>{l}</a>)}
        </nav>
      </header>

      {project ? <ProjectPage p={project} /> : (
      <main id="top">
        <section className="hero">
          <div className="avatar"><div className="orbit"><i /></div><img src="/profile.jpg" alt="Rahab Mwanza" onError={(e) => (e.currentTarget.style.display = "none")} /></div>
          <p className="pill"><b /> Open to employment and projects</p>
          <h1>{ME.name}<span>{ME.title}</span></h1>
          <p className="sub">I build fast, accessible web apps and PWAs for real problems in Zambia, from price transparency to student wellbeing.</p>
          <div className="btns"><a className="btn" href="#work">View Selected Work ↓</a><a className="btn ghost" href={ME.cv} download>Download Resume</a></div>
        </section>

        <section className="marq" aria-label="Technologies">
          <p className="mono">POWERING NEXT-GEN APPS WITH</p>
          <div className="track">{[...TECH, ...TECH].map((t, i) => <span key={i}><em>{t[0]}</em>{t}</span>)}</div>
        </section>

        <section className="stats wrap">
          {[["3", "Internships"], ["8", "Projects built"], ["2", "Innovation awards"]].map(([n, l]) => <div key={l} className="card"><h3>{n}</h3><p>{l}</p></div>)}
        </section>

        <section className="wrap grid2">
          <div className="card">
            <div className="row"><h2>◎ Proficiency Radar</h2><span className="tag mono">LIVE DATA</span></div>
            <Radar />
          </div>
          <div className="card">
            <div className="row"><div><h2>Tech Frequency</h2><p className="muted">Usage across my projects. Tap one to filter.</p></div>
              <button className="link" onClick={() => setFilter(null)}>Reset Filter</button></div>
            <Bubbles filter={filter} setFilter={setFilter} />
          </div>
        </section>

        <section id="work" className="wrap">
          <h2 className="big">Selected Work</h2>
          <p className="muted">Projects I’ve designed and built, solo or with a team{filter ? " (filtered by " + filter + ")" : ""}.</p>
          <div className="works">
            {shown.map((p, i) => (
              <article key={p.title} className={"work" + (i === 0 ? " feat" : "")} style={{ "--h": 150 + ((i * 12) % 40) }}>
                <span className="kind mono">{p.kind}</span>
                {p.badge && <span className="award">🏆 {p.badge}</span>}
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tags">{p.tags.map((t) => <span key={t} className="tag mono">{t}</span>)}</div>
                <div className="cardlinks"><a href={"#/work/" + p.slug}>Details →</a>{p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer">View Project ↗</a> : <small>{p.linkNote || "Link coming soon"}</small>}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="timeline" className="wrap">
          <h2 className="big">Impact Timeline</h2>
          <ol className="tl">{TIMELINE.map((t, i) => (
            <li key={t.role} className={i === 0 ? "now" : ""}><span className="tag mono">{t.when}</span><h3>{t.role}</h3><p>{t.text}</p></li>
          ))}</ol>
        </section>

        <section id="services" className="wrap">
          <h2 className="big">Built for real problems. <em>Business logic.</em></h2>
          <div className="svc">{SERVICES.map(([i, h, p]) => <div key={h} className="card"><b className="ico mono">{i}</b><h3>{h}</h3><p>{p}</p></div>)}</div>
        </section>

        <section className="wrap">
          <div className="code">
            <div className="bar"><i /><i /><i /><span className="tag mono">rahab.ts</span></div>
            <pre>{`const rahab = {
  role: "Full Stack Developer",
  studying: "BSc Software Engineering, UNZA",
  stack: ["React", "Next.js", "Node", "Supabase"],
  awards: ["Girls in STEM Innovation Award", "ZRA–Zamtel Innovation Challenge Winner"],
  available: true,
};`}</pre>
          </div>
        </section>

        <section id="contact" className="wrap">
          <div className="card cta">
            <div className="rocket">🚀</div>
            <h2>Have a project in mind?</h2>
            <p className="muted">I'm open to employment, collaborations and freelance work. Let's build something useful together.</p>
            <a className="btn" href={"mailto:" + ME.email}>Say Hello</a>
            <div className="social"><a href={ME.cv} download>Resume</a><a href={ME.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={ME.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={"mailto:" + ME.email}>Email</a></div>
          </div>
        </section>
      </main>
      )}
      <footer>© 2026 {ME.name}. Built with React and Vite.</footer>
      <Chat />
    </>
  );
}
