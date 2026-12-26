import './App.css'

const projects = [
  {
    number: '01',
    name: 'death',
    url: 'death.samit.app',
    href: 'https://death.samit.app',
    className: 'death-card',
    art: 'flower',
    note: 'a little reminder to be here now',
  },
  {
    number: '02',
    name: 'mouse',
    url: 'mouse.samit.app',
    href: 'https://mouse.samit.app',
    className: 'mouse-card',
    art: 'mouse',
    note: 'tiny things for your cursor',
  },
  {
    number: '03',
    name: 'samit.app',
    url: 'samit.app',
    href: 'https://samit.app',
    className: 'home-card',
    art: 'home',
    note: 'the home tab',
  },
  {
    number: '04',
    name: 'departures',
    url: 'departures.samit.app',
    href: 'https://departures.samit.app',
    className: 'departures-card',
    art: 'board',
    note: 'somewhere, soon',
  },
]

function FlowerArt() {
  return (
    <div className="flower-art" aria-hidden="true">
      <span className="flower flower-one">✿</span>
      <span className="flower flower-two">✿</span>
      <span className="flower flower-three">✿</span>
      <span className="flower flower-four">✿</span>
      <span className="flower-center">✦</span>
      <span className="flower-caption">for later, which is now</span>
    </div>
  )
}

function MouseArt() {
  return (
    <div className="mouse-art" aria-hidden="true">
      <span className="mouse-spark spark-a">✳</span>
      <span className="mouse-spark spark-b">✧</span>
      <svg viewBox="0 0 150 170" role="presentation">
        <path d="M26 11 132 99c5 4 2 12-4 12l-41 2-19 38c-3 6-11 5-13-1L8 18c-2-7 12-12 18-7Z" />
        <path d="m17 22 54 87 15-30 32 1Z" />
      </svg>
      <span className="mouse-label">you are here ↗</span>
    </div>
  )
}

function HomeArt() {
  return (
    <div className="home-art" aria-hidden="true">
      <div className="mini-window">
        <div className="mini-top"><i /><i /><i /></div>
        <div className="mini-content">
          <span className="mini-sun">☼</span>
          <span className="mini-title">hello<br /><em>internet</em></span>
          <span className="mini-link">come on in ↗</span>
        </div>
      </div>
      <span className="home-spark">✦</span>
    </div>
  )
}

function BoardArt() {
  return (
    <div className="board-art" aria-hidden="true">
      <div className="departure-board">
        <div className="board-head"><span>GATE 04</span><span>↓ ↓ ↓</span></div>
        <div className="board-row"><b>NOW</b><span>somewhere nice</span><strong>ON TIME</strong></div>
        <div className="board-row"><b>SOON</b><span>out of office</span><strong>BOARDING</strong></div>
        <div className="board-row"><b>LATER</b><span>the long way</span><strong>GATE OPEN</strong></div>
      </div>
      <span className="ticket-stub">✈ &nbsp; one way</span>
    </div>
  )
}

function ProjectArt({ kind }: { kind: string }) {
  if (kind === 'flower') return <FlowerArt />
  if (kind === 'mouse') return <MouseArt />
  if (kind === 'home') return <HomeArt />
  return <BoardArt />
}

function App() {
  return (
    <main className="browser-window">
      <div className="paper-page" id="top">
        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="Samit's little corner, home">
            <span className="wordmark-mark">s<span>✳</span></span>
            <span className="wordmark-name">projects.samit.app</span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a className="nav-pill active" href="#top">home</a>
            <a className="nav-pill" href="#projects">projects <span>04</span></a>
            <a className="nav-pill" href="#about">about</a>
          </nav>
          <a className="hello-link" href="mailto:hello@samit.app">say hello <span>↗</span></a>
        </header>

        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE OPEN TABS <span>✳</span></p>
              <h2>Things out in the world<span className="period">.</span></h2>
            </div>
            <p className="section-aside">pick a tab, any tab <span>☝</span></p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a
                className={`project-card ${project.className}`}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                key={project.url}
                aria-label={`Open ${project.name} at ${project.url} in a new tab`}
              >
                <div className="project-art"><ProjectArt kind={project.art} /></div>
                <div className="project-info">
                  <div className="project-name-line"><span className="project-number">{project.number}</span><h3>{project.name}</h3><span className="project-arrow">↗</span></div>
                  <div className="project-meta"><span>{project.url}</span><span>{project.note}</span></div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="about-strip" id="about">
          <div className="about-stamp">A LITTLE<br />INTERNET<br /><span>PERSON</span></div>
          <div className="about-copy">
            <p className="eyebrow">OH, HI THERE</p>
            <h2>I’m Samit. <em>I make stuff.</em></h2>
            <p>This is my little patch of the web — a home for experiments, odd ideas, and whatever I’m curious about next.</p>
          </div>
          <a className="email-button" href="mailto:hello@samit.app">drop me a line <span>↗</span></a>
        </section>

        <footer className="site-footer">
          <span>© 2026 samit</span>
          <a href="#top">back to the top ↑</a>
        </footer>
      </div>
    </main>
  )
}

export default App
