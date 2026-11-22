import React from 'react';
import { Link } from 'react-router-dom';
import SectionLink from '../common/SectionLink';
import usePageTitle from '../common/usePageTitle';
import neutralPortrait from '../../static/img/projects/maya/neutral-portrait.webp';
import smilingPortrait from '../../static/img/projects/maya/smiling-portrait.webp';
import fullBody from '../../static/img/projects/maya/full-body.webp';
import angleSheet from '../../static/img/projects/maya/angle-sheet.webp';
import './ProjectCaseStudy.css';
import './MayaJournal.css';

export const mayaPath = '/projects/maya';
const title = 'Maya — Building an AI-Native Digital Creator';
const description = 'An ongoing personal R&D project on keeping one digital character recognizable across generated images, video, and voice.';

const sections = [
  ['character', 'Character & images'],
  ['video', 'Video generation'],
  ['voice', 'Voice generation'],
  ['tooling', 'Infrastructure & tooling'],
  ['lessons', 'Engineering lessons'],
  ['next', 'Planned experiments'],
];

const workflow = [
  ['character', 'Identity', 'Visual references'],
  ['video', 'Video', 'Cloud and local workflows'],
  ['voice', 'Voice', 'Reusable character audio'],
  ['lessons', 'Editing', 'Human review and take selection'],
];

const videoTrials = [
  ['Google Flow', 'Cloud video generation', 'Produced the first clips.'],
  ['MiniMax H3', 'Local · Reference-to-video', 'Explored how a reference carries Maya’s identity into motion.'],
  ['LTX-2.5', 'Local · Image-to-video', 'Explored animating a still image of Maya.'],
];

const references = [
  { src: smilingPortrait, alt: 'Maya smiling at the camera in a white shirt', width: 1000, height: 558, label: 'Smiling portrait' },
  { src: fullBody, alt: 'Full-length front view of Maya in a white shirt and jeans', width: 1000, height: 558, label: 'Full-body reference' },
  { src: angleSheet, alt: 'Six front, three-quarter, and side views of Maya', width: 1200, height: 670, label: 'Multi-angle reference sheet' },
];

export function MayaFeature() {
  return (
    <article className="maya-feature">
      <Link to={mayaPath} aria-labelledby="maya-feature-title">
        <p className="eyebrow">Featured experiment · Personal R&D</p>
        <h3 id="maya-feature-title">{title}</h3>
        <p>{description}</p>
        <span className="maya-feature-link">Read the experiment journal <span aria-hidden="true">↗</span></span>
      </Link>
    </article>
  );
}

function JournalLink({ section, children }) {
  return <Link to={{ pathname: mayaPath, hash: `#maya-${section}` }}>{children}</Link>;
}

