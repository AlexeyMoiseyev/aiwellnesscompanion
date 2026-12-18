import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowRight, BarChart3, BookOpen, Check, ChevronRight,
  Heart, Home, Leaf, Menu, MessageCircle, Send, ShieldCheck,
  Sparkles, UserRound, X, Wind
} from "lucide-react";
import "./style.css";

const programs = [
  { id: "stress", icon: "🌤️", title: "Less stress, more balance", duration: "7 days · 10–15 min/day", desc: "Notice stress signals, reset your attention and build a calmer daily rhythm.", progress: 42, status: "IN PROGRESS" },
  { id: "relationships", icon: "💛", title: "Stronger relationships", duration: "7 days · 10 min/day", desc: "Explore communication, boundaries, listening and the relationships that matter to you.", progress: 0, status: "7-DAY JOURNEY" },
  { id: "direction", icon: "🧭", title: "Find your direction", duration: "14 days · 15 min/day", desc: "Clarify values, identify priorities and turn uncertainty into manageable next steps.", progress: 0, status: "14-DAY JOURNEY" },
  { id: "confidence", icon: "🌱", title: "Confidence & self-growth", duration: "30 days · 10 min/day", desc: "Practice self-compassion, build confidence and create habits aligned with your goals.", progress: 0, status: "30-DAY JOURNEY" }
];

const prompts = [
  "I've been feeling stressed lately",
  "I feel lonely and disconnected",
  "I need motivation to move forward",
  "Help me make a difficult decision"
];

function getReply(message) {
  const q = message.toLowerCase();
  if (/stress|overwhelm|pressure/.test(q)) return "That sounds like a lot to carry. Let's slow it down for a moment. 🌿\n\nIf you had to name just one thing creating the most pressure right now, what would it be?\n\nWe can then separate what you can influence today from what can wait.";
  if (/lonely|alone|disconnected/.test(q)) return "Feeling disconnected can be painful, even when people are around. Thank you for saying it out loud.\n\nDo you feel that you don't have enough people around, or that the people around you don't quite understand what you're going through?";
  if (/motivat|procrastinat/.test(q)) return "Motivation can be hard to find when everything feels like a big task. Instead of trying to change everything, let's find a first step small enough to do in five minutes.\n\nWhat's one thing you'd like to make progress on?";
  if (/decision|choose|difficult/.test(q)) return "Big decisions can feel overwhelming when every option has a cost. Let's make the picture clearer.\n\nWhat are the options you're considering? We can explore what matters most to you, what you know, and what remains uncertain.";
  if (/sleep|tired/.test(q)) return "It can be frustrating when rest doesn't come easily. Is it difficult to fall asleep, stay asleep, or do you wake up feeling unrested?\n\nI can help you reflect on routines and coping strategies, but persistent sleep difficulties are worth discussing with a healthcare professional.";
  return "Thank you for sharing that with me. It sounds like this matters to you. What feels like the most important part of it right now? We can take it one step at a time.";
}

