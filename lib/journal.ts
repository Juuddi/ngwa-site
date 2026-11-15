// Journal posts carried over from the WordPress blog. `legacyPath` is the old dated URL, redirected in
// next.config.ts.

export type Post = {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  legacyPath: string;
  body: readonly string[];
};

export const posts: readonly Post[] = [
  {
    slug: 'wednesday-magic-a-walk-recap-from-lady-bird-lake',
    title: 'Wednesday Magic: A Walk Recap from Lady Bird Lake',
    date: '2025-10-02',
    displayDate: 'October 2, 2025',
    legacyPath: '/2025/10/02/wednesday-magic-a-walk-recap-from-lady-bird-lake',
    body: [
      'Last night’s walk reminded us why we do this every single week. Forty-three women showed up, some seasoned regulars and several first-timers. The energy was electric as strangers exchanged names, shared stories, and walked side-by-side under the downtown lights. By the end, phone numbers were swapped and weekend plans made.',
      'One walker told us she almost didn’t come because she felt anxious about attending alone. But within minutes, she was laughing with a group discussing everything from career pivots to favorite taco spots. That’s the beauty of No Girl Walks Alone: you arrive as one person and leave as part of something bigger.',
    ],
  },
  {
    slug: 'three-years-of-walking-what-weve-learned',
    title: 'Three Years of Walking: What We’ve Learned',
    date: '2025-09-25',
    displayDate: 'September 25, 2025',
    legacyPath: '/2025/09/25/three-years-of-walking-what-weve-learned',
    body: [
      'When we started No Girl Walks Alone in 2022, we had no idea it would grow into this. What began as a small group of women seeking connection has become a movement. We’ve hosted over one hundred fifty walks, welcomed thousands of participants, and watched genuine friendships bloom every single Wednesday evening.',
      'The biggest lesson? Community isn’t built overnight. It’s built through consistency, showing up even when it’s hard, and creating space where women feel safe being themselves. Every walk teaches us that loneliness is solvable and that belonging doesn’t require perfection. It just requires presence, vulnerability, and a willingness to walk together.',
    ],
  },
  {
    slug: 'why-we-walk-rain-or-shine',
    title: 'Why We Walk Rain or Shine',
    date: '2025-09-18',
    displayDate: 'September 18, 2025',
    legacyPath: '/2025/09/18/why-we-walk-rain-or-shine',
    body: [
      'People often ask why we don’t cancel walks when the weather turns. The truth is, some of our most memorable walks happened in unexpected downpours. There’s something beautifully unifying about choosing connection over comfort, showing up despite the elements, and laughing together as rain-soaked strangers who refuse to let a little weather stop them.',
      'Walking in less-than-perfect conditions becomes a metaphor for life itself. Not everything will be sunny and convenient, but we show up anyway. We walk through it together. That commitment to consistency, regardless of circumstances, builds trust and deepens community in ways that fair-weather friendships never could. So bring an umbrella and join us.',
    ],
  },
];

export function getPost(slug: string) {
  return posts.find(p => p.slug === slug);
}
