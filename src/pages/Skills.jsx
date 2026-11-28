const skillCategories = [
  {
    title: 'Languages',
    description: 'Languages used across my web, systems, and game projects.',
    skills: ['TypeScript', 'JavaScript', 'Rust', 'Python', 'SQL'],
    examples: 'NodeScript · Vanguard SSA · Scrapbook Daily',
  },
  {
    title: 'Frontend & interaction',
    description: 'Building responsive interfaces, visual tools, and interactive experiences.',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Canvas', 'Web Audio API'],
    examples: 'NodeScript · Neon Type · Vanguard SSA',
  },
  {
    title: 'Backend & data',
    description: 'Application services, persistent data, authentication, and live updates.',
    skills: ['Node.js', 'Express', 'Axum', 'PostgreSQL', 'SQLite', 'Supabase', 'Firebase', 'Drizzle ORM', 'WebSockets', 'OAuth'],
    examples: 'Hack Club Nigeria · Venture · Football Tournament Manager',
  },
  {
    title: 'APIs & tooling',
    description: 'Connecting products to the services and workflows people already use.',
    skills: ['REST APIs', 'Slack API', 'GitHub API', 'Airtable', 'Gemini AI', 'Docker', 'Git & GitHub', 'Vitest', 'Playwright'],
    examples: 'Scrapbook Daily · Venture · E.F.O.O.T.Y. Director',
  },
  {
    title: 'Engineering work',
    description: 'The kinds of problems I’ve worked through in my projects.',
    skills: [
      'Visual programming & interpreters',
      'Orbital simulation prototypes',
      'Real-time data and standings',
      'Role-based access control',
      'Browser game systems',
      'Privacy-scoped automation',
    ],
    examples: 'NodeScript · Vanguard SSA · Hack Club Nigeria · Scrapbook Daily',
  },
];

export default function Skills() {
  return (
    <div className="w-full text-neutral-200">
      <header className="mb-8 border-b border-neutral-700 pb-7">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">Tools &amp; things I build</p>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Technical Skills</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
          Technologies and engineering areas I’ve worked with across my GitHub projects.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <section key={category.title} className="flex flex-col border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-neutral-800 pb-4">
              <div>
                <h2 className="text-base font-bold uppercase tracking-wider text-white">{category.title}</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">{category.description}</p>
              </div>
              <span className="text-xs font-bold tabular-nums tracking-[0.16em] text-neutral-600">0{index + 1}</span>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-400 hover:bg-neutral-800"
                >
                  {skill}
                </span>
              ))}
            </div>

            <p className="mt-auto border-t border-neutral-800 pt-4 text-[10px] font-bold uppercase tracking-[0.13em] text-neutral-600">
              In practice <span className="mx-1 text-neutral-700">/</span> <span className="font-medium normal-case tracking-normal text-neutral-400">{category.examples}</span>
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
