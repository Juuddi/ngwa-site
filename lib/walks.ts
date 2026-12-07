// Everything about the weekly walk lives here so the home page, the walk page, /upcoming-walks, and the Event
// JSON-LD can't drift apart. Copy is verbatim from nogirlwalksalone.com (November 2026).

export const sweatpalsUrl = 'https://www.sweatpals.com/host/nogirlwalksalone';
export const volunteerFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSeY-xaqCQhjpKf5WUsrgOFS2dsUcvrxDAYPXBYHmb8oEnBK6g/viewform';

export const weeklyWalk = {
  day: 'Wednesday',
  time: '6:30 pm',
  startsWalking: '6:45 pm',
  distance: '~2 miles',
  pace: 'Conversation pace',
  spot: {
    name: 'Mattina Coffee, downtown Austin',
    address: '111 Sandra Muraida Way',
    unit: '#101',
    locality: 'Austin',
    region: 'TX',
    url: 'https://mattinaatx.com/',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=111+Sandra+Muraida+Way+%23101+Austin+TX+78703',
    // Keyless Google Maps embed for the map on /walk-with-us.
    embedUrl: 'https://www.google.com/maps?q=111+Sandra+Muraida+Way+%23101,+Austin,+TX+78703&z=16&output=embed',
  },
} as const;

// Upcoming dated walks for /upcoming-walks. Edit this list each week instead of hand-editing a page.
export type UpcomingWalk = { label: string; date: string; iso: string; rsvp: string };
export const upcomingWalks: readonly UpcomingWalk[] = [
  { label: 'Morning walk', date: 'Wed Nov 18th', iso: '2026-11-18', rsvp: 'https://events.sweatpals.com/d734181e' },
  { label: 'Evening walk', date: 'Wed Nov 25th', iso: '2026-11-25', rsvp: 'https://events.sweatpals.com/81152225' },
  { label: 'Evening walk', date: 'Wed Dec 2nd', iso: '2026-12-02', rsvp: 'https://events.sweatpals.com/6238c135' },
];

export const announcement = 'Interested in becoming a walk leader? Attend our walk on Nov 11th ☀️';

export const parking = [
  {
    name: 'Seaholm Garage',
    detail: '2 hours free with validation · 2-minute walk to the meeting spot.',
    address: '211 Walter Seaholm Dr',
    photo: '/photos/parking-seaholm.jpg',
    href: 'https://maps.app.goo.gl/q2mq1oRr6PAzoXT96',
  },
  {
    name: 'Whole Foods Garage',
    detail: 'Free customer parking · 10-minute walk to the meeting spot.',
    address: '525 N Lamar Blvd',
    photo: '/photos/parking-whole-foods.jpg',
    href: 'https://maps.app.goo.gl/kYCuZHweFv746LWt8',
  },
  {
    name: 'Metered street parking',
    detail: 'Rates vary along nearby streets. Check signage for time limits.',
    address: 'Electric Drive',
    photo: '/photos/parking-street.jpg',
    href: 'https://maps.app.goo.gl/tHMpoqnnqv7bLL6K8',
  },
] as const;

// What a Wednesday looks like, in order, for the "What to expect" timeline on /walk-with-us.
// cspell:ignore Instagrams
export const walkSteps = [
  {
    tag: '6:30 pm',
    title: 'Check in',
    text: 'Check in with a walk leader first, then mingle and hang. Most everyone comes alone!',
    photo: '/photos/walk-check-in.jpg',
    alt: 'Walkers chatting in small groups outside the coffee shop before the walk',
  },
  {
    tag: '6:45 pm',
    title: 'Opening announcements',
    text: 'Our walk lead covers the route, safety and any updates.',
    photo: '/photos/walk-announcements.jpg',
    alt: 'A walk leader speaking to the gathered group in the plaza',
  },
  {
    tag: 'Icebreaker',
    title: '“I am” circles',
    text: 'A quick circle to share introductions and positive affirmations.',
    photo: '/photos/walk-i-am-circle.jpg',
    alt: 'Walkers standing in a circle, listening to one another',
  },
  {
    tag: 'On the bridge',
    title: 'Group photo & walk',
    text: 'We snap our group photo on the bridge, then keep walking the loop.',
    photo: '/photos/walk-bridge.jpg',
    alt: 'Two smiling walkers crossing the pedestrian bridge with the Austin skyline behind them',
  },
  {
    tag: '~2 miles later',
    title: 'Post-walk gather',
    text: 'We finish where we began for wrap-up announcements.',
    photo: '/photos/walk-post-walk.jpg',
    alt: 'A walk leader waving to the group at sunset after the walk',
  },
  {
    tag: 'After',
    title: 'Stay connected',
    text: 'Swap Instagrams with someone you met and make plans to hang out again!',
    photo: '/photos/walk-stay-connected.jpg',
    alt: 'Two walkers smiling over a phone as they swap Instagram handles',
  },
] as const;

export type FaqItem = { q: string; a: readonly string[] };

