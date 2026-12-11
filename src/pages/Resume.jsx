import projects from '../data/projects';
import { education, experience, impactItems, profile } from '../data/portfolio';
import skillCategories from '../data/skills';

function capturePageBackground() {
  const video = document.querySelector('.video-background');
  const backdrop = document.querySelector('.resume-print-backdrop');

  if (!video || !backdrop || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return null;

  try {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) return null;

    context.filter = 'grayscale(1) brightness(0.3)';
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    context.filter = 'none';
    context.fillStyle = 'rgba(0, 0, 0, 0.3)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    backdrop.src = canvas.toDataURL('image/jpeg', 0.72);
    return backdrop;
  } catch {
    return null;
  }
}

function saveAsPdf() {
  const backdrop = capturePageBackground();
  const openPrintDialog = () => {
    document.documentElement.classList.add('printing-resume');
    window.addEventListener('afterprint', () => {
      document.documentElement.classList.remove('printing-resume');
      document.querySelector('.resume-print-backdrop')?.removeAttribute('src');
    }, { once: true });
    window.print();
  };

  if (backdrop?.decode) {
    backdrop.decode().then(openPrintDialog, openPrintDialog);
  } else {
    window.requestAnimationFrame(openPrintDialog);
  }
}

function ResumeEntry({ entry }) {
  return (
    <article className="resume-entry grid gap-4 border-b border-dashed border-neutral-700 py-6 first:pt-0 last:border-b-0 md:grid-cols-[minmax(0,1fr)_190px] md:gap-8">
      <div>
        <h3 className="text-lg font-bold text-white md:text-xl">{entry.title}</h3>
        <p className="mt-1 text-sm font-semibold text-neutral-300">{entry.organization}</p>
        <p className="mt-2 text-sm font-semibold tracking-wide text-neutral-400">{entry.date}</p>
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-300 marker:text-neutral-500">
          {entry.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
      <aside className="border-l border-neutral-800 pl-4 md:pt-1">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Focus</p>
        <ul className="space-y-1.5 text-sm text-neutral-400">
          {entry.focus.map((item) => <li key={item}>— {item}</li>)}
        </ul>
      </aside>
    </article>
  );
}

function ResumeSectionHeading({ eyebrow, children }) {
  return (
    <div className="mb-4 border-b border-neutral-800 pb-3">
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
      <h2 className="text-xl font-bold text-white">{children}</h2>
    </div>
  );
}

export default function Resume() {
  return (
    <div className="resume-page mx-auto w-full max-w-5xl text-neutral-200">
      <img className="resume-print-backdrop" alt="" aria-hidden="true" />
      <div className="resume-document-content">
        <header className="mb-8 border-b border-neutral-700 pb-6">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-neutral-400">{profile.brand}</p>
              <h1 className="text-3xl font-bold text-white md:text-4xl">{profile.name}</h1>
              <p className="mt-2 text-sm font-semibold text-neutral-300">{profile.role}</p>
            </div>
            <button
              className="resume-screen-only inline-flex items-center gap-2 border border-neutral-500 bg-white px-5 py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
              type="button"
              onClick={saveAsPdf}
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              Download resume PDF
            </button>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-neutral-300">{profile.summary}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-300">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="underline decoration-neutral-600 underline-offset-2">{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="underline decoration-neutral-600 underline-offset-2">GitHub</a>
            <a href={profile.portfolio} target="_blank" rel="noreferrer" className="underline decoration-neutral-600 underline-offset-2">Portfolio</a>
          </div>
          <p className="resume-screen-only mt-3 text-xs text-neutral-500">In the print dialog, choose “Save as PDF”.</p>
        </header>

        <section className="resume-section mb-8" aria-labelledby="resume-experience-title">
          <ResumeSectionHeading eyebrow="Professional history">
            <span id="resume-experience-title">Work Experience</span>
          </ResumeSectionHeading>
          {experience.map((entry) => <ResumeEntry key={`${entry.organization}-${entry.title}`} entry={entry} />)}
        </section>

        <section className="resume-section mb-8" aria-labelledby="resume-education-title">
          <ResumeSectionHeading eyebrow="Academic background">
            <span id="resume-education-title">Education</span>
          </ResumeSectionHeading>
          <div className="grid gap-3 md:grid-cols-2">
            {education.map((item) => (
              <article key={item.name} className="resume-education-card border border-neutral-800 bg-neutral-950/70 p-4">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">{item.date}</p>
                <h3 className="mb-1 text-base font-bold text-white">{item.name}</h3>
                <p className="text-sm leading-relaxed text-neutral-300">{item.qualification}</p>
                {item.detail && <p className="mt-2 text-sm text-neutral-400">{item.detail}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section mb-8" aria-labelledby="resume-skills-title">
          <ResumeSectionHeading eyebrow="Tools & engineering">Technical Skills</ResumeSectionHeading>
          <div id="resume-skills-title" className="space-y-2">
            {skillCategories.map((category) => (
              <p key={category.title} className="text-sm leading-relaxed text-neutral-300">
                <strong className="text-white">{category.title}: </strong>{category.skills.join(' · ')}
              </p>
            ))}
          </div>
        </section>

        <section className="resume-section mb-8" aria-labelledby="resume-projects-title">
          <ResumeSectionHeading eyebrow="Selected work">Projects</ResumeSectionHeading>
          <div id="resume-projects-title" className="space-y-4">
            {projects.map((project) => (
              <article key={project.slug} className="resume-project border-l-2 border-neutral-600 pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-base font-bold text-white">{project.name}</h3>
                  <span className="text-xs text-neutral-400">{project.category}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">{project.summary}</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400"><strong className="text-neutral-300">Built with: </strong>{project.tech.join(' · ')}</p>
                <div className="mt-1 flex flex-wrap gap-x-4 text-xs text-neutral-300">
                  <a href={project.repository} target="_blank" rel="noreferrer" className="underline decoration-neutral-600 underline-offset-2">Source code</a>
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" className="underline decoration-neutral-600 underline-offset-2">Live demo</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-impact-title">
          <ResumeSectionHeading eyebrow="Leadership & community">Impact</ResumeSectionHeading>
          <div id="resume-impact-title" className="grid gap-3 md:grid-cols-2">
            {impactItems.map((item) => (
              <article key={item.title} className="resume-impact-item border border-neutral-800 bg-neutral-950/70 p-4">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">{item.eyebrow}</p>
                <h3 className="mb-1 text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-neutral-300">{item.body}</p>
                {item.stats && <p className="mt-2 text-xs font-semibold text-neutral-200">{item.stats.join(' · ')}</p>}
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-8 border-t border-neutral-700 pt-4 text-xs text-neutral-400">
          {profile.portfolio}
        </footer>
      </div>
    </div>
  );
}
