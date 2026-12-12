// Real content carried over from the original Electric Crew site.
export const NIGHTS = [
  { id: "movie", title: "Movie Night", tagline: "Take a seat. Bring the crew.", when: "Dates announced in Discord", text: "Community watch parties and low-key nights in VRChat. Join Discord for the next showing.", accent: "#ffe14a" },
  { id: "gaming", title: "Gaming Night", tagline: "Good games. Good company.", when: "Every Tuesday", text: "Squad up for shared games, laughs and a relaxed night with the Electric Crew.", accent: "#1fb5e8" },
  { id: "rave", title: "Rave Night", tagline: "Let's break it down.", when: "Dates announced in Discord", text: "Meet us on the virtual dance floor for high-energy sets, community DJs and electric vibes.", accent: "#38d27a" },
  { id: "karaoke", title: "Karaoke Night", tagline: "Sing your heart out.", when: "Every Thursday", text: "Grab the mic, cheer on the crew and make a little noise together in VRChat.", accent: "#f0368f" },
];
export const RECURRING = [
  { title: "Electric Crew & Meta Bay at bbno$ Live in VRChat NYE", when: "Thursday Dec 31, 11:40 PM ET", where: "VRChat, New Year's Eve world, our group instance", tag: "NYE" },
  { title: "Horoscope Raves 2027: Capricorn", when: "Saturday Jan 2, 11 PM to 3 AM ET", where: "VRChat, Celestial Lounge", tag: "Next rave" },
  { title: "Celestial Lounge Horoscope DJ Sets", when: "First Saturday of every month", where: "VRChat, Celestial Lounge", tag: "Monthly" },
  { title: "Nightly hangouts and gameplay", when: "Every night, 8:30 PM PST", where: "VRChat", tag: "Recurring" },
  { title: "5th Annual Metaverse Pride", when: "Date to be announced", where: "VRChat, Sunset Voyage", tag: "Annual" },
  { title: "VRC+ group safe spaces", when: "Open 24/7", where: "VRChat", tag: "Community" },
];
export const HISTORY = [
  { year: "2026", title: "Pride Parade", detail: "Electric Crew with Crown Black & The Billionaire Club" },
  { year: "2026", title: "4th Annual Electric Crew VR Metaverse Pride", detail: "Ganja Gang × Electric Crew at Sunset Voyage, VRChat. Featuring D.L. Cordero, ANGL The Artist, Valora Vesper, DJ Pandatron and DJ Mackilla." },
  { year: "2025", title: "Neon Alley 2.0 World Launch", detail: "World by @tahntoon. Electric Crew community launch." },
  { year: "2025", title: "Electric Crew Pride in Meta Horizon Worlds with Special Guests", detail: "Pride Isle, Saturday, June 28, 2025. Featuring LatMonge, SpaceGlitterUnicorn, ANGL The Artist, MageThe4th, EclassLady and SkyChix." },
  { year: "2025", title: "YGMackilla Clothing Fundraiser", detail: "Clothing sales raised $550 for The Trevor Project." },
  { year: "2024", title: "Electric Avenue Origins", detail: "The passion project that became a safe space." },
];
export const STORY = [
  { year: "2023", title: "Electric Friendships", text: "Our members found each other on Meta Horizon Worlds. They began building together and learning how to create their community while expanding into the metaverse." },
  { year: "2024", title: "Electric Crew founded", text: "Electric Crew was founded. We started hosting pride events, nightly hangouts and gaming nights, and building worlds to party in together." },
  { year: "2025", title: "Our last year in Meta Horizon", text: "We built a core community that feels like family, and kept fighting for what is right in our XR spaces through events held together." },
  { year: "2026", title: "Electric Crew rebrands in VRChat", text: "Electric Crew moves to VRChat, where we now foster our love. We are growing with VRChat's vision of virtual environments and game creation, with talented members versed in several creator programs, and we welcome new members every day." },
];
export const VALUES = [
  { title: "Electric energy", text: "High-voltage energy at every hangout, event and interaction. The vibe is always on." },
  { title: "Radical inclusion", text: "LGBTQIA+ and allies. No gatekeeping, no judgment. If you're here, you belong here." },
  { title: "Safe spaces", text: "18+ adult spaces where you can be your authentic self without fear or compromise." },
  { title: "Virtual community", text: "We live in the metaverse, in VRChat, where geography doesn't limit connection or belonging." },
  { title: "Music and culture", text: "DJ nights, performances and cultural events that celebrate queer creativity and expression." },
  { title: "Mental health", text: "We partner with The Trevor Project because community care means fighting for each other's wellbeing." },
];
export const CREW = [
  { handle: "@ygmackillavr", name: "Mack V", role: "Founder and creator", note: "Digital creator, Meta partner, 3D modeling and digital fashion entrepreneur.", c: "#ffe14a" },
  { handle: "@chaoticxmoth", name: "ChaoticMoth", role: "Community builder", note: "World creator, event host and the heart of Electric Avenue.", c: "#9be7ff" },
  { handle: "@valoravesper", name: "Valora Vesper", role: "Community member", note: "Performer and community pillar.", c: "#ffb3d9" },
  { handle: "DJ Pandatron", name: "DJ Pandatron", role: "Resident DJ", note: "Keeping the vibes electric every night.", c: "#b9f5c8" },
  { handle: "DJ Mackilla", name: "DJ Mackilla", role: "Resident DJ", note: "Closing sets and opening hearts.", c: "#d4c6ff" },
];

