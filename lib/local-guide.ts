// Content for the Austin Local Guide (the #guide half of /local-partnerships), from NGWA's brief. Edit here:
// the page renders whatever is in these lists.
//
// TBD (client): a small square photo for every listing, and the links marked null below. A listing with no
// photo or link simply renders without one.

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export type GuideLink = { label: string; href: string };

export type GuideListing = {
  label: string;
  name: string;
  body: string;
  link: GuideLink | null;
  photo?: string;
  /** Day/time, location and similar details. */
  note?: string;
  /** Paid Local Guide partners: shown first in their section, larger, with a "Featured Partner" badge. */
  featured?: boolean;
};

export type GuideSection = { id: string; title: string; intro: string; listings: readonly GuideListing[] };

// Swap this block each season (spring = wildflowers, summer = swimming holes).
export const season = {
  eyebrow: 'This season in Austin',
  title: 'The Trail of Lights',
  body: 'Every December, Zilker Park lights up with Austin’s favorite holiday tradition: a walkable trail of glowing light displays. Grab your walking crew, bundle up (Austin style, so a light jacket) and make a night of it.',
  details: null as string | null, // TBD (client): dates and ticket info for 2026
};

export const guideSections: readonly GuideSection[] = [
  {
    id: 'essentials',
    title: 'The Austin Essentials',
    intro: 'New to town? Start here. These are the places that make Austin, Austin.',
    listings: [
      {
        label: 'The heart of the city',
        name: 'Zilker Park',
        body: '350+ acres of green space right by downtown. Picnics, frisbee, people-watching, and home to some of Austin’s biggest events.',
        link: { label: 'Google Maps', href: maps('Zilker Park, Austin, TX') },
      },
      {
        label: 'An Austin rite of passage',
        name: 'Barton Springs Pool',
        body: 'A natural spring-fed pool that stays around 68 degrees all year. Yes, people swim in winter. Yes, you should try it.',
        link: null, // TBD: city website
      },
      {
        // TBD (client): confirm the trail name and that it's where the weekly walks happen.
        label: 'Where you’ll find us',
        name: 'Lady Bird Lake Hike-and-Bike Trail',
        body: 'Austin’s favorite loop along the water and our home base for walks every week. Bring a friend, or come make one.',
        link: { label: 'Google Maps', href: maps('Lady Bird Lake Hike-and-Bike Trail, Austin, TX') },
      },
      {
        label: 'Nature in the city',
        name: 'Barton Creek Greenbelt',
        body: 'Miles of shaded trails, limestone cliffs and swimming holes (after a good rain) just minutes from downtown.',
        link: { label: 'Google Maps', href: maps('Barton Creek Greenbelt, Austin, TX') },
      },
      {
        label: 'The best free afternoon',
        name: 'Austin Central Library',
        body: 'Not your average library: a gorgeous downtown building with a rooftop garden, cozy reading nooks and plenty of space to spend a slow afternoon.',
        link: null, // TBD: library website
      },
    ],
  },
  {
    id: 'best-spot-for',
    title: 'The Best Spot For…',
    intro: 'Our walk leaders’ go-to picks for the everyday stuff.',
    listings: [
      {
        label: 'Best spot for coffee',
        name: 'Merit Coffee', // TBD (client): confirm spelling
        body: 'A local favorite with a few locations around town, perfect for a post-walk coffee date with your new friends.',
        link: null, // TBD: website (all locations)
      },
      {
        label: 'Best spot to work from “home”',
        name: 'Mozart’s Coffee Roasters',
        body: 'Bring your laptop and grab a seat on the deck overlooking Lake Austin. The view makes Mondays a lot easier.',
        link: null, // TBD: website
      },
      {
        label: 'Best spot to grab dinner',
        name: 'Pool Burger',
        body: 'Laid-back, tiki-style burgers and drinks with summer-vacation energy all year long. Perfect for a casual group dinner.',
        link: null, // TBD: website
      },
      {
        label: 'Best spot for live music',
        name: 'Antone’s Nightclub',
        body: 'You’re in the Live Music Capital of the World, so start with a legend. Antone’s has been Austin’s home of the blues since 1975.',
        link: null, // TBD: website
      },
      {
        label: 'Best spot for your groceries',
        name: 'Barton Creek Farmers Market',
        body: 'Make Saturday mornings a ritual: local produce, baked goods, coffee and food trucks from Austin-area farmers and makers.',
        link: null, // TBD (client): day/time and location (goes in `note`), and a link
      },
      {
        label: 'Best downtown market',
        name: 'SFC Farmers’ Market Downtown',
        body: 'Saturday mornings in Republic Square, with local farmers, fresh flowers and a great excuse to explore downtown on foot.',
        link: null, // TBD (client): confirm day/time, and a link
      },
      {
        label: 'Best spot to stay in the loop',
        name: 'What When Where Austin', // TBD (client): confirm name and Instagram handle
        body: 'Our favorite Instagram account for what’s happening around Austin this week. Follow them and you’ll never run out of plans.',
        link: null, // TBD: Instagram @handle
      },
    ],
  },
  {
    id: 'find-your-people',
    title: 'Find Your People',
    intro: 'More ways to move, give back and build your community in Austin.',
    listings: [
      {
        label: 'Best spot to stretch it out',
        name: 'Suka Yoga', // TBD (client): confirm spelling
        body: 'A welcoming yoga studio where it’s easy to feel at home, whether you’re new to yoga or new to Austin.',
        link: null, // TBD (client): location + link
      },
      {
        // TBD (client): founded by NGWA's founder. Decide on a "founded by our very own …" disclosure line.
        label: 'Best spot to feel like a kid again',
        name: 'Back to Girlhood',
        body: 'Adult gymnastics classes that bring back the fun: cartwheels, handstands and lots of laughing. No experience needed.',
        link: null, // TBD: link
      },
      {
        label: 'Best app for fitness friends',
        name: 'SweatPals',
        body: 'Find group workouts, run clubs and social fitness events happening around Austin, and meet people while you’re at it.',
        link: null, // TBD: app link
      },
      {
        label: 'Best spot to foster a puppy',
        name: 'Austin Pets Alive!',
        body: 'Not ready to adopt? Foster! Austin Pets Alive! makes it easy to bring home a dog or cat for a little while. The cuddles are guaranteed.',
        link: null, // TBD: website (foster program)
      },
    ],
  },
];
