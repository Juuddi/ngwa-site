// Content for the Austin Local Guide (/local-guide), from NGWA's design draft. Edit here: the page renders
// whatever is in these lists. Photos live in public/photos/guide-*.jpg.
//
// TBD (client): confirm usage rights for the Essentials, Perfect Day, Best Spot and SoCo photos (they come from
// the City of Austin, Visit Austin, and each business's website or Instagram), or swap in NGWA photos.

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export type GuideLink = { label: string; href: string };

/** Photo credit chip. With an `href` the chip links to the source. */
export type PhotoCredit = { label: string; href?: string };

export type GuidePhoto = { src: string; alt: string; position?: string; credit?: PhotoCredit };

// The drone footage in the hero, and the card that credits it.
export const droneCredit = {
  handle: '@kda.tx',
  href: 'https://www.instagram.com/kda.tx/',
  body: 'Our friend Kevin, Austin’s best drone photographer. Follow him →',
};

export type Season = {
  eyebrow: string;
  title: string;
  body: string;
  link: GuideLink;
  /** The walk we are doing for it. Leave out when there isn't one. */
  walk?: { title: string; facts: readonly { icon: string; text: string }[]; rsvp: GuideLink };
};

// The seasonal band under the hero. Swap this block each season (spring = wildflowers, summer = swimming holes),
// or set it to `null` to hide the band. The Trail of Lights walk below is dated: clear it after Dec 16.
export const season: Season | null = {
  eyebrow: 'This season in Austin',
  title: 'The Trail of Lights ✨ 🎄',
  body: 'Every December, Zilker Park lights up with millions of lights, local food vendors and plenty of holiday cheer. Grab your walking crew, bundle up (Austin style, so a light jacket) and make a night of it.',
  link: { label: 'Dates & tickets at austintrailoflights.org', href: 'https://austintrailoflights.org/' },
  walk: {
    title: 'Trail of Lights Walk',
    facts: [
      { icon: '📅', text: 'Wednesday, Dec 16 · 6:30 pm' },
      { icon: '📍', text: 'Meet at our usual spot, Mattina Coffee' },
      { icon: '🎟️', text: 'Free-entry night, no tickets needed' },
    ],
    rsvp: { label: 'RSVP on SweatPals', href: 'https://sweatpals.com/event/trail-of-lights-walk' },
  },
};

export type Essential = {
  label: string;
  name: string;
  body: string;
  photo: GuidePhoto;
  /** Google Maps. */
  map: string;
  /** "Learn more" link. */
  more: string;
};

export const essentials: readonly Essential[] = [
  {
    label: 'The heart of the city',
    name: 'Zilker Park',
    body: '350+ acres of green space right by downtown. Picnics, frisbee, people-watching, and home to some of Austin’s biggest events.',
    photo: {
      src: '/photos/guide-zilker.jpg',
      alt: 'Aerial view of Zilker Park with the downtown skyline',
      credit: { label: 'City of Austin' },
    },
    map: maps('Zilker Park, Austin, TX'),
    more: 'https://www.austintexas.gov/parks/locations/zilker-metropolitan-park',
  },
  {
    label: 'An Austin rite of passage',
    name: 'Barton Springs Pool',
    body: 'A natural spring-fed pool that stays around 68 degrees all year. Yes, people swim in winter. Yes, you should try it.',
    photo: {
      src: '/photos/guide-barton-springs.jpg',
      alt: 'Barton Springs Pool on a sunny day',
      credit: { label: 'City of Austin' },
    },
    map: maps('Barton Springs Pool, Austin, TX'),
    more: 'https://www.austintexas.gov/parks/locations/about-barton-springs-pool',
  },
  {
    // TBD (client): confirm the trail name and that it's where the weekly walks happen.
    label: 'Where you’ll find us',
    name: 'Lady Bird Lake Hike-and-Bike Trail',
    body: 'Austin’s favorite loop along the water and our home base for walks every week. Bring a friend, or come make one.',
    photo: {
      src: '/photos/guide-trail.jpg',
      alt: 'The Butler Trail boardwalk winding along Lady Bird Lake toward the downtown skyline',
      credit: {
        label: 'Visit Austin',
        href: 'https://www.austintexas.org/austin-insider-blog/blog/post/austins-hike-bike-trail/',
      },
    },
    map: maps('Lady Bird Lake Hike-and-Bike Trail, Austin, TX'),
    more: 'https://thetrailconservancy.org/visit/',
  },
  {
    label: 'Nature in the city',
    name: 'Barton Creek Greenbelt',
    body: 'Miles of shaded trails, limestone cliffs and swimming holes (after a good rain) just minutes from downtown.',
    photo: {
      src: '/photos/guide-greenbelt.jpg',
      alt: 'Barton Creek winding through green limestone banks on the Greenbelt',
      credit: { label: 'City of Austin' },
    },
    map: maps('Barton Creek Greenbelt, Austin, TX'),
    more: 'https://www.austintexas.gov/parks/locations/barton-creek-greenbelt',
  },
];

