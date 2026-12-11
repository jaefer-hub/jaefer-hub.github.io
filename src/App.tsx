import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle,
  ArrowUpRight,
  FileText,
  Hammer,
  Inbox,
  Linkedin,
  ListChecks,
  Mail,
  TrendingDown,
  Wrench,
} from 'lucide-react';

type RealityCard = {
  tag: string;
  title: string;
  body: string;
  metric?: { value: string; label: string };
  icon: LucideIcon;
  span: string;
};

const realityCards: RealityCard[] = [
  {
    tag: '01 / CONTEXT',
    title: 'The Reality',
    body: "As a solo founder, I am the customer support team. I handle all inquiries—pre-sale questions, sizing issues, and lost packages—via email and chat. I don't have a massive corporate ticketing setup; I use basic inbox rules, Google Sheets, and a lot of common sense.",
    icon: Inbox,
    span: 'span-3',
  },
  {
    tag: '02 / FRICTION',
    title: 'The Problem',
    body: 'Initially, I was answering every email from scratch. It was slow, and my tone was inconsistent. When a customer was angry about a delayed shipment, I would sometimes get defensive, which hurt the brand.',
    icon: AlertTriangle,
    span: 'span-3',
  },
  {
    tag: '03 / EXECUTION',
    title: 'What I Actually Did',
    body: "I stopped guessing and built a simple playbook. First, I created a Google Sheet to track the top 5 recurring issues (Sizing, Shipping Delays, Refunds). Second, I wrote out standard, empathetic responses for each of those 5 issues. Third, I started using ChatGPT to help me rewrite drafts when a customer was angry, just to strip out the emotion and keep it professional.",
    icon: Wrench,
    span: 'span-4',
  },
  {
    tag: '04 / OUTCOME',
    title: 'The Result',
    body: "My response time dropped from 24 hours to under 4 hours. By using the templates and the AI assistance, I didn't have to think about what to say; I just had to focus on the specific customer's situation. It wasn't a perfectly engineered system, but it worked for my scale.",
    icon: TrendingDown,
    metric: { value: '24h → <4h', label: 'first-response time' },
    span: 'span-2',
  },
];

const strategyParagraphs = [
  {
    lead: 'Start with the last 50–100 tickets.',
    body: 'I would start by reading the last 50 to 100 customer support tickets. Not to look at the metrics, but to read the actual words customers are using.',
  },
  {
    lead: 'Support tickets are the most honest feedback you will ever get.',
    body: "People don't write into support to be polite; they write because something is broken or confusing. Before I ever answer a ticket or look at a client's SOP, I want to know what the customers are actually angry or confused about. Are they mad about shipping times, or are they mad because the website lied about shipping times?",
  },
  {
    lead: 'Fix the root cause, not the symptom.',
    body: "Once I understand the real friction point, I would review the client's tone-of-voice guidelines. I'd align my responses to their brand voice, but I would immediately flag the recurring issues to the client. If 40% of tickets are about one specific problem, answering the tickets is just putting a band-aid on a broken bone. I'd rather fix the root cause.",
  },
];

const project = {
  stack: 'Claude + Google Drive',
  title: 'Automated Invoice Auditor',
  status: 'WORK IN PROGRESS',
  goal: "I am currently trying to build an automated workflow to process my store's financial invoices. It is a mess right now.",
  detail: 'My goal is to have the AI read 2,000 PDF invoices from my drive, extract the totals and tax IDs, and flag any discrepancies. I set up the prompts and the chunking logic, but it keeps breaking. The AI hallucinates numbers when the context window gets too full, or it outputs the data in a format that breaks my spreadsheet.',
  takeaway: "It's a half-built, frustrating project, but I'm learning a lot about how to write stricter prompts, how to handle errors, and how to break large tasks into smaller batches. I'll get it working eventually.",
  stats: [
    { value: '2,000', label: 'PDF invoices in scope' },
    { value: '~12', label: 'prompt rewrites so far' },
    { value: '3', label: 'failure modes identified' },
  ],
};

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-wrap">
          <div className="identity">
            <span className="status-dot" />
            <span className="identity-name">Jaefer Ibrahim</span>
            <span className="identity-title">Customer Support &amp; Operations Builder</span>
          </div>
          <nav className="header-nav">
            <a href="#case-study">Case study</a>
            <a href="#strategy">Strategy</a>
            <a href="#projects">WIP</a>
            <a className="nav-email" href="mailto:hello@example.com">Email <ArrowUpRight size={14} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="hero-kicker">Customer Support &amp; Operations Builder</p>
          <h1>I build support systems that <span>actually work</span>.</h1>
          <p className="hero-sub">
            Here is the honest, unpolished reality of how I handle customer operations.
            No buzzwords, no hand-waving — just what broke, what I did about it, and what happened next.
          </p>
        </section>

        <section id="case-study" className="section">
          <div className="section-head">
            <p className="section-kicker">CASE STUDY / BADAMAY</p>
            <h2>Bootstrapping Customer Support for Badamay <span className="section-tag">E-commerce</span></h2>
          </div>
          <div className="bento-grid">
            {realityCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className={`bento-card ${card.span}`}>
                  <div className="card-top">
                    <span className="card-tag">{card.tag}</span>
                    <Icon size={18} strokeWidth={1.75} className="card-icon" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  {card.metric && (
                    <div className="card-metric">
                      <strong>{card.metric.value}</strong>
                      <span>{card.metric.label}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="strategy" className="section">
          <div className="section-head">
            <p className="section-kicker">THE STRATEGY</p>
            <h2>What I&rsquo;d start with inside a <span>Growix engagement</span></h2>
          </div>
          <div className="strategy-layout">
            <div className="strategy-steps">
              {strategyParagraphs.map((para, index) => (
                <div className="strategy-step" key={para.lead}>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{para.lead}</h3>
                    <p>{para.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <aside className="strategy-quote">
              <div className="quote-mark">&ldquo;</div>
              <p>Support tickets are the most honest feedback you will ever get.</p>
              <span className="quote-attribution">— the entire thesis, in one line</span>
            </aside>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head">
            <p className="section-kicker">SIDE PROJECTS</p>
            <h2>Half-Built Projects &amp; Experiments <span className="wip-badge"><Hammer size={13} /> WIP</span></h2>
          </div>
          <article className="project-card">
            <div className="project-head">
              <div>
                <p className="project-stack">{project.stack}</p>
                <h3>{project.title}</h3>
              </div>
              <span className="wip-badge project-badge"><FileText size={13} /> {project.status}</span>
            </div>
            <p className="project-goal">{project.goal}</p>
            <div className="project-stats">
              {project.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <p>{project.detail}</p>
            <p className="project-takeaway"><ListChecks size={15} /> {project.takeaway}</p>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <span className="footer-name">Jaefer Ibrahim</span>
        <div className="footer-links">
          <a href="mailto:hello@example.com"><Mail size={15} /> Email</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
          <a href="#top"><FileText size={15} /> Resume</a>
        </div>
        <span className="footer-note">Built honestly, in the open.</span>
      </footer>
    </div>
  );
}

export default App;