function App() {
  const [page, setPage] = useState("today");
  const [mood, setMood] = useState("");
  const [savedMood, setSavedMood] = useState("");
  const [count, setCount] = useState(4);
  const [messages, setMessages] = useState([{ role: "bot", text: "Hi Alex. I'm glad you're here. 🌿\n\nWhat's on your mind today? We can talk something through, explore how you're feeling, or work on a small goal together." }]);
  const [input, setInput] = useState("");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [started, setStarted] = useState(["stress"]);
  const [mobileMenu, setMobileMenu] = useState(false);

  const notify = (text) => {
    setToast(text);
    window.clearTimeout(window.__wellnestToast);
    window.__wellnestToast = window.setTimeout(() => setToast(""), 2400);
  };

  const navigate = (next) => {
    setPage(next);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const send = (text = input) => {
    const value = text.trim();
    if (!value) return;
    setMessages((old) => [...old, { role: "user", text: value }, { role: "bot", text: getReply(value) }]);
    setInput("");
  };

  const openHuman = () => setModal({
    title: "Human support",
    body: "Sometimes a conversation with a qualified person is the right next step. This prototype illustrates a pathway to human support; no real professionals are connected yet.",
    details: ["Verified psychologists and counsellors", "Clear credentials and session pricing", "Private booking and follow-up", "Escalation when additional support is needed"]
  });

  const startProgram = (p) => {
    setStarted((old) => old.includes(p.id) ? old : [...old, p.id]);
    setModal({
      title: p.title,
      body: "Your journey is ready. Here is a sample first exercise:",
      exercise: "Pause & reflect\nTake two minutes to write down what you hope will feel different after this journey. Keep it simple and honest."
    });
  };

  const navItems = [
    { id: "today", label: "Today", icon: Home },
    { id: "companion", label: "AI Companion", icon: MessageCircle },
    { id: "programs", label: "My programs", icon: BookOpen },
    { id: "progress", label: "My progress", icon: BarChart3 }
  ];
  const titles = { today: "Good evening, Alex", companion: "Your AI Companion", programs: "Your personal growth journeys", progress: "Your progress" };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon"><Sparkles size={20}/></span>wellnest</div>
        <div className="nav-label">YOUR SPACE</div>
        {navItems.map(({id,label,icon:Icon}) => <button key={id} className={`nav-item ${page===id?"active":""}`} onClick={()=>navigate(id)}><Icon size={18}/>{label}</button>)}
        <div className="nav-label support-label">SUPPORT</div>
        <button className="nav-item" onClick={openHuman}><Heart size={18}/>Human support</button>
        <div className="sidebar-note">A little space for yourself, every day.<br/><strong>Your wellbeing matters.</strong><small><ShieldCheck size={12}/> Private by design · You are in control</small></div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="heading">
            <div className="eyebrow">YOUR PERSONAL WELLNESS SPACE</div>
            <h1>{titles[page]}</h1>
            <p>{page==="today"?"A moment for yourself is always worth it.":"A space to reflect, learn and grow."}</p>
          </div>
          <div className="profile"><span>A</span><button className="menu-toggle" onClick={()=>setMobileMenu(!mobileMenu)}><Menu size={20}/></button></div>
        </header>

        {mobileMenu && <div className="mobile-menu">{navItems.map(({id,label,icon:Icon})=><button key={id} onClick={()=>navigate(id)}><Icon size={17}/>{label}</button>)}<button onClick={openHuman}><Heart size={17}/>Human support</button></div>}

        {page==="today" && <div className="content-grid">
          <div>
            <section className="hero card">
              <div className="eyebrow">A FRESH START, EVERY DAY</div>
              <h2>You don't have to figure everything out today.</h2>
              <p>Take a breath. Check in with yourself. We'll take the next small step together.</p>
              <button className="btn" onClick={()=>navigate("companion")}>Talk to your companion <ArrowRight size={15}/></button>
              <div className="hero-orb">✳</div>
            </section>
            <section className="card">
              <div className="section-row"><div><h3>How are you feeling today?</h3><p>There is no right or wrong answer.</p></div><span className={`pill ${savedMood?"":"neutral"}`}>{savedMood?"Saved today":"Not checked in"}</span></div>
              <div className="moods">{[["Very low","😔"],["A little down","😕"],["Okay","😐"],["Good","🙂"],["Great","😊"]].map(([label,emoji])=><button key={label} onClick={()=>setMood(label)} className={`mood ${mood===label?"selected":""}`}><span>{emoji}</span>{label==="Very low"?"Low":label==="A little down"?"Meh":label}</button>)}</div>
              <div className="section-row mood-footer"><p>{mood?`You selected: ${mood}. Save when you are ready.`:"A small check-in can help you notice patterns."}</p><button className="btn" onClick={()=>{if(!mood){notify("Choose how you feel first.");return;}setSavedMood(mood);setCount(count+1);notify("Your check-in has been saved in this demo.");}}>Save check-in</button></div>
            </section>
            <section className="card thought"><div className="section-row"><h3>A thought for today</h3><span className="muted">01 / DAILY NOTE</span></div><blockquote>“You can move forward without having all the answers.”</blockquote><p>Try focusing on one thing you can influence today.</p></section>
          </div>
          <div>
            <section className="card">
              <div className="section-row"><h3>Your daily rhythm</h3><span className="pill">Today</span></div>
              <DailyItem icon="🌿" title="Morning intention" desc="Set a gentle focus for the day" done/>
              <DailyItem icon="🫁" title="Mindful breathing" desc="2-minute reset" action="Start" onClick={()=>setModal({title:"A short breathing pause",body:"Try this gentle exercise if it feels comfortable. You can stop at any time.",exercise:"Breathe in slowly. Let your shoulders soften. Breathe out gently. Repeat a few times at your own pace. No need to force a particular breathing pattern."})}/>
              <DailyItem icon="✍️" title="Evening reflection" desc="Notice one good thing" action="Open" onClick={()=>navigate("companion")}/>
            </section>
            <section className="card">
              <h3>Continue your journey</h3><DailyItem icon="🌤️" title="Less stress, more balance" desc="Day 3 of 7 · 15 min/day"/>
              <div className="progress"><span style={{width:"42%"}}/></div><div className="section-row"><p>42% completed</p><button className="text-btn" onClick={()=>navigate("programs")}>Continue <ChevronRight size={14}/></button></div>
            </section>
            <section className="support-card"><strong>Need a human perspective?</strong><p>Explore support from a qualified professional when you need more than a conversation with AI.</p><button className="outline-btn" onClick={openHuman}>Explore support</button></section>
          </div>
        </div>}

        {page==="companion" && <div className="chat-layout">
          <section className="card chat-card">
            <div className="chat-head"><div className="bot-avatar"><Sparkles size={19}/></div><div><strong>Your AI Companion</strong><small>Here to listen, reflect and help you take a next step</small></div><span className="pill">Demo</span></div>
            <div className="messages">
              {messages.map((m,i)=><div key={i} className={`bubble ${m.role}`}>{m.text}</div>)}
              {messages.length===1 && <div className="quick-prompts">{prompts.map(p=><button key={p} onClick={()=>send(p)}>{p}</button>)}</div>}
            </div>
            <form className="chat-input" onSubmit={(e)=>{e.preventDefault();send();}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Share what's on your mind..." aria-label="Message your companion"/><button className="btn" aria-label="Send message"><Send size={16}/></button></form>
          </section>
          <aside>
            <section className="card"><h3>A little guidance</h3><p>You don't need to find perfect words. Start wherever you are.</p><div className="divider"/><p>You can use this space to:</p><div className="tags">{["Reflect","Manage stress","Build habits","Explore decisions","Feel more connected"].map(t=><span key={t}>{t}</span>)}</div></section>
            <section className="card"><h3>Your current journey</h3><div className="program-icon">🌤️</div><strong>Less stress, more balance</strong><p>A 7-day journey with short exercises and daily reflections.</p><button className="outline-btn full" onClick={()=>navigate("programs")}>View program</button></section>
            <section className="card safety"><h3>A note on support</h3><p>I'm an AI companion, not a therapist or emergency service. For a crisis or immediate danger, contact local emergency services or a qualified professional.</p></section>
          </aside>
        </div>}

        {page==="programs" && <>
          <section className="hero card programs-hero"><div className="eyebrow">SMALL STEPS. REAL-LIFE PRACTICE.</div><h2>Build a life that feels more like yours.</h2><p>Guided journeys combine reflection, practical exercises and daily habits. Go at your own pace.</p></section>
          <div className="section-row programs-title"><h3>Your programs</h3><span>Curated journeys</span></div>
          <div className="program-grid">{programs.map(p=><section className="card program-card" key={p.id}><div className="program-top"><div className="program-icon">{p.icon}</div><div><span className="pill">{started.includes(p.id)?"IN PROGRESS":p.status}</span><h3>{p.title}</h3><p>{p.duration}</p></div></div><p className="program-desc">{p.desc}</p>{p.progress>0&&<div className="progress"><span style={{width:`${p.progress}%`}}/></div>}<div className="section-row"><span>{started.includes(p.id)?(p.progress?`Day 3 of 7`:"Journey started"):"Not started"}</span><button className={started.includes(p.id)?"btn":"outline-btn"} onClick={()=>startProgram(p)}>{started.includes(p.id)?"Continue":"Explore"}</button></div></section>)}</div>
          <section className="card explore"><h3>Explore more themes</h3><div className="tags">{["Sleep & rest","Motivation","Financial stress","Parenting","Life transitions","Emotional resilience"].map(t=><span key={t}>{t}</span>)}</div><p>Illustrative program catalogue for product exploration.</p></section>
        </>}

        {page==="progress" && <>
          <section className="card chart-card"><div className="section-row"><div><h3>Your progress, at your pace</h3><p>A reflection of your check-ins, not a score of your worth.</p></div><span className="pill">Last 7 days</span></div><div className="chart">{[38,65,53,78,58,85,68].map((h,i)=><div className="chart-col" key={i}><span style={{height:`${h}%`}}/><small>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small></div>)}</div><p className="chart-caption">Illustrative activity pattern · Demo data</p></section>
          <div className="content-grid">
            <section className="card"><h3>Your consistency</h3><div className="metrics"><Metric label="Check-ins" value={count} note="This week"/><Metric label="Active days" value="5" note="This week"/><Metric label="Exercises" value="8" note="Completed"/><Metric label="Journey" value="42%" note="Stress & balance"/></div></section>
            <section className="card"><h3>What you've been exploring</h3><DailyItem icon="🌤️" title="Stress management" desc="Breathing · Boundaries · Reflection"/><DailyItem icon="🧭" title="Personal direction" desc="Values · Goals · Priorities"/><DailyItem icon="💬" title="Emotional check-ins" desc="Noticing patterns over time"/></section>
          </div>
          <section className="support-card"><strong>Remember</strong><p>Progress isn't always linear. A difficult day doesn't erase the work you've already done. Use these reflections to understand yourself, not to judge yourself.</p></section>
        </>}
        <footer>Wellnest prototype · Demo content and simulated AI responses · Not a medical or emergency service</footer>
      </main>

      <nav className="mobile-nav">{navItems.map(({id,label,icon:Icon})=><button key={id} className={page===id?"active":""} onClick={()=>navigate(id)}><Icon size={19}/><span>{label==="AI Companion"?"Companion":label==="My programs"?"Programs":label==="My progress"?"Progress":label}</span></button>)}<button onClick={openHuman}><Heart size={19}/><span>Support</span></button></nav>

      {modal && <div className="modal-backdrop" onClick={()=>setModal(null)}><section className="modal" onClick={e=>e.stopPropagation()}><div className="section-row"><h2>{modal.title}</h2><button className="icon-btn" onClick={()=>setModal(null)}><X size={19}/></button></div><p>{modal.body}</p>{modal.exercise&&<div className="exercise">{modal.exercise}</div>}{modal.details&&<ul>{modal.details.map(x=><li key={x}>{x}</li>)}</ul>}<p className="modal-safety">If you are in immediate danger or may harm yourself, contact local emergency services or a crisis support service now. This AI companion is not an emergency service.</p><button className="btn full" onClick={()=>{setModal(null);notify("Thanks for taking a moment for yourself.");}}>Got it</button></section></div>}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function DailyItem({icon,title,desc,action,done,onClick}) {
  return <div className="daily-item"><div className="daily-icon">{icon}</div><div className="daily-copy"><strong>{title}</strong><small>{desc}</small></div>{done?<Check size={17} className="done"/>:action?<button className="tiny-btn" onClick={onClick}>{action}</button>:null}</div>;
}
function Metric({label,value,note}) { return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>; }

createRoot(document.getElementById("root")).render(<App/>);