/** One place: a card that links out. `position` is the photo's CSS object-position. */
export type Spot = { name: string; body: string; photo: string; position?: string; href: string };

export type PerfectDay = {
  icon: string;
  tag: string;
  title: string;
  /** Three stops, in order. `time` is shown when the stops stack on small screens. */
  stops: readonly (Spot & { time: string })[];
};

/** Column labels above the itineraries on wider screens. */
export const dayTimes = ['Morning', 'Afternoon', 'Evening'] as const;

export const perfectDays: readonly PerfectDay[] = [
  {
    icon: '☀️',
    tag: 'An Austin tradition',
    title: 'Pool day, the old-school way',
    stops: [
      {
        time: 'Morning',
        name: 'Deep Eddy Pool',
        body: 'Cool off in Austin’s historic spring-fed pool.',
        photo: '/photos/guide-deep-eddy.jpg',
        href: 'https://www.austintexas.gov/parks/locations/deep-eddy-pool',
      },
      {
        time: 'Afternoon',
        name: 'Pool Burger',
        body: 'Tiki-style burgers and frozen drinks right next door.',
        photo: '/photos/guide-pool-burger.jpg',
        href: 'https://poolburger.com/',
      },
      {
        time: 'Evening',
        name: 'Deep Eddy Cabaret',
        body: 'A classic neighborhood bar, pouring since 1951.',
        photo: '/photos/guide-deep-eddy-cabaret.jpg',
        href: 'https://www.deepeddycabaret.com/',
      },
    ],
  },
  {
    icon: '📚',
    tag: 'A slow Saturday',
    title: 'Coffee, books & a good stretch',
    stops: [
      {
        time: 'Morning',
        name: 'Merit Coffee',
        body: 'Start with a pour-over and a slow morning.',
        photo: '/photos/guide-merit.jpg',
        href: 'https://meritcoffee.com/',
      },
      {
        time: 'Afternoon',
        name: 'BookPeople',
        body: 'Get lost in the stacks at Austin’s beloved indie bookstore.',
        photo: '/photos/guide-bookpeople.jpg',
        href: 'https://www.bookpeople.com/',
      },
      {
        time: 'Evening',
        name: 'Sukha Yoga',
        body: 'Wind down with a class at one of their three studios.',
        photo: '/photos/guide-sukha.jpg',
        href: 'https://www.sukhayogaaustin.com/',
      },
    ],
  },
  {
    icon: '🌅',
    tag: 'Golden hour',
    title: 'Brunch, thrift & a sunset view',
    stops: [
      {
        time: 'Morning',
        name: 'Swedish Hill',
        body: 'Pastries, coffee and a cozy breakfast.',
        photo: '/photos/guide-swedish-hill.jpg',
        position: '50% 40%',
        href: 'https://www.swedishhillaustin.com/',
      },
      {
        time: 'Afternoon',
        name: 'Austin Pets Alive! Thrift',
        body: 'Thrift for a cause: purchases support the shelter.',
        photo: '/photos/guide-apa-thrift.jpg',
        href: 'https://www.austinpetsalive.org/shop/thrift',
      },
      {
        time: 'Sunset',
        name: '360 Bridge Overlook',
        body: 'Watch the sun set over the Pennybacker Bridge.',
        photo: '/photos/guide-360-bridge.jpg',
        href: 'https://www.austintexas.org/austin-insider-blog/blog/post/360-bridge/',
      },
    ],
  },
];

export const perfectDayCredit = 'Photos from each business’s website or Instagram.';

/** `instagram: true` is for Instagram-only accounts: `photo` is their profile picture, shown round on a tile. */
export type BestSpot = Spot & { instagram?: boolean };

export type BestSpotCategory = { icon: string; title: string; spots: readonly BestSpot[] };

