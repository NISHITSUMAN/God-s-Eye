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
            If B.Cyber at an IIT is your goal, or you are building your skills in cybersecurity, be thoughtful about what you reveal. You do not need to publish every discovery, preparation detail, project, or step you take just because others are sharing theirs.
          </p>

          <h2>Keep your preparation private.</h2>
          <p className="hero-copy">
            You do not have to announce every topic you have learned, every lab you have completed, or how far you are through a course. Think twice before posting your study schedule, learning roadmap, notes, private bookmarks, resource lists, practice routine, or the exact sequence you are following to build your skills.
          </p>
          <p className="hero-copy">
            Be thoughtful about revealing what you have figured out in cryptography, web and API security, networking, Linux, reverse engineering, digital forensics, or OSINT. The same goes for your project plans, research ideas, scripts, tooling, and the weaknesses or gaps you are currently working to fix.
          </p>

          <h2>Be careful with CTFs.</h2>
          <p className="hero-copy">
            A CTF is a place to learn, experiment, and test your problem-solving. But posting a live challenge's flag, an unreleased solution, detailed hints, the intended exploit path, or a complete write-up while the event is running can take away the work from other participants. Even after an event, consider what you are revealing about your own approach and what is still useful to keep private.
          </p>
          <p className="hero-copy">
            Avoid turning every challenge into a real-time feed: which category you are solving, what you have already found, where you are stuck, which vulnerability you suspect, what payload worked, or how close your team is to the next solve. A small detail can be enough for someone else to skip the investigation and reproduce your progress.
          </p>

          <h2>Why does sharing matter?</h2>
          <p className="hero-copy">
            Cybersecurity rewards practical skill, curiosity, persistence, and the ability to investigate unfamiliar problems. When you openly share every resource, technique, discovery, project direction, and solution, other people can use your work as a shortcut. They can copy your learning path, avoid the dead ends you encountered, reproduce your results, and arrive at the same insight without doing the same exploration.
          </p>
          <p className="hero-copy">
            That does not mean you should stop learning in public or never publish anything. It means you should choose what, when, and how to share. A polished write-up after a CTF has ended is different from leaking a live solution. A public project is different from exposing unfinished research or every detail of your next move.
          </p>

          <h2>Not even your closest friend?</h2>
          <p className="hero-copy">
            You can collaborate, help your friends, and be part of the cybersecurity community without giving everyone a live feed of your progress. You do not owe anyone your current skill level, exact learning plan, private notes, project roadmap, CTF discoveries, or every technique you have worked out. Share because you choose to — not because a group expects you to prove how much you know.
          </p>
          <p className="hero-copy">
            I’m a dropper, and I know how it feels to look back and wonder whether revealing too much made my own competition harder. I would rather other aspirants think carefully before making the same mistake.
          </p>

          <h2>Stay ethical. Stay private.</h2>
          <p className="hero-copy">
            This is not a call to mislead people, sabotage competitors, hoard public admission information, violate CTF rules, or hide security issues that should be responsibly disclosed. Never expose real systems, private data, credentials, or someone else's work. Respect event rules, responsible-disclosure timelines, teammates, and the people whose systems you study.
          </p>
          <p className="hero-copy">
            Share public, verified information about B.Cyber programmes and selection processes responsibly. Publish CTF write-ups when the event permits it. Help beginners when you can. Just remember that being helpful does not require broadcasting every personal milestone, unfinished idea, or hard-earned discovery in real time.
          </p>

          <div className="note-callout">
            Your learning is yours. Your research is yours. Your next move does not need an announcement.
          </div>
        </div>
        <div className="hero-stamp"><span>FOCUS</span><span>IN</span><span>SILENCE</span></div>
      </section>

      <div className="bottom-line"><span>QUIET MODE / B.CYBER</span><span>NOT AN OFFICIAL IIT RESOURCE</span></div>
    </main>
  );
}
