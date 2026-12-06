// Draft edits for /brand-partnerships (preview only). Applies new copy and case-study sections on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, logos, why, reach, ways, past, dream, process, inquiry, faq] = S;
  const BTN = hero.querySelector('a[data-slot=button]') ? hero.querySelector('a[data-slot=button]').className : '';
  const ph = t => `<mark class="ph">${t}</mark>`;
  const IMG = n => new URL('img/' + n, document.URL).href;
  // photo(name, label): shows the image if it exists in img/, otherwise a labeled placeholder
  const photo = (file, label, cls = '') =>
    `<div class="cs-photo ${cls}"><img src="${IMG(file)}" alt="${label}" onerror="this.remove()"><span>${label}</span></div>`;

  // 1. Hero: no influencer comparison
  hero.querySelector('p.max-w-2xl, p.text-xl').innerHTML =
    'No Girl Walks Alone brings <strong class="text-cream">hundreds of women together every week</strong> to walk, talk and put their phones down. For brands, that means something rare: <strong class="text-cream">real, face-to-face moments with a community that genuinely shows up</strong>, and the digital reach to carry those moments even further.';

  // 2. Why in person: two pillars instead of an influencer comparison table
  why.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 flex flex-col gap-12">
    <div class="flex max-w-3xl flex-col gap-5">
      <p class="eyebrow text-berry">Why partner with us</p>
      <h2 class="text-5xl leading-[0.98] md:text-6xl">Where your brand becomes part of the moment.</h2>
      <div class="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
        <p>Most campaigns meet women on a screen, through social posts and paid ads that compete for a few seconds of attention. Those channels matter, and they’re part of what we offer too.</p>
        <p>But there’s something rare about meeting a community <strong class="text-foreground">in real life</strong>: women who showed up on purpose, feel good, and are open to trying something new with their friends right beside them.</p>
      </div>
    </div>
    <div class="pillars">
      <div class="pillar"><p class="eyebrow text-berry">In real life</p><p class="font-heading text-3xl">Hundreds of women, in one place.</p>
        <ul><li>Your product <strong>tried, tasted, worn and talked about</strong></li><li>Real conversations with your team on-site</li><li>A brand moment tied to a feeling of connection</li></ul></div>
      <div class="pillar"><p class="eyebrow text-berry">Online</p><p class="font-heading text-3xl">A community that keeps it going.</p>
        <ul><li>Social promotion to our <strong>45K+ followers</strong></li><li>Original photo and video content from the day</li><li>Content created for your channels to use</li></ul></div>
    </div>
    <p class="font-heading text-3xl leading-tight md:text-4xl" style="max-width:52rem">In-person connection plus digital reach. That’s the No Girl Walks Alone difference.</p>
  </div>`;

  // 3. Past partnerships -> three featured case studies + one small card
  past.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 flex flex-col gap-16">
    <div class="flex max-w-3xl flex-col gap-5">
      <p class="eyebrow text-berry">Past partnerships</p>
      <h2 class="text-5xl leading-[0.98] md:text-6xl">What we’ve built with brands.</h2>
      <p class="text-lg leading-relaxed text-muted-foreground">Every partnership is built around the brand’s goals. Here are a few of our favorites.</p>
    </div>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Custom event</p><h3 class="font-heading cs-title">Aston Martin Aramco Formula One Team</h3>
        <p class="cs-lede">A one-of-a-kind evening walk during Austin Race Week, designed from scratch and separate from our weekly walks.</p></div>
      <div class="cs-gallery g3">
        ${photo('aston-event.jpg', 'Event in action', 'big')}
        ${photo('aston-brand.jpg', 'Co-branded invite')}
        ${photo('aston-group.jpg', 'Group photo', 'wide-crop')}
      </div>
      <div class="cs-body">
        <p>During Austin Race Week, we co-hosted a special evening walk with the Aston Martin Aramco Formula One Team. We designed a <strong>co-branded experience</strong> from the invite to the walk itself, managed the planning and outside vendors, including a <strong>matcha cart</strong>, and the team brought one of their <strong>Formula One cars</strong> on-site for our walkers to see up close. The night ended with the city skyline behind hundreds of women in green.</p>
        <ul class="cs-tags"><li>Custom standalone event</li><li>Vendor management</li><li>On-site car display</li><li>Co-branded experience</li></ul>
        <div class="cs-stats"><div><b>${ph('[XXX]')}</b><span>attendees</span></div><div><b>${ph('[XX]')}</b><span>content pieces</span></div><div><b>${ph('[XXK]')}</b><span>social reach</span></div></div>
      </div>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Product launch + content</p><h3 class="font-heading cs-title">Pepsi</h3>
        <p class="cs-lede">Introducing Pepsi Prebiotic Cola to hundreds of women, then carrying it online.</p></div>
      <div class="cs-split">
        <div class="cs-gallery g2">
          ${photo('pepsi-walk.jpg', 'Product at the walk')}
          ${photo('pepsi-content.jpg', 'Content we created')}
        </div>
        <div class="cs-metrics">
          <p class="eyebrow">Results from one Instagram Story</p>
          <div class="metric"><b>12,369</b><span>views</span></div>
          <div class="metric"><b>96%</b><span>of viewers were new audiences who don’t follow us</span></div>
          <div class="metric"><b>${ph('[XXX]')}</b><span>cans handed out on-site</span></div>
          <img class="metrics-shot" src="${IMG('pepsi-metrics.png')}" alt="Instagram Story insights showing 12,369 views">
          <p class="eyebrow" style="margin-top:.25rem">Deliverables</p>
          <ul class="cs-tags"><li>On-site sampling</li><li>Instagram Stories</li><li>Original content for Pepsi’s channels</li></ul>
        </div>
      </div>
      <p class="cs-body">Pepsi joined our June walk to introduce Pepsi Prebiotic Cola. We handed it out on-site, promoted the walk ahead of time, and created original content featuring the product, delivered to Pepsi for their own channels.</p>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Multi-walk partnership</p><h3 class="font-heading cs-title">Chewy Vet Care</h3>
        <p class="cs-lede">Four walks to introduce a brand-new Austin clinic to the neighborhood.</p></div>
      <div class="cs-gallery g4">
        <div class="cs-photo logo-tile"><img src="${IMG('chewy-logo.png')}" alt="Chewy Vet Care logo"></div>
        ${photo('chewy-1.jpg', '📷 Chewy tabling at a walk')}
        ${photo('chewy-2.jpg', '📷 Brand ambassadors handing out swag bags')}
        ${photo('chewy-3.jpg', '📷 Social post for the new clinic')}
      </div>
      <div class="cs-body">
        <p>When Chewy Vet Care opened a new clinic in Austin, they wanted to meet the community in person, again and again. Across <strong>four walks</strong>, their brand ambassadors tabled on-site and handed out swag bags, with social promotion before and after each walk. Showing up repeatedly built real familiarity with women who live nearby.</p>
        <ul class="cs-tags"><li>4 walks</li><li>On-site tabling + brand ambassadors</li><li>Swag bags</li><li>Social promotion</li></ul>
      </div>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Product launch + social</p><h3 class="font-heading cs-title">K18</h3>
        <p class="cs-lede">Putting a new product directly into the hands of our community, then sharing it online.</p></div>
      <div class="cs-gallery g3">
        ${photo('k18-1.jpg', '📷 K18 product handout at the walk', 'big')}
        ${photo('k18-2.jpg', '📷 Walkers with the new product')}
        ${photo('k18-3.jpg', '📷 K18 social media post')}
      </div>
      <div class="cs-body">
        <p>K18 joined a walk to launch a new product. We handed it out on-site to hundreds of women and shared the launch across our social channels.</p>
        <ul class="cs-tags"><li>Product launch</li><li>On-site handout</li><li>Social media posts</li></ul>
      </div>
    </article>

    <article class="cs cs-small">
      ${photo('grace-stella.jpg', 'Grace & Stella photo')}
      <div><p class="eyebrow text-berry">Brand-hosted walk</p><h3 class="font-heading text-3xl">Grace &amp; Stella</h3>
        <p class="text-muted-foreground">A special Saturday morning walk built entirely around their brand, a fully branded experience from start to finish.</p></div>
    </article>
  </div>`;

  // Photos on the "In real life" pillar and the Ways to partner cards
  why.querySelector('.pillar').insertAdjacentHTML('afterbegin', `<img class="pillar-img" src="${IMG('pillar-irl.jpg')}" alt="A walker trying a sample product">`);
  const wayPhotos = { 'Product Sampling': 'way-sampling', 'Brand Presence at a Weekly Walk': 'way-presence', 'Brand-Hosted Walk': 'way-hosted', 'Custom Event & Activation': 'way-custom', 'Content & Social': 'way-content', 'Multi-Walk Partnerships': 'way-multi' };
  ways.querySelectorAll('li').forEach(li => {
    const t = li.querySelector('.font-heading');
    if (t && wayPhotos[t.textContent.trim()]) li.insertAdjacentHTML('afterbegin', `<img class="way-img" src="${IMG(wayPhotos[t.textContent.trim()] + '.jpg')}" alt="">`);
  });

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: brand partnerships edits. <mark class="ph">Yellow</mark> = number to fill in. Dashed boxes = photo spots.';
  document.body.appendChild(b);
})();