export const bestSpots: readonly BestSpotCategory[] = [
  {
    icon: '🥕',
    title: 'Local produce',
    spots: [
      {
        name: 'SFC Farmers’ Market Downtown',
        body: 'Saturdays at Republic Square',
        photo: '/photos/guide-sfc-market.jpg',
        href: 'https://sustainablefoodcenter.org/farmers-markets-support/sfc-farmers-markets/',
      },
      {
        name: 'Barton Creek Farmers Market',
        body: 'A Saturday-morning favorite',
        photo: '/photos/guide-barton-creek-market.jpg',
        href: 'https://www.instagram.com/bartoncreekfarmersmarket/',
      },
      {
        name: 'Mueller Farmers Market',
        body: 'Sundays in Mueller',
        photo: '/photos/guide-mueller-market.jpg',
        href: 'https://texasfarmersmarket.org/mueller',
      },
      {
        name: 'Lone Star Farmers Market',
        body: 'Sundays out in Bee Cave',
        photo: '/photos/guide-lone-star-market.jpg',
        position: '50% 14%',
        href: 'https://www.lonestarfarmersmarket.com/',
      },
    ],
  },
  {
    icon: '🎸',
    title: 'Live music',
    spots: [
      {
        name: 'Antone’s Nightclub',
        body: 'Austin’s home of the blues',
        photo: '/photos/guide-antones.jpg',
        href: 'https://www.antonesnightclub.com/',
      },
      {
        name: 'The Saxon Pub',
        body: 'Intimate shows, local legends',
        photo: '/photos/guide-saxon-pub.jpg',
        href: 'https://www.instagram.com/thesaxonpub/',
      },
      {
        name: 'The Continental Club',
        body: 'A South Congress icon',
        photo: '/photos/guide-continental-club.jpg',
        href: 'https://www.continentalclub.com/',
      },
    ],
  },
  {
    icon: '🥊',
    title: 'Social & fitness',
    spots: [
      {
        name: 'Austin Women’s Boxing Club',
        body: 'All-women boxing, beginners welcome',
        photo: '/photos/guide-boxing-club.jpg',
        href: 'https://www.austinwomensboxingclub.com/',
      },
      {
        name: 'Good Grief Running Club',
        body: 'Monday-morning runs + coffee',
        photo: '/photos/guide-good-grief.jpg',
        position: '50% 30%',
        href: 'https://goodgriefrunning.com/',
      },
      {
        name: 'ATX Girl Hangouts',
        body: 'All-women events to find friends & community',
        photo: '/photos/guide-avatar-girlhangouts.jpg',
        href: 'https://www.instagram.com/atxgirlhangouts/',
        instagram: true,
      },
    ],
  },
  {
    icon: '💻',
    title: 'Working remotely',
    spots: [
      {
        name: 'Mozart’s Coffee Roasters',
        body: 'Laptop + a deck on Lake Austin',
        photo: '/photos/guide-mozarts.jpg',
        href: 'https://www.instagram.com/mozartscoffee/',
      },
      {
        name: 'Brew & Brew',
        body: 'Coffee by day, craft beer by night',
        photo: '/photos/guide-brew-and-brew.jpg',
        href: 'https://www.instagram.com/thebrewandbrew/',
      },
      {
        name: 'The Carpenter Hotel',
        body: 'A calm, sunny lobby to settle into',
        photo: '/photos/guide-carpenter-hotel.jpg',
        href: 'https://www.instagram.com/carpenterhotel/',
      },
    ],
  },
  {
    icon: '📣',
    title: 'Staying in the loop',
    spots: [
      {
        name: 'SweatPals',
        body: 'Find your people at fitness & wellness events',
        photo: '/photos/guide-avatar-sweatpals.jpg',
        href: 'https://www.instagram.com/sweatpalsapp/',
        instagram: true,
      },
      {
        name: 'When Where What Austin',
        body: 'What’s happening in Austin right now',
        photo: '/photos/guide-avatar-www.jpg',
        href: 'https://www.instagram.com/whenwherewhataustin/',
        instagram: true,
      },
      {
        name: 'ATX with Eleanor',
        body: 'An ATX girl’s favorite Austin finds',
        photo: '/photos/guide-avatar-eleanor.jpg',
        href: 'https://www.instagram.com/atxwitheleanor/',
        instagram: true,
      },
    ],
  },
];

// The photo beside the "Have a place you love?" form.
export const sharePhoto: GuidePhoto = {
  src: '/photos/guide-soco.jpg',
  alt: 'Colorful local shops along South Congress Avenue in Austin',
  position: '30% 60%',
  credit: {
    label: 'Visit Austin',
    href: 'https://www.austintexas.org/listings/south-congress-avenue-%28soco%29/4359/',
  },
};