// Celestial Lounge horoscope DJ sets: first Saturday of every month.
// Fill in `slots` once a night is booked: [{ time: "9:00 PM", dj: "DJ Name" }, ...] (times are in `tz`).
// Leave a month out of `slots` and the page shows "Lineup and set times announced in Discord".
export const CELESTIAL = {
  name: "Celestial Lounge Horoscope DJ Sets",
  world: "Celestial Lounge, VRChat",
  worldUrl: "https://vrchat.com/home/world/wrld_fb64a2f5-606a-49a4-87be-a871bd231cd2",
  tz: "America/New_York",
  tzName: "ET",
  doors: "",
  slots: {
    "2026-12": [
      { time: "11:00 PM", dj: "Bosko" },
      { time: "12:00 AM", dj: "TheStonedGinger" },
      { time: "1:00 AM", dj: "Pandatron" },
      { time: "2:00 AM", dj: "DJ Raver Teddy" },
    ],
    "2027-01": [
      { time: "11:00 PM", dj: "Open, book a set" },
      { time: "12:00 AM", dj: "Open, book a set" },
      { time: "1:00 AM", dj: "Open, book a set" },
      { time: "2:00 AM", dj: "Open, book a set" },
    ],
  },
  // Optional per-month details: title, genres, hours, poster.
  details: {
    "2026-12": {
      title: "Electric Crew: Sagittarius Trance",
      genres: "Progressive house / DnB / Melodic / Trance",
      hours: "11 PM to 3 AM EST · 4 x 60 min · PC + Quest",
      poster: "assets/celestial-dec-2026.webp?v=2",
    },
    "2027-01": {
      title: "Horoscope Raves 2027: Capricorn",
      genres: "Hardstyle / Hardgroove / Techstep",
      hours: "11 PM to 3 AM EST · 4 x 60 min · PC + Quest",
    },
  },
};
export const SIGNS = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"];
// Sign of the season by month; Dec 22 to Jan 19 is Capricorn, so the first Saturday of Jan is Capricorn, Dec is Sagittarius.
export const SEASON_BY_MONTH = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"];
export function firstSaturday(y, m) { const d = new Date(Date.UTC(y, m, 1)); d.setUTCDate(1 + ((6 - d.getUTCDay() + 7) % 7)); return d; }
export function upcomingFirstSaturdays(n = 6, now = new Date()) {
  const out = []; let y = now.getUTCFullYear(), m = now.getUTCMonth();
  while (out.length < n) { const d = firstSaturday(y, m); if (d.getTime() + 864e5 > now.getTime()) out.push(d); m++; if (m > 11) { m = 0; y++; } }
  return out;
}
