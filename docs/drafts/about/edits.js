// Draft edits for /about (preview only). Applies new layout and copy on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, story, founder, team, involved] = S;
  const IMG = n => new URL('img/' + n, document.URL).href;
  const ph = t => `<mark class="ph">${t}</mark>`;
  const BTN = (document.querySelector('a[data-slot=button]') || {}).className || '';

  // 1. Our story -> staggered timeline over a polaroid backdrop
  const milestones = [
    { year: '2022', img: 't1-first-walk.jpg', title: 'The first walk', text: 'Our founder, Maddie, created an Instagram page and invited women to come walk. A group of brave strangers showed up.' },
    { year: ph('2023'), img: 't2-sweatpals.jpg', title: 'Partners join the journey', text: 'Using SweatPals’ platform to track our RSVPs helped elevate our mission and get more women on the trail.' },
    { year: ph('2024'), img: 't3-growth.jpg', title: 'A community grows', text: 'Week after week, the community kept growing, online and in person, from a handful of women to hundreds every Wednesday.' },
    { year: '2025', img: 't4-nonprofit.jpg', title: 'Officially a nonprofit', text: 'We became an official 501(c)(3) nonprofit, committed to keeping our walks free and welcoming for years to come.' },
    { year: '2026', img: 't5-mission.jpg', title: 'All in', text: 'Four years and 10,000+ women later, we’re building a lasting organization and growing, so no woman has to navigate life alone.' },
  ];
  story.classList.add('tl-section');
  story.style.setProperty('--polaroids', `url("${IMG('polaroids.jpg')}")`);
  story.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 lg:py-28 tl-wrap">
    <div class="tl-head">
      <p class="eyebrow text-berry">Our story</p>
      <h2 class="text-5xl leading-[0.98] md:text-7xl">Strangers become <em>friends</em>.</h2>
      <p class="text-lg leading-relaxed text-muted-foreground">No Girl Walks Alone is an Austin-based nonprofit bringing women together through free, welcoming weekly walks. Here’s how a simple invitation became something so much bigger.</p>
    </div>
    <div class="tl">
      <svg class="tl-line" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 C 100 20, 150 20, 200 60 S 300 180, 400 140 S 500 20, 600 60 S 700 180, 800 140 S 920 40, 1000 70" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/></svg>
      ${milestones.map((m, i) => `<div class="tl-item ${i % 2 ? 'down' : 'up'} ${i === 0 || i === 3 ? 'wide' : ''}">
        ${i === 0 ? `<div class="ig-post">
            <img class="ig-img" src="${IMG(m.img)}" alt="The first No Girl Walks Alone group photo">
            <div class="ig-icons" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.4 5 7 5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.6 0 5.8 3.6 4.5 6.8C19.5 16.4 12 21 12 21z"/></svg>
              <svg viewBox="0 0 24 24"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z"/></svg>
              <svg viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>
              <svg class="ig-save" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5z"/></svg>
            </div>
            <p class="ig-cap"><b>First walk</b> 👏🏼👟💗⚡ what a great night!! such an incredible group of brave beautiful women showed up tonight + two puppers. We walked &amp; talked &amp; made friends 👏🏼💗 Can’t wait for next week. Who’s coming!?</p>
            <p class="ig-date">August 10, 2022</p>
          </div>` : `<div class="tl-photo"><img src="${IMG(m.img)}" alt="${m.title}"></div>`}
        <span class="tl-dot"></span>
        <div class="tl-text"><p class="tl-year font-heading">${m.year}</p><p class="tl-title">${m.title}</p><p class="tl-blurb">${m.text}</p></div>
      </div>`).join('')}
    </div>
    <div class="tl-close-row">
      <div class="scrap" aria-hidden="true">
        <div class="scrap-book">
          <div class="sp left">
            <div class="booth"><img src="${IMG('al-6.jpg')}" alt=""><img src="${IMG('al-2.jpg')}" alt=""><img src="${IMG('al-10.jpg')}" alt=""></div>
            <div class="hw inout"><p class="io-h">in</p><ul><li>being kind to strangers</li><li>making new friends</li></ul><p class="io-h out">out</p><ul class="outl"><li>running</li><li>overthinking</li></ul></div>
            <div class="sticky hw">note to self:<br>walk next wednesday ♡</div>
            <span class="stk s1">★</span><span class="stk s2">★</span><span class="stk s3">✦</span>
          </div>
          <div class="sp right">
            <div class="pol p1"><span class="tape t1"></span><img src="${IMG('t1-first-walk.jpg')}" alt=""><p class="hw">the first walk ♡</p></div>
            <div class="pol p2"><span class="tape t2"></span><img src="${IMG('al-5.jpg')}" alt=""><p class="hw">new friends!</p></div>
            <div class="affirm hw"><span>you deserve quality friends.</span><span>you are capable.</span><span>you belong here ♡</span></div>
            <span class="stk s4">★</span><span class="stk s5">★</span><span class="stk s6">✦</span>
          </div>
        </div>
      </div>
      <div class="tl-close">
        <p class="font-heading">You’re part of our story.</p>
        <p class="text-lg leading-relaxed text-muted-foreground">Whether you’ve been walking with us since the beginning, following along online or just found us, thank you for being here. We can’t wait to write the next chapter with you.</p>
      </div>
      <canvas class="mini-globe" aria-label="A rotating globe representing women from around the world"></canvas>
    </div>
  </div>`;

  // 2. Meet the founder: drone footage + handwritten journal
  const quoteBlock = founder.querySelector('blockquote').parentElement.outerHTML;
  founder.innerHTML = `<div class="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 lg:py-28 founder-wrap">
    ${quoteBlock}
    <div class="founder-grid">
      <div class="drone-box"><video src="${IMG('drone.mp4')}" poster="${IMG('drone-poster.jpg')}" autoplay muted loop playsinline aria-label="Drone footage of a No Girl Walks Alone group on the bridge with the Austin skyline"></video></div>
      <div id="journal-slot"></div>
    </div>
  </div>`;
  const textCol = founder.querySelector('#journal-slot');
  textCol.outerHTML = `<div class="journal">
    <p class="j-date">July 2022 · Austin, Texas</p>
    <p>I packed up my life in Oxford, Mississippi, and moved to Austin, Texas. I was excited for a fresh start, but I was deeply missing what I’d left behind.</p>
    <p>I’ve been lucky enough to know what real community feels like: walking in somewhere and being welcomed exactly as you are. The second I stepped foot in Austin, I was craving that again.</p>
    <p>With a background in public health, group fitness and yoga, and a lifelong love of bringing people together, I kept coming back to one question: <span class="hl">what if making friends could be as simple as going on a walk?</span></p>
    <p>So I made an Instagram page, invited women to join me and hoped someone would show up. They did. And they kept showing up.</p>
    <p>Four years later, you still show up every single week, and you’re the reason this community keeps going. I’m still taking in the impact it’s had. I never imagined it would grow into what it is today.</p>
    <p>What started as my own search for connection became something so much bigger, and a reminder that no one has to navigate life alone.</p>
    <p class="j-sig"><span class="xo">xoxo,</span> M</p>
  </div>`;

  // 3. Team
  const teamWrap = team.querySelector('div');
  const head = teamWrap.firstElementChild;
  head.classList.add('team-head');
  head.classList.remove('max-w-3xl');
  const groups = [...teamWrap.querySelectorAll(':scope > .flex.flex-col.gap-6')];
  const [boardG, leadersG, marketingG] = groups;

  // Board: bigger founder card
  const boardGrid = boardG.querySelector('.grid');
  boardGrid.classList.add('board-grid');
  const maddie = boardGrid.firstElementChild;
  maddie.classList.add('founder-card');
  maddie.innerHTML = `<div class="fc-photo"><img src="/_next/image?url=%2Fphotos%2Fabout-founder.jpg&w=1080&q=75" alt="Maddie Scales"></div>
    <div class="fc-body"><span class="fc-badge">Founder &amp; Executive Director</span><span class="font-heading text-4xl">Maddie Scales</span><span class="eyebrow text-pink">Hometown — Franklin, TN</span><span class="fc-connect">Connect with Maddie →</span></div>`;

  // Walk leaders: rename, pull Maria, Chloe, Martee up as leads, remove open position
  leadersG.querySelector('h3').outerHTML = `<div class="grp-head"><h3 class="text-3xl">Walk Leader Team</h3><p class="text-muted-foreground">The friendly faces who welcome you every Wednesday.</p></div>`;
  const lgrid = leadersG.querySelector('.grid');
  const cards = [...lgrid.children];
  cards.filter(c => /Open position/i.test(c.textContent)).forEach(c => c.remove());
  const leadsGrid = document.createElement('div');
  leadsGrid.className = 'leads-grid';
  ['Maria Bascou', 'Chloe Britton', 'Martee Hathorn'].forEach(name => {
    let c = [...lgrid.children].find(x => x.textContent.includes(name)); if (!c) return;
    if (name === 'Martee Hathorn') {
      const a = document.createElement('a'); a.href = 'https://www.instagram.com/marteerenee_/'; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = c.className; a.innerHTML = c.innerHTML; c.replaceWith(a); c = a;
      c.querySelector('.flex-1').insertAdjacentHTML('beforeend', '<span class="text-sm text-muted-foreground">Connect with me</span>');
    }
    c.classList.add('lead-card');
    c.querySelector('.flex-1').insertAdjacentHTML('afterbegin', `<span class="lead-badge">${name === 'Martee Hathorn' ? 'Admin Lead' : 'Walk Leader Lead'}</span>`);
    leadsGrid.appendChild(c);
  });
  lgrid.before(leadsGrid);

  // New walk leaders: Jordan Brown (photo + link), Salwa Awan (initials, link TBD)
  const photoCard = [...lgrid.children].find(x => x.tagName === 'A' && x.querySelector('img'));
  const initialsCard = [...lgrid.children].find(x => x.tagName === 'DIV' && x.querySelector('span[aria-hidden]'));
  if (photoCard) {
    const j = photoCard.cloneNode(true);
    j.href = 'https://www.instagram.com/jo_brown23/';
    const im = j.querySelector('img'); im.removeAttribute('srcset'); im.src = IMG('team-jordan-brown.jpg'); im.alt = 'Jordan Brown';
    j.querySelector('.font-medium').textContent = 'Jordan Brown';
    lgrid.appendChild(j);
  }
  if (initialsCard) {
    const s = initialsCard.cloneNode(true);
    s.querySelector('span[aria-hidden]').textContent = 'SA';
    s.querySelector('.font-medium').textContent = 'Salwa Awan';
    lgrid.appendChild(s);
  }

  // Marketing: rename + softer cards
  marketingG.querySelector('h3').outerHTML = `<div class="grp-head"><h3 class="text-3xl">Marketing &amp; Storytelling Team</h3><p class="text-muted-foreground">The creatives and coordinators who share our story, move our mission forward and explore new opportunities for our community.</p></div>`;
  const mgrid = marketingG.querySelector('.grid');
  mgrid.classList.add('mkt-grid');
  const mLeads = document.createElement('div');
  mLeads.className = 'leads-grid two';
  [['Riana Bodine', 'Coordinator'], ['Tori Serna', 'Social Media Coordinator']].forEach(([name, role]) => {
    const c = [...mgrid.children].find(x => x.textContent.includes(name)); if (!c) return;
    c.classList.add('lead-card');
    c.querySelector('.flex-1').insertAdjacentHTML('afterbegin', `<span class="lead-badge">${role}</span>`);
    mLeads.appendChild(c);
  });
  mgrid.before(mLeads);
  teamWrap.classList.add('team-tight');

  // 4. Alumni volunteer carousel
  const alumni = ['al-1', 'al-9', 'al-2', 'al-3', 'al-10', 'al-4', 'al-5', 'al-11', 'al-6', 'al-7', 'al-8'];
  const strip = alumni.map(n => `<img src="${IMG(n + '.jpg')}" alt="Alumni volunteers">`).join('');
  team.insertAdjacentHTML('afterend', `<section class="alumni">
    <div class="mx-auto w-full max-w-7xl px-5 md:px-8 alumni-head">
      <div><p class="eyebrow text-berry">With gratitude</p><h2 class="text-5xl leading-[0.98] md:text-6xl">Our alumni volunteers</h2></div>
      <p class="text-lg leading-relaxed text-muted-foreground">We’re so grateful for everyone who has given their time, energy and heart to this community. Four years of No Girl Walks Alone has been a cumulative effort of women passionate about our mission. Thank you for helping us build what No Girl Walks Alone is today.</p>
    </div>
    <div class="alumni-marquee"><div class="alumni-track">${strip}${strip}</div></div>
  </section>`);
  involved.classList.add('involved-tight');

  // 5. Volunteer with us: drop donate, big interest CTA, swap the cheering photo
  const ivText = involved.querySelector('.text-muted-foreground');
  ivText.querySelectorAll('p')[1].remove();
  const btnRow = ivText.querySelector('.flex-wrap');
  const btnCls = btnRow.querySelector('a').className;
  btnRow.outerHTML = `<div class="vol-cta">
      <p class="font-heading vol-cta-title">Interested in volunteering?</p>
      <p>Tell us a little about yourself and we’ll be in touch about ways to get involved.</p>
      <div class="flex flex-wrap gap-3"><a class="${btnCls} vol-big" href="${'/volunteer#apply'}">Submit your interest application →</a>
      <a class="${btnCls} vol-ghost" href="/volunteer">Learn about volunteering</a></div>
    </div>`;
  const bigImg = involved.querySelector('.col-span-2 img');
  if (bigImg) { bigImg.removeAttribute('srcset'); bigImg.src = IMG('vol-team.jpg'); bigImg.alt = 'Volunteers at the No Girl Walks Alone tent'; bigImg.style.objectPosition = 'center 40%'; }

  // Founder quote: centered + italic
  founder.querySelector('.founder-wrap > div:first-child')?.classList.add('quote-center');

  // Rotating globe beside "You're part of our story"
  (async function () {
    const canvas = story.querySelector('.mini-globe'); if (!canvas) return;
    const load = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    await load('https://cdn.jsdelivr.net/npm/d3@7');
    await load('https://cdn.jsdelivr.net/npm/topojson-client@3');
    const world = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')).json();
    const land = topojson.feature(world, world.objects.land);
    const SIZE = 240, dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr; canvas.height = SIZE * dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    const R = SIZE / 2 - 10;
    const proj = d3.geoOrthographic().scale(R).translate([SIZE / 2, SIZE / 2]).clipAngle(90);
    const path = d3.geoPath(proj, ctx), grat = d3.geoGraticule10();
    const AUSTIN = [-97.74, 30.27];
    const cities = [[-0.13,51.5],[2.35,48.86],[-74,40.71],[-99.13,19.43],[-46.63,-23.55],[3.38,6.52],[77.2,28.6],[139.7,35.7],[151.2,-33.9],[126.98,37.57],[-79.38,43.65],[28.98,41.01],[18.42,-33.92],[121.47,31.23],[-118.24,34.05],[55.27,25.2]];
    const vis = (p, rot) => d3.geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - 0.02;
    const frame = t => {
      const rot = [(t / 1000) * 12 % 360 - 180, -18];
      proj.rotate(rot);
      ctx.clearRect(0, 0, SIZE, SIZE);
      const glow = ctx.createRadialGradient(SIZE/2, SIZE/2, R * .9, SIZE/2, SIZE/2, R + 10);
      glow.addColorStop(0, 'rgba(232,71,143,.25)'); glow.addColorStop(1, 'rgba(232,71,143,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(SIZE/2, SIZE/2, R + 10, 0, 2 * Math.PI); ctx.fill();
      const ocean = ctx.createRadialGradient(SIZE/2 - R*.35, SIZE/2 - R*.4, R*.1, SIZE/2, SIZE/2, R);
      ocean.addColorStop(0, '#5DB7E8'); ocean.addColorStop(1, '#1F5FA8');
      ctx.fillStyle = ocean; ctx.beginPath(); path({ type: 'Sphere' }); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = .6; ctx.beginPath(); path(grat); ctx.stroke();
      ctx.fillStyle = '#5FA85B'; ctx.strokeStyle = '#3E7F3C'; ctx.lineWidth = .6; ctx.beginPath(); path(land); ctx.fill(); ctx.stroke();
      cities.forEach((c, i) => { if (!vis(c, rot)) return; const [x, y] = proj(c); const a = .55 + .45 * Math.sin(t / 400 + i);
        ctx.fillStyle = `rgba(255,246,200,${a})`; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 2 * Math.PI); ctx.fill(); });
      if (vis(AUSTIN, rot)) { const [ax, ay] = proj(AUSTIN);
        ctx.fillStyle = 'rgba(232,71,143,.3)'; ctx.beginPath(); ctx.arc(ax, ay, 7 + 3 * Math.sin(t / 300), 0, 2 * Math.PI); ctx.fill();
        ctx.fillStyle = '#E8478F'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax, ay, 4.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  })();

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.innerHTML = 'DRAFT PREVIEW: about page edits. <mark class="ph">Yellow</mark> = confirm.';
  document.body.appendChild(b);
})();
