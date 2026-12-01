// The About page team. Handles are Instagram usernames. Bios that linked to the homepage or `#` on the
// WordPress site have no handle here, so they render without a link rather than a broken one.

const ig = (handle: string) => `https://www.instagram.com/${handle}/`;

export type Person = { name: string; role?: string; hometown?: string; href?: string; photo?: string };

export const founder = {
  name: 'Maddie Scales',
  role: 'Founder & Executive Director',
  hometown: 'Franklin, TN',
  href: ig('maddie.scales'),
  photo: '/photos/team-maddie-scales.jpg',
  quote: 'a feeling in my gut that I wasn’t the only one needing community.',
  bio: [
    'In July 2022, I packed up my life in Oxford, Mississippi, and moved to Austin, ready for a fresh start. While I was excited for a new chapter, I quickly realized how much I missed the sense of belonging I’d left behind.',
    'Back in Oxford, I had experienced the magic of a community built around something simple: showing up. I found friendship, support, and a place where everyone was welcomed exactly as they were. I wanted to recreate that feeling in Austin.',
    'With a background in public health and a passion for bringing people together, I started No Girl Walks Alone with a simple idea: What if making friends could be as easy as going on a walk?',
    'I created an Instagram page, invited women to join me, and hoped someone would show up. They did. And they kept showing up.',
    'Four years later, No Girl Walks Alone has grown into a nonprofit bringing women together every week through free, welcoming walks. What started as my own search for connection has become something much bigger: a reminder that no matter where you are in life, you don’t have to navigate it alone.',
  ],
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
  { name: 'Maria Bascou', href: ig('merii_bascou'), photo: '/photos/team-maria-bascou.jpg' },
  { name: 'Chloe Britton', href: ig('chloebrittt'), photo: '/photos/team-chloe-britton.jpg' },
  { name: 'Keanna Scott', href: ig('keanna.marie') },
  { name: 'Yumi Doung', href: ig('du._.my'), photo: '/photos/team-yumi-doung.jpg' },
  { name: 'Chelliece Connor', href: ig('chelliece.art'), photo: '/photos/team-chelliece-connor.jpg' },
  { name: 'Jess Licha', href: ig('jjlicha'), photo: '/photos/team-jess-licha.jpg' },
  { name: 'Martee Hathorn', href: ig('marteerenee_'), photo: '/photos/team-martee-hathorn.jpg' },
  { name: 'Kierra Brie', href: ig('kierrabrie'), photo: '/photos/team-kierra-brie.jpg' },
  { name: 'Apoorva Pillutla', href: ig('apillutla') },
  { name: 'Chelsea Pendleton' },
  { name: 'Mukta Valluru' },
  { name: 'Yarely Ortiz' },
  { name: 'Srividya Prakhya' },
];

export const marketingCommittee: readonly Person[] = [
  { name: 'Riana Bodine', href: ig('thisisriana'), photo: '/photos/team-riana-bodine.jpg' },
  { name: 'Tori Serna', href: ig('toriserna_'), photo: '/photos/team-tori-serna.jpg' },
  { name: 'Miranda Garza', href: ig('mirandagarzal'), photo: '/photos/team-miranda-garza.jpg' },
  { name: 'Samhita Miriyala', href: ig('samhitamiriyala'), photo: '/photos/team-samhita-miriyala.jpg' },
  { name: 'Caitlin Hunt', href: ig('caitlin.hunt06'), photo: '/photos/team-caitlin-hunt.jpg' },
  { name: 'Mackenzie Munnerlyn', href: ig('mackenzie.skyyy'), photo: '/photos/team-mackenzie-munnerlyn.jpg' },
];
