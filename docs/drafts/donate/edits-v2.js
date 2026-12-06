// Applies the v2 donate page copy on top of a saved copy of the live page (preview only).
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, stats, curtain, founder, budget, costs, gifts, stability, circle, give, closing] = S;
  const BIG_BTN = hero.querySelector('a[data-slot=button]').className;
  const svgArrow = hero.querySelector('a[data-slot=button] svg') ? hero.querySelector('a[data-slot=button] svg').outerHTML : '';
  const ph = t => `<mark class="ph">${t}</mark>`;

  // 1. Hero
  hero.querySelector('h1').innerHTML = 'Four years of connecting the women of Austin. Now we’re building what comes next.';
  hero.querySelector('h1').style.fontSize = 'clamp(2.6rem,6vw,5.5rem)';
  hero.querySelector('p.max-w-2xl').innerHTML =
    'Since 2022, No Girl Walks Alone has brought <strong class="text-cream">more than 10,000 women</strong> together, every single Wednesday. Now we’re growing from a passion project into an established organization, and our top priority is raising <strong class="text-cream">$100,000 in foundational funding</strong> to make that happen.';
  const heroBtns = hero.querySelector('a[data-slot=button]').parentElement;
  heroBtns.style.display = 'flex'; heroBtns.style.flexWrap = 'wrap'; heroBtns.style.gap = '12px';
  heroBtns.innerHTML =
    `<a href="#give" class="${BIG_BTN}">Fund the foundation ${svgArrow}</a>` +
    `<a href="#founding-circle" class="${BIG_BTN} ghost-btn">Become a Founding Partner</a>`;

  // 2. Stats
  const dl = stats.querySelector('dl');
  const stat = (label, val) => `<div class="flex flex-col-reverse gap-2"><dt class="eyebrow opacity-70">${label}</dt><dd class="font-heading text-5xl leading-none md:text-7xl">${val}</dd></div>`;
  dl.innerHTML = stat('of weekly walks', '4+ years') + stat('Wednesday walks', ph('200+')) + stat('women reached', '10,000+') + stat('free to walk', '100%');

  // 3. Passion project -> lasting organization (replaces Behind the curtain)
  curtain.querySelector('.eyebrow').textContent = 'Our next chapter';
  curtain.querySelector('h2').textContent = 'From passion project to lasting organization';
  curtain.querySelector('.text-muted-foreground').innerHTML =
    '<p>No Girl Walks Alone has always been <strong class="text-foreground">fully volunteer-led</strong>. A dedicated team of walk leaders and organizers has built a community of more than 10,000 women, without a full-time staff or an office of our own.</p>' +
    '<p>In 2025, we became an official <strong class="text-foreground">501(c)(3) nonprofit</strong>. Now we’re ready for what comes next.</p>' +
    '<p class="font-heading text-3xl leading-tight text-foreground md:text-4xl">Our top priority right now is securing the foundational funding that turns a powerful community into a sustainable organization.</p>';

  // 4. Founding opportunities (moved up, expanded)
  circle.querySelector('.eyebrow').textContent = 'Founding opportunities';
  circle.querySelector('h2').innerHTML = 'Be the reason we <em>take off.</em>';
  circle.querySelector('p.max-w-xl').innerHTML =
    'Very few people get to fund an organization at the exact moment it’s ready to take off. This is that moment. A founding gift <strong class="text-cream">builds the foundation that every future walk, city and program will stand on</strong>, and your name is part of that story from the very beginning.';
  const tierBox = circle.querySelector('.rounded-3xl');
  const letsTalk = tierBox.querySelector('a[data-slot=button]').outerHTML;
  tierBox.innerHTML =
    `<div class="tier"><p class="tier-amt">$100,000</p><p class="font-heading text-3xl">Founding Partner</p>
      <p class="text-cream/75">One partner underwrites our entire 2027 Foundation. Open to an individual, family, foundation or company.</p>
      <ul><li>Recognition as the <strong>Founding Partner of No Girl Walks Alone</strong></li><li>${ph('[Recognition at our walks, on our website and in our communications]')}</li><li>A seat at the table as we plan our next chapter, with direct updates from our founder</li></ul></div>
    <div class="tier"><p class="tier-amt">$10,000+</p><p class="font-heading text-3xl">Founding Circle</p>
      <p class="text-cream/75">Join a small group of founding supporters who help us reach our $100,000 goal.</p>
      <ul><li>A personal conversation with our founder</li><li>Recognition as a founding supporter <em>(optional)</em></li><li>Annual impact updates on exactly what your gift built</li></ul></div>
    <p class="font-semibold">Interested in a founding gift, a corporate partnership, stock, or giving through a Donor-Advised Fund?</p>
    <div>${letsTalk}</div>`;

  // 5. What the foundation funds (no line-item dollars)
  const bWrap = budget.querySelector('div');
  bWrap.innerHTML =
    `<div class="flex flex-col gap-3" style="align-items:center;text-align:center">
       <p class="eyebrow text-berry">Fund the foundation</p>
       <p class="font-heading text-berry" style="font-size:clamp(4rem,10vw,8rem);line-height:1">$100,000</p>
       <p class="text-lg text-muted-foreground">Our 2027 foundational funding goal. Here’s what it builds:</p>
     </div>
     <div class="fund-cols">
       <div class="fund-col"><p class="font-heading text-3xl">Our People</p><p class="text-muted-foreground">Supporting the team that makes every walk happen.</p>
         <ul><li>Walk leader stipends</li><li>Our first paid leadership and staff roles</li><li>Safety and first-aid training</li></ul></div>
       <div class="fund-col"><p class="font-heading text-3xl">Operations</p><p class="text-muted-foreground">The essentials that keep every walk safe, legal and covered.</p>
         <ul><li>Legal, accounting and compliance</li><li>City event permits</li><li>Liability insurance</li><li>Equipment and walk materials</li></ul></div>
       <div class="fund-col"><p class="font-heading text-3xl">Home Base &amp; Tools</p><p class="text-muted-foreground">The space and systems to plan, meet and grow.</p>
         <ul><li>Our first office or workspace</li><li>Technology and website</li><li>Community outreach</li></ul></div>
     </div>
     <div style="text-align:center"><a href="#give" class="${BIG_BTN}">Fund the foundation</a></div>`;

  // 6. Free to walk
  costs.querySelector('h2').textContent = 'Free to walk. Always.';
  costs.querySelector('.text-muted-foreground').innerHTML =
    '<p>It’s important to us that our walks stay free, so <strong class="text-foreground">cost is never a barrier</strong> for any woman who wants to show up. But keeping them free takes real resources. Most people are surprised to learn that a free walk requires:</p>';
  costs.querySelectorAll('li span')[2].innerHTML = '<strong>Legal and accounting fees</strong> to stay a compliant nonprofit';
  costs.querySelector('p.font-heading').textContent = 'Your gift keeps our walks free for every woman who needs them.';

  // 8. Founder quote
  founder.querySelector('blockquote').textContent =
    '“I started No Girl Walks Alone because I wanted women to feel safe, seen and connected. Four years and more than 10,000 women later, this community has grown beyond anything I imagined, built by an incredible team of volunteers who show up every single week. Now it’s time to give this community the foundation it deserves. 2027 is the year we build something that lasts, and I’d love for you to be part of it.”';

  // 9. Launchpad
  stability.querySelector('h2').textContent = 'Building our launchpad.';
  stability.querySelector('.text-lg').innerHTML =
    '<p>We know the potential we’re sitting on. There are more women to reach, more cities that need this and more ways to serve our community. <strong>We dream about all of it.</strong></p>' +
    '<p>But before we chase the big goals, we’re focused on building a <strong>steady foundation to launch from</strong>: paid positions, strong systems and the support every lasting organization needs. Volunteers built this community, and a sustainable team will carry it forward.</p>' +
    '<p class="font-heading text-3xl leading-tight">Help us build the launchpad. Then watch what we do next.</p>' +
    `<div><a href="#give" class="${BIG_BTN} dark-btn">Fund the foundation</a></div>`;

  // Gift amounts: $10K+ line points to the founding section
  gifts.querySelectorAll('a[href="#founding-circle"], a').forEach(a => { if (/Founding Circle/.test(a.textContent)) a.href = '#founding-circle'; });

  // New order
  const parent = hero.parentElement;
  [hero, stats, curtain, circle, budget, costs, gifts, founder, stability, give, closing].forEach(sec => parent.appendChild(sec));
  // keep any non-section siblings (footer etc.) after the sections
  [...parent.children].filter(el => el.tagName !== 'SECTION').forEach(el => parent.appendChild(el));

  // Draft banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: v2 copy edits. <mark class="ph">Yellow</mark> = placeholder to confirm.';
  document.body.appendChild(b);
})();
