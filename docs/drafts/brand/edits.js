// Draft edits for /brand-partnerships (preview only). Applies new copy and case-study sections on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, logos, why, reach, ways, past, dream, process, inquiry, faq] = S;
  const ph = t => `<mark class="ph">${t}</mark>`;
  const IMG = n => new URL('img/' + n, document.URL).href;
  // photo(file, label): shows the image if it exists in img/, otherwise a labeled placeholder
  const photo = (file, label, cls = '') =>
    `<div class="cs-photo ${cls}"><img src="${IMG(file)}" alt="${label}" onerror="this.remove()"><span>${label}</span></div>`;
  const phone = (file, label) =>
    `<div class="phone"><div class="phone-notch"></div><div class="phone-screen">${file ? `<img src="${IMG(file)}" alt="${label}" onerror="this.remove()">` : ''}<span>${label}</span></div></div>`;
  const igEmbed = url =>
    `<blockquote class="instagram-media" data-instgrm-permalink="${url}?utm_source=ig_embed" data-instgrm-version="14" style="background:#fff;border:0;border-radius:16px;margin:0;max-width:400px;min-width:280px;width:100%"><a href="${url}" target="_blank" rel="noopener">View this post on Instagram</a></blockquote>`;

  // 1. Hero: no influencer comparison
  hero.querySelector('p.max-w-2xl, p.text-xl').innerHTML =
    'No Girl Walks Alone brings <strong class="text-cream">hundreds of women together every week</strong> to walk, talk and put their phones down. For brands, that means something rare: <strong class="text-cream">real, face-to-face moments with a community that genuinely shows up</strong>, and the digital reach to carry those moments even further.';

  hero.querySelector('h1').innerHTML = 'Authentic in&#8209;person connection. Activations with intention.';
  hero.querySelector('h1').style.fontSize = 'clamp(2.6rem,5.6vw,5rem)';

  // 1b. Logo bar: brands not covered in the case studies below
  const brands = ['NOBULL', 'San Antonio Spurs', 'The Farmer’s Dog', 'Pepsi', 'Aston Martin F1'];
  const liCls = logos.querySelector('li').className, starHtml = logos.querySelector('li span').outerHTML;
  logos.querySelectorAll('ul').forEach(ul => { ul.innerHTML = brands.map(n => `<li class="${liCls}">${n}${starHtml}</li>`).join(''); });

  // 2. Why brands love working with us: condensed
  why.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28">
    <div class="why-top">
      <div class="flex flex-col gap-5">
        <p class="eyebrow text-berry">Why brands love working with us</p>
        <h2 class="text-5xl leading-[0.98] md:text-6xl">More than a product handout.</h2>
        <p class="text-lg leading-relaxed text-muted-foreground">Some partners come to introduce a new product to our community. Others come to build brand awareness, connect with women in a meaningful way, or create an experience worth remembering and sharing. Whatever your objective, we create opportunities for your brand to show up authentically, <strong class="text-foreground">both in real life and online.</strong></p>
      </div>
      <img class="why-img" src="${IMG('pillar-irl.jpg')}" alt="A walker smiling with a dab of sunscreen on her cheek">
    </div>
  </div>`;

  // 3. Who you'll reach: speak to who these women are
  reach.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 flex flex-col gap-10">
    <div class="reach-top">
      <div class="flex flex-col gap-5">
        <p class="eyebrow">Who you’ll reach</p>
        <h2 class="text-5xl leading-[0.98] md:text-7xl">Women who show up.</h2>
        <p class="text-xl leading-relaxed">Our walkers are women of all ages, and they share something special: the courage to step out of their comfort zone and <strong>show up to something new, often completely alone.</strong></p>
      </div>
      <img class="reach-img" src="${IMG('reach-table.jpg')}" alt="Five walkers smiling around a table after a walk">
    </div>
    <div class="aud-grid">
      <div class="aud"><b>25–35</b><span>The age range most of our walkers fall into, with women of all ages walking with us every week</span></div>
      <div class="aud"><b>New to Austin</b><span>Many of our weekly walkers recently moved here and are building their routines, favorite spots and go-to brands from scratch</span></div>
      <div class="aud"><b>Wellness-minded</b><span>They’re looking for healthy ways to get their steps in, feel good and try something new</span></div>
      <div class="aud"><b>Craving connection</b><span>Every one of them came looking for authentic connection, and they find it here</span></div>
    </div>
    <p class="font-heading text-3xl leading-tight md:text-4xl" style="max-width:56rem">10,000+ women have walked with us, and they’re exactly the kind of women who try something new and tell their friends about it.</p>
  </div>`;

  // 3b. New: our community online (social numbers + phone screenshots)
  reach.insertAdjacentHTML('afterend', `<section class="scroll-mt-24 bg-charcoal text-cream social-sec">
    <div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 social-grid">
      <div class="flex flex-col gap-6">
        <p class="eyebrow text-pink">Social media reach</p>
        <h2 class="text-5xl leading-[0.98] md:text-6xl">A highly engaged community online.</h2>
        <div class="soc-stats">
          <div><b>12.9K</b><span>Instagram followers</span></div>
          <div><b>33.7K</b><span>TikTok followers</span></div>
          <div><b>150K+</b><span>monthly reach</span></div>
        </div>
        <p class="text-lg leading-relaxed text-cream/80">Our posts regularly reach <strong class="text-cream">thousands of people beyond our followers</strong>.</p>
        <p class="text-lg leading-relaxed text-cream/80">We’re proud of the reach we’ve built online, and even prouder of what happens offline. Our social media is a tool, not the destination. It helps women find us, and once they do, they show up, put their phones down and genuinely connect. <strong class="text-cream">That’s the real magic.</strong></p>
      </div>
      <div class="phones">${phone('ig-profile.jpg', 'Instagram profile screenshot')}${phone('tiktok-profile.jpg', 'TikTok profile screenshot')}</div>
    </div>
  </section>`);

  // 4. Ways to partner: Simple to custom scale, Grace & Stella photo on custom, compact add-ons
  ways.querySelectorAll('*').forEach(el => {
    if (el.children.length === 0 && el.textContent.trim().toLowerCase() === 'fully custom') el.textContent = 'Custom';
  });
  const waysList = ways.querySelector('ul');
  const wayPhotos = { 'Product Sampling': 'way-sampling.jpg', 'Brand Presence at a Weekly Walk': 'way-presence.jpg', 'Brand-Hosted Walk': 'way-hosted.jpg', 'Custom Event & Activation': 'grace-stella-custom.jpg' };
  waysList.querySelectorAll('li').forEach(li => {
    const t = li.querySelector('.font-heading'); if (!t) return;
    const name = t.textContent.trim();
    if (wayPhotos[name]) {
      li.classList.add('way-main');
      li.insertAdjacentHTML('afterbegin', name === 'Custom Event & Activation'
        ? `<div class="way-img way-ph"><img src="${IMG(wayPhotos[name])}" alt="" onerror="this.remove()"><span>📷 Grace &amp; Stella photo (TBD)</span></div>`
        : `<img class="way-img" src="${IMG(wayPhotos[name])}" alt="">`);
    } else {
      li.classList.add('way-addon');
      const thumb = { 'Content & Social': 'way-content.jpg', 'Multi-Walk Partnerships': 'way-multi.jpg' }[name];
      if (thumb) li.insertAdjacentHTML('afterbegin', `<img class="addon-thumb" src="${IMG(thumb)}" alt="">`);
    }
  });

  // 5. Past partnerships
  const vid = (file, label) => `<video class="cs-video" src="${IMG(file + '.mp4')}" poster="${IMG(file + '-poster.jpg')}" autoplay muted loop playsinline aria-label="${label}"></video>`;
  past.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 flex flex-col gap-16">
    <div class="flex max-w-3xl flex-col gap-5">
      <p class="eyebrow text-berry">Past partnerships</p>
      <h2 class="text-5xl leading-[0.98] md:text-6xl">What we’ve built with brands.</h2>
      <p class="text-lg leading-relaxed text-muted-foreground">We love a collaborative approach: introducing our community to brands they’ll genuinely love, while delivering the outcomes your campaign is built around.</p>
    </div>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Custom event</p><h3 class="font-heading cs-title">Aston Martin Aramco Formula One Team</h3>
        <p class="cs-lede">Welcoming the team to Austin with a walk designed to celebrate Formula 1 week.</p></div>
      <div class="media-row">
        <img class="m-photo grow" src="${IMG('aston-event.jpg')}" alt="Walkers around the Aston Martin Formula One car">
        ${phone('aston-brand.jpg', 'Co-branded Instagram Story')}
      </div>
      <div class="cs-split">
        <div class="cs-body">
          <p>Ahead of the Austin Grand Prix, the Aston Martin Aramco Formula One™ Team partnered with No Girl Walks Alone to connect with the Austin community in a meaningful way and celebrate women during race week.</p>
          <p>Together, we brought to life a special edition of our signature women’s walk, creating an evening centered around community, connection, and accessibility. From co-branded event promotion to coordinating local vendors and on-site experiences, we created an authentic opportunity for the team to engage with our community.</p>
          <p>The team brought the world of Formula 1 directly to our walkers, offering an up-close look at one of their Formula One cars and opportunities to connect with female drivers. Complete with locally served matcha and an incredible community turnout, the evening brought together the worlds of motorsport and women’s wellness while amplifying our shared values.</p>
          <div class="cs-stats"><div><b>250+</b><span>women walked with us</span></div></div>
          <ul class="cs-tags"><li>Custom standalone event</li><li>Co-branded experience</li><li>Vendor management</li><li>On-site car display</li></ul>
          <div class="carousel" data-carousel>
            <div class="car-track">${['aston-c1','aston-c2','aston-c3','aston-c4','aston-c5','aston-c6','aston-c7','aston-c8','aston-c9'].map(n => `<img src="${IMG(n + '.jpg')}" alt="Aston Martin walk event photo" loading="lazy">`).join('')}</div>
            <button class="car-btn prev" aria-label="Previous photo">‹</button><button class="car-btn next" aria-label="Next photo">›</button>
          </div>
        </div>
        <div class="embed-wrap">${igEmbed('https://www.instagram.com/p/DevcviSBArL/')}</div>
      </div>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Product launch + content</p><h3 class="font-heading cs-title">Pepsi</h3>
        <p class="cs-lede">Introducing Pepsi Prebiotic Cola to hundreds of women, then carrying it online.</p></div>
      <div class="media-row">
        <img class="m-photo" src="${IMG('pepsi-walk.jpg')}" alt="A walker holding Pepsi Prebiotic Cola">
        ${phone('pepsi-content.jpg', 'Pepsi Instagram Story')}
        <div class="cooler-wrap"><img class="m-photo" src="${IMG('pepsi-cooler.jpg')}" alt="A cooler full of Pepsi Prebiotic Cola with a No Girl Walks Alone hat">
          <div class="views-badge" data-target="12369" aria-label="12,369 Story views">
            <svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52"/><circle class="ring" cx="60" cy="60" r="52"/></svg>
            <div class="vb-text"><span class="vb-label">Views</span><span class="vb-num">0</span></div>
            <div class="hearts"></div>
          </div>
        </div>
      </div>
      <div class="cs-body">
        <p>Pepsi joined our June walk to introduce Pepsi Prebiotic Cola. We promoted the walk ahead of time, handed the new product out on-site and created original content featuring it, delivered to Pepsi for their own channels. After every partnership, we share the numbers behind the content we create.</p>
        <ul class="cs-tags"><li>On-site sampling</li><li>Pre-walk promotion</li><li>Instagram Stories</li><li>Original content for Pepsi’s channels</li></ul>
      </div>
    </article>

    <article class="cs">
      <div class="cs-head"><img class="brand-logo" src="${IMG('chewy-logo-clean.png')}" alt="Chewy Vet Care">
        <p class="eyebrow text-berry">Multi-month partnership</p><h3 class="font-heading cs-title">Amplifying a new clinic’s reach.</h3>
        <p class="cs-lede">When Chewy Vet Care opened a new clinic in Austin, they partnered with us over several months to meet the community in person, again and again.</p></div>
      <div class="cs-body">
        <p>Each time, their team showed up to our walks with on-site tabling and brand ambassadors handing out swag bags, and we amplified every appearance across our social channels before and after. Showing up consistently built real familiarity with women who live right in the neighborhood.</p>
        <ul class="cs-tags"><li>Multi-month partnership</li><li>On-site tabling + brand ambassadors</li><li>Swag bags</li><li>Social promotion</li></ul>
      </div>
      <div class="embeds-3">${igEmbed('https://www.instagram.com/p/DUjBUzOgXyJ/')}${igEmbed('https://www.instagram.com/p/DX7oB2wB7FX/')}${igEmbed('https://www.instagram.com/reel/DGMGianBaAK/')}</div>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Product launch + social</p><h3 class="font-heading cs-title">K18</h3>
        <p class="cs-lede">Launching AirWash dry shampoo right where it’s needed most: on a walk.</p></div>
      <div class="media-row">
        <img class="m-photo" src="${IMG('k18-bag.jpg')}" alt="K18 AirWash clipped to a walker's bag">
        ${vid('k18-clip', 'A walker clipping K18 AirWash to her bag')}
        ${phone('k18-tiktok.jpg', 'K18 walk on TikTok')}
      </div>
      <div class="cs-body">
        <p>K18 joined a walk to launch AirWash, their new dry shampoo. We handed it out on-site to hundreds of women, who clipped it straight onto their bags, and shared the launch across our social channels.</p>
        <ul class="cs-tags"><li>Product launch</li><li>On-site handout</li><li>Social media posts</li></ul>
      </div>
    </article>

    <article class="cs">
      <div class="cs-head"><p class="eyebrow text-berry">Brand-hosted walk</p><h3 class="font-heading cs-title">Grace &amp; Stella</h3>
        <p class="cs-lede">A Saturday morning walk built entirely around their brand.</p></div>
      <div class="media-grid">
        <img class="m-photo tall" src="${IMG('gs-crowd.jpg')}" alt="A crowd of walkers with orange Grace & Stella totes">
        <img class="m-photo" src="${IMG('gs-patches.jpg')}" alt="Two walkers wearing Grace & Stella eye patches">
        ${vid('gs-drinks', 'Morning drinks with Grace & Stella eye patches and claw clips')}
        <img class="m-photo" src="${IMG('gs-totes.jpg')}" alt="Walkers with Make Mornings Brighter totes">
        ${vid('gs-table', 'The Grace & Stella table at the walk')}
      </div>
      <div class="cs-body">
        <p>Grace &amp; Stella asked us to host a special Saturday morning walk designed around their brand. Walkers picked up <strong>“Make Mornings Brighter”</strong> totes, tried the eye patches, grabbed morning drinks and walked together, a fully branded experience from start to finish.</p>
        <ul class="cs-tags"><li>Dedicated Saturday walk</li><li>Branded totes + product</li><li>Fully branded experience</li></ul>
      </div>
    </article>
  </div>`;

  // Aston Martin carousel: arrows + slow auto-advance
  document.querySelectorAll('[data-carousel]').forEach(c => {
    const track = c.querySelector('.car-track');
    const step = dir => {
      const w = track.querySelector('img').getBoundingClientRect().width + 12;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      track.scrollTo({ left: dir > 0 && atEnd ? 0 : track.scrollLeft + dir * w, behavior: 'smooth' });
    };
    c.querySelector('.prev').onclick = () => step(-1);
    c.querySelector('.next').onclick = () => step(1);
    let t = setInterval(() => step(1), 3500);
    c.addEventListener('mouseenter', () => clearInterval(t));
    c.addEventListener('mouseleave', () => { t = setInterval(() => step(1), 3500); });
  });

  // Pepsi views badge: count up from 0 with the ring filling and hearts popping
  document.querySelectorAll('.views-badge').forEach(badge => {
    const target = +badge.dataset.target, num = badge.querySelector('.vb-num'), ring = badge.querySelector('.ring'), hearts = badge.querySelector('.hearts');
    const C = 2 * Math.PI * 52; ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C;
    let started = false;
    const run = () => {
      if (started) return; started = true;
      const dur = 2200, t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        num.textContent = Math.round(target * e).toLocaleString();
        ring.style.strokeDashoffset = C * (1 - e * 0.96);
        if (p < 1) requestAnimationFrame(tick); else badge.classList.add('done');
      };
      requestAnimationFrame(tick);
      const pop = () => {
        const h = document.createElement('span');
        h.className = 'heart'; h.textContent = '♥';
        h.style.left = (15 + Math.random() * 70) + '%';
        h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
        h.style.fontSize = (14 + Math.random() * 12) + 'px';
        hearts.appendChild(h); setTimeout(() => h.remove(), 1800);
      };
      let n = 0; const hi = setInterval(() => { pop(); if (++n > 14) clearInterval(hi); }, 180);
      setInterval(() => { if (Math.random() < 0.6) pop(); }, 1400);
    };
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { run(); o.disconnect(); } }, { threshold: 0.5 }).observe(badge);
  });

  // Instagram embeds
  const s = document.createElement('script');
  s.src = 'https://www.instagram.com/embed.js'; s.async = true;
  s.onload = () => window.instgrm && window.instgrm.Embeds.process();
  document.body.appendChild(s);

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: brand partnerships v2. <mark class="ph">Yellow</mark> = number to fill in. Dashed boxes = photo spots.';
  document.body.appendChild(b);
})();
