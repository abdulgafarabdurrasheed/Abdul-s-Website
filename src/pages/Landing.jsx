import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="grid min-h-[75vh] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)]">
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">Personal portfolio</p>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight text-white">
          Abdul D. Dev
        </h1>

        <p className="text-lg md:text-xl text-neutral-300 mb-10 leading-relaxed max-w-2xl">
          I'm Abdulgafar Abdurrasheed, a Computer Science student at the University of Ibadan, a full-stack software developer, and a Rustacean. I build thoughtful web apps, tools, and interactive experiments.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="px-7 py-3 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors"
          >
            View My Work
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3 border border-neutral-500 text-neutral-200 font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-[340px] border border-white/15 bg-black/50 p-2 shadow-2xl shadow-black/40">
        <img
          src="/abdul_d_dev_clou_d_clover_corrected.png"
          alt="Abdul D. Dev brand artwork: a D. character collage featuring Clou D. Clover and Abdulgafar"
          className="aspect-square w-full object-cover"
          fetchPriority="high"
        />
        <figcaption className="px-3 py-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
          The “D.” in Abdul D. Dev
        </figcaption>
      </figure>
    </div>
  );
}
