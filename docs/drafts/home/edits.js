// Draft edits for the home page (preview only). Applies new copy and layout on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, statsSec, features, journey] = S;
  const IMG = n => new URL('img/' + n, document.URL).href;
  const ph = t => `<mark class="ph">${t}</mark>`;
  const BTN = (hero.querySelector('a[data-slot=button]') || {}).className || '';
  const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const link = (href, text) => `<a class="group inline-flex w-fit items-center gap-2 font-semibold underline decoration-pink decoration-2 underline-offset-[6px]" href="${href}">${text}${arrow}</a>`;

  // 1. Hero logo: no full rotation. Gentle float instead, always upright.
  const logo = [...hero.querySelectorAll('img')].find(i => /ngwa-logo/.test(i.src));
  if (logo) { logo.className = logo.className.replace(/animate-\[spin[^\]]*\]/, '') + ' logo-float'; }

  // 2. Stats
  const nums = [...statsSec.querySelectorAll('.tabular-nums')];
  const statDefs = [
    { to: 4, fmt: n => n + '+' },
    { to: 225, fmt: n => n + '+' },
    { to: 10000, fmt: n => n.toLocaleString('en-US') + '+' },
    { to: 145, fmt: n => n + 'K+' },
  ];
  const labels = ['Years of weekly walks', 'Walks hosted', 'Attendees', 'Monthly online reach'];
  nums.forEach((el, i) => {
    const lab = el.closest('div').querySelector('.eyebrow'); if (lab) lab.textContent = labels[i];
    el.textContent = statDefs[i].fmt(statDefs[i].to);
  });
  // Count up from 0 as the stats scroll into view (scroll-linked; never counts back down)
  (function () {
    const grid = nums[0] && nums[0].closest('div.grid');
    if (!grid) return;
    let best = 0;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = () => {
      const r = grid.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.45)));
      if (p <= best && best > 0) return;
      best = p;
      nums.forEach((el, i) => { el.textContent = statDefs[i].fmt(Math.round(statDefs[i].to * ease(p))); });
    };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  })();

  // 2b. "YOU ARE NOT ALONE." with a yellow star that travels in with it as you scroll
  const statsGrid = statsSec.querySelector('div.grid');
  statsGrid.classList.add('stats-tight');
  statsSec.classList.add('stats-sec');
  statsSec.insertAdjacentHTML('afterbegin', `<div class="star-band" aria-label="You are not alone.">
    <p class="star-text font-heading"><span class="star-emoji" aria-hidden="true">⭐</span>You are not alone.</p>
  </div>`);
  (function () {
    const band = statsSec.querySelector('.star-band'), text = band.querySelector('.star-text'), star = band.querySelector('.star-emoji');
    const update = () => {
      const r = band.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.7)));
      text.style.transform = `translateX(${(1 - p) * 60}vw)`;
      text.style.opacity = Math.min(1, p * 1.6);
      star.style.transform = `rotate(${-(1 - p) * 540}deg) scale(${1 + (1 - p) * 0.25})`;
    };
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
  })();

  // 3. More than a walk: header + two cards (walk with us / support the movement)
  const card = statsSec.querySelector('.rounded-\\[2rem\\]');
  card.outerHTML = `<div class="mtw">
    <div class="mtw-head">
      <p class="eyebrow text-berry">An Austin, TX based 501(c)(3) nonprofit</p>
      <h2 class="text-6xl leading-[0.95] md:text-8xl">More than a walk.</h2>
    </div>
    <div class="mtw-cards">
      <a class="mtw-card" href="/walk-with-us">
        <div class="mtw-img"><img src="${IMG('card-walks.jpg')}" alt="Hundreds of women walking across the bridge toward downtown Austin"></div>
        <div class="mtw-body">
          <p class="eyebrow text-berry">Free weekly walks · Downtown Austin</p>
          <h3 class="font-heading mtw-title">Every Wednesday. Always free.</h3>
          <p class="mtw-text">Come solo, leave with friends. Our walks are open to every woman and will always be free: a chance to put your phone down, get outside and meet your people.</p>
          <span class="mtw-cta pink">Walk with us ${arrow}</span>
        </div>
      </a>
      <a class="mtw-card dark" href="/donate">
        <div class="mtw-img"><img src="${IMG('card-movement.jpg')}" alt="A huge group of No Girl Walks Alone walkers with the Austin skyline"></div>
        <div class="mtw-body">
          <p class="eyebrow text-pink">A community on a mission</p>
          <h3 class="font-heading mtw-title">A movement.</h3>
          <p class="mtw-text">We believe in a world where no woman walks alone through life. We’re on a mission to make sure no woman is navigating life alone, and to keep this community free, welcoming and here for years to come.</p>
          <span class="mtw-cta light">Support our mission ${arrow}</span>
        </div>
      </a>
    </div>
  </div>`;

  // 4. Feature sections
  const arts = features.querySelectorAll('article');
  features.classList.add('features-tight');
  // 01 Our mission + loneliness
  arts[0].querySelector('.relative.overflow-hidden').innerHTML = `<img src="${IMG('mission-walk.jpg')}" alt="Smiling women walking together on the trail at golden hour" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%">`;
  const m = arts[0].querySelector('div.flex.flex-col.gap-6');
  m.innerHTML = `
    <p class="eyebrow flex items-center gap-3 text-berry"><span class="text-muted-foreground">01</span>Our mission</p>
    <h2 class="text-5xl leading-[0.98] md:text-6xl">Safety, well-being &amp; community</h2>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground">The mission of No Girl Walks Alone is to promote women’s safety, well-being, &amp; community building through consistent, accessible walks that foster connection and belonging.</p>
    <div class="stat-card">
      <p class="stat-big font-heading">1 in 2</p>
      <p class="stat-text">U.S. adults report experiencing loneliness.</p>
      <p class="stat-src">U.S. Surgeon General’s Advisory on Loneliness and Isolation, 2023</p>
    </div>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground">Loneliness has been called a public health epidemic. We’re combating it the simplest way we know: by building <strong class="text-foreground">safe, consistent spaces</strong> where women can show up, be seen and find community, every single week.</p>
    ${link('/about', 'Read our story')}`;

  // 02 Connect offline: phones away + who walks with us, combined
  const o = arts[1].querySelector('div.flex.flex-col.gap-6');
  o.innerHTML = `
    <p class="eyebrow flex items-center gap-3 text-berry"><span class="text-muted-foreground">02</span>Connect offline</p>
    <h2 class="text-5xl leading-[0.98] md:text-6xl">Phones away. Everyone welcome.</h2>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground">Our walks are a chance to tuck your phone away, get outside and connect without the noise of the digital world.</p>
    <h3 class="font-heading sub-head">Come as you are.</h3>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground">There’s no expectation to look, dress or act a certain way. No performing, no pretending, no need to be any version of yourself other than you. <strong class="text-foreground">Just show up as you are</strong>, because everyone walks with us. Seriously.</p>
    <ul class="flex max-w-lg flex-col gap-3 text-lg">
      <li class="flex gap-3 border-b border-border pb-3"><span aria-hidden="true" class="text-pink">✦</span>Women of all ages, races, body types and backgrounds</li>
      <li class="flex gap-3 border-b border-border pb-3"><span aria-hidden="true" class="text-pink">✦</span>Locals, newcomers, solo attendees &amp; friend groups</li>
      <li class="flex gap-3 border-b border-border pb-3"><span aria-hidden="true" class="text-pink">✦</span>First-time walkers &amp; weekly regulars</li>
    </ul>
    ${link('/walk-with-us', 'Join us this Wednesday')}`;

  // 03 Local Austin community
  arts[2].querySelector('.relative.overflow-hidden').innerHTML = `<img src="${IMG('austin-trail.jpg')}" alt="Walkers at The Trail Conservancy tent" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;
  const l = arts[2].querySelector('div.flex.flex-col.gap-6');
  l.innerHTML = `
    <p class="eyebrow flex items-center gap-3 text-berry"><span class="text-muted-foreground">03</span>Local Austin community</p>
    <h2 class="text-5xl leading-[0.98] md:text-6xl">Helping Austin feel like home.</h2>
    <figure class="home-quote-wrap">
      <blockquote class="home-quote font-heading">“I just moved here yesterday.”</blockquote>
      <figcaption class="home-quote-cap">Words we hear from our walkers almost every week.</figcaption>
    </figure>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground">Austin can feel like a city people pass through, but so many women pick up their lives to start over here, and we’re often their first landing place: where they make their first friends, find roommates and even make job connections. We also walk alongside women who’ve called Austin home their whole lives.</p>
    <p class="max-w-lg text-lg leading-relaxed text-muted-foreground"><strong class="text-foreground">We believe in the magic of this city, and we’re honored to exist within it.</strong> Our walks take place along the Ann and Roy Butler Hike-and-Bike Trail, cared for by The Trail Conservancy, in the heart of the city we love.</p>
    <a class="guide-cta" href="/local-guide">
      <span class="guide-pin" aria-hidden="true">📍</span>
      <span class="guide-txt"><span class="guide-kicker">New to Austin? Or just curious?</span><span class="guide-title font-heading">Check out our Austin Local Guide</span><span class="guide-sub">Our walkers’ favorite spots to eat, move, explore and meet people.</span></span>
      <span class="guide-arrow" aria-hidden="true">${arrow}</span>
    </a>
    <p class="guide-foot">Local nonprofit or business? <a href="/local-partnerships">Partner with us</a></p>`;

  // 5. Start your journey cards: add a photo to each card
  const jPhotos = ['j-walks.jpg', 'j-volunteers.jpg', 'j-local.jpg', 'j-brands.jpg'];
  journey.querySelectorAll('ul > li > a').forEach((a, i) => {
    a.classList.add('j-card');
    a.insertAdjacentHTML('afterbegin', `<img class="j-img" src="${IMG(jPhotos[i])}" alt="">`);
    const sub = { 1: /sweep/i, 3: /45k/ }[i], newSub = { 1: 'Give your time, grow the community', 3: 'Connect with our audience' }[i];
    if (sub) { const s = [...a.querySelectorAll('span,p')].find(x => !x.children.length && sub.test(x.textContent)); if (s) s.textContent = newSub; }
  });

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: home page edits';
  document.body.appendChild(b);
})();
