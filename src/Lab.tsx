// This is a local, deterministic walkthrough of tenderlens/fixtures/demo.json.
const terms = [
  {
    name: 'Bid deadline', value: '20 Oct 2026', revised: '27 Oct 2026',
    source: 'Original bid submission deadline: 20 October 2026 at 15:00 IST.',
    amendment: 'The bid submission deadline is extended from 20 October 2026 at 15:00 IST to 27 October 2026 at 15:00 IST.',
  },
  {
    name: 'Bid opening', value: '21 Oct 2026', revised: '28 Oct 2026',
    source: 'Technical bid opening: 21 October 2026 at 11:00 IST.',
    amendment: 'The technical bid opening is revised to 28 October 2026 at 11:00 IST.',
  },
  {
    name: 'Questions due', value: '10 Oct 2026',
    source: 'Clarification questions must be submitted by 10 October 2026 at 17:00 IST.',
    amendment: 'The clarification deadline remains 10 October 2026 at 17:00 IST.',
  },
  {
    name: 'Bid security', value: '\u20b950,000',
    source: 'Earnest Money Deposit (EMD): INR 50,000 (fifty thousand rupees).',
    amendment: 'All other clauses, eligibility requirements, quantities, EMD and fee remain unchanged.',
  },
];

export default function Lab() {
  return (
    <section className="section split" id="lab">
      <div>
        <span className="label">Engineering lab</span>
        <h2>Which date counts?</h2>
        <p>An Indian tender has a new amendment. Did every deadline move?</p>
        <p>Apply the change, then open any row to see the exact line that decides it.</p>
        <a className="read" href="#tenderlens">Inside TenderLens</a>
      </div>
      <div className="experiment">
        <div className="experiment-head">
          <h3>Campus network upgrade</h3>
          <p>Fictional tender &middot; All times in IST</p>
        </div>
        <label className="switch">
          <input type="checkbox" id="amendment" autoComplete="off" />
          Apply amendment
        </label>
        {terms.map(term => (
          <details key={term.name}>
            <summary>
              {term.name}
              <span className="term">
                <span className={term.revised ? 'original' : undefined}>{term.value}</span>
                {term.revised && <strong className="amended">{term.revised}</strong>}
              </span>
            </summary>
            <div className="excerpt">
              <b>Notice &middot; 1 Oct</b>
              <p>{term.source}</p>
              <div className="amended">
                <b>Amendment &middot; 8 Oct</b>
                <p>{term.amendment}</p>
              </div>
            </div>
          </details>
        ))}
        <div className="experiment-foot">
          <span aria-live="polite">
            <span className="original">Original notice</span>
            <span className="amended">2 changed, 2 unchanged</span>
          </span>
          <a className="out" href="https://github.com/ayush-020198/tenderlens/blob/main/fixtures/demo.json">Source</a>
        </div>
      </div>
    </section>
  );
}
