import { useState, type ReactNode } from 'react';
import ContactForm, { type Field } from './lib/ContactForm';
import { prefersReducedMotion } from './home/useMotion';
import { ContactSection, Shell } from './site/Shell';
import PageHero from './site/PageHero';
import Grader from './site/Grader';
import TaskFiles from './site/TaskFiles';
import './site/pages.css';

// AI labs page: nuvonixlabs.com/eval/

const SAMPLE = 'https://github.com/Adith-A/nuvonix-accounting-eval-sample';
const FIELDS: Field[] = [
  { key: 'name', label: 'Your Name', placeholder: 'e.g. Alex Morgan' },
  { key: 'email', label: 'Work Email', placeholder: 'name@company.com' },
  { key: 'organization', label: 'Organization / AI Lab (Optional)', placeholder: 'e.g. Enterprise AI Team', optional: true },
  { key: 'message', label: 'Message / Project Details', placeholder: 'Tell us what finance or accounting evaluation scope you\u2019re looking for...', rows: 4 },
];
const BUILD = [
  { t: 'Realistic business scenarios', d: 'Multi-file tasks built from ledgers, contracts and payment data, grounded in the standards a model has to apply, such as ASC 606.' },
  { t: 'Deterministic answer keys', d: 'Step-by-step derivations and exact citations, so every attempt is graded against verified numbers instead of an opinion.' },
  { t: 'Graders for RL and evals', d: 'All-or-nothing or rubric scoring, formatted for automated training and evaluation runs or for human review.' },
];

export default function EvalPage() {
  const [paused, setPaused] = useState(prefersReducedMotion);
  return (
    <Shell
      nav={[{ href: '#tasks', label: 'Inside a Task' }, { href: '#build', label: 'What We Build' }, { href: '../', label: 'AI Systems for Businesses' }]}
      cta={{ href: '#contact', label: 'Contact Us' }}
      paused={paused}
    >
      <PageHero
        night
        badge="For AI labs"
        title="Finance and accounting tasks for frontier AI"
        sub="Realistic tasks with exact answer keys and automatic graders, for teams training and evaluating models. We’re taking early projects now."
        actions={(
          <>
            <a href="#contact" className="gx-btn gx-btn-lime">Talk to Us</a>
            <a href={SAMPLE} target="_blank" rel="noopener noreferrer" className="gx-btn-text">View the sample on GitHub</a>
          </>
        )}
        paused={paused}
        onTogglePause={() => setPaused((v) => !v)}
      >
        <Grader paused={paused} />
      </PageHero>

      <section className="gx-wrap" id="tasks">
        <div className="gx-head">
          <h2>One task, <br />four parts</h2>
          <p>This is our public sample: a quarter-end close for a made-up software company. Download it and run the grader yourself.</p>
        </div>
        <TaskFiles />
        <div className="gx-labs-links">
          <a href={SAMPLE} target="_blank" rel="noopener noreferrer" className="gx-btn gx-btn-dark">Get the sample on GitHub</a>
        </div>
      </section>

      <section className="sp-tint" id="build">
        <div className="gx-wrap gx-labs">
          <div className="gx-labs-copy">
            <h2>What we build for your team</h2>
            <p>General benchmarks can miss the details of accounting standards and multi-step calculations. We write tasks where those details decide the score.</p>
          </div>
          <dl>{BUILD.map((b) => <div key={b.t}><dt>{b.t}</dt><dd>{b.d}</dd></div>)}</dl>
        </div>
      </section>

      <ContactSection
        title="Tell us what to test"
        form={(
          <ContactForm
            id="contact" fields={FIELDS} source="AI lab inquiry" submit="Send Message"
            note={<>We&rsquo;ll use this to reply to your message. See our <a href="../privacy/" className="nx-text-link">Privacy Policy</a>.</>}
            done={{ title: 'Message Received', text: (name: ReactNode, email: ReactNode) => <>Thanks, {name}. We&rsquo;ll reply to you at {email}.</> }}
            again="Send Another Message"
          />
        )}
      >
        <p>Share the skill, standard or workflow you want a model tested on, and how you&rsquo;d like it scored.</p>
      </ContactSection>
    </Shell>
  );
}
