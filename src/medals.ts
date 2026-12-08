export const categories = ["build", "community", "events", "special"] as const;
export type Category = (typeof categories)[number];

export const rarities = ["common", "rare", "epic", "legendary"] as const;
export type Rarity = (typeof rarities)[number];

export interface Medal {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  howTo: string[];
  category: Category;
  rarity: Rarity;
  ribbon: string;
  awarded: string;
  featured?: boolean;
}

export const categoryLabels: Record<Category, string> = {
  build: "Build",
  community: "Community",
  events: "Events",
  special: "Special",
};

export const rarityLabels: Record<Rarity, string> = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

export const rarityNotes: Record<Rarity, string> = {
  common: "Most people pick one up in their first month of showing up.",
  rare: "A season of work, or one very long weekend.",
  epic: "People notice when one of these lands on a shelf.",
  legendary: "A handful exist. The shelf keeps track anyway.",
};

export const medals: Medal[] = [
  {
    slug: "first-ship",
    number: "001",
    name: "First Ship",
    tagline: "The one where it finally leaves localhost.",
    description:
      "You spent a few weeks on something small and stubborn, then pushed it out where people could click it. It broke twice on day one and you fixed it both times. That's the whole job.",
    howTo: [
      "Build a project that's yours",
      "Deploy it with a public link",
      "Share it in #ship",
    ],
    category: "build",
    rarity: "common",
    ribbon: "#ec3750",
    awarded: "2024-03-14",
    featured: true,
  },
  {
    slug: "night-owl",
    number: "002",
    name: "Night Owl",
    tagline: "For the commit that fixed it at 3 a.m.",
    description:
      "The bug made no sense at eleven. So you stayed. At 3:14 a.m. it turned out to be one missing await, and you went to bed feeling like a wizard.",
    howTo: [
      "Find a bug after midnight",
      "Actually fix it",
      "Ship before sunrise",
    ],
    category: "build",
    rarity: "common",
    ribbon: "#ec3750",
    awarded: "2024-11-09",
  },
  {
    slug: "club-starter",
    number: "003",
    name: "Club Starter",
    tagline: "You built the club you wished existed.",
    description:
      "You found a teacher willing to supervise, convinced a few friends to show up, and ran the first meeting without really knowing what you were doing. It worked anyway.",
    howTo: [
      "Register a club at your school",
      "Host the first meeting",
      "Submit it to Hack Club",
    ],
    category: "community",
    rarity: "epic",
    ribbon: "#33d6a6",
    awarded: "2023-09-05",
    featured: true,
  },
  {
    slug: "workshop-host",
    number: "004",
    name: "Workshop Host",
    tagline: "Thirty minutes of teaching beats three hours of slides.",
    description:
      "You stood in front of your club and walked them through something you knew well. Half the room got stuck. You helped each of them get unstuck.",
    howTo: [
      "Pick something you can teach",
      "Run a workshop for your club",
      "Share the materials afterwards",
    ],
    category: "community",
    rarity: "rare",
    ribbon: "#33d6a6",
    awarded: "2024-04-27",
  },
  {
    slug: "first-responder",
    number: "005",
    name: "First Responder",
    tagline: "You answered before anyone else did.",
    description:
      "A new member asked a question at 10 p.m. You were in #help anyway. The fix took four minutes and they said thanks three times.",
    howTo: [
      "Hang out in #help",
      "Answer a question that isn't yours",
      "Stay until it works",
    ],
    category: "community",
    rarity: "common",
    ribbon: "#33d6a6",
    awarded: "2024-06-12",
  },
  {
    slug: "counterspell",
    number: "006",
    name: "Counterspell",
    tagline: "A weekend, a theme, and a game that exists now.",
    description:
      "Forty-eight hours, a room full of people, and a theme nobody expected. Your game has one level, two bugs, and a soundtrack your friend made at 2 a.m. It's real.",
    howTo: [
      "Join a game jam",
      "Build a playable game",
      "Submit before the deadline",
    ],
    category: "events",
    rarity: "rare",
    ribbon: "#338eda",
    awarded: "2024-11-24",
    featured: true,
  },
  {
    slug: "ten-ships",
    number: "007",
    name: "Ten Ships",
    tagline: "A habit, not a hobby.",
    description:
      "Ten projects shipped, not ten tutorials finished. A couple were scrappy weekend things. One or two turned out genuinely good. The shelf doesn't rank them.",
    howTo: [
      "Ship ten separate projects",
      "Keep each one live or archived",
      "Link them from your profile",
    ],
    category: "build",
    rarity: "rare",
    ribbon: "#ec3750",
    awarded: "2025-08-02",
    featured: true,
  },
  {
    slug: "mentor",
    number: "008",
    name: "Mentor",
    tagline: "You stuck around for the messy middle.",
    description:
      "Anyone can cheer at a demo. You sat with someone through the part where nothing worked, their idea was too big, and they wanted to quit. They shipped it.",
    howTo: [
      "Take on a first-time builder",
      "Meet more than once",
      "See their project go live",
    ],
    category: "community",
    rarity: "epic",
    ribbon: "#33d6a6",
    awarded: "2025-02-18",
  },
  {
    slug: "scrapyard",
    number: "009",
    name: "Scrapyard",
    tagline: "Half an idea in, a demo out.",
    description:
      "You showed up with a sketch and left with something people could actually try. The Wi-Fi died twice. You demoed anyway.",
    howTo: [
      "Attend Scrapyard",
      "Build something during the event",
      "Demo it at the end",
    ],
    category: "events",
    rarity: "epic",
    ribbon: "#338eda",
    awarded: "2025-03-08",
    featured: true,
  },
  {
    slug: "upstream",
    number: "010",
    name: "Upstream",
    tagline: "You left the tools a little better than you found them.",
    description:
      "A merged pull request into something Hack Club runs. A typo fix counts. Docs count. So does the patch that took three reviews and a week of waiting.",
    howTo: [
      "Find a Hack Club repo you use",
      "Open a pull request",
      "Get it merged",
    ],
    category: "build",
    rarity: "legendary",
    ribbon: "#ec3750",
    awarded: "2025-06-21",
  },
  {
    slug: "outpost",
    number: "011",
    name: "Outpost",
    tagline: "A quiet room, decent snacks, and a project that got finished.",
    description:
      "No stage, no judges. Just a handful of people making things together for a weekend, and the thing you'd been putting off finally got done.",
    howTo: [
      "Join an Outpost",
      "Finish a project there",
      "Leave the place cleaner than you found it",
    ],
    category: "events",
    rarity: "common",
    ribbon: "#338eda",
    awarded: "2025-10-11",
  },
  {
    slug: "hall-of-fame",
    number: "012",
    name: "Hall of Fame",
    tagline: "The top shelf.",
    description:
      "For the project, workshop, or act of kindness that made someone stop and say \"wait, you made that?\" Handed out rarely, and only when the room agrees.",
    howTo: [
      "Get nominated by a club leader",
      "Have the work verified",
      "Keep being the person who ships",
    ],
    category: "special",
    rarity: "legendary",
    ribbon: "#a633d6",
    awarded: "2025-12-20",
    featured: true,
  },
];

export function rarityCount(rarity: Rarity) {
  return medals.filter((medal) => medal.rarity === rarity).length;
}
