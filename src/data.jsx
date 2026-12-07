// Portfolio content: Mark Al S. Alejandro (facts as of the live site, 2026-10-06;
// page restructured 2026-12-06)
const PORTFOLIO = {
  // Mark wants "Mark Al Alejandro" everywhere on the page (2026-12-08).
  name: "Mark Al Alejandro",
  shortName: "Mark Al Alejandro",
  role: "Operations Integrator",
  location: "Quezon City, Philippines",
  // Contact is off for now (Mark, 2026-12-08). This file is served as-is, so the values are
  // removed here, not just hidden. To bring them back, copy them from commit 9a704a5.
  email: null,
  phone: null,
  linkedin: null,
  timeZone: "UTC+8",

  hero: {
    kicker: "Operations integrator in Quezon City, Philippines. Open to part-time and freelance work.",
    // Two-tone headline, one line each: the first in ink, the second in gray. Short on purpose:
    // it is the eye-catching part. The sentence below carries what I actually do (2026-12-08).
    first: "Messy processes in.",
    second: "Working systems out.",
    now: "I run day-to-day operations for small US businesses and turn the work into written workflows that hold up. Right now that means transaction coordination for Imagine SD, a San Diego brokerage, and social posts and brand video for MedsPLUS.",
    // What the TC system produces, as a silent loop (poster = the drafted update, for reduced motion).
    // The real tracker is the TC row's cover, one click away. Clicking opens its project.
    shot: {
      src: "images/loop-tc.jpg",
      video: "images/loop-tc.mp4",
      w: 1600,
      h: 1000,
      // Phone cut (4:5), framed on the status column and the drafted update so its type reads at 360 px
      phone: { src: "images/loop-tc-phone.jpg", video: "images/loop-tc-phone.mp4", w: 720, h: 900 },
      alt: "An escrow email arrives, the matching rows in the documents tracker update on their own, and a broker update is drafted for review",
      caption: "An email from escrow comes in, the deal file updates itself and the broker update is drafted for my review. Recreated with sample data. The real tracker is in the case study.",
      project: "tc",
    },
  },

  // Work is grouped by who it was for. Each group lists project ids in the order shown.
  // The fields I work in, in the order I want to be hired for them (Mark, Nov 21).
  // Each project lists the lanes it proves, and the Work filter uses them.
  lanes: [
    { id: "systems", label: "Systems and automation" },
    { id: "tc", label: "Transaction coordination" },
    { id: "marketing", label: "Social, video and marketing", more: { href: "#video", text: "The reels are in Video, below" } },
    // Hidden until Mark decides whether the current EA role appears (question 3).
    { id: "ea", label: "Executive and admin support", hidden: true },
  ],

  groups: [
    {
      name: "Imagine SD",
      context: "San Diego residential brokerage. Since October 2023: transaction coordination, CRM, marketing and back office.",
      projects: ["tc", "crm"],
    },
    {
      name: "MedsPLUS Consulting",
      context: "Pharmacist-led healthcare company. Since June 2023: business development first, now product, social and brand video.",
      projects: ["social", "connect"],
    },
    {
      name: "My own systems",
      context: "What I run my own client work on.",
      projects: ["personalos", "operating"],
    },
  ],

  // Smaller pieces: one line each, no image row. Each opens its dialog.
  also: ["website", "govcon", "wholesale"],

  // Every gallery image is 1600x1000 (16:10) on the same dark stage, so wells show them
  // at one size with nothing cropped. `cover` picks the gallery image used on the page.
  projects: [
    {
      id: "tc",
      lanes: ["tc", "systems"],
      title: "Transaction coordination system",
      subtitle: "Claude skills for deal files",
      year: "2026",
      stack: ["Claude Cowork", "Claude Code", "Notion", "DocuSign"],
      desc: "Claude skills that track every deal file, flag what is missing or due, and draft the updates the broker needs. In November 2026 it carried a seller-side listing from contract to close.",
      result: { num: "~50%", label: "less manual status checking, about 1.5 hours a day with deals open (my estimate)" },
      cover: 2,
      gallery: [
        { src: "images/loop-tc.jpg", video: "images/loop-tc.mp4", note: "Recreated with sample data", caption: "An escrow email comes in, the matching documents update on their own and the broker update is drafted for my review (recreated with sample data)" },
        { src: "images/tc-documents-tracker-v2.png", caption: "The real documents tracker on a live deal, April 2026: status, timeline and deadline for every document (transaction column blurred)" },
        { src: "images/tc-skill-suite-page.png", caption: "The tc-sync skill in Claude Cowork: one orchestrator that routes to sub-skills for email, documents, new files and closings" },
        { src: "images/tc-notion-hub-v2.png", caption: "The Notion hub the agent keeps up to date (April 2026 version)" },
      ],
      caseStudy: {
        problem: "A brokerage usually has several deals open at once, and each one carries a dozen or more dated deadlines across the client, escrow, the lender and the other agent. Checking the status of every file by hand ate hours each week, and one missed contingency date can put a client's deposit at risk.",
        approach: [
          "Built a set of Claude skills around the daily routine: start-of-day and end-of-day reviews, an inbox scan that matches incoming documents to each file, checklist updates, new-file setup and closing, all written back to one Notion hub",
          "Wrote the rules the skills follow: calendar versus business-day deadline math, a fixed document status vocabulary, and a hard stop on any email carrying wire instructions",
          "Drafted broker updates that carry only deadlines, changes and items that need action, so a status check takes seconds",
        ],
        outcome: [
          "Cut manual status checking by about 50% on active files, roughly 1.5 hours a day (my estimate)",
          "Missing documents and deadline risks surface before they are due, not after",
          "Every active file has one written status that anyone on the team can read",
        ],
        metrics: [
          { num: "~50%", label: "less manual status checking" },
          { num: "1.5h", label: "saved per day with deals open" },
        ],
      },
    },
    {
      id: "crm",
      lanes: ["systems", "tc"],
      title: "CRM dashboard",
      subtitle: "a Base44 rebuild",
      year: "2024 to now",
      stack: ["Base44", "Follow Up Boss", "Luxury Presence"],
      desc: "A custom internal dashboard that gives the team one place for leads, clients and transactions, replacing the team's Monday.com subscription and working on top of Follow Up Boss.",
      result: { num: "~30%", label: "lower platform cost. It replaced Monday.com and became the team's main system within two weeks" },
      gallery: [
        { src: "images/loop-crm.jpg", video: "images/loop-crm.mp4", note: "Recreated with sample data", caption: "The CRM pipeline in motion: a new seller deal lands and a follow-up task is created (recreated with sample data)" },
        { src: "images/crm-pipelines-v2.png", caption: "Pipelines: lead stages from New Lead onward (deal value and card blurred)" },
      ],
      caseStudy: {
        problem: "The team was juggling Luxury Presence, SIDE Okta, Follow Up Boss and other tools with no single view of leads, clients or transactions. Handoffs leaked, and follow-up was hard to keep up.",
        approach: [
          "Built a custom dashboard on Base44 around the team's lead and transaction workflow",
          "Moved lead management into cleaner Follow Up Boss routines, and trained the team on them",
          "Added CRM activity reviews and workflow automations",
        ],
        outcome: [
          "Replaced the team's Monday.com subscription and became the main lead and transaction system within two weeks",
          "Leads, clients and transactions in one view, day to day",
        ],
        metrics: [
          { num: "2 weeks", label: "to team-wide use" },
          { num: "~30%", label: "lower platform cost" },
        ],
      },
    },
    {
      id: "govcon",
      lanes: ["systems"],
      line: "Imagine SD, 2026. For the owner's question on selling to government buyers: research on how federal and institutional buyers purchase textiles and furniture (award data, sample bids, profiles of 14 top suppliers, a directory of 240 contract portals), plus a bid monitor tested on a demo workspace.",
      title: "GovCon bid pipeline",
      year: "2026",
      stack: ["SAM.gov", "AI scoring"],
      desc: "Screens federal contract listings against a company's qualification gates, then carries the ones worth chasing through intake, approvals and award. Built and tested locally on a demo workspace. Not live yet.",
      gallery: [
        { src: "images/govcon-pipeline-board.png", caption: "GovCon Hub pipeline board in its demo workspace (fictional pursuits and names), with the stage gate for one pursuit" },
      ],
    },
    {
      id: "social",
      lanes: ["marketing"],
      title: "Social design system",
      subtitle: "six templates, one brand",
      year: "2026",
      wide: true,
      stack: ["Claude Design", "Remotion"],
      desc: "Six locked post templates with swappable slots, so a new MedsPLUS post is a slot change instead of a new design.",
      result: { num: "25+", label: "posts shipped from the six templates" },
      gallery: [
        { src: "images/meds-social-wall.jpg", caption: "Eight published posts from the template system" },
        { src: "images/meds-social-template-dark.png", caption: "Wellness Friday: Dark Spotlight master" },
        { src: "images/meds-social-template-cream.png", caption: "Wellness Friday: Editorial Cream, the paired light variant" },
      ],
      caseStudy: {
        problem: "Weekly social graphics were being designed one at a time. Output looked inconsistent post to post, and every new asset cost a full design cycle even when only the date and headline changed.",
        approach: [
          "Audited the published feed and pulled out the six post types that actually recur: Medical Minute, Wellness Friday, Awareness, Service Spotlight, Holiday, Community Spotlight",
          "Built each as a master template with the layout, color and type locked and only named slots editable, in two paired styles so the whole series stays visually related",
          "Documented the library and the reuse commands so a post can be produced without reopening the design decisions",
          "Extended the same brand tokens into short-form video, so motion and static stay on one system",
        ],
        outcome: [
          "New posts are a slot swap instead of a design cycle",
          "Consistent brand treatment across every post in the run",
          "The same tokens now drive both the static graphics and the video",
        ],
        metrics: [
          { num: "6", label: "reusable templates" },
          { num: "25+", label: "posts shipped" },
        ],
      },
    },
    {
      id: "connect",
      lanes: ["systems"],
      title: "MedsPLUS Connect",
      subtitle: "internal clinical web app",
      year: "2024 to 2026",
      stack: ["React", "Supabase", "HubSpot"],
      desc: "A React and Supabase web app that puts pharmacy workflows, GLP-1 program tracking, genomics data and patient records in one place.",
      result: { num: "100%", label: "of clinical staff used it from the first rollout" },
      gallery: [
        { src: "images/loop-connect.jpg", video: "images/loop-connect.mp4", note: "Recreated with sample data", caption: "Connect in motion: a prescription is marked dispensed and pending orders update (recreated with sample data)" },
        { src: "images/meds-connect-command-center-v2.png", caption: "Command Center: pharmacy, GLP-1, genomics and education modules" },
        { src: "images/meds-connect-pharmacy-v2.png", caption: "Pharmacy Dashboard: prescription status, cost avoidance, refill distribution" },
      ],
      caseStudy: {
        problem: "A team of under ten was running community health programs, pharmacy services and grant-funded projects across at least four tools that didn't talk to each other: deliveries in one platform, leads in HubSpot, refills in a separate app, and SOPs and messages spread across more. The same details were entered more than once, and the links between tools lived in people's heads, which is a real risk on a team that small.",
        approach: [
          "Designed the app and kept refining it with the team after launch",
          "Built the core modules: sign-in with role-based access, patient and pharmacy records, and internal messaging",
          "Connected it to Make and Zapier automations so intake needs less manual handling",
        ],
        outcome: [
          "Adopted by 100% of clinical staff from the first rollout",
          "One source of truth for prescription, GLP-1 and patient data across the team",
          "Less manual data handling in intake",
        ],
        metrics: [
          { num: "100%", label: "clinical staff adoption" },
          { num: "4+", label: "workflows centralized" },
        ],
      },
    },
    {
      id: "website",
      lanes: ["marketing"],
      line: "MedsPLUS, 2024. Rebuilt the site for usability and lead generation: 35% longer sessions and 20% more lead form conversions.",
      title: "Website rebuild",
      year: "2024",
      stack: ["WordPress", "Google Analytics", "SEMrush"],
      desc: "Rebuilt the MedsPLUS site for usability and lead generation.",
      result: { num: "35%", label: "longer average sessions, and 20% more lead form conversions" },
      gallery: [
        { src: "images/meds-website-home.jpg", caption: "Rebuilt homepage hero" },
      ],
    },
    {
      id: "personalos",
      lanes: ["systems"],
      title: "Personal OS",
      subtitle: "one home for clients, deals and my team",
      year: "2026 to now",
      stack: ["Next.js", "Local database", "Claude", "Gmail"],
      desc: "A local web app I built to run my week. The daily view of what is due and a page for every deal are in daily use. An inbox sorted by client and Sidelines, a shared desk where my two part-time assistants take work and hand it back, are built and in testing.",
      gallery: [
        { src: "images/os-home.jpg", caption: "What is Up?: today's tasks, deal deadlines and who I'm waiting on, in one list (sample data)" },
        { src: "images/os-deal.jpg", caption: "A deal page: stage tracker, my tasks, contract deadlines, checklist and contacts (sample data)" },
        { src: "images/os-sidelines.jpg", caption: "Sidelines, manager view, in the test build: who is on shift, what needs me and what goes to Claude (names changed)" },
        { src: "images/os-sidelines-tasks.jpg", caption: "Sidelines task table, in the test build: every task has one owner, a due date and a client (names changed)" },
      ],
      caseStudy: {
        problem: "My work spans two clients, a brokerage's deal files, my own projects and two part-time assistants. Tasks lived in email, deal folders and chat, and the assistants had no single place to pick up work, ask questions and hand it back.",
        approach: [
          "Built one app that runs on my own computer, with a local database and nothing exposed to the internet",
          "Made the home page answer one question, what is up today: tasks, deal deadlines and items waiting on other people, sorted by urgency",
          "Gave each deal a page with a stage tracker, deadline calendar, document checklist, contacts and an activity log",
          "Built Sidelines for my assistants: they time in, a sync reads new client email and proposes tasks, I accept them, and each task has one owner until it is handed in",
          "Kept it read-only toward the outside: the app reads email and drafts, and I do every send",
        ],
        outcome: [
          "One screen tells me what to do first each morning",
          "Sidelines, my assistants' own desk, is built and in testing before it replaces working from my inbox",
          "Client data stays on my computer, and nothing is sent without me",
        ],
      },
    },
    {
      id: "operating",
      lanes: ["systems"],
      title: "One agent, many playbooks",
      subtitle: "how my AI work actually runs",
      year: "December 2026",
      stack: ["Claude Code", "Agent skills", "Playbooks"],
      desc: "One AI agent does my operations work from a library of playbooks. Nothing is sent, posted or published without my approval, and client-facing work gets an independent review first. I got here by measuring my old 26-agent setup and finding that most of its effort went into agents managing other agents.",
      result: { num: "10", label: "new design rules from one week of reference videos, each with a picture" },
      gallery: [
        { src: "images/operating-before-after.jpg", caption: "Before and after, measured from my own run logs: 26 agent seats in October, one agent with playbooks in December" },
        { src: "images/operating-model-diagram.jpg", caption: "The loop: request, load the playbook index, do, check, deliver. Corrections and references feed back as lessons" },
      ],
      caseStudy: {
        problem: "In October 2026 I ran 26 agent seats: department heads, managers and a reviewer for every department. When I measured it, about two thirds of roughly 426 model runs were agents reviewing or managing other agents, and the four department entry points had not been used once in about 314 working sessions.",
        approach: [
          "Replaced the org chart with one primary agent that does the work end to end, so no context is lost in handoffs",
          "Wrote one index of playbooks with a line saying when to load each, so a task reads only the rules it needs",
          "Kept independent review, but only for client-facing, legal, money or personal-data work",
          "Put guardrails in settings rather than prompts: risky deletes, pushes and sends always ask me first",
          "Turned every correction and every design reference I study into a lesson or a rule the agent reads on its next run",
        ],
        outcome: [
          "The old org is archived intact, and every live entry point leads to the playbooks",
          "A fresh agent session finds the right playbook for a task without being told",
          "Design work runs through an expert critique before I see it",
        ],
        metrics: [
          { num: "26", label: "agent seats retired" },
          { num: "49", label: "lessons with pictures" },
        ],
      },
    },
    {
      id: "wholesale",
      lanes: ["ea", "systems"],
      line: "A US golf apparel brand, September 2026. Claude agents that found and vetted wholesale buyers and left ready-to-send drafts for the owner. The engagement has ended.",
      title: "Wholesale lead pipeline and CRM",
      year: "September 2026",
      stack: ["Claude agents", "Hunter", "Supabase"],
      desc: "Claude agents that found and vetted wholesale buyers for the brand, verified emails through Hunter and left ready-to-send drafts for the owner to review. I also started a Supabase CRM to replace the sales spreadsheet. The engagement ended in September 2026.",
      gallery: [
        { src: "images/wholesale-pipeline-outline.png", caption: "Outline of the workflow, redrawn with no client data" },
      ],
    },
    {
      // Shown from the Video section, not from a client group: the reels span several brands.
      id: "video",
      lanes: ["marketing"],
      title: "Short-form brand video",
      subtitle: "built in code",
      year: "2026 to now",
      stack: ["Remotion", "HyperFrames", "React"],
      desc: "Reels produced as React components rendered frame by frame to MP4. A new cut is a data change, and one source ships every aspect ratio.",
      gallery: [
        { src: "images/reels-frames.jpg", caption: "Imagine SD neighborhood spotlight and MedsPLUS Wellness Friday, frames rendered from the project" },
        { src: "images/reels-one-source-code.png", caption: "The same data file drives every format" },
      ],
      caseStudy: {
        problem: "Short-form video is the format clients ask for most and the slowest to produce by hand. Every platform wants a different aspect ratio, and every re-cut means going back into a timeline.",
        approach: [
          "Built a composition system where a piece is authored once and registered at multiple aspect ratios, sized from a shared unit so type stays consistent across formats",
          "Moved copy, figures, colors and timing into typed data files, so a revision is an edit to a value rather than a re-edit",
          "Imported each client's real brand tokens from their existing design system, so a piece cannot drift off-brand",
          "Wrote the captions and the music generator in the same repo: burned-in captions for muted autoplay plus a real subtitle track for accessibility",
        ],
        outcome: [
          "Reformatting for a new platform is a parameter, not a rebuild",
          "Recurring posts regenerate from a copy change in minutes",
          "Every piece ships a platform-safe cut that keeps text clear of the Reels and TikTok interface",
        ],
        metrics: [
          { num: "3", label: "aspect ratios, one source" },
          { num: "13", label: "pieces built in code (Remotion and HyperFrames)" },
        ],
      },
    },
  ],

  // Short-form video. Files live in mark-reels-site. Absolute URLs on purpose, so no
  // video binaries ever enter this repo. While siteUrl is null the Video section and its
  // nav link are skipped.
  reels: {
    siteUrl: "https://mark-reels-site.vercel.app",
    lede: "Reels I build in code with Remotion and HyperFrames, for clients and as spec work: components rendered frame by frame to MP4. The same brand tokens drive the video and the posts.",
    project: "video",
    items: [
      { slug: "medsplus-wellness-friday", title: "Wellness Friday event teaser", brand: "MedsPLUS and LIV", format: "9:16", duration: "0:12" },
      { slug: "medsplus-template-system", title: "Six templates, one system", brand: "MedsPLUS", format: "9:16", duration: "0:24" },
      { slug: "imaginesd-neighborhoods", title: "Neighborhood spotlight", brand: "Imagine SD, spec work", format: "9:16", duration: "0:20" },
      { slug: "made-in-code", title: "Made in code: a 3D gauge", brand: "Process", format: "9:16", duration: "0:06" },
      { slug: "self-three-ratios", title: "One component, three formats", brand: "How I build them", format: "16:9", duration: "0:20" },
    ],
  },

  // Logo files are in images/tools/ (Simple Icons, CC0). Brand color shows on hover and as a
  // workflow step lights up. null = the brand color is black, so ink is used instead.
  logos: {
    claude: "D97757", notion: null, make: "6D00CC", n8n: "FF91AC",
    hubspot: "FF7A59", supabase: "3FCF8E", asana: "F06A6A", trello: "0052CC", google: "4285F4",
    wordpress: "21759B", figma: "F24E1E", loom: "625DF5", okta: "007DC1",
    googleanalytics: "E37400", semrush: "FF642D", gmail: "EA4335", meta: "0467DF",
  },

  // Tools grouped by how often I actually use them. `logo` is a file in images/tools/.
  // Tools without a free logo get a lettered tile (`mono`).
  tools: [
    {
      when: "Every day",
      items: [
        { name: "Claude and Claude Code", logo: "claude" },
        { name: "ChatGPT", mono: "GPT" },
        { name: "Notion and Notion AI", logo: "notion" },
        { name: "Make", logo: "make" },
        { name: "Zapier", mono: "Zp" },
        { name: "n8n", logo: "n8n" },
        { name: "HubSpot", logo: "hubspot" },
        { name: "Follow Up Boss", mono: "FUB" },
        { name: "Supabase", logo: "supabase" },
        { name: "Base44", mono: "B44" },
        { name: "Asana", logo: "asana" },
        { name: "Trello", logo: "trello" },
        { name: "Google Workspace", logo: "google" },
        { name: "Slack", mono: "S" },
        { name: "Zoom", mono: "Zm" },
      ],
    },
    {
      when: "Often",
      items: [
        { name: "Brokermint", mono: "Bm" },
        { name: "DocuSign", mono: "DS" },
        { name: "ZipForms", mono: "zF" },
        { name: "SIDE Okta", logo: "okta" },
        { name: "Radius Agent", mono: "R" },
        { name: "WordPress", logo: "wordpress" },
        { name: "Canva", mono: "C" },
        { name: "Figma", logo: "figma" },
        { name: "Loom", logo: "loom" },
      ],
    },
    {
      when: "Sometimes",
      items: [
        { name: "Google Analytics", logo: "googleanalytics" },
        { name: "Semrush", logo: "semrush" },
        { name: "Monday.com", mono: "M" },
      ],
    },
    {
      when: "Building with now",
      items: [
        { name: "Remotion", mono: "Rm" },
        { name: "HyperFrames", mono: "HF" },
      ],
    },
  ],
  skills: "Every day, beyond the tools: workflow design, SOPs, prompt writing, APIs and integration logic, executive and admin support.",

  // Workflows I built and run, each drawn as its SOP: what triggers it, the steps with the tool
  // that does each one, the checks and what it produced. Only work that is public on this page
  // already or is my own. Client systems from the current EA role stay private (that client's rule).
  // Step marks: `logo` (images/tools), `glyph` (brand icon pack) or `mono` (lettered tile).
  workflows: {
    lede: "Building workflows is the part of operations I like most. Each one starts as a written SOP, so the work survives a sick day, and then I automate the parts that repeat.",
    sopParts: [
      { glyph: "info", label: "What it is for" },
      { glyph: "clock", label: "How often" },
      { glyph: "checklist", label: "The steps" },
      { glyph: "folder", label: "Where it is logged" },
      { glyph: "success", label: "What to check" },
      { glyph: "chat", label: "Who to tell" },
    ],
    proof: { num: "10", label: "SOPs written in my first week as an executive assistant, from the team's recorded walkthroughs and notes" },
    items: [
      {
        id: "deal-sync",
        title: "Deal file, daily sync",
        for: "Imagine SD",
        often: "Every morning and evening while deals are open",
        steps: [
          { logo: "gmail", tool: "Gmail", text: "Mail arrives from escrow, the lender or the other agent" },
          { logo: "claude", tool: "Claude", text: "Each email and attachment is matched to its deal file" },
          { logo: "notion", tool: "Notion", text: "The document tracker and deadline list update" },
          { glyph: "warning", tool: "Flags", text: "Anything missing or coming due is flagged" },
          { glyph: "user", tool: "Me", text: "I review the drafted broker update and send it" },
        ],
        checks: [
          "Any email with wire instructions is a hard stop",
          "Deadlines are counted in calendar or business days, as the contract says",
          "Every document uses the same fixed status words",
        ],
        result: "About 50% less manual status checking, roughly 1.5 hours a day (my estimate)",
      },
      {
        id: "offers",
        title: "Offers and addendums",
        for: "Imagine SD",
        often: "On every open deal",
        steps: [
          { mono: "zF", tool: "ZipForms", text: "Draft the offer or addendum from the agreed terms" },
          { glyph: "user", tool: "Broker", text: "The broker approves any change to terms" },
          { mono: "DS", tool: "DocuSign", text: "Route it for signatures" },
          { mono: "Bm", tool: "Brokermint", text: "File the signed copy on the deal's checklist" },
          { logo: "notion", tool: "Notion", text: "Mark it fully executed in the tracker" },
        ],
        checks: [
          "No change to terms goes out without the broker's OK",
          "Nothing is ever signed on someone's behalf",
        ],
        result: "My routine on every deal I coordinate",
      },
      {
        id: "close-out",
        title: "Closing file reconciliation",
        for: "Imagine SD",
        often: "Once per deal, before the broker closes the file",
        steps: [
          { mono: "Bm", tool: "Brokermint", text: "Pull the brokerage checklist for the deal" },
          { glyph: "checklist", tool: "Cross-check", text: "Match every line against the deal's own document list" },
          { logo: "gmail", tool: "Gmail", text: "Find each missing signed copy in the deal's email" },
          { glyph: "upload", tool: "Upload", text: "Send the files in and attach each one to its line" },
          { glyph: "user", tool: "Broker", text: "The broker finalizes the commission and closes the file" },
        ],
        checks: [
          "A line is complete only when the right file is attached",
          "Lines that don't apply are removed, not left open",
        ],
        result: "Last run in December 2026: 4 missing documents found and attached, every checklist line complete",
      },
      {
        id: "post",
        title: "Weekly branded post",
        for: "MedsPLUS",
        often: "Every week",
        steps: [
          { glyph: "calendar", tool: "Calendar", text: "Pick the week's theme from the awareness calendar" },
          { glyph: "copy", tool: "Template", text: "Swap the slots in one of the six master templates" },
          { logo: "claude", tool: "Claude", text: "Draft the caption in the house voice" },
          { glyph: "check", tool: "Client", text: "The client approves the exact post" },
          { logo: "meta", tool: "Meta", text: "I schedule it" },
        ],
        checks: [
          "No stock medical photos, only real people and places",
          "Nothing posts without the client's approval",
        ],
        result: "25+ posts shipped from the six templates",
      },
      {
        id: "buyers",
        title: "Wholesale buyer research",
        for: "A US golf apparel brand (ended September 2026)",
        often: "Daily during the engagement",
        steps: [
          { glyph: "search", tool: "Accounts", text: "Pick target accounts that still have no contact" },
          { logo: "claude", tool: "Claude", text: "Agents search public sources for the right buyer" },
          { mono: "H", tool: "Hunter", text: "Check each email is a real mailbox" },
          { logo: "gmail", tool: "Gmail", text: "Leave a ready-to-send draft in the owner's inbox" },
          { logo: "supabase", tool: "Supabase", text: "Log every lead to the CRM" },
        ],
        checks: [
          "Never guess an email address",
          "The owner sends every email, not the agents",
        ],
        result: "Ran for the length of the engagement",
      },
      {
        id: "handoff",
        title: "Assistant hand-off",
        for: "My own system, Sidelines",
        often: "Every assistant shift",
        steps: [
          { logo: "gmail", tool: "Gmail", text: "New client email arrives" },
          { logo: "claude", tool: "Claude", text: "A sync reads it and proposes tasks" },
          { glyph: "user", tool: "Me", text: "I accept a task and give it one owner" },
          { glyph: "users", tool: "Assistant", text: "The assistant does it and hands it in" },
          { glyph: "check", tool: "Me", text: "I review it, and only I send anything out" },
        ],
        checks: [
          "Each task has one owner until it is handed in",
          "The app reads and drafts. It never sends",
        ],
        result: "Built and in testing",
      },
    ],
  },

  experience: [
    {
      when: "Nov 2026 to now",
      role: "Executive Assistant",
      at: "A US founder",
      body: "Executive assistant support for a founder: inbox and calendar, written updates and follow-through on open items.",
      bullets: [],
    },
    {
      when: "Oct 2023 to now",
      role: "Transaction Coordinator and Operations Support",
      at: "Imagine SD",
      body: "Coordinate residential deals from signed contract to close for a San Diego brokerage, and support the team's CRM, marketing and back office.",
      bullets: [
        "On every open deal, track each contingency, escrow and disclosure deadline and keep the broker updated on what needs him",
        "Took a seller-side listing from contract to close in November 2026, then reconciled the file against the brokerage checklist for upload",
        "Prepare offers and addendums in ZipForms, route signatures through DocuSign and file in Brokermint",
        "Own the Follow Up Boss CRM: database clean-up, lead follow-up, routing and KPI reporting",
        "Built a custom Base44 dashboard that replaced Monday.com, adopted by the team within two weeks at about 30% lower platform cost",
        "Built a Claude workflow that cut manual status checks by about 50%",
        "Building the brokerage's new website and a federal-bid monitor",
      ],
    },
    {
      when: "Aug 2026 to now",
      role: "Product, Social and Brand Video",
      at: "MedsPLUS Consulting",
      body: "Continued engagement after the business development role, covering the social design system, the brand video built on top of it and day-to-day social posting.",
      bullets: [
        "Maintained MedsPLUS Connect, the internal clinical web app",
        "Built a six-template pubmat system so a new post is a slot swap, not a new design",
        "Extended the system into short-form video rendered from code, in the same brand tokens",
        "Write captions, build the branded posts and schedule them once the client approves",
      ],
    },
    {
      when: "Sep 2026",
      role: "Executive and Operations Support (freelance)",
      at: "US founder, golf apparel brand",
      body: "One-month engagement for a US founder. I found and qualified wholesale buyers for the golf apparel brand. The engagement ended in September.",
      bullets: [
        "Ran a research routine that found and qualified wholesale buyers, verified their emails and left ready-to-send drafts for the founder to review",
        "Started an internal CRM on Supabase to replace the sales spreadsheet",
      ],
    },
    {
      when: "Jun 2023 to Jul 2026",
      role: "Business Development Specialist",
      at: "MedsPLUS Consulting",
      body: "Workflow improvement across CRM, marketing, automation and internal operations for a pharmacist-led healthcare company.",
      bullets: [
        "Designed and built MedsPLUS Connect, used by 100% of clinical staff from the first rollout",
        "Built Make and Zapier automations that cut manual data entry by about 40% and doubled intake response speed",
        "Managed HubSpot workflows and follow-up, improving follow-up efficiency by 20%",
        "Rebuilt the company website: 35% longer sessions, 20% more lead form conversions",
        "Wrote SOPs used for onboarding and managed Asana boards to keep priorities and ownership clear",
      ],
    },
    {
      when: "Jan 2022 to Apr 2023",
      role: "Chief Operations Officer",
      at: "De Cuero Bueno, leather bag brand",
      body: "Co-founded the business and ran its day-to-day operations: fulfillment, coordination and process.",
      bullets: [],
    },
    {
      when: "2019 to 2023",
      role: "BS Management",
      at: "Ateneo de Manila University",
      body: "",
      bullets: [],
    },
  ],
};

// Proof-olio mode never shows contact, even after the values above come back.
if (window.PROOF_MODE) {
  PORTFOLIO.email = null;
  PORTFOLIO.phone = null;
  PORTFOLIO.linkedin = null;
}

// Proof-olio mode: also drop the city and time zone (set in index.html).
if (window.PROOF_MODE) {
  PORTFOLIO.location = null;
  PORTFOLIO.timeZone = null;
  PORTFOLIO.hero.kicker = "Operations integrator. Open to part-time and freelance work.";
}

window.PORTFOLIO = PORTFOLIO;
