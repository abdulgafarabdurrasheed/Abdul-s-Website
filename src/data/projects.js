const projects = [
  {
    slug: 'vanguard-ssa',
    name: 'Vanguard SSA',
    mark: 'V',
    category: 'Space systems · Simulation',
    summary: 'A browser-based space situational awareness prototype for visualizing Earth, satellite orbits, and tracked debris.',
    overview: 'I built Vanguard as a full-stack orbital visualization experiment. A React Three.js interface renders the scene while a Rust service calculates satellite positions and streams updates to the browser.',
    coverImage: 'https://stardance.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NTIyODEwLCJwdXIiOiJibG9iX2lkIn19--87918314a9c14c27e2af63515ef99469d1abd9cb/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbMTYwMCw5MDBdLCJzYXZlciI6eyJzdHJpcCI6dHJ1ZSwicXVhbGl0eSI6NzV9fSwicHVyIjoidmFyaWF0aW9uIn19--5394ecd620f1b8ee9be71be3f37cd22b8a88953c/Screenshot%202026-10-28%20at%208.50.53%E2%80%AFPM.png',
    media: [
      {
        type: 'video',
        url: 'https://stardance.hackclub.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6NTAzMzQ5LCJwdXIiOiJibG9iX2lkIn19--c9139322d61777a6e4e18027f4822f153639c7de/Screen%20Recording%202026-10-18%20at%202.42.32%E2%80%AFPM.mov',
        caption: 'A devlog clip showing the simulation speed controls in the orbital scene.',
        sourceUrl: 'https://stardance.hackclub.com/projects/50131',
      },
      {
        type: 'video',
        url: 'https://stardance.hackclub.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6MzgzNzc4LCJwdXIiOiJibG9iX2lkIn19--fb40066c2da3d020ff341c2d8eabb171b358dd0d/Screen%20Recording%202026-09-04%20at%2010.46.28%E2%80%AFPM.mov',
        caption: 'A development recording of Vanguard’s satellite collision detection visualization.',
        sourceUrl: 'https://stardance.hackclub.com/projects/50131',
      },
    ],
    highlights: [
      {
        title: 'Orbital mechanics in the loop',
        body: 'The Rust service reads Two-Line Element data and uses SGP4 to estimate satellite positions, then sends trajectory updates over WebSockets.',
      },
      {
        title: 'A navigable 3D scene',
        body: 'Earth, satellites, and debris are shown together, with controls for simulation speed and Earth-fixed or inertial reference frames.',
      },
      {
        title: 'A clear prototype boundary',
        body: 'The current telemetry input is simulated. Collision alerts are for demonstration only and are not suitable for operational tracking or avoidance decisions.',
      },
    ],
    tech: ['Rust', 'Axum', 'SGP4', 'WebSockets', 'React', 'Three.js'],
    repository: 'https://github.com/abdulgafarabdurrasheed/Vanguard-SSA',
    demoUrl: 'https://vanguard.monkeydluffy1.hackclub.app/',
  },
  {
    slug: 'nodescript',
    name: 'NodeScript',
    mark: 'N',
    category: 'Developer tools · Visual programming',
    summary: 'A browser-based visual programming environment where you build and run programs by connecting nodes instead of typing code.',
    overview: 'NodeScript turns programming concepts into a canvas. Users place nodes, configure values, connect typed ports, and run the resulting graph through an interpreter with live visual feedback.',
    coverImage: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6Mjk5MDQ0LCJwdXIiOiJibG9iX2lkIn19--e9fd6942eb2256b23fe5e12801d600ce800aec02/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbMTYwMCw5MDBdLCJzYXZlciI6eyJxdWFsaXR5Ijo3NX19LCJwdXIiOiJ2YXJpYXRpb24ifX0=--e1c099dc3b3ede0a57c31b841a240df4cd7de53e/pasted-2026-04-16T23-12-20-017Z.png',
    media: [
      {
        type: 'image',
        url: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MzA4NTgwLCJwdXIiOiJibG9iX2lkIn19--3b2ad3637f72da4961a06cd28ebc655941a2484b/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbODAwLDgwMF0sInNhdmVyIjp7InN0cmlwIjp0cnVlLCJxdWFsaXR5Ijo3NX19LCJwdXIiOiJ2YXJpYXRpb24ifX0=--3563e085e5318e3569b4ee766a7b0e6d90e7fb38/Screenshot%202026-04-23%20at%2013.30.21.png',
        alt: 'NodeScript visual programming canvas with connected nodes',
        caption: 'The graph editor, captured while adding undo and redo support.',
        sourceUrl: 'https://flavortown.hackclub.com/projects/16963',
      },
      {
        type: 'video',
        url: 'https://flavortown.hackclub.com/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6Mjk5MDE2LCJwdXIiOiJibG9iX2lkIn19--d400a6d00324f28f6f31057ff5c291110a198e6a/Visual%20Programming%20-%20Google%20Chrome%202026-04-17%2000-04-26.mp4',
        caption: 'A browser recording from the NodeScript build log.',
        sourceUrl: 'https://flavortown.hackclub.com/projects/16963',
      },
    ],
    highlights: [
      {
        title: 'A language, not just a canvas',
        body: 'The project includes an interpreter and 19 node types across math, logic, flow control, variables, input/output, and arrays.',
      },
      {
        title: 'Execution you can follow',
        body: 'Connected nodes use typed Bezier wires, and the interface highlights nodes as the program runs. A built-in console shows log, info, warning, and error output.',
      },
      {
        title: 'Friendly first run',
        body: 'An interactive tutorial introduces the canvas and a ready-made graph demonstrates a loop that adds the numbers 1 through 10.',
      },
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Custom interpreter'],
    repository: 'https://github.com/abdulgafarabdurrasheed/Visual-Programing',
    demoUrl: 'https://visualprogramming.netlify.app/',
  },
  {
    slug: 'hack-club-nigeria',
    name: 'Hack Club Nigeria Outreach Hub',
    mark: 'NG',
    category: 'Community · Full-stack web',
    summary: 'A Nigeria-focused guide and outreach workspace that helps people start and sustain teen-led maker communities.',
    overview: 'I built a public guide for teens, educators, families, and volunteers, alongside a private workspace for organizers to track school conversations, visits, blockers, and follow-ups.',
    highlights: [
      {
        title: 'Public information and organizer tools',
        body: 'Visitors can explore practical guides and recommend a school. Authorized organizers get a separate workspace for recording outreach activity.',
      },
      {
        title: 'Careful access control',
        body: 'Accounts require approval by a database-backed super admin. The workspace uses PostgreSQL, NextAuth, and Drizzle rather than treating a public form as an admin system.',
      },
      {
        title: 'Clear responsibility boundaries',
        body: 'The hub supports local outreach; official Hack Club applications, eligibility, funding, and approvals remain with Hack Club Global.',
      },
    ],
    tech: ['Next.js', 'React', 'PostgreSQL', 'Drizzle ORM', 'NextAuth'],
    repository: 'https://github.com/abdulgafarabdurrasheed/HackClub-NG',
    demoUrl: 'https://hackclub-ng.onrender.com/',
  },
  {
    slug: 'venture',
    name: 'Venture · Ship 4 Trip',
    mark: '04',
    category: 'Program platform · Full-stack web',
    summary: 'A travel-themed Hack Club program site paired with a project submission, journaling, and review platform.',
    overview: 'Venture invites teen makers to build projects about exploration and travel. The repository includes the public program experience and a gated platform for participants, reviewers, and administrators.',
    highlights: [
      {
        title: 'Two connected product surfaces',
        body: 'A highly visual public site explains the program and its rules, while the participant platform handles projects, journals, and account-specific work.',
      },
      {
        title: 'More than a landing page',
        body: 'The wider system includes reviewer and administrator workflows, shop and order pages, notifications, and Airtable synchronization.',
      },
      {
        title: 'A broad integration surface',
        body: 'The React client works with an Express server and PostgreSQL database, with Hack Club sign-in and external program services.',
      },
    ],
    tech: ['React', 'Express', 'PostgreSQL', 'Airtable', 'Hack Club OAuth'],
    repository: 'https://github.com/abdulgafarabdurrasheed/venture',
  },
  {
    slug: 'football-tournament-manager',
    name: 'Football Tournament Manager',
    mark: 'FT',
    category: 'Sports · Real-time web app',
    summary: 'A full-stack app for creating tournaments, recording matches, and following standings and player statistics live.',
    overview: 'This project brings the logistics of a football competition into one place: tournament setup, fixtures, match results, league tables, player stats, and invitations.',
    coverImage: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NTYzODEsInB1ciI6ImJsb2JfaWQifX0=--fbd44c0aba40a6f847ab8cd9e161045dd59237bf/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbMTYwMCw5MDBdLCJzYXZlciI6eyJxdWFsaXR5Ijo3NX19LCJwdXIiOiJ2YXJpYXRpb24ifX0=--e1c099dc3b3ede0a57c31b841a240df4cd7de53e/Screenshot%202026-01-11%20004924.jpg',
    media: [
      {
        type: 'video',
        url: 'https://flavortown.hackclub.com/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MTIxNTk0LCJwdXIiOiJibG9iX2lkIn19--b2bcfcdc8f2ce764af0e0b9e1970f77dc3d6dc7d/football-tournament-manager%20-%20Google%20Chrome%202026-02-16%2016-48-03.mp4',
        caption: 'A walkthrough of the football tournament manager.',
        sourceUrl: 'https://flavortown.hackclub.com/projects/7401',
      },
    ],
    highlights: [
      {
        title: 'Tournament rules are handled',
        body: 'It supports league, knockout, and hybrid formats, with score entry for extra time, penalties, two-leg aggregates, and away-goal rules.',
      },
      {
        title: 'Updates reach everyone',
        body: 'Supabase Realtime pushes score, standings, and participant changes to viewers; React Query refreshes cached data as events arrive.',
      },
      {
        title: 'A complete demo journey',
        body: 'A 10-step guided tour walks through a sample Premier League season, from the dashboard to fixtures, stats, and tournament creation.',
      },
    ],
    tech: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'React Query', 'Zustand'],
    repository: 'https://github.com/abdulgafarabdurrasheed/football-tournament-manager',
    demoUrl: 'https://football-tournamnet-manager.netlify.app/',
  },
  {
    slug: 'efooty-director',
    name: 'E.F.O.O.T.Y. Director',
    mark: 'EO',
    category: 'AI · Product dashboard · Satire',
    summary: 'A project management dashboard disguised as a sports league—and a parody of overbearing enterprise software.',
    overview: 'E.F.O.O.T.Y. stands for Enterprise Framework for Objective & Outcome Tracking Yields. Under the corporate-dystopian jokes, it tracks teams, sprint cycles, delivery metrics, and project performance.',
    coverImage: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MzEwMzMyLCJwdXIiOiJibG9iX2lkIn19--8d227864967abfe6dc632d84acb2bd2793c5bfe8/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbMTYwMCw5MDBdLCJzYXZlciI6eyJzdHJpcCI6dHJ1ZSwicXVhbGl0eSI6NzV9fSwicHVyIjoidmFyaWF0aW9uIn19--e1c099dc3b3ede0a57c31b841a240df4cd7de53e/pasted-2026-04-23T21-52-05-519Z.png',
    media: [
      {
        type: 'image',
        url: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MzI1Nzg5LCJwdXIiOiJibG9iX2lkIn19--ac6c70d77a439cb50c9d4ac871464ec8ac4988dd/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbODAwLDgwMF0sInNhdmVyIjp7InN0cmlwIjp0cnVlLCJxdWFsaXR5Ijo3NX19LCJwdXIiOiJ2YXJpYXRpb24ifX0=--3563e085e5318e3569b4ee766a7b0e6d90e7fb38/Screenshot%202026-05-01%20at%2005.21.08.png',
        alt: 'E.F.O.O.T.Y. dashboard email summary interface',
        caption: 'A screenshot from the devlog introducing the AI email summary feature.',
        sourceUrl: 'https://flavortown.hackclub.com/projects/21128',
      },
    ],
    highlights: [
      {
        title: 'A coherent product metaphor',
        body: 'Teams become pods, sprint outcomes become league tables, and squad formation tools turn project staffing into a football-style lineup.',
      },
      {
        title: 'Useful dashboard interactions',
        body: 'The app combines a drag-and-drop sprint pipeline, live leaderboard, analytics, and a visual squad builder.',
      },
      {
        title: 'AI inside the satire',
        body: 'Gemini-powered reviews, coaching insights, project questions, and executive-style email digests extend the parody into working features.',
      },
    ],
    tech: ['React', 'Firebase', 'Gemini AI', 'Recharts', 'Drag and drop'],
    repository: 'https://github.com/abdulgafarabdurrasheed/efooty-manager',
    demoUrl: 'https://efooty.netlify.app/',
  },
  {
    slug: 'neon-type',
    name: 'Neon Type',
    mark: 'NT',
    category: 'Game · Creative coding',
    summary: 'A cyberpunk survival typing game where your health drains, words restore it, and clean typing builds overdrive combos.',
    overview: 'Neon Type makes typing a fast arcade loop. Players race against a draining health bar, chain accurate words, and try to survive as the difficulty rises.',
    coverImage: 'https://flavortown.hackclub.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MTI3NzE2LCJwdXIiOiJibG9iX2lkIn19--fc4dc8df7eee7a3eb9a7e3daa3b492012dd5f3e0/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJ3ZWJwIiwicmVzaXplX3RvX2xpbWl0IjpbMTYwMCw5MDBdLCJzYXZlciI6eyJzdHJpcCI6dHJ1ZSwicXVhbGl0eSI6NzV9fSwicHVyIjoidmFyaWF0aW9uIn19--e1c099dc3b3ede0a57c31b841a240df4cd7de53e/banner.jpg',
    media: [
      {
        type: 'video',
        url: 'https://flavortown.hackclub.com/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MjA4NjA3LCJwdXIiOiJibG9iX2lkIn19--67a284dad6b10e0cd82e4b6a3934308044838b6b/NeonType%20-%20Type%20to%20Survive%20-%20Google%20Chrome%202026-02-23%2022-11-17.mp4',
        caption: 'A gameplay recording from the Neon Type devlog.',
        sourceUrl: 'https://flavortown.hackclub.com/projects/13698',
      },
    ],
    highlights: [
      {
        title: 'Audio made in the browser',
        body: 'Key clicks, errors, completion sounds, and power-up cues are synthesized with the Web Audio API, so the game needs no sound-file library.',
      },
      {
        title: 'A responsive game feel',
        body: 'Character-level feedback, screen shake, particle bursts, confetti, and a five-second MAXIMUM OVERDRIVE power-up react to the player’s input.',
      },
      {
        title: 'Progress and replay',
        body: 'Difficulty increases as players advance; end screens show WPM, accuracy, combo records, ranks, and saved personal bests.',
      },
    ],
    tech: ['React', 'TypeScript', 'Framer Motion', 'Web Audio API', 'Canvas'],
    repository: 'https://github.com/abdulgafarabdurrasheed/Neon-Typing',
    demoUrl: 'https://neon-type1.netlify.app/',
  },
  {
    slug: 'scrapbook-daily',
    name: 'Scrapbook Daily',
    mark: 'SD',
    category: 'Rust · Slack automation · AI',
    summary: 'A personal Slack bot that gathers evidence from a day’s work and prepares an editable Scrapbook post draft.',
    overview: 'The bot combines the owner’s selected Slack messages with public GitHub activity and Hackatime stats, then uses recent Scrapbook posts as style examples to prepare a sourced draft.',
    highlights: [
      {
        title: 'Draft-first publishing',
        body: 'The bot sends the draft in a Slack DM for editing. It does not publish automatically; the owner attaches an image and explicitly chooses to publish.',
      },
      {
        title: 'Scoped data collection',
        body: 'It processes only messages written by the configured owner, on the selected channels and requested date. The bot must be invited to each channel.',
      },
      {
        title: 'A practical single-user service',
        body: 'A Rust web service handles Slack interactions and integrations, while SQLite stores draft text, evidence links, and the selected image reference.',
      },
    ],
    tech: ['Rust', 'Axum', 'Slack API', 'SQLite', 'GitHub API', 'Hackatime'],
    repository: 'https://github.com/abdulgafarabdurrasheed/scrapbook-daily',
  },
];

export default projects;
