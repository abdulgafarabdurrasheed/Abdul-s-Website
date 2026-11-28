import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';

function ProjectCard({ project, index }) {
  return (
    <Link
      key={project.slug}
      to={`/projects/${project.slug}`}
      className="group flex min-h-[390px] flex-col overflow-hidden border border-neutral-700 bg-neutral-950/75 transition-colors hover:border-neutral-400"
    >
      <div className="relative flex h-40 items-end overflow-hidden border-b border-neutral-700 bg-gradient-to-br from-neutral-800 via-neutral-950 to-black p-5">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />
        <span className="absolute right-4 top-2 select-none text-8xl font-black leading-none text-white/[0.06] transition-transform duration-500 group-hover:scale-110">
          {project.mark}
        </span>
        <div className="relative z-[1] flex w-full items-end justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">{project.category}</span>
          <span className="shrink-0 text-xs font-bold tabular-nums text-neutral-600">{String(index + 1).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h2 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-neutral-300">{project.name}</h2>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-400">{project.summary}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((technology) => (
            <span key={technology} className="border border-neutral-800 bg-neutral-900 px-2 py-1 text-[11px] font-semibold text-neutral-400">
              {technology}
            </span>
          ))}
        </div>
        {project.demoUrl ? (
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">Live demo available</p>
        ) : null}
        <span className="flex items-center justify-between border-t border-neutral-800 pt-4 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 transition-colors group-hover:text-white">
          Explore project <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}

function ProjectDetail({ project }) {
  return (
    <article className="mx-auto w-full max-w-5xl text-neutral-200">
      <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-neutral-400 transition-colors hover:text-white">
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="mb-10 grid gap-8 border-b border-neutral-700 pb-9 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">{project.category}</p>
          <h1 className="mb-5 text-3xl font-bold leading-tight text-white md:text-5xl">{project.name}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-neutral-300 md:text-lg">{project.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-emerald-300/70 bg-emerald-950/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-emerald-100 transition-colors hover:border-emerald-200 hover:bg-emerald-900/60"
              >
                Open live demo <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a
              href={project.repository}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-neutral-500 bg-neutral-900/70 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:border-white hover:bg-neutral-800"
            >
              View source on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="border border-neutral-800 bg-black/30 p-5">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Built with</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <span key={technology} className="border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-300">
                {technology}
              </span>
            ))}
          </div>
        </aside>
      </header>

      <section className="mb-10 grid gap-4 md:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">What it does</h2>
        <p className="max-w-3xl text-base leading-8 text-neutral-300">{project.overview}</p>
      </section>

      {project.media?.length ? (
        <section className="mb-12">
          <div className="mb-5 border-b border-neutral-800 pb-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Build log captures</p>
            <h2 className="text-2xl font-bold text-white md:text-3xl">See it in action</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {project.media.map((item) => (
              <figure key={item.url} className="overflow-hidden border border-neutral-800 bg-neutral-950/70">
                {item.type === 'video' ? (
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={item.poster || project.coverImage}
                    className="aspect-video w-full bg-black object-contain"
                  >
                    <source src={item.url} />
                    Your browser can’t play this video. <a href={item.url}>Open the video directly.</a>
                  </video>
                ) : (
                  <img
                    src={item.url}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-video w-full bg-black object-contain"
                  />
                )}
                <figcaption className="flex flex-col gap-2 p-4">
                  <span className="text-sm leading-relaxed text-neutral-300">{item.caption}</span>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    <a href={item.url} target="_blank" rel="noreferrer" className="w-fit text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-white">
                      Open original media ↗
                    </a>
                    {item.sourceUrl ? (
                      <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="w-fit text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-white">
                        Open original project page ↗
                      </a>
                    ) : null}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mb-10">
        <div className="mb-5 border-b border-neutral-800 pb-4">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Project notes</p>
          <h2 className="text-2xl font-bold text-white md:text-3xl">What makes it interesting</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {project.highlights.map((highlight, index) => (
            <section key={highlight.title} className="border border-neutral-800 bg-neutral-950/60 p-5 md:p-6">
              <p className="mb-5 text-xs font-bold tabular-nums tracking-[0.16em] text-neutral-600">0{index + 1}</p>
              <h3 className="mb-3 text-lg font-bold text-white">{highlight.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-400">{highlight.body}</p>
            </section>
          ))}
        </div>
      </section>

      <footer className="flex flex-col gap-5 border-t border-neutral-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-500">Want to see how it’s put together?</p>
        <a href={project.repository} target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:text-white">
          Open repository <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </article>
  );
}

export default function Projects() {
  const { slug } = useParams();

  if (slug) {
    const project = projects.find((item) => item.slug === slug);

    if (project) return <ProjectDetail project={project} />;

    return (
      <div className="mx-auto flex min-h-[55vh] max-w-3xl flex-col items-start justify-center text-neutral-200">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">404 · Project not found</p>
        <h1 className="mb-6 text-3xl font-bold text-white">That project isn’t here.</h1>
        <Link to="/projects" className="border border-neutral-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800">
          Browse selected projects
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full text-neutral-200">
      <header className="mb-8 border-b border-neutral-700 pb-7">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">Selected work</p>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Projects</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
          A selection of things I’ve built: simulations, developer tools, community platforms, and experiments that are fun to use.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </div>
  );
}
