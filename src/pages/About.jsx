import pic from "../assets/abdul_d_dev.png"

export default function About() {
  return (
    <div className="w-full space-y-14 text-neutral-200">
      <div className="mb-10 pb-4 border-b border-neutral-700">
        <h1 className="text-3xl md:text-4xl font-bold text-white">About Me</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5 text-base md:text-lg text-neutral-300 leading-relaxed">
          <p>
            I'm a Computer Science student at the University of Ibadan, Nigeria,
            and a full-stack software developer and Rustacean. I bridge the gap between
            clean user interfaces and robust backend systems.
          </p>
          <p>
            I'm deeply involved with <strong className="text-white">Hack Club</strong>, contributing
            to Scrapbook, the Photos repo, and building the Nigeria Hack Club
            Directory from scratch using Next.js, Drizzle ORM, and PostgreSQL.
          </p>
          <p>
            I also recently picked up some interest in E-Waste recycling, 
            turning Old/Legacy android devices into surprisingly capable 
            servers by rooting and sometimes flashing custom linux distros
            like PostmarketOS.
          </p>
          <p>
            Whether I'm prototyping satellite-orbit visualizations in Rust or
            shipping React interfaces, my focus is always on clean, scalable,
            useful code.
          </p>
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
                <p className="text-white">Ibadan, Oyo, Nigeria 🇳🇬</p>
              </div>
              <div className="border-l-2 border-neutral-500 pl-3">
                <p className="text-neutral-500 uppercase tracking-wider text-xs font-bold">Education</p>
                <p className="text-white">University of Ibadan</p>
              </div>
              <div className="border-l-2 border-neutral-500 pl-3">
                <p className="text-neutral-500 uppercase tracking-wider text-xs font-bold">GitHub</p>
                <a
                  href="https://github.com/abdulgafarabdurrasheed"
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
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">Experience &amp; impact</p>
          <h2 id="experience-impact-title" className="text-2xl font-bold text-white md:text-3xl">Taking responsibility, then making it real.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
            A few experiences that shaped how I lead, teach, and build with other people.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <article className="border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Leadership · High school</p>
            <h3 className="mb-3 text-lg font-bold text-white">Head Prefect &amp; chess competition organizer</h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Chosen as Head Prefect in my first year. Later, I brought students from five schools together to build an inter-school chess competition, organizing shared practice, tutors, and a training plan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-200">NGN 70,000 raised</span>
              <span className="border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-200">5 schools involved</span>
              <span className="border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-200">Competition reached its 4th edition</span>
            </div>
          </article>

          <article className="border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Teaching · After graduation</p>
            <h3 className="mb-3 text-lg font-bold text-white">Volunteer teaching</h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Took on volunteer teaching roles while waiting for university admission, sharing what I knew and helping younger students learn.
            </p>
          </article>

          <article className="border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Community · 2021–present</p>
            <h3 className="mb-3 text-lg font-bold text-white">Junuud Maukhayyam</h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Help organize the annual December religious boot camp, contributing to planning and bringing people together year after year.
            </p>
          </article>

          <article className="border border-neutral-700 bg-neutral-950/70 p-5 md:p-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">Open source · Hack Club</p>
            <h3 className="mb-3 text-lg font-bold text-white">Building for a maker community</h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Contribute to Scrapbook and Hack Club Photos, and built the Nigeria Hack Club directory with Next.js, Drizzle ORM, and PostgreSQL.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.12em]">
              <a href="https://github.com/hackclub/scrapbook" target="_blank" rel="noreferrer" className="text-neutral-300 transition-colors hover:text-white">Scrapbook ↗</a>
              <a href="https://github.com/hackclub/photos" target="_blank" rel="noreferrer" className="text-neutral-300 transition-colors hover:text-white">Hack Club Photos ↗</a>
              <a href="https://github.com/abdulgafarabdurrasheed/HackClub-NG" target="_blank" rel="noreferrer" className="text-neutral-300 transition-colors hover:text-white">Nigeria directory ↗</a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
