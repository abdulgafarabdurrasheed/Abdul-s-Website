import pic from "../assets/abdul_d_dev.png"
import { education, impactItems, profile } from '../data/portfolio';

export default function About() {
  return (
    <div className="w-full space-y-14 text-neutral-200">
      <div className="mb-10 pb-4 border-b border-neutral-700">
        <h1 className="text-3xl md:text-4xl font-bold text-white">About Me</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 text-base md:text-lg text-neutral-300 leading-relaxed">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-neutral-900/80 border border-neutral-700 p-5">
            <img
              src={pic}
              alt="Abdulgafar Abdurrasheed"
              className="w-full aspect-square object-cover mb-5 grayscale hover:grayscale-0 transition-all duration-500"
            />

            <div className="space-y-4 text-sm">
              <div className="border-l-2 border-neutral-500 pl-3">
                <p className="text-neutral-500 uppercase tracking-wider text-xs font-bold">Location</p>
                <p className="text-white">{profile.location} 🇳🇬</p>
              </div>
              <div className="border-l-2 border-neutral-500 pl-3">
                <p className="text-neutral-500 uppercase tracking-wider text-xs font-bold">Education</p>
                <p className="text-white">{education[1].name}</p>
              </div>
              <div className="border-l-2 border-neutral-500 pl-3">
                <p className="text-neutral-500 uppercase tracking-wider text-xs font-bold">GitHub</p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:text-neutral-400 transition-colors"
                >
                  @abdulgafarabdurrasheed
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="experience-impact-title">
        <header className="mb-6 border-b border-neutral-700 pb-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">Impact &amp; community</p>
          <h2 id="experience-impact-title" className="text-2xl font-bold text-white md:text-3xl">Taking responsibility, then making it real.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
            A few experiences that shaped how I lead, teach, and build with other people.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {impactItems.map((item) => (
            <article key={item.title} className="border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">{item.eyebrow}</p>
              <h3 className="mb-3 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-300">{item.body}</p>
              {item.stats && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stats.map((stat) => <span key={stat} className="border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-200">{stat}</span>)}
                </div>
              )}
              {item.links && (
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.12em]">
                  {item.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="text-neutral-300 transition-colors hover:text-white">{link.label} ↗</a>)}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
