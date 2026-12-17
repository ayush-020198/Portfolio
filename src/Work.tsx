const github = 'https://github.com/ayush-020198';

const projects = [
  {
    id: 'tenderlens',
    name: 'TenderLens India',
    category: 'Document search',
    tools: 'TypeScript, React, SQLite, Gemma',
    description: 'Search Indian tenders, check the source page and catch changes in the fine print.',
    repo: 'tenderlens',
    file: 'main/server/src/retrieval.ts',
    problem: 'A notice says bids close on 20 October. A separate amendment says 27 October. Searching for “deadline” can return both, and a confident answer with the wrong date can still have a valid citation.',
    decision: 'I keep related documents together and link each amendment to the document it changes. When the search finds a relevant notice, the retrieval step can bring its linked amendment into view. The reader can check both passages against the original pages.',
    tradeoff: 'A link is a reason to check, not a reason to replace every term. The prototype flags the amendment for review. It doesn’t assume that the last upload wins, or that a date change also changes the bid security.',
    note: 'Extraction and search run locally. Evidence-only mode shows passages without calling a model. Generating an answer is a separate choice, so someone who only wants to check a clause can stop at the source.',
  },
  {
    id: 'mailsify',
    name: 'Mailsify',
    category: 'Email surveys',
    tools: 'React, Redux, Express, MongoDB',
    description: 'Send a survey by email and count responses without counting every repeat click.',
    repo: 'Mailsify',
    file: 'master/routes/surveyRoutes.js',
    problem: 'A person clicks “yes” in a survey email, then opens it on another device and clicks again. The mail provider reports two clicks. The survey should count one response.',
    decision: 'The survey link identifies the survey and the choice. When a click arrives from SendGrid, the database update matches a recipient who hasn’t responded yet. It increments the chosen counter and marks that recipient as having responded in the same write.',
    tradeoff: 'That makes a second click a no-op for an already counted recipient. It also means that clicking a different answer later won’t change the vote. Supporting edits would need a different model that remembers the previous choice.',
    note: 'One edge case worth testing is a single batch containing responses to different surveys from the same address. Grouping only by address can drop a valid vote. The survey and recipient together identify the response.',
  },
  {
    id: 'price-tracker',
    name: 'Price Tracker',
    category: 'Market data',
    tools: 'Next.js, TypeScript, Redux, MongoDB',
    description: 'A market dashboard that shows both the price and when the app last refreshed it.',
    repo: 'real-time-crypto-price',
    file: 'main/components/PriceTable.tsx',
    problem: 'Two identical prices can mean two different things: the market hasn’t moved, or the display hasn’t refreshed. A price without a timestamp doesn’t tell you which.',
    decision: 'The table asks for prices when it mounts, then polls every three seconds. The API writes the fetched prices and update times to MongoDB. Redux tracks the request status, and the table displays a local time alongside each quote.',
    tradeoff: 'Polling is straightforward and the timer stops when the table unmounts. But every open tab keeps asking even when prices stand still, and a slow request can overlap the next one. The timestamp records the app’s update, not the exchange’s trade time.',
    note: 'For a larger audience I’d separate the fetch schedule from the number of viewers. One shared refresh could serve many readers, with the last successful quote still visible and clearly marked stale if the next fetch fails.',
  },
];

function Sketch({ id }: { id: string }) {
  return (
    <svg className="sketch" viewBox="0 0 320 160" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {id === 'tenderlens' && <>
        <g transform="rotate(-10 158 85)" fill="var(--cp-bg-elevated)">
          <rect x="105" y="28" width="84" height="108" rx="4" />
          <rect x="114" y="22" width="84" height="108" rx="4" />
          <path d="M130 41h25M130 55h51M130 65h51M130 75h34M130 98h51M130 108h40" />
        </g>
        <g stroke="var(--cp-accent)">
          <path d="m211 105 26 22" strokeWidth="8" />
          <circle cx="186" cy="84" r="32" fill="var(--cp-bg-elevated)" strokeWidth="4" />
          <path d="M166 73h38M166 93h38M166 83h27" strokeWidth="2.5" />
          <path d="M165 83h31" opacity=".24" strokeWidth="11" />
        </g>
      </>}
      {id === 'mailsify' && <>
        <path d="M36 114c38-36 56 7 36 9-18 3-8-44 42-44M205 93c42 8 49-47 14-41-21 4-7 34 21 18l38-24" strokeDasharray="3 6" />
        <g transform="rotate(-9 151 81)" fill="var(--cp-bg-elevated)">
          <rect x="93" y="45" width="116" height="76" rx="5" />
          <path d="m94 119 57-49 56 49" />
          <path d="m94 47 52 43q5 4 10 0l52-43" strokeWidth="2.5" />
        </g>
        <circle cx="206" cy="105" r="21" stroke="none" fill="var(--cp-accent)" />
        <path d="m196 105 7 7 13-14" stroke="var(--cp-accent-fg)" strokeWidth="3" />
      </>}
      {id === 'price-tracker' && <>
        <path d="M57 36v91h207M99 36v91M140 36v91M181 36v91M222 36v91M263 36v91M57 59h206M57 93h206" strokeDasharray="1 6" opacity=".45" />
        <path d="M58 108l26-22 24 9 36-38 31 19 14-13 22 10 37-37v91H58Z" stroke="none" fill="var(--cp-accent-soft)" />
        <path d="M58 108l26-22 24 9 36-38 31 19 14-13 22 10 37-37" stroke="var(--cp-accent)" strokeWidth="3" />
        <circle cx="248" cy="36" r="13" stroke="var(--cp-accent)" />
        <circle cx="248" cy="36" r="5" fill="var(--cp-accent)" stroke="none" />
        <path d="M57 35v92h207" />
      </>}
    </svg>
  );
}

export function Work() {
  return (
    <section id="projects" className="section">
      <div className="section-title">
        <h2>Selected work</h2>
        <a className="out" href={`${github}?tab=repositories`}>All projects</a>
      </div>
      <div className="cards">
        {projects.map(project => (
          <a className="card" key={project.id} href={`#${project.id}`}>
            <Sketch id={project.id} />
            <div className="card-copy">
              <span className="label">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span className="read">Read case study</span>
              <span className="print-only">{project.tools}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Studies() {
  return projects.map(project => (
    <article className="study" id={project.id} key={project.id} tabIndex={-1}>
      <a href="#projects" className="back">Back to projects</a>
      <Sketch id={project.id} />
      <div className="label">{project.category}</div>
      <h1>{project.name}</h1>
      <p className="tools">{project.tools}</p>
      <p className="intro">{project.problem}</p>
      <h2>How it works</h2>
      <p>{project.decision}</p>
      <h2>The trade-off</h2>
      <p>{project.tradeoff}</p>
      <h2>Engineering note</h2>
      <p>{project.note}</p>
      <div className="actions">
        {project.id === 'tenderlens' && <a className="primary" href="#lab">Try the lab</a>}
        <a className="out" href={`${github}/${project.repo}/blob/${project.file}`}>Read the code</a>
        <a className="out" href={`${github}/${project.repo}`}>Repository</a>
      </div>
    </article>
  ));
}
