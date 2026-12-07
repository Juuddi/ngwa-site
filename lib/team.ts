// The About page team. Handles are Instagram usernames. Bios that linked to the homepage or `#` on the
// WordPress site have no handle here, so they render without a link rather than a broken one.

const ig = (handle: string) => `https://www.instagram.com/${handle}/`;

// `lead` people get a larger card with their `role` above their name; everyone else gets a small chip.
export type Person = { name: string; role?: string; hometown?: string; href?: string; photo?: string; lead?: boolean };

export const founder = {
  name: 'Maddie Scales',
  role: 'Founder & Executive Director',
  hometown: 'Franklin, TN',
  href: ig('maddie.scales'),
  photo: '/photos/team-maddie-scales-v2.jpg',
  quote: 'a feeling in my gut that I wasn’t the only one needing community.',
  // The founder's journal entry on the About page. `highlight` is the phrase marked with a highlighter.
  journal: {
    dateline: 'July 2022 · Austin, Texas',
    highlight: 'what if making friends could be as simple as going on a walk?',
    entries: [
      'I packed up my life in Oxford, Mississippi, and moved to Austin, Texas. I was excited for a fresh start, but I was deeply missing what I’d left behind.',
      'I’ve been lucky enough to know what real community feels like: walking in somewhere and being welcomed exactly as you are. The second I stepped foot in Austin, I was craving that again.',
      'With a background in public health, group fitness and yoga, and a lifelong love of bringing people together, I kept coming back to one question: what if making friends could be as simple as going on a walk?',
      'So I made an Instagram page, invited women to join me and hoped someone would show up. They did. And they kept showing up.',
      'Four years later, you still show up every single week, and you’re the reason this community keeps going. I’m still taking in the impact it’s had. I never imagined it would grow into what it is today.',
      'What started as my own search for connection became something so much bigger, and a reminder that no one has to navigate life alone.',
    ],
    signoff: 'xoxo, M',
  },
} as const;

export const board: readonly Person[] = [
  {
    name: 'Megan Mooney',
    role: 'Board Member · Fundraising Committee',
    hometown: 'Seattle, WA',
    href: ig('meganpartymooney'),
    photo: '/photos/team-megan-mooney.jpg',
  },
  {
    name: 'Katie McKie',
    role: 'Board Member · Fundraising Committee',
    hometown: 'Austin, TX',
    href: ig('katie_mckie34'),
    photo: '/photos/team-katie-mckie.jpg',
  },
];

export const walkLeaders: readonly Person[] = [
  {
    name: 'Maria Bascou',
    role: 'Operations Coordinator',
    lead: true,
    href: ig('merii_bascou'),
    photo: '/photos/team-maria-bascou.jpg',
  },
  {
    name: 'Chloe Britton',
    role: 'Operations Coordinator',
    lead: true,
    href: ig('chloebrittt'),
    photo: '/photos/team-chloe-britton.jpg',
  },
  { name: 'Keanna Scott', href: ig('keanna.marie'), photo: '/photos/team-keanna-scott.jpg' },
  { name: 'Yumi Doung', href: ig('du._.my'), photo: '/photos/team-yumi-doung.jpg' },
  { name: 'Chelliece Connor', href: ig('chelliece.art'), photo: '/photos/team-chelliece-connor.jpg' },
  { name: 'Jess Licha', href: ig('jjlicha'), photo: '/photos/team-jess-licha.jpg' },
  {
    name: 'Martee Hathorn',
    role: 'Admin Coordinator',
    lead: true,
    href: ig('marteerenee_'),
    photo: '/photos/team-martee-hathorn.jpg',
  },
  { name: 'Kierra Brie', href: ig('kierrabrie'), photo: '/photos/team-kierra-brie.jpg' },
  { name: 'Chelsea Pendleton' },
  { name: 'Mukta Valluru' },
  { name: 'Srividya Prakhya' },
  { name: 'Jordan Brown', href: ig('jo_brown23'), photo: '/photos/about-jordan-brown.jpg' },
  { name: 'Salwa Awan', photo: '/photos/team-salwa-awan.jpg' }, // TBD (client): Instagram handle
];

export const marketingCommittee: readonly Person[] = [
  {
    name: 'Riana Bodine',
    role: 'Fundraising Coordinator',
    lead: true,
    href: ig('thisisriana'),
    photo: '/photos/team-riana-bodine.jpg',
  },
  {
    name: 'Tori Serna',
    role: 'Social Media Coordinator',
    lead: true,
    href: ig('toriserna_'),
    photo: '/photos/team-tori-serna.jpg',
  },
  { name: 'Miranda Garza', href: ig('mirandagarzal'), photo: '/photos/team-miranda-garza.jpg' },
  { name: 'Samhita Miriyala', href: ig('samhitamiriyala'), photo: '/photos/team-samhita-miriyala.jpg' },
  { name: 'Caitlin Hunt', href: ig('caitlin.hunt06'), photo: '/photos/team-caitlin-hunt.jpg' },
  { name: 'Mackenzie Munnerlyn', href: ig('mackenzie.skyyy'), photo: '/photos/team-mackenzie-munnerlyn.jpg' },
];
