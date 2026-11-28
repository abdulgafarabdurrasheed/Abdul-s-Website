import BlogMarkdown from "../src/components/BlogMarkdown.jsx";

export const metadata = {
  "title": "To You Two Years Ago, From You Two Years Later",
  "slug": "hackclub",
  "excerpt": "A summary documentation of My life as a HackClubber(2024-till date).",
  "date": "2026-11-28",
  "readTime": 4,
  "tags": [
    "Hack Club",
    "Teen",
    "Dev",
    "Prizes",
    "Community"
  ],
  "coverImage": "https://cdn.hackclub.com/01a14555-7290-7d2b-8bf0-c17beeaf38c4/hack-club-collage-card.jpg"
};

const content = "# To You Two Years Ago, From You Two Years Later\n\n## The email that changed things\n\nIn this article, I’ll share my experience as a Hack Clubber, what I love about what Hack Club represents, and how the community has shaped me.\n\nAround two years ago, in October 2024, I happened upon a GitHub Education newsletter that changed my life. It mentioned a competition called **High Seas**, where teenagers could sign up and win prizes like a MacBook and an iPad. Like any teenager, I was intrigued, so I decided to look into it.\n\nAt first, it all seemed too good to be true. The shop was full of prizes, and while the newsletter described High Seas as a competition, it was really an initiative to encourage teenagers to code and earn tools that would help them build more.\n\nI was skeptical. What did it mean that I could code for a few months, track a few hours on a personal project, and get an iPad for it? The whole idea felt strange, so I kept my distance from the community and only did enough to test whether it was legitimate.\n\nThe biggest reason I didn’t do more was that I didn’t have a reliable setup. I had to borrow a laptop, deal with inconsistent electricity, and charge it in places where I wasn’t entirely welcome.\n\n## Finding my place\n\nI didn’t code much for High Seas, and I wasn’t an active part of the community. I was barely a member. Then, a few months later, I actually received the prizes High Seas had promised: stickers, a Raspberry Pi, and an SD card.\n\nThat confirmed it for me: this was a real community of teenagers, built around helping teenagers. Through the conversations on Slack, I began to understand what I could miss out on if I didn’t take it seriously.\n\nFor a while, though, I wasn’t very active with coding. I had the workload of university, and I couldn’t find a YSWS that interested me.\n\nWhat’s a YSWS? It’s Hack Club’s model for rewarding teenage developers. You track the time you spend building, usually with Hackatime, Hack Club’s own time-tracking software built on WakaTime, or with whatever tool the program specifies, and earn prizes that help you build more, according to that YSWS’s terms.\n\nAnyway, I digress. There’s just so much to talk about!\n\n## More than coding\n\nFor most of 2025, I became an active member of the Slack community. I helped with program reviews, made friends, hosted lock-in huddles and game nights, and contributed to Hack Club’s open-source projects.\n\nI met so many amazing people and made some of my best friends. I got help with projects I was working on, and I even gained some work experience through contracting.\n\n## Finally, Flavortown\n\nIn 2026, I realized I still hadn’t fulfilled the original reason I joined Hack Club: that MacBook and iPad still weren’t mine. So I locked in on Flavortown, and by the end, I had earned both, along with some development tools.\n\nI spent more than **280 hours building projects** and earned an average multiplier of **24×**, putting me among the top 10% of participants. I also picked up new skills, like working with feedback and tailoring products to the people they’re meant for.\n\nFlavortown used a voting model, so I had to consciously build my apps with teenagers aged 13–18 in mind. I wanted to make things they’d enjoy and, hopefully, vote for. It was a great experience overall.\n\n## What I’m taking with me\n\nThe main point of this article is to document my Hack Club journey. It really wasn’t all about the prizes. My life has changed for the better since I stumbled upon that email two years ago.\n\nHack Club is one of the best things that has happened to me. Even though I’ve aged out of the community and expect to gradually distance myself from it, I’ve made a conscious effort to give back to the community that gave me so much. I’ve done that by organizing YSWS programs and spreading the word, so more teenagers like me can benefit from them.\n\nLooking back, I can trace so much of my growth to the people, projects, and opportunities I found through Hack Club. I may have joined hoping to earn a MacBook, but I found a community that helped me learn, build, and belong.\n\nIf I could tell my October 2024 self anything, I’d say: **you came for the prizes, but found something much bigger. Keep showing up, and when you can, help someone else find their way in, too.**";

export default function BlogPost() {
  const publishedDate = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${metadata.date}T12:00:00`));

  return (
    <article className="mx-auto max-w-3xl pb-8">
      {metadata.coverImage ? (
        <img
          src={metadata.coverImage}
          alt=""
          className="mb-10 max-h-[460px] w-full border border-neutral-800 object-cover"
        />
      ) : null}
      <header className="mb-9 border-b border-neutral-800 pb-8">
        <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
          <time dateTime={metadata.date}>{publishedDate}</time>
          <span aria-hidden="true">·</span>
          <span>{metadata.readTime} min read</span>
        </div>
        <h1 className="mb-5 text-3xl font-bold leading-tight text-white md:text-5xl">{metadata.title}</h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">{metadata.excerpt}</p>
        {metadata.tags.length ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {metadata.tags.map((tag) => (
              <span key={tag} className="border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs font-semibold text-neutral-300">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </header>
      <BlogMarkdown content={content} />
    </article>
  );
}
