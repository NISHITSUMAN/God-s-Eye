"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="#" aria-label="Keep it quiet home"><span className="brand-mark"><LockKeyhole size={15}/></span> QUIET MODE <span className="brand-slash">/</span> B.CYBER</a>
        <span className="nav-note"><span className="live-dot"/> A NOTE TO ASPIRANTS</span>
      </nav>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true"/>
        <motion.div className="hero-content" initial="hidden" animate="show" variants={fade}>
          <div className="eyebrow"><span className="eyebrow-line"/> A FRIENDLY REMINDER FOR THE ROAD AHEAD</div>
          <h1>Some things<br/>are better kept<br/><em>quiet.</em></h1>
          <p className="hero-copy">If B.Cyber at an IIT is your goal, think twice before turning your preparation into everyone else’s roadmap.</p>
          <a className="scroll-link" href="#the-note">READ THE NOTE <ArrowDownRight size={16}/></a>
        </motion.div>
        <div className="hero-index"><span>01</span><i/> THE UNWRITTEN RULE</div>
        <div className="hero-stamp"><span>FOCUS</span><span>IN</span><span>SILENCE</span></div>
      </section>

      <section className="note-section" id="the-note">
        <motion.div className="section-kicker" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}>01 / THE NOTE</motion.div>
        <motion.div className="note-layout" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}>
          <div className="note-heading"><span className="quote-mark">“</span><h2>Not every<br/>advantage needs<br/>an audience.</h2></div>
          <div className="note-body">
            <p className="lead">Please don’t casually share every detail you know about B.Cyber admissions at IITs — not with your group chat, not with a random online stranger, and not just because someone asked.</p>
            <p>You don’t owe everyone a complete breakdown of what you’ve researched, what you’ve figured out, or how you’re preparing. Keep your personal strategy personal. Be thoughtful about what you post publicly, what you forward, and what you explain in passing.</p>
            <p>This isn’t about being hostile or refusing basic kindness. It’s about recognising that a competitive opportunity has limited seats. Every extra person acting on the same information can change the level of competition you’ll face.</p>
            <div className="note-callout"><ShieldCheck size={19}/><span>Be respectful. Be decent. But you are allowed to protect the work you’ve put in.</span></div>
          </div>
        </motion.div>
      </section>

      <section className="reality-section">
        <div className="reality-top"><div className="section-kicker">02 / A DROPPER’S PERSPECTIVE</div><span className="small-label">NO SUGARCOATING</span></div>
        <div className="reality-grid">
          <motion.div className="reality-title" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}><h2>One day,<br/>you might wish<br/>you had <em>said less.</em></h2></motion.div>
          <motion.div className="reality-copy" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}>
            <p className="reality-lead">Speaking as a dropper: the regret can hit differently.</p>
            <p>You can spend months preparing, sacrificing, and trying to earn one opportunity — then watch someone else get ahead while you wonder whether you made your own path harder by handing out everything you knew.</p>
            <p>That feeling is rough. And it’s especially rough when you realise you could have kept some boundaries without hurting anyone.</p>
            <p className="muted">So no, this isn’t a call to sabotage anyone. It’s a reminder not to sabotage yourself out of pressure to be endlessly helpful.</p>
          </motion.div>
        </div>
      </section>

      <section className="principles">
        <div className="section-kicker">03 / KEEP YOUR BOUNDARIES</div>
        <div className="principle-list">
          <div className="principle"><span>01</span><div><h3>Keep your strategy yours.</h3><p>You can share encouragement without sharing every resource, contact, insight, or preparation detail.</p></div><ArrowUpRight size={18}/></div>
          <div className="principle"><span>02</span><div><h3>Think before you post.</h3><p>Public posts can travel far beyond the people you intended to reach. Share deliberately.</p></div><ArrowUpRight size={18}/></div>
          <div className="principle"><span>03</span><div><h3>Compete with integrity.</h3><p>Never spread misinformation, mislead applicants, or interfere with someone else’s genuine effort.</p></div><ArrowUpRight size={18}/></div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-lock"><LockKeyhole size={17}/></div>
        <div><div className="footer-title">Protect your focus. Respect the race.</div><p>You can wish others well without publishing your entire playbook.</p></div>
        <div className="footer-end"><Sparkles size={16}/><span>GOOD LUCK. STAY FOCUSED.</span></div>
      </footer>
      <div className="bottom-line"><span>QUIET MODE / B.CYBER</span><span>NOT AN OFFICIAL IIT RESOURCE</span><span>© 2026</span></div>
    </main>
  );
}