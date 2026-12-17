import { contours } from './terrain.ts';
import Lab from './Lab.tsx';
import { Work, Studies } from './Work.tsx';

const github = 'https://github.com/ayush-020198';
const email = 'ayush.shrivastavaujn@gmail.com';
const linkedin = 'https://www.linkedin.com/in/ayush-shrivastava-99b15b160/';

function Navigation() {
  return (
    <header>
      <nav className="wrap" aria-label="Main">
        <a className="mark" href="#top" aria-label="Ayush Shrivastava, home">
          <svg viewBox="0 0 60 36" width="56" height="36" aria-hidden="true" fill="none">
            <path d="m3 32 13-28 13 27H15m34-26H37a6.5 6.5 0 0 0 0 13h5a6.5 6.5 0 0 1 0 13h-7" stroke="currentColor" strokeWidth="5" />
            <circle cx="56" cy="31" r="3.5" fill="var(--cp-accent)" />
          </svg>
        </a>
        <a href="#projects">Work</a>
        <a href="#lab">Lab</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <button id="theme" aria-label="Dark mode" hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path className="moon" d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z" />
            <g className="sun"><circle cx="12" cy="12" r="4" /><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" /></g>
          </svg>
        </button>
      </nav>
    </header>
  );
}

function Landscape() {
  const elevation = 82;
  return (
    <figure>
      <svg className="terrain" viewBox="0 0 512 392" role="img" aria-label="Hills drawn with a series of contour lines">
        <path className="registration" d="M2 12h20M12 2v20M490 12h20M500 2v20M2 380h20M12 370v20M490 380h20M500 370v20" />
        <g id="contours">
          {contours(elevation).map((d, index) => <path d={d} key={index} />)}
        </g>
      </svg>
      <figcaption hidden>
        <label htmlFor="elevation">Elevation</label>
        <input id="elevation" type="range" min="0" max="100" defaultValue={elevation} />
        <output htmlFor="elevation">{elevation}%</output>
      </figcaption>
    </figure>
  );
}

function Intro() {
  return (
    <div className="hero">
      <div>
        <div className="role">
          <img src="./src/portrait.webp?inline" width="44" height="44" alt="" fetchPriority="low" />
          Software Engineer at Microsoft
        </div>
        <h1>Ayush{' '}<span>Shrivastava</span></h1>
        <p>Outside work, I’m building <a href="#tenderlens">TenderLens</a> to help people find the right clause in a stack of Indian tender documents.</p>
        <div className="actions">
          <a href="#projects" className="primary">View projects <span aria-hidden="true">&darr;</span></a>
          <a href={github} className="out">GitHub</a>
          <a href={linkedin} className="out">LinkedIn</a>
        </div>
      </div>
      <Landscape />
    </div>
  );
}

function About() {
  return (
    <section className="section split" id="about">
      <div>
        <h2>About me</h2>
        <p>I’m a software development engineer at Microsoft and an alumnus of IIIT Gwalior.</p>
        <p>I like working on questions where a small detail changes the answer. Does a second click count as a vote? When is a price too old to show?</p>
        <p className="personal">Away from the keyboard, I like travelling and finding something new to eat.</p>
      </div>
      <div>
        <dl id="skills">
          <dt>Work</dt><dd>Software Development Engineer, Microsoft</dd>
          <dt>Education</dt><dd>Indian Institute of Information Technology, Gwalior</dd>
          <dt>Languages</dt><dd>Java, JavaScript, TypeScript, Python</dd>
        </dl>
        <div className="actions">
          <button id="print" className="secondary" hidden>Print / save profile</button>
          <a className="out" href={`mailto:${email}?subject=R%C3%A9sum%C3%A9%20request`}>Request r&eacute;sum&eacute;</a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section split" id="contact">
      <div>
        <h2>Get in touch</h2>
        <a className="email" href={`mailto:${email}`}>{email}</a>
        <div className="actions">
          <a href={linkedin} className="out">LinkedIn</a>
          <a href={github} className="out">GitHub</a>
          <a href="https://twitter.com/ayush020198/" className="out">X</a>
        </div>
        <p className="print-only">{github}</p>
      </div>
      <details>
        <summary>Write a message</summary>
        <form action="https://formspree.io/xrgyyqky" method="post">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="_replyto" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows={4} required /></label>
          <input type="hidden" name="_subject" value="Contact Form Submission" />
          <button className="primary">Send message</button>
          <span role="status" />
        </form>
      </details>
    </section>
  );
}

export default function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main className="wrap" id="main">
      <div className="home">
        <Intro />
        <Work />
        <Lab />
        <About />
        <Contact />
      </div>
      <Studies />
    </main>
    <footer className="wrap" id="more">
      <span>&copy; Ayush Shrivastava</span>
      <a className="out" href={`${github}/Portfolio`}>Site source</a>
      <a href="#top">Home &uarr;</a>
    </footer>
  </>;
}
