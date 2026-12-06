// Applies the v2 donate page copy on top of a saved copy of the live page (preview only).
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, stats, curtain, founder, budget, costs, gifts, stability, circle, give, closing] = S;
  const BIG_BTN = hero.querySelector('a[data-slot=button]').className;
  const svgArrow = hero.querySelector('a[data-slot=button] svg') ? hero.querySelector('a[data-slot=button] svg').outerHTML : '';
  const ph = t => `<mark class="ph">${t}</mark>`;
  const IMG = n => new URL('img/' + n + '.jpg', document.URL).href;
  const photo = (n, alt, cls = '') => `<img class="ngwa-photo ${cls}" src="${IMG(n)}" alt="${alt}" loading="lazy">`;

  // 1. Hero
  hero.querySelector('.eyebrow').textContent = 'The Next Mile · Our 2027 Campaign';
  hero.querySelector('h1').innerHTML = 'Thousands of women found their people here. We’re just getting started.';
  hero.querySelector('h1').style.fontSize = 'clamp(2.6rem,6vw,5.5rem)';
  hero.querySelector('p.max-w-2xl').innerHTML =
    'Since 2022, No Girl Walks Alone has brought <strong class="text-cream">more than 10,000 women</strong> together, every single Wednesday, led entirely by volunteers. In 2027, we’re raising <strong class="text-cream">$100,000</strong> to build the team and support that will carry this community into its next chapter.';
  const heroBtns = hero.querySelector('a[data-slot=button]').parentElement;
  heroBtns.style.display = 'flex'; heroBtns.style.flexWrap = 'wrap'; heroBtns.style.gap = '12px';
  heroBtns.innerHTML =
    `<a href="#give" class="${BIG_BTN}">Walk the next mile with us ${svgArrow}</a>` +
    `<a href="#founding-circle" class="${BIG_BTN} ghost-btn">Become a Founding Partner</a>`;

  // 2. Stats
  const dl = stats.querySelector('dl');
  const stat = (label, val) => `<div class="flex flex-col-reverse gap-2"><dt class="eyebrow opacity-70">${label}</dt><dd class="font-heading text-5xl leading-none md:text-7xl">${val}</dd></div>`;
  dl.innerHTML = stat('of weekly walks', '4+ years') + stat('Wednesday walks', '200+') + stat('women reached', '10,000+') + stat('connections made', '<span style="font-size:1.45em;line-height:.7;display:inline-block">∞</span>');

  // 3. Passion project -> lasting organization (replaces Behind the curtain)
  curtain.querySelector('.eyebrow').textContent = 'Where we are';
  curtain.querySelector('h2').textContent = 'Built by volunteers. Ready for more.';
  curtain.querySelector('.text-muted-foreground').innerHTML =
    '<p>Every weekly walk, every event and every friendship that’s started here has been made possible by a <strong class="text-foreground">volunteer team</strong>, without a full-time staff or an office of our own. In 2025, we became an official <strong class="text-foreground">501(c)(3) nonprofit</strong>.</p>' +
    '<p>And the community keeps growing. <strong class="text-foreground">New walkers, new followers and new supporters find us every single week.</strong> To keep up with that growth, and to keep these walks going strong, we need support.</p>' +
    '<p class="font-heading text-3xl leading-tight text-foreground md:text-4xl">Your gift helps a <strong class="text-berry">movement</strong> built by volunteers become an organization <u class="u-pink">built to last</u>.</p>';

  curtain.querySelector('h2').parentElement.insertAdjacentHTML('beforeend',
    `<div class="photo-pair">${photo('volunteers-bridge', 'No Girl Walks Alone volunteers on the bridge')}${photo('volunteers-night', 'Volunteer walk leaders at a night walk')}</div>
     <p class="photo-cap">Some of the volunteers who make every walk happen.</p>`);

  // 4. Founding opportunities (moved up, expanded)
  circle.querySelector('.eyebrow').textContent = 'Founding opportunities';
  circle.querySelector('h2').innerHTML = 'Be the reason we <em>take off.</em>';
  circle.querySelector('p.max-w-xl').innerHTML =
    'This is a rare opportunity to be part of No Girl Walks Alone’s story from the very beginning, and to <strong class="text-cream">help shape where it goes next</strong>. Our founding supporters will be the people and partners who helped a weekly walk in Austin grow into something much bigger.';
  circle.querySelector('p.max-w-xl').insertAdjacentHTML('afterend', photo('walk-bridge', 'Women walking together across the bridge', 'tall'));
  const tierBox = circle.querySelector('.rounded-3xl');
  const letsTalk = tierBox.querySelector('a[data-slot=button]').outerHTML;
  tierBox.innerHTML =
    `<div class="tier"><p class="tier-amt">$100,000</p><p class="font-heading text-3xl">Founding Partner</p>
      <p class="text-cream/75">One partner. One year. One shared mission. Fund our full 2027 campaign as an individual, family, foundation or company.</p>
      <ul><li>Recognition as the <strong>Founding Partner of No Girl Walks Alone</strong> throughout 2027</li><li><strong>A co-created 2027 initiative:</strong> we’ll design a mission-aligned event or program together, built around your goals and our community</li><li>${ph('[Recognition at our walks, on our website and in our communications]')}</li><li>A direct line to our founder as we plan what’s next</li></ul></div>
    <div class="tier"><p class="tier-amt">$10,000+</p><p class="font-heading text-3xl">Founding Circle</p>
      <p class="text-cream/75">A small, invite-only group of supporters who help us reach our 2027 goal.</p>
      <ul><li>An invitation to our <strong>annual Founding Circle celebration</strong>, a private gathering with our team and fellow founding supporters</li><li>A seat at our <strong>yearly Founding Circle roundtable</strong> to share your perspective as we plan the year ahead</li><li>First look at new walks, cities and initiatives before they’re announced</li><li>Recognition as a founding supporter <em>(optional)</em></li></ul></div>
    <p class="font-semibold">Interested in a founding gift, a corporate partnership, stock, or giving through a Donor-Advised Fund?</p>
    <div>${letsTalk}</div>`;

  // 5. What the foundation funds (no line-item dollars)
  const bWrap = budget.querySelector('div');
  bWrap.innerHTML =
    `<div class="flex flex-col gap-3" style="align-items:center;text-align:center">
       <p class="eyebrow text-berry">Where your gift goes</p>
       <p class="font-heading text-berry" style="font-size:clamp(4rem,10vw,8rem);line-height:1">$100,000</p>
       <p class="text-lg text-muted-foreground">Our 2027 goal. Here’s what it makes possible:</p>
     </div>
     <div class="fund-cols">
       <div class="fund-col"><p class="font-heading text-3xl">A Team to Grow With</p><p class="text-muted-foreground">Supporting the people who make every walk happen.</p>
         <ul><li>Walk leader stipends</li><li>Our first paid team roles</li><li>Safety and first-aid training</li></ul></div>
       <div class="fund-col"><p class="font-heading text-3xl">Walks Done Right</p><p class="text-muted-foreground">Keeping every walk safe, legal and covered.</p>
         <ul><li>Legal, accounting and compliance</li><li>City event permits</li><li>Liability insurance</li><li>Equipment and walk materials</li></ul></div>
       <div class="fund-col"><p class="font-heading text-3xl">Room to Grow</p><p class="text-muted-foreground">The space and tools to reach more women.</p>
         <ul><li>Our first office or workspace</li><li>Technology and website</li><li>Community outreach</li></ul></div>
     </div>
     <div style="text-align:center"><a href="#give" class="${BIG_BTN}">Walk the next mile with us</a></div>`;

  // 6. Free to walk
  costs.querySelector('h2').textContent = 'Free to walk. Always.';
  costs.querySelector('.rounded-\\[2rem\\]').insertAdjacentHTML('afterbegin', photo('group-skyline', 'Hundreds of women at a No Girl Walks Alone walk with the Austin skyline', 'wide'));
  costs.querySelector('.text-muted-foreground').innerHTML =
    '<p>It’s important to us that our walks stay free, so <strong class="text-foreground">cost is never a barrier</strong> for any woman who wants to show up. But keeping them free takes real resources. Most people are surprised to learn that a free walk requires:</p>';
  costs.querySelectorAll('li span')[2].innerHTML = '<strong>Legal and accounting fees</strong> to stay a compliant nonprofit';
  costs.querySelector('p.font-heading').textContent = 'Your gift keeps our walks free for every woman who needs them.';

  // 8. Founder quote
  founder.querySelector('blockquote').textContent =
    '“I started No Girl Walks Alone because I wanted women to feel safe, seen and connected. Four years and more than 10,000 women later, this community has grown beyond anything I imagined, built by an incredible team of volunteers who show up every single week. Now it’s time to build the team and support this community deserves, so we can reach more women in more places. I’d love for you to be part of it.”';

  // 8b. Founder note: placeholder photo + handwritten letter
  const fImg = founder.querySelector('.rounded-3xl');
  fImg.innerHTML = `<img src="${IMG('founder')}" alt="Maddie Scales, founder of No Girl Walks Alone" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:66% 72%">`;
  founder.querySelector('figure').outerHTML =
    `<div class="letter">
       <p class="eyebrow text-berry">A note from our founder</p>
       <div class="letter-card">
         <p>I started No Girl Walks Alone because I wanted women to feel safe, seen and connected. I never expected more than 10,000 of them to show up.</p>
         <p>This community has grown beyond anything I imagined, built by an incredible team of volunteers who show up every single week.</p>
         <p>Now it’s time to build the team and support this community deserves, so we can reach more women in more places. I’d love for you to be part of it.</p>
         <p class="sig">xo, Maddie</p>
       </div>
       <p class="eyebrow">Maddie Scales, Founder &amp; Executive Director</p>
     </div>`;

  // 9. A world where no girl walks alone (replaces launchpad)
  const globe = `<div class="globe-wrap"><canvas class="globe-canvas" aria-label="Globe showing women from around the world coming together in Austin"></canvas>
     <p class="globe-cap">Women from all over the world, finding their people in Austin.</p></div>`;
  const h2 = stability.querySelector('h2');
  const left = document.createElement('div');
  left.className = 'world-left';
  h2.replaceWith(left);
  h2.innerHTML = 'A world where no girl walks alone.';
  left.appendChild(h2);
  left.insertAdjacentHTML('beforeend', globe);
  initGlobe(left.querySelector('.globe-canvas'));
  stability.querySelector('.text-lg').innerHTML =
    '<p>Every week, we welcome new women into our community. We watch friendships form, hear stories of women finding their people, and receive messages from those whose lives have changed because of this space.</p>' +
    `<div class="dm-cards">
       <figure><blockquote>“I didn’t have any friends when I moved to Austin. One year later, these girls are my best friends, and I even met my roommate through the walks.”</blockquote><figcaption>Jackie, 25</figcaption></figure>
       <figure><blockquote>“I’m very shy when it comes to making friends. For as long as I’d lived here, I felt very alone. Honestly, now I don’t.”</blockquote><figcaption>Ams, 24</figcaption></figure>
       <figure><blockquote>“I went alone, and it was so fun to just start chatting and meet people from all different walks of life, from all over the country and the world.”</blockquote><figcaption>Maddie, 23</figcaption></figure>
     </div>` +
    '<p>It’s a constant reminder of why this work matters and why we’re so intentional about the future of this organization.</p>' +
    '<p><strong>We already bring together women from all over the world</strong>: women who just moved to Austin from across the country, from abroad, or who are building a brand-new life far from home.</p>' +
    '<p>Our hope is to create opportunities for women to experience this same sense of connection and belonging <strong>far beyond Austin</strong>. In cities across the country and, one day, <strong>around the world</strong>.</p>' +
    '<p class="font-heading text-3xl leading-tight">We’re committed to building an organization capable of bringing that vision to life, and we’d love for you to be part of it.</p>' +
    `<div><a href="#give" class="${BIG_BTN} dark-btn">Walk the next mile with us</a></div>`;

  // Donate form: photo next to the heading
  give.querySelector('h2').parentElement.insertAdjacentHTML('beforeend', photo('walker-laughing', 'A walker laughing before a Wednesday walk', 'give'));

  // Gift amounts: $10K+ line points to the founding section
  gifts.querySelectorAll('a[href="#founding-circle"], a').forEach(a => { if (/Founding Circle/.test(a.textContent)) a.href = '#founding-circle'; });

  // New order
  const parent = hero.parentElement;
  [hero, stats, curtain, circle, budget, costs, gifts, founder, stability, give, closing].forEach(sec => parent.appendChild(sec));
  // keep any non-section siblings (footer etc.) after the sections
  [...parent.children].filter(el => el.tagName !== 'SECTION').forEach(el => parent.appendChild(el));

  // Realistic globe: land + ocean, glowing travelers arriving in Austin
  function load(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  async function initGlobe(canvas) {
    await load('https://cdn.jsdelivr.net/npm/d3@7');
    await load('https://cdn.jsdelivr.net/npm/topojson-client@3');
    const world = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')).json();
    const land = topojson.feature(world, world.objects.land);
    const SIZE = 380, dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr; canvas.height = SIZE * dpr;
    canvas.style.width = '100%'; canvas.style.maxWidth = SIZE + 'px'; canvas.style.aspectRatio = '1';
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    const R = SIZE / 2 - 14;
    const proj = d3.geoOrthographic().scale(R).translate([SIZE / 2, SIZE / 2]).clipAngle(90);
    const path = d3.geoPath(proj, ctx);
    const grat = d3.geoGraticule10();
    const AUSTIN = [-97.74, 30.27];
    const cities = [[-99.13,19.43],[-74.07,4.71],[-46.63,-23.55],[-58.38,-34.6],[-79.38,43.65],[-74.0,40.71],[-87.63,41.88],[-118.24,34.05],[-122.33,47.6],[-80.19,25.76],[-0.13,51.5],[2.35,48.86],[-3.7,40.42],[3.38,6.52],[-6.26,53.35],[12.5,41.9],[13.4,52.52],[-0.19,5.6],[-9.14,38.72],[-104.99,39.74],[-71.06,42.36],[-123.12,49.28],[-77.04,-12.05],[-66.9,10.48]];
    const travelers = cities.map((c, i) => ({ from: c, interp: d3.geoInterpolate(c, AUSTIN), offset: (i * 0.137) % 1, speed: 0.06 + (i % 5) * 0.012 }));
    const visible = (p, rot) => d3.geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - 0.02;
    function frame(t) {
      const s = t / 1000;
      const rot = [52 + 10 * Math.sin(s / 7), -18];
      proj.rotate(rot);
      ctx.clearRect(0, 0, SIZE, SIZE);
      // glow
      const glow = ctx.createRadialGradient(SIZE/2, SIZE/2, R * 0.9, SIZE/2, SIZE/2, R + 14);
      glow.addColorStop(0, 'rgba(255,255,255,0.5)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(SIZE/2, SIZE/2, R + 14, 0, 2 * Math.PI); ctx.fill();
      // ocean
      const ocean = ctx.createRadialGradient(SIZE/2 - R*0.35, SIZE/2 - R*0.4, R*0.1, SIZE/2, SIZE/2, R);
      ocean.addColorStop(0, '#5DB7E8'); ocean.addColorStop(1, '#1F5FA8');
      ctx.fillStyle = ocean; ctx.beginPath(); path({ type: 'Sphere' }); ctx.fill();
      // graticule
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 0.6; ctx.beginPath(); path(grat); ctx.stroke();
      // land
      ctx.fillStyle = '#5FA85B'; ctx.strokeStyle = '#3E7F3C'; ctx.lineWidth = 0.7; ctx.beginPath(); path(land); ctx.fill(); ctx.stroke();
      // arcs
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      travelers.forEach(tr => { if (visible(tr.from, rot)) { ctx.beginPath(); path({ type: 'LineString', coordinates: [tr.from, AUSTIN] }); ctx.stroke(); } });
      // moving stars with trails
      travelers.forEach(tr => {
        const p = (tr.offset + s * tr.speed) % 1;
        for (let k = 6; k >= 0; k--) {
          const q = p - k * 0.018; if (q < 0) continue;
          const pt = tr.interp(q); if (!visible(pt, rot)) continue;
          const [x, y] = proj(pt); const a = (1 - k / 7) * (q > 0.92 ? (1 - q) / 0.08 : 1);
          ctx.fillStyle = `rgba(255,246,200,${0.9 * a})`;
          ctx.beginPath(); ctx.arc(x, y, k === 0 ? 2.6 : 1.6, 0, 2 * Math.PI); ctx.fill();
          if (k === 0) { ctx.fillStyle = `rgba(255,236,150,${0.35 * a})`; ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.fill(); }
        }
        if (visible(tr.from, rot)) { const [fx, fy] = proj(tr.from); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(fx, fy, 1.8, 0, 2 * Math.PI); ctx.fill(); }
      });
      // Austin pin
      const [ax, ay] = proj(AUSTIN);
      const pulse = 8 + 5 * (0.5 + 0.5 * Math.sin(s * 3));
      ctx.fillStyle = 'rgba(236,72,153,0.25)'; ctx.beginPath(); ctx.arc(ax, ay, pulse, 0, 2 * Math.PI); ctx.fill();
      ctx.save(); ctx.translate(ax, ay);
      ctx.fillStyle = '#E8478F'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-11, -14, -11, -30, 0, -30); ctx.bezierCurveTo(11, -30, 11, -14, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -20, 4, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
      ctx.font = '700 11px -apple-system, sans-serif'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(42,34,48,0.8)'; ctx.lineWidth = 3;
      ctx.strokeText('AUSTIN', ax + 10, ay + 4); ctx.fillText('AUSTIN', ax + 10, ay + 4);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Draft banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: v6 with photos. <mark class="ph">Yellow</mark> = placeholder to confirm.';
  document.body.appendChild(b);
})();
