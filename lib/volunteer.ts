// Volunteer roles, shared by the Volunteer page (full cards) and the About page (short teaser), so the two stay in
// step. `short` is the About page's one-line version of `text`.
export const volunteerRoles = [
  {
    name: 'Walk Leader',
    photo: {
      src: '/photos/volunteer-role-walk-leader.jpg',
      alt: 'Two walk leaders laughing and waving under an umbrella on the trail',
      position: 'center 42%',
    },
    text: 'The heart of every Wednesday. Give the opening announcements, lead and facilitate the walk, and keep everyone safe along the way.',
    short: 'Give the opening announcements, lead the walk and keep everyone safe.',
  },
  {
    name: 'Content Creator',
    photo: {
      src: '/photos/volunteer-role-content-creator.jpg',
      alt: 'A volunteer filming two walkers with their pink tote bags at an event',
      position: 'center 45%',
    },
    text: 'Capture the photos and videos that tell our story on social media. Your phone is all you need, and we’ll teach you the rest.',
    short: 'Capture the photos and videos that tell our story. Your phone is all you need.',
  },
  {
    name: 'Event Support',
    photo: {
      src: '/photos/volunteer-role-event-support.jpg',
      alt: 'A volunteer at the check-in table handing a walker her pink wristband',
      position: 'center 60%',
    },
    text: 'Tap in when we need extra hands at events, from running the check-in table to helping everything run smoothly.',
    short: 'Lend a hand at events, from the check-in table to setup.',
  },
] as const;

export const volunteerHours = '3–5 hrs / month';

// TBD (client): placeholder officer titles and descriptions.
export const officerRoles = [
  { name: 'Marketing Project Manager', text: 'Plans and runs our campaigns across social, email and the website.' },
  { name: 'Impact Reporting Manager', text: 'Tracks our reach and shares the story of our impact with supporters.' },
  { name: 'Partnerships Manager', text: 'Builds relationships with local businesses and brand partners.' },
  { name: 'Volunteer Coordinator', text: 'Recruits, trains and supports our growing volunteer team.' },
  { name: 'Events Manager', text: 'Plans our socials, workshops and signature events.' },
] as const;
