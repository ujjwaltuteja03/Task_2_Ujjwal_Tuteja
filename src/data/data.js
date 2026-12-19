// Fixed "today" so the demo is stable whenever it is opened.
export const TODAY = "2026-12-21";

export const PEOPLE = [
  { id: "ak", name: "Arjun Kale", role: "Account manager" },
  { id: "rm", name: "Riya Menon", role: "Producer" },
  { id: "ps", name: "Pranav Shah", role: "Editor" },
  { id: "nv", name: "Neha Verma", role: "Designer" },
  { id: "fi", name: "Farah Iyer", role: "Finance" },
  { id: "kr", name: "Kabir Rao", role: "Head of talent" },
];

export const CLIENTS = [
  { id: "sunrise-foods", name: "Sunrise Foods", owner: "ak", contact: { name: "Meera Joshi", role: "Brand lead" } },
  { id: "kestrel-motors", name: "Kestrel Motors", owner: "ak", contact: { name: "Dev Malhotra", role: "Marketing head" } },
  { id: "bloom-skincare", name: "Bloom Skincare", owner: "ak", contact: { name: "Anika Bose", role: "Brand manager" } },
  { id: "halo-jewellers", name: "Halo Jewellers", owner: "ak", contact: { name: "Rohan Mehta", role: "Director" } },
];

// status: planned | in_progress | review | done
export const PROJECTS = [
  { id: "p1", clientId: "sunrise-foods", title: "Launch film: final cut", status: "in_progress", owner: "ps", due: "2026-12-21", waitingOn: "us", since: "2026-12-18" },
  { id: "p2", clientId: "sunrise-foods", title: "Storyboard v2 approval", status: "review", owner: "rm", due: "2026-12-19", waitingOn: "client", since: "2026-12-16" },
  { id: "p3", clientId: "sunrise-foods", title: "Chai pack thumbnails x3", status: "in_progress", owner: "nv", due: "2026-12-24", waitingOn: "us", since: "2026-12-19" },
  { id: "p4", clientId: "sunrise-foods", title: "Oats reel captions", status: "done", owner: "rm", due: "2026-12-15", waitingOn: null, since: null },
  { id: "p5", clientId: "kestrel-motors", title: "EV 30s script sign-off", status: "review", owner: "rm", due: "2026-12-18", waitingOn: "client", since: "2026-12-14" },
  { id: "p6", clientId: "kestrel-motors", title: "EV launch stills retouch", status: "in_progress", owner: "nv", due: "2026-12-22", waitingOn: "us", since: "2026-12-19" },
  { id: "p7", clientId: "bloom-skincare", title: "Hero film colour grade", status: "in_progress", owner: "ps", due: "2026-12-21", waitingOn: "us", since: "2026-12-17" },
  { id: "p8", clientId: "bloom-skincare", title: "Bloom Men export formats", status: "planned", owner: "rm", due: "2026-12-28", waitingOn: "us", since: "2026-12-19" },
  { id: "p9", clientId: "halo-jewellers", title: "Bridal lookbook layout v1", status: "review", owner: "nv", due: "2026-12-23", waitingOn: "client", since: "2026-12-19" },
  { id: "p10", clientId: "halo-jewellers", title: "Shoot location list", status: "done", owner: "rm", due: "2026-12-12", waitingOn: null, since: null },
];

// status: draft | sent | overdue | paid.  For a draft, `due` is the send-by date.
export const INVOICES = [
  { id: "i1", clientId: "sunrise-foods", number: "INV-2041", amount: 240000, status: "sent", due: "2026-12-24", waitingOn: "client", since: "2026-12-10" },
  { id: "i2", clientId: "sunrise-foods", number: "INV-2038", amount: 180000, status: "paid", due: "2026-12-05", waitingOn: null, since: null },
  { id: "i3", clientId: "kestrel-motors", number: "INV-2044", amount: 520000, status: "overdue", due: "2026-12-12", waitingOn: "client", since: "2026-12-12" },
  { id: "i4", clientId: "bloom-skincare", number: "INV-2046", amount: 150000, status: "draft", due: "2026-12-21", waitingOn: "us", since: "2026-12-19" },
  { id: "i5", clientId: "halo-jewellers", number: "INV-2040", amount: 95000, status: "sent", due: "2026-12-30", waitingOn: "client", since: "2026-12-15" },
];

// stage: lead | proposal | negotiation | won | lost.  `due` is the next-step date.
export const DEALS = [
  { id: "d1", clientId: "sunrise-foods", title: "Q1 festive campaign", value: 900000, stage: "proposal", owner: "ak", due: "2026-12-23", waitingOn: "client", since: "2026-12-15" },
  { id: "d2", clientId: "kestrel-motors", title: "EV test-drive series", value: 1400000, stage: "negotiation", owner: "ak", due: "2026-12-22", waitingOn: "us", since: "2026-12-19" },
  { id: "d3", clientId: "halo-jewellers", title: "Wedding season campaign", value: 700000, stage: "lead", owner: "ak", due: "2026-12-26", waitingOn: "us", since: "2026-12-18" },
  { id: "d4", clientId: "bloom-skincare", title: "Men's range relaunch", value: 600000, stage: "proposal", owner: "ak", due: "2026-12-24", waitingOn: "client", since: "2026-12-17" },
];

// Hiring openings. clientId is optional: some roles are for a specific client's work.
export const OPENINGS = [
  { id: "h1", clientId: "sunrise-foods", title: "Freelance editor for the launch film", status: "open", candidates: 4, owner: "kr", due: "2026-12-21", waitingOn: "us", since: "2026-12-18" },
  { id: "h2", clientId: null, title: "Motion designer", status: "open", candidates: 7, owner: "kr", due: "2026-12-30", waitingOn: null, since: null },
];

// from: "client" | "us". at: ISO date-time.
export const MESSAGES = [
  { id: "m1", clientId: "sunrise-foods", from: "us", author: "Arjun Kale", at: "2026-12-16T11:00", text: "Sharing storyboard v2 for approval. It covers the festive angle you asked for." },
  { id: "m2", clientId: "sunrise-foods", from: "client", author: "Meera Joshi", at: "2026-12-18T16:42", text: "Storyboard looks close. Can we swap scene 2 for the morning chai ritual? I'll confirm once legal clears the claim line." },
  { id: "m3", clientId: "sunrise-foods", from: "us", author: "Riya Menon", at: "2026-12-19T10:15", text: "Done, scene 2 is updated. The final cut is still on track for Monday." },
  { id: "m4", clientId: "sunrise-foods", from: "client", author: "Meera Joshi", at: "2026-12-20T18:05", text: "Thanks! Also, can you resend INV-2041? Our accounts team can't find it." },
  { id: "m5", clientId: "kestrel-motors", from: "client", author: "Dev Malhotra", at: "2026-12-10T12:20", text: "Looping in legal on the safety claim. Back to you soon." },
  { id: "m6", clientId: "kestrel-motors", from: "us", author: "Arjun Kale", at: "2026-12-14T15:30", text: "Script v3 attached with the claim softened. We need your sign-off by Thursday." },
  { id: "m7", clientId: "bloom-skincare", from: "client", author: "Anika Bose", at: "2026-12-19T09:30", text: "Can we see the graded hero film before year end?" },
  { id: "m8", clientId: "halo-jewellers", from: "us", author: "Riya Menon", at: "2026-12-19T15:00", text: "Lookbook layout v1 is shared. Feedback by Tuesday would be great." },
];