export default function MayaJournal() {
  usePageTitle(`${title} | Gursahib Singh`);

  return (
    <main id="main" className="case-page maya-journal">
      <header className="case-header maya-header">
        <div>
          <p className="eyebrow">Experiment journal · Personal R&D · Ongoing</p>
          <h1>{title}</h1>
          <p className="case-tagline">Can one generated character stay recognizable across images, motion, and speech?</p>
          <p className="case-intro">
            I started Maya as an independent experiment outside my full-time engineering work. Designing a character gave
            me a concrete way to explore how image, video, and voice models fit together, and what it takes to use them
            repeatedly without losing the character’s appearance, personality, or content style.
          </p>
        </div>
        <figure className="maya-portrait">
          <img src={neutralPortrait} alt="Neutral front-facing portrait of Maya, with dark wavy hair" width="1000" height="659" />
          <figcaption>Neutral portrait · Character reference</figcaption>
        </figure>
      </header>

      <figure className="maya-workflow">
        <figcaption className="eyebrow">Workflow components</figcaption>
        <ul>
          {workflow.map(([id, label, detail]) => (
            <li key={id}>
              <JournalLink section={id}><strong>{label}</strong><span>{detail}</span></JournalLink>
            </li>
          ))}
        </ul>
      </figure>

      <div className="case-body-layout">
        <aside className="case-sidebar">
          <nav aria-label="Journal sections">
            {sections.map(([id, label]) => <JournalLink key={id} section={id}>{label}</JournalLink>)}
          </nav>
        </aside>
        <article className="case-story">
          <section id="maya-character">
            <h2>Character design & image experiments</h2>
            <p>I designed Maya as a fictional creator of Indian origin with a dry sense of humor. I built a reference set with close-up portraits, a full-body image, and multiple viewing angles to anchor her likeness.</p>
            <p>I tested whether Maya stayed recognizable as I varied expressions, poses, and settings. Facial emotion was a separate control problem. An image could preserve her likeness while missing the expression I wanted.</p>
            <div className="maya-references">
              {references.map(({ src, alt, width, height, label }) => (
                <figure key={label}>
                  <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${label.toLowerCase()} in a new tab`}>
                    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="maya-video">
            <h2>Video generation experiments</h2>
            <p>I began with Google Flow, then tried reference-to-video and image-to-video workflows locally in ComfyUI.</p>
            <dl className="maya-trials" aria-label="Video workflow comparison">
              {videoTrials.map(([model, mode, experiment]) => (
                <div key={model}>
                  <dt>{model}</dt>
                  <dd><span className="mono">{mode}</span>{experiment}</dd>
                </div>
              ))}
            </dl>
            <p>One 4-step MiniMax Turbo run showed gray ghosting. A later 20-step run looked cleaner. I’d need matched inputs and multiple seeds to tell whether the step count explained the difference.</p>
            <p>Several café prompts pulled Maya toward a smile when I wanted understated skepticism. Switching the primary reference to a neutral portrait and dropping the two multi-angle sheets still left an unintended smile in that run.</p>
          </section>

          <section id="maya-voice">
            <h2>Voice generation experiments</h2>
            <p>I explored Voicebox and Chatterbox Turbo to create expressive, reusable character audio. I treated delivery and voice consistency as their own problems, with audio kept separate so it could be revised without starting the visual workflow over.</p>
            <p className="maya-pending">Voice samples pending.</p>
          </section>

          <section id="maya-tooling">
            <h2>Local infrastructure & custom tooling</h2>
            <ul className="case-stack maya-stack" aria-label="Local environment">
              <li>NVIDIA RTX 5060 Ti</li><li>16 GB VRAM</li><li>ComfyUI</li><li>Python</li>
            </ul>
            <p>I built and tested <code>comfyctl</code>, a Python CLI for controlling ComfyUI, running workflows, and inspecting generated outputs. It gave me a way to automate repetitive runs and inspect the results from the terminal.</p>
            <p>The MiniMax checkpoints required CPU offloading on the 16 GB card. I used small portrait runs at 416 × 736 for early tests. The saved LTX workflow also included a quantized <code>Q3_K_M</code> GGUF checkpoint option.</p>
            <p className="maya-pending">ComfyUI and CLI screenshots pending.</p>
          </section>

          <section id="maya-lessons">
            <h2>Engineering lessons</h2>
            <dl className="maya-trials">
              <div><dt>Review likeness and expression separately</dt><dd>Check whether Maya looks like herself and whether her face conveys the intended emotion over the shot.</dd></div>
              <div><dt>Evaluate the workflow alongside the clip</dt><dd>Local experiments bring memory constraints and workflow control into the decision. Cloud runs provide another path to compare for quality and iteration effort.</dd></div>
              <div><dt>Keep components reusable</dt><dd>Separating identity references, video, voice, and editing makes it easier to retry one stage. The CLI helps with execution and inspection. Selecting takes, judging delivery, and making the final edit still require human review.</dd></div>
            </dl>
          </section>

          <section id="maya-next">
            <h2>Planned experiments</h2>
            <ul className="maya-plans">
              <li>Compare models systematically using matched inputs, evaluating quality, cost, and generation speed.</li>
              <li>Test ways to improve voice and character consistency across clips.</li>
              <li>Prototype an automated script-to-video workflow.</li>
              <li>Test whether an end-to-end content workflow can produce repeatable results.</li>
            </ul>
          </section>
        </article>
      </div>
      <SectionLink section="work" className="case-back">← Back to selected work</SectionLink>
    </main>
  );
}
