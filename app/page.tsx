export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="#" aria-label="Quiet mode home">
          <span className="brand-mark">Q</span>
          QUIET MODE <span className="brand-slash">/</span> B.CYBER
        </a>
        <span className="nav-note"><span className="live-dot" /> A NOTE TO ASPIRANTS</span>
      </nav>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> A REMINDER WORTH KEEPING</div>
          <h1>Keep it<br />to yourself.<br /><em>Stay focused.</em></h1>
          <p className="hero-copy">
            If B.Cyber at an IIT is your goal, think carefully before sharing everything you’ve learned about the programme, its admission process, or your preparation.
          </p>
          <p className="hero-copy">
            Don’t hand out your entire roadmap to everyone — not even your closest friend. You’ve worked hard to find information and build your strategy. It’s okay to keep some of it private.
          </p>
          <p className="hero-copy">
            I’m a dropper, and I know how painful it feels to look back and wonder whether helping others made your own competition harder. I don’t want you to have that regret.
          </p>
          <p className="hero-copy">
            This isn’t about misleading anyone or wishing them badly. Be kind, be fair, and never spread misinformation. Just remember: you can support others without giving away every detail of your own preparation.
          </p>
          <div className="note-callout">
            Your goal matters. Protect your focus. Share thoughtfully.
          </div>
        </div>
        <div className="hero-stamp"><span>FOCUS</span><span>IN</span><span>SILENCE</span></div>
      </section>
      <div className="bottom-line"><span>QUIET MODE / B.CYBER</span><span>NOT AN OFFICIAL IIT RESOURCE</span></div>
    </main>
  );
}
