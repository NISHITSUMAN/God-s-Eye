export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="#" aria-label="Quiet mode home">
          <span className="brand-mark">Q</span>
          QUIET MODE <span className="brand-slash">/</span> B.CYBER
        </a>
        <span className="nav-note"><span className="live-dot" /> TO THE 2027 ASPIRANTS</span>
      </nav>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> A NOTE BEFORE YOU SHARE</div>
          <h1>Keep it<br />to yourself.<br /><em>Stay focused.</em></h1>

          <p className="hero-copy">
            If you are aiming for B.Cyber at an IIT in 2027, remember that the people around you may be preparing for the very same opportunity. Be thoughtful about how much you reveal about your preparation, your knowledge, and how deeply you are exploring cybersecurity.
          </p>

          <h2>You don't have to share everything you learn.</h2>
          <p className="hero-copy">
            It is natural to get excited when you discover something interesting in cybersecurity. Maybe you understand a concept that once seemed impossible, find a brilliant resource, build something, solve a difficult problem, or discover an area you want to explore next. You may feel like sharing all of it in the group. But pause for a moment before turning every discovery into an update.
          </p>
          <p className="hero-copy">
            You do not need to list every topic you have covered, every tool you have tried, every project you are planning, or every skill you are developing. You do not have to reveal how much you already know about programming, Linux, networking, cryptography, web security, reverse engineering, or any other area of cybersecurity. Your resources, learning path, personal notes, and preparation strategy do not need to become public updates either.
          </p>

          <h2>Think about what it does to the competition.</h2>
          <p className="hero-copy">
            Imagine an aspirant who is just beginning to explore B.Cyber. They see someone in the group talking about advanced security concepts, interesting tools, multiple projects, certifications, or a long list of things they have already learned. That person might feel behind, start worrying that their current preparation is not enough, and push themselves to learn far more just to keep up.
          </p>
          <p className="hero-copy">
            Now imagine dozens of people doing this repeatedly. One person's update becomes another person's new target. Someone discovers a resource, others rush to use it. Someone mentions a skill, others feel they need to learn it too. People start comparing themselves, expanding their preparation, and working harder because they believe everyone else is already far ahead.
          </p>
          <p className="hero-copy">
            That is how unnecessary sharing can raise the pressure across the whole group. You may not be directly competing with every person in the chat today, but you are all interested in a limited number of seats. There is no reason to turn every personal discovery into a new benchmark for everyone else.
          </p>

          <h2>Your progress is not a group announcement.</h2>
          <p className="hero-copy">
            Be careful about sharing your exact preparation status, how many hours you spend learning, what you have completed, how quickly you are progressing, what you are confident in, and what you are struggling with. The same applies to your future plans, project ideas, certifications you are targeting, and the extra work you are doing beyond the usual preparation.
          </p>
          <p className="hero-copy">
            You can be genuinely interested in cybersecurity without constantly demonstrating how much you know. You can build projects without announcing every stage. You can explore a new field without making everyone feel they need to explore it immediately. Let your learning be meaningful to you, not a competition scoreboard for the group.
          </p>

          <h2>This is not about hiding useful information.</h2>
          <p className="hero-copy">
            The group exists to help aspirants. Ask questions, learn from the IIT students who are mentoring you, and share information that genuinely helps everyone understand the programme and its selection process. Do not hide official information, mislead anyone, or refuse reasonable help just to gain an advantage.
          </p>
          <p className="hero-copy">
            There is a difference between sharing something useful and oversharing every detail of your personal cybersecurity journey. You can contribute without revealing every resource you found, every concept you mastered, every project you are working on, or every direction you plan to pursue. Be helpful, but be intentional.
          </p>

          <h2>Why seeing others compete can make us compete harder.</h2>
          <p className="hero-copy">
            Please take a few minutes to watch this video. In this American Psychological Association conversation, competition researcher Dr. Stephen Garcia explains how people compare themselves with peers, and how the situation around us can make competitive behaviour stronger. It is not about IIT admissions or cybersecurity specifically; it explains the psychology behind the pressure this note is talking about.
          </p>
          <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: "12px", background: "#111" }}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/GF1sWdFeB34"
              title="How competition drives our behavior | Stephen Garcia, PhD | American Psychological Association"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          </div>
          <p className="hero-copy">
            <a href="https://www.youtube.com/watch?v=GF1sWdFeB34" target="_blank" rel="noreferrer">Watch on YouTube · American Psychological Association</a>
          </p>

          <div className="note-callout">
            You don't need to prove how much you know. Learn quietly, prepare seriously, and let your work speak when the time comes.
          </div>
        </div>
        <div className="hero-stamp"><span>FOCUS</span><span>IN</span><span>SILENCE</span></div>
      </section>

      <div className="bottom-line"><span>QUIET MODE / B.CYBER 2027</span><span>AN ASPIRANT'S PERSONAL NOTE</span></div>
    </main>
  );
}