export const walkFaq: readonly FaqItem[] = [
  {
    q: 'When & where do you walk?',
    a: [
      'We walk every single week in downtown Austin on Wednesday at 6:30pm. Our meeting spot is Mattina Coffee at 111 Sandra Muraida Way — we gather outside on the right side of the building (facing the front doors).',
      'Try to arrive early; 6:30 is peak traffic.',
    ],
  },
  {
    q: 'Who can come to these walks?',
    a: [
      'Our walks are a celebration of femininity — a safe place to connect with others and move your body. If that sounds aligned for you, you’re invited. All ages 18-80+ welcome.',
      'We strongly encourage the older & wiser to attend. Mingling across ages creates space for mentorship and the powerful sharing of intergenerational wisdom.',
    ],
  },
  {
    q: 'Where do I park?',
    a: [
      'See the Where to park section above for full details. In short: Seaholm Garage (free with validation, 2-minute walk), Whole Foods Garage (free customer parking, 10-minute walk), or metered street parking. Please don’t park in the EV charging spots along Electric Drive.',
    ],
  },
  {
    q: 'What if I am late?',
    a: [
      'We gather at 6:30pm but don’t start walking until 6:45-6:50 — so you probably won’t miss us if you’re a few minutes behind. If you arrive after we’ve left, you can usually catch up: we take our group photo on the pedestrian bridge, then start walking up the bridge. You’ll find us.',
    ],
  },
  {
    q: 'Do I need to RSVP? What do I need to bring?',
    a: [
      'Yes — RSVP is required on Sweatpals.',
      'Bring yourself just as you are, wear good walking shoes, water, and an open mind. ♥️',
    ],
  },
  {
    q: 'Can I come alone?',
    a: ['Yes — most people come alone, and leave with new connections. Bringing a friend is also totally welcome.'],
  },
  {
    q: 'Can I bring my dog? What about a stroller?',
    a: [
      'Dogs and strollers are both welcome.',
      'Dogs — please use your best judgement during hotter months; the pavement gets very hot. FYI, we pass an off-leash dog area that isn’t fenced in.',
      'Strollers — the trail is stroller-friendly. Stairways and bridges have access ramps. Remind a walk leader when you arrive so we can point out the ramps for you.',
    ],
  },
  {
    q: 'Do you cancel for rain?',
    a: [
      'Nope — we walk rain or shine. You’re always responsible for your own safety, so make your decision to attend accordingly.',
      'We continue to walk in rain, snow, wind, and heat. We don’t walk in tornadoes, active lightning, or ice. Watch Instagram for updates on questionable days — but in general, count on us walking despite rain in the forecast.',
    ],
  },
  {
    q: 'How long is the walk?',
    a: [
      'The walk is ~2 miles at conversation pace. Our meeting spot stays the same year-round; the route shifts slightly with the seasons.',
      'March-November: up the pedestrian bridge, along the trail, across 1st Street bridge, back along the water. Up the stairs/ramps under the pedestrian bridge and back to our meeting spot.',
      'November-March: up the pedestrian bridge, along the well-lit sidewalk on W Riverside Rd, across 1st Street bridge. Cross Cesar Chavez into downtown, walk along 2nd Street, behind the library, through Seaholm, and back to our meeting spot.',
    ],
  },
  {
    q: 'How fast do you walk?',
    a: [
      'Conversation pace. We always have faster walkers and slower walkers — when gaps form, we pause the front of the group to let the rest catch up.',
    ],
  },
  {
    q: 'Where can I learn more about the trail?',
    a: [
      'We walk on the Ann & Roy Butler Hike-and-Bike Trail, maintained by The Trail Conservancy. Learn more at thetrailconservancy.org.',
    ],
  },
  {
    q: 'Can kids come?',
    a: [
      'Our walks are organized for adults (18+), since the conversations and pacing are geared toward that age group. That said, it’s a public trail, so we can’t restrict anyone from joining — but it’s not common for kids to attend.',
    ],
  },
];

export const routes = [
  {
    season: 'March – November',
    steps: [
      'Up the pedestrian bridge',
      'Along the trail',
      'Across 1st Street bridge',
      'Back along the water',
      'Stairs/ramps under the pedestrian bridge',
      'Back to Mattina',
    ],
  },
  {
    season: 'November – March',
    steps: [
      'Up the pedestrian bridge',
      'Well-lit sidewalk on W Riverside Rd',
      'Across 1st Street bridge',
      'Cross Cesar Chavez into downtown',
      '2nd Street, behind the library',
      'Through Seaholm, back to Mattina',
    ],
  },
] as const;

export const educationWalks = [
  {
    date: 'Wednesday April 8th',
    title: 'Women’s Health & Community Walk',
    body: 'A guided walk featuring a women’s health professional discussing how community and connection impact women’s physical and emotional health.',
  },
  {
    date: 'Wednesday April 22nd',
    title: 'Women’s Safety Education Walk',
    body: 'A safety-focused walk with education from local safety professionals, covering awareness, prevention, and resources for women in Austin.',
  },
  {
    date: 'Wednesday May 20th',
    title: 'Mental Health Promotion Walk',
    body: 'A community walk centered on mental health education, stress management, and the role of movement and connection in supporting mental wellbeing.',
  },
] as const;

export const educationFaq: readonly FaqItem[] = [
  {
    q: 'What are Education Walks?',
    a: [
      'Education Walks are guided community walks that include learning opportunities led by guest speakers. Each walk focuses on topics related to women’s health, safety, mental wellbeing, or community support.',
    ],
  },
  {
    q: 'Who are the guest speakers?',
    a: [
      'Guest speakers vary by walk and may include healthcare professionals, mental health experts, safety professionals, or other educators with experience in topics that impact women’s wellbeing.',
    ],
  },
  {
    q: 'Do I need to register or have prior knowledge to attend?',
    a: [
      'No prior knowledge needed. While all walks focus on community and movement, Education Walks include a dedicated educational component led by a guest speaker or facilitator. Please RSVP on Sweatpals as you would for any walk.',
    ],
  },
];
