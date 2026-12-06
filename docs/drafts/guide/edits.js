// Draft: Austin Local Guide as its own page (preview only). Built from the guide content that used to live on Local Partnerships.
(function () {
  const S = [...document.querySelectorAll('section')];
  const hero = S[0];
  const guide = document.getElementById('guide');

  // 1. Drop everything that belonged to Local Partnerships (between the hero and the guide)
  S.slice(1).forEach(s => { if (s === guide) return; if (s.compareDocumentPosition(guide) & Node.DOCUMENT_POSITION_FOLLOWING) s.remove(); });

  // 2. Hero becomes the guide welcome (the old pink "Welcome to Austin" intro is folded into it)
  const wrap = hero.querySelector('.max-w-7xl');
  wrap.querySelector('p.eyebrow').textContent = 'Our Austin Local Guide';
  wrap.querySelector('h1').innerHTML = 'Welcome to Austin. <span class="text-pink">We’re so glad you’re here.</span>';
  const lead = [...wrap.querySelectorAll('p')].find(p => !p.classList.contains('eyebrow'));
  if (lead) {
    lead.innerHTML = 'Our love for this city runs deep, and we want you to feel connected to it. Whether you moved here yesterday or you’ve called Austin home for years, these are <strong class="text-cream">the places we love and can wholeheartedly recommend</strong>, picked by our walk leaders and the women who know this city best.';
    lead.insertAdjacentHTML('afterend', '<p class="hero-kicker font-heading">Meet your people on a Wednesday walk, then take your new friends out to explore everything Austin has to offer. ♡</p>');
  }
  // "Why we made this guide" is folded into the hero above
  const why = [...document.querySelectorAll('section')].find(s => /A walk is one hour of your week/.test(s.textContent));
  if (why) why.remove();
  hero.classList.add('hero-tall');
  const btns = wrap.querySelectorAll('a[data-slot=button]');
  if (btns[0]) { btns[0].setAttribute('href', '#essentials'); btns[0].firstChild.textContent = 'Start exploring '; }
  if (btns[1]) { btns[1].setAttribute('href', '/walk-with-us'); btns[1].textContent = 'Walk with us'; }
  if (guide) guide.remove();

  // 3. Closing banner: fix links/copy now that this is a separate page
  const close = [...document.querySelectorAll('section')].find(s => /Your first friend is one walk away/.test(s.textContent));
  if (close) {
    const p = [...close.querySelectorAll('p')].find(x => /any Wednesday/.test(x.textContent));
    if (p) p.innerHTML = 'Join us <strong>any Wednesday</strong>. It’s free and everyone is welcome. Just RSVP and come as you are.';
    const lp = close.querySelector('a[href="#ways"]');
    if (lp) lp.setAttribute('href', '/local-partnerships');
  }

  // 4. This season: Trail of Lights, condensed into one band with our group walk
  const tol = [...document.querySelectorAll('section')].find(s => /The Trail of Lights/.test(s.textContent) && /This season/i.test(s.textContent));
  if (tol) {
    tol.classList.add('tol');
    tol.innerHTML = `<div class="tol-in">
      <span class="tol-lights" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--d:${(i * 0.37) % 2.4}s;--x:${(i * 4.6) % 100}%"></i>`).join('')}</span>
      <div class="tol-copy">
        <p class="eyebrow text-pink">This season in Austin</p>
        <h2 class="tol-h font-heading">The Trail of Lights ✨</h2>
        <p class="tol-p">Every December, Zilker Park lights up with millions of lights, local food vendors and plenty of holiday cheer. Grab your walking crew, bundle up (Austin style, so a light jacket) and make a night of it.</p>
        <a class="tol-link" href="https://austintrailoflights.org/" target="_blank" rel="noopener noreferrer">Dates &amp; tickets at austintrailoflights.org ↗</a>
      </div>
      <div class="tol-card">
        <p class="tol-k">Walk it with us</p>
        <p class="tol-t font-heading">Trail of Lights Walk</p>
        <ul class="tol-facts">
          <li><span>📅</span>Wednesday, Dec 16 · 6:30 pm</li>
          <li><span>📍</span>Meet at our usual spot, Mattina Coffee</li>
          <li><span>🎟️</span>Free-entry night, no tickets needed</li>
        </ul>
        <a class="tol-btn" href="https://sweatpals.com/event/trail-of-lights-walk" target="_blank" rel="noopener noreferrer">RSVP on SweatPals →</a>
      </div>
    </div>`;
  }

  // 5. Drone footage as the full hero backdrop + small @kda.tx feature
  const IMG = n => new URL("img/" + n, document.URL).href + "?v=29";
  const heroImg = hero.querySelector("img");
  if (heroImg) {
    const v = document.createElement("video");
    Object.assign(v, { src: IMG("hero-drone.mp4"), poster: IMG("hero-drone-poster.jpg"), autoplay: true, muted: true, loop: true, playsInline: true });
    v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.className = "hero-video";
    heroImg.replaceWith(v);
  }
  const igLogo = `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".35" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#igg)"/><rect x="6" y="6" width="12" height="12" rx="3.6" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.7" cy="7.3" r="1" fill="#fff"/></svg>`;
  hero.insertAdjacentHTML("beforeend", `<a class="kda" href="https://www.instagram.com/kda.tx/" target="_blank" rel="noopener noreferrer">
    <span class="kda-ig">${igLogo}</span>
    <span class="kda-txt"><span class="kda-k">Drone footage by</span><strong>@kda.tx</strong><span class="kda-d">Our friend Kevin, Austin’s best drone photographer. Follow him →</span></span>
  </a>`);

  // 7. Austin Essentials: photos on the first three, library removed, greenbelt as a slim card below
  const ess = document.getElementById('essentials');
  if (ess) {
    const items = [...ess.querySelectorAll('ul > li')];
    const find = re => items.find(li => re.test(li.textContent));
    const lib = find(/Central Library/); if (lib) lib.remove();
    const photos = [
      [/Zilker Park/, 'ess-zilker.jpg', 'Aerial view of Zilker Park with the downtown skyline', 'City of Austin', 'https://www.austintexas.gov/parks/locations/zilker-metropolitan-park'],
      [/Barton Springs Pool/, 'ess-barton.jpg', 'Barton Springs Pool on a sunny day', 'City of Austin', 'https://www.austintexas.gov/parks/locations/about-barton-springs-pool'],
      [/Hike-and-Bike Trail/, 'ess-trail.jpg', 'The Butler Trail boardwalk winding along Lady Bird Lake toward the downtown skyline', 'Visit Austin', 'https://thetrailconservancy.org/visit/', 'https://www.austintexas.org/austin-insider-blog/blog/post/austins-hike-bike-trail/'],
      [/Greenbelt/, 'ess-greenbelt.jpg', 'Barton Creek winding through green limestone banks on the Greenbelt', 'City of Austin', 'https://www.austintexas.gov/parks/locations/barton-creek-greenbelt'],
    ];
    // Sketched Austin backdrop behind the headline: dusk gradient, Capitol, moontower, a few bats
    ess.classList.add('ess-hero');
    const lattice = Array.from({ length: 10 }, (_, i) => { const y = 52 + i * 23, y2 = y + 23; return `<path d="M463 ${y}H477M463 ${y}L477 ${y2}M477 ${y}L463 ${y2}"/>`; }).join('');
    const bell = (x, y) => `<path d="M${x - 4.5} ${y}h9q-1.2-6.5-4.5-6.5T${x - 4.5} ${y}zM${x} ${y - 6.5}v-2.5"/>`;
    const bat = (x, y, s, d) => `<g class="ess-bat" style="--d:${d}s" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0c3-5 7-6 9-3 1-3 3-4 4-2 1-2 3-1 4 2 2-3 6-2 9 3-3-1-6 0-8 3-1-2-3-2-5 0-2-2-4-2-5 0-2-3-5-4-8-3z"/></g>`;
    ess.insertAdjacentHTML('afterbegin', `<div class="ess-sky" aria-hidden="true">
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMaxYMax meet">
        <g class="ess-sketch">
          <!-- Texas Capitol (after reference photo: wings, pediment, colonnaded drum, ribbed dome, lantern, Goddess of Liberty) -->
          <path d="M128 300v-36h62v36M312 300v-36h-62v36M124 264h196M186 300v-52h68v52M186 248l34-16 34 16"/>
          <path d="M136 300v-28M146 300v-28M156 300v-28M166 300v-28M176 300v-28M264 300v-28M274 300v-28M284 300v-28M294 300v-28M304 300v-28M196 300v-40M208 300v-40M220 300v-40M232 300v-40M244 300v-40" stroke-width=".9"/>
          <path d="M184 238h72M188 238v-38M252 238v-38M184 200h72M190 200v-6h60v6M194 194v-16h52v16M194 178h52"/>
          <path d="M195 238v-34M202 238v-34M209 238v-34M216 238v-34M223 238v-34M230 238v-34M237 238v-34M244 238v-34M201 192v-9M209 192v-9M217 192v-9M225 192v-9M233 192v-9M241 192v-9" stroke-width=".9"/>
          <path d="M196 178C196 152 207 140 220 137C233 140 244 152 244 178M206 176C207 156 212 145 220 137M234 176C233 156 228 145 220 137M220 137v41"/>
          <path d="M202 164h4M212 160h3M225 160h3M234 164h4" stroke-width="1.2"/>
          <path d="M214 137v-14h12v14M213 123h14M217 137v-14M223 137v-14M214 123q6-8 12 0M220 115v-5"/>
          <path d="M220 110v-8M218 104l2-2 2 2M220 102l3-6M223 96l-1.5-1.5M223 96l1.5-1.5M223 96v-2" stroke-width="1.1"/>
          <circle cx="220" cy="100.5" r="1.3"/>
          <!-- Moontower (after reference photos: slender straight lattice mast, crown platform with six bell lamps, guy wires) -->
          <path d="M463 52V282L470 294L477 282V52M462 300h16M470 294v6"/>
          <g stroke-width=".9">${lattice}</g>
          <path d="M447 52h46l-5-9h-36z M452 43v-4M488 43v-4M470 43v-6" stroke-width="1.2"/>
          <path d="M470 37L447 39M470 37L493 39M470 37L452 28M470 37L488 28M470 37L470 24M470 37L461 46M470 37L479 46" stroke-width=".9"/>
          ${bell(447, 45)}${bell(493, 45)}${bell(452, 34)}${bell(488, 34)}${bell(470, 30)}
          <path d="M463 110L392 300M477 110L560 300M463 190L420 300M477 190L520 300" stroke-width=".7" stroke-opacity=".6"/>
        </g>
        <circle class="ess-glow" cx="470" cy="34" r="26"/>
        <g class="ess-bats">${bat(360, 70, 1.1, 0)}${bat(395, 48, .8, 1.3)}${bat(530, 90, .9, .7)}${bat(320, 110, .7, 2.1)}</g>
      </svg>
    </div>`);

    // Barton Springs had no Google Maps link: clone the style of an existing one
    const bsLi = find(/Barton Springs Pool/), mapA = ess.querySelector('a[href*="google.com/maps"]');
    if (bsLi && mapA && !bsLi.querySelector('a[href*="google.com/maps"]')) {
      const a = mapA.cloneNode(true);
      a.href = 'https://www.google.com/maps/search/?api=1&query=Barton%20Springs%20Pool%2C%20Austin%2C%20TX';
      bsLi.querySelector('div').appendChild(a);
    }
    photos.forEach(([re, img, alt, credit, url, creditUrl]) => {
      const li = find(re); if (!li) return;
      li.classList.add('ess-photo');
      const cr = creditUrl ? `<a class="ess-credit" href="${creditUrl}" target="_blank" rel="noopener noreferrer">Photo: ${credit} ↗</a>` : `<span class="ess-credit">Photo: ${credit}</span>`;
      li.insertAdjacentHTML('afterbegin', `<div class="ess-img"><img src="${IMG(img)}" alt="${alt}">${cr}</div>`);
      const body = li.querySelector('div:not(.ess-img)');
      const links = body.querySelector('a') ? body.querySelector('a').parentElement : body;
      body.insertAdjacentHTML('beforeend', `<a class="ess-more" href="${url}" target="_blank" rel="noopener noreferrer">Learn more ↗</a>`);
    });
    ess.querySelector('ul').classList.add('ess-grid');
  }

  // 8. A perfect day in Austin (3 itineraries) + Best spot for… (scrollable rows); replaces the old Best Spot / Find Your People sections
  ['best-spot-for', 'find-your-people'].forEach(id => { const s = document.getElementById(id); if (s) s.remove(); });
  const ph = (label) => `<div class="ph-img"><span>${label || 'Photo coming soon'}</span></div>`;
  const pic = (img, alt) => img ? `<img src="${IMG('pl-' + img + '.jpg')}" alt="${alt}">` : ph();
  const days = [
    { tag: 'An Austin tradition', title: 'Pool day, the old-school way', stops: [
      ['Morning', 'Deep Eddy Pool', 'Cool off in Austin’s historic spring-fed pool.', 'deepeddy', 'https://www.austintexas.gov/parks/locations/deep-eddy-pool'],
      ['Afternoon', 'Pool Burger', 'Tiki-style burgers and frozen drinks right next door.', 'poolburger', 'https://poolburger.com/'],
      ['Evening', 'Deep Eddy Cabaret', 'A classic neighborhood bar, pouring since 1951.', 'cabaret', 'https://www.deepeddycabaret.com/'] ] },
    { tag: 'A slow Saturday', title: 'Coffee, books & a good stretch', stops: [
      ['Morning', 'Merit Coffee', 'Start with a pour-over and a slow morning.', 'merit', 'https://meritcoffee.com/'],
      ['Afternoon', 'BookPeople', 'Get lost in the stacks at Austin’s beloved indie bookstore.', 'bookpeople', 'https://www.bookpeople.com/'],
      ['Evening', 'Sukha Yoga', 'Wind down with a class at one of their three studios.', 'sukha', 'https://www.sukhayogaaustin.com/'] ] },
    { tag: 'Golden hour', title: 'Brunch, thrift & a sunset view', stops: [
      ['Morning', 'Swedish Hill', 'Pastries, coffee and a cozy breakfast.', 'swedish', 'https://www.swedishhillaustin.com/'],
      ['Afternoon', 'Austin Pets Alive! Thrift', 'Thrift for a cause: purchases support the shelter.', 'apa', 'https://www.austinpetsalive.org/shop/thrift'],
      ['Sunset', '360 Bridge Overlook', 'Watch the sun set over the Pennybacker Bridge.', 'bridge360', 'https://www.austintexas.org/austin-insider-blog/blog/post/360-bridge/'] ] },
  ];
  const igIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>`;
  const best = [
    { icon: '🥕', cat: 'Local produce', items: [
      ['SFC Farmers’ Market Downtown', 'Saturdays at Republic Square', 'sfc', 'https://sustainablefoodcenter.org/farmers-markets-support/sfc-farmers-markets/'],
      ['Barton Creek Farmers Market', 'A Saturday-morning favorite', 'bartoncreek', 'https://www.instagram.com/bartoncreekfarmersmarket/'],
      ['Mueller Farmers Market', 'Sundays in Mueller', 'mueller', 'https://texasfarmersmarket.org/mueller'],
      ['Lone Star Farmers Market', 'Sundays out in Bee Cave', 'lonestar', 'https://www.lonestarfarmersmarket.com/'] ] },
    { icon: '🎸', cat: 'Live music', items: [
      ['Antone’s Nightclub', 'Austin’s home of the blues', 'antones', 'https://www.antonesnightclub.com/'],
      ['The Saxon Pub', 'Intimate shows, local legends', 'saxon', 'https://www.instagram.com/thesaxonpub/'],
      ['The Continental Club', 'A South Congress icon', 'continental', 'https://www.continentalclub.com/'] ] },
    { icon: '🥊', cat: 'Social & fitness', items: [
      ['Austin Women’s Boxing Club', 'All-women boxing, beginners welcome', 'awbc', 'https://www.austinwomensboxingclub.com/'],
      ['Good Grief Running Club', 'Monday-morning runs + coffee', 'goodgrief', 'https://goodgriefrunning.com/'],
      ['ATX Girl Hangouts', 'All-women events to find friends & community', 'av-girlhangouts', 'https://www.instagram.com/atxgirlhangouts/', true] ] },
    { icon: '💻', cat: 'Working remotely', items: [
      ['Mozart’s Coffee Roasters', 'Laptop + a deck on Lake Austin', 'mozarts', 'https://www.instagram.com/mozartscoffee/'],
      ['Brew & Brew', 'Coffee by day, craft beer by night', 'brewbrew', 'https://www.instagram.com/thebrewandbrew/'],
      ['The Carpenter Hotel', 'A calm, sunny lobby to settle into', 'carpenter', 'https://www.instagram.com/carpenterhotel/'] ] },
    { icon: '📣', cat: 'Staying in the loop', items: [
      ['SweatPals', 'Find your people at fitness & wellness events', 'av-sweatpals', 'https://www.instagram.com/sweatpalsapp/', true],
      ['When Where What Austin', 'What’s happening in Austin right now', 'av-www', 'https://www.instagram.com/whenwherewhataustin/', true],
      ['ATX with Eleanor', 'An ATX girl’s favorite Austin finds', 'av-eleanor', 'https://www.instagram.com/atxwitheleanor/', true] ] },
  ];
  ess.insertAdjacentHTML('afterend', `
  <section class="pd" id="perfect-day"><div class="pd-in">
    <div class="pd-head"><p class="eyebrow text-berry">Plan your day</p><h2 class="pd-h font-heading">A perfect day in Austin</h2><p class="pd-sub">Three of our favorite ways to spend a day here, stop by stop. Bring the friends you met on Wednesday.</p></div>
    <div class="pd-times" aria-hidden="true"><span></span><span>Morning</span><span>Afternoon</span><span>Evening</span></div>
    <div class="pd-rows">${days.map((d, n) => `<article class="pd-row">
      <div class="pd-rowhead"><p class="pd-tag">${['☀️', '📚', '🌅'][n]} ${d.tag}</p><h3 class="pd-title font-heading">${d.title}</h3></div>
      ${d.stops.map(([t, name, desc, img, url]) => `<a class="pd-stop" href="${url}" target="_blank" rel="noopener noreferrer">
        <div class="pd-photo">${pic(img, name)}</div>
        <p class="pd-name">${name} ↗</p><p class="pd-desc">${desc}</p>
      </a>`).join('')}
    </article>`).join('')}</div>
    <p class="pd-credit">Photos from each business’s website or Instagram.</p>
  </div></section>
  <section class="bs" id="best-spot"><div class="bs-in">
    <div class="pd-head"><p class="eyebrow text-berry">Our walkers’ picks</p><h2 class="pd-h font-heading">The best spot for…</h2></div>
    ${best.map(c => `<div class="bs-row">
      <p class="bs-cat"><span>${c.icon}</span>${c.cat}</p>
      <ul class="bs-scroll">${c.items.map(([name, desc, img, url, ig]) => `<li class="bs-card">
        ${url ? `<a class="bs-link" href="${url}" target="_blank" rel="noopener noreferrer">` : '<div class="bs-link">'}
          <div class="bs-img">${ig ? `<div class="bs-ig">${img ? `<span class="bs-av"><img src="${IMG(img + '.png')}" alt="${name} profile picture"></span><span class="bs-ig-badge">${igIcon}</span>` : igIcon}</div>` : pic(img, name)}</div>
          <p class="bs-name">${name}${url ? ' ↗' : ''}</p>
          <p class="bs-desc${url ? '' : ' needs'}">${desc}</p>
        ${url ? '</a>' : '</div>'}
      </li>`).join('')}</ul>
    </div>`).join('')}
  </div></section>`);

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.textContent = 'DRAFT PREVIEW: Austin Local Guide (new page)';
  document.body.appendChild(b);
})();


// Share-a-spot: new copy + South Congress storefront photo next to the form
(function () {
  const IMG = n => new URL('img/' + n, document.URL).href + '?v=36';
  const s = document.getElementById('share-a-spot');
  if (!s) return;
  s.classList.add('share-tight');
  const left = s.querySelector('.max-w-3xl');
  left.querySelector('h2').textContent = 'Have a place you love?';
  const p = left.querySelector('.text-muted-foreground p');
  if (p) p.innerHTML = 'Nominate them here to apply to be featured in our Local Guide. <strong class="text-foreground">This guide is built by our community.</strong>';
  left.insertAdjacentHTML('beforeend', `<div class="share-photo"><img src="${IMG('share-spot.jpg')}" alt="Colorful local shops along South Congress Avenue in Austin"><a class="ess-credit" href="https://www.austintexas.org/listings/south-congress-avenue-%28soco%29/4359/" target="_blank" rel="noopener noreferrer">Photo: Visit Austin ↗</a></div>`);
})();

// Header v3: light pink sky gradient on the left, the full drone shot in a big phone frame on the right
(function () {
  const hero = document.querySelector('section');
  const bgVid = hero.querySelector('video.hero-video');
  if (!bgVid) return;
  hero.classList.add('hero-light');
  document.body.classList.add('page-light-hero');
  const phone = document.createElement('div');
  phone.className = 'hero-phone';
  const v = bgVid.cloneNode(true);
  v.className = 'hero-phone-vid';
  ['muted', 'autoplay', 'loop', 'playsinline'].forEach(a => v.setAttribute(a, ''));
  v.muted = true; v.defaultMuted = true; v.autoplay = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
  phone.appendChild(v);
  phone.insertAdjacentHTML('afterbegin', '<span class="hero-phone-notch" aria-hidden="true"></span>');
  bgVid.remove();
  const wrap = hero.querySelector('div.max-w-7xl');
  wrap.appendChild(phone);
  const kda = hero.querySelector('.kda');
  if (kda) phone.appendChild(kda);
  const kick = () => v.play && v.play().catch(() => {});
  kick(); v.addEventListener('loadeddata', kick);
  ['scroll', 'pointerdown', 'touchstart', 'keydown'].forEach(e => addEventListener(e, kick, { once: true, passive: true }));
})();


// ===== Header illustrations v2 =====
(function () {
  const hero = document.querySelector('section.hero-light');
  if (!hero) return;
  const phone = hero.querySelector('.hero-phone');
  const wrap = hero.querySelector('div.max-w-7xl');
  const rough = `<filter id="ilRough"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="1.8"/></filter>`;

  // 1. Texas outline tucked half under the drone video, with a heart on Austin
  if (phone) {
    phone.insertAdjacentHTML('beforeend', `
      <div class="il-texas" aria-hidden="true"><svg viewBox="0 0 300 290">${'<defs>' + rough + '</defs>'}
        <path class="tx" filter="url(#ilRough)" d="M62 4H124V88C140 92 150 86 166 94 182 98 196 92 212 98 226 100 240 96 252 104L256 140 258 170 264 198C252 212 236 220 222 232 208 244 196 258 190 276L192 292C178 288 166 284 158 276 150 262 142 248 132 232 122 220 110 208 96 204 84 202 76 210 68 218 58 210 50 198 42 184 30 170 16 160 2 138H62Z"/>
        <path class="il-austin" d="M176 190c-6-8-18-4-16 5 1 6 10 12 16 17 6-5 15-11 16-17 2-9-10-13-16-5z"/>
      </svg></div>
      <div class="il-hearts" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<span style="--i:${i}">♥</span>`).join('')}</div>`);
  }

  // 2. Pink cowgirl hat resting on a pair of boots, right after "Welcome to"
  const h1 = wrap.querySelector('h1');
  if (h1) {
    h1.style.position = 'relative';
    h1.insertAdjacentHTML('beforeend', `<span class="il-boots" aria-hidden="true"><svg viewBox="0 0 220 230">
      <g class="b2"><path class="boot" d="M122 104h44l2 62c6 12 22 16 34 24 9 6 5 18-6 18h-50l-1 10h-16l-2-12c-6-24-8-66-5-102z"/><path class="tab" d="M134 104v18l6 7 6-7v-18"/><path class="stitch" d="M132 134c-8-6 4-16 8-6 3 9-6 14-4 24M156 132c6-6 12 4 4 10-6 5-4 14 2 18M140 176c12 2 24 6 30 14"/><path class="sole" d="M126 208h66"/></g>
      <g class="b1"><path class="boot" d="M44 96h44l2 64c6 12 22 16 34 24 9 6 5 18-6 18H68l-1 10H51l-2-12c-6-24-8-68-5-104z"/><path class="tab" d="M56 96v18l6 7 6-7V96"/><path class="stitch" d="M54 128c-8-6 4-16 8-6 3 9-6 14-4 24M78 126c6-6 12 4 4 10-6 5-4 14 2 18M62 170c12 2 24 6 30 14"/><path class="sole" d="M48 202h66"/></g>
      <g class="hat"><path class="brim" d="M14 74C26 44 120 42 196 96c10 8 2 22-22 18-38-6-110-18-150-26-12-2-16-8-10-14z"/><path class="crown" d="M62 70c-2-30 8-54 30-56 12-8 34-4 40 14 6 18 6 40 4 60-26 0-54-8-74-18z"/><path class="band" d="M63 62c22 10 48 16 74 18v10c-26-2-52-8-74-18z"/><path class="crease" d="M84 28c14-6 30-4 42 6"/></g>
    </svg></span>`);
  }

  // 3. A light F1 car driving along the wavy line across the header
  const waveSvg = hero.querySelector(':scope > svg');
  const wave = waveSvg && waveSvg.querySelectorAll('path')[1];
  if (wave) {
    wave.id = 'heroWave';
    waveSvg.classList.add('il-wave');
    waveSvg.insertAdjacentHTML('beforeend', `<g class="il-f1"><g>
      <animateMotion dur="18s" repeatCount="indefinite" rotate="auto"><mpath href="#heroWave"/></animateMotion>
      <g transform="translate(-66,-36) scale(.7)">
        <path class="f1-body" d="M24 40l30-3 26-9 26-2 10-10h16l8 9 34 2 34 6 16 6-6 4H28z"/>
        <path class="f1-green" d="M60 36l22-8 24-2 6 12-52 2zM150 30l30 4 14 6-40-1z"/>
        <path class="f1-line" d="M2 18h30v8H4zM14 26v14M184 40h22v7h-26M120 16c8-10 22-10 28 2"/>
        <circle class="f1-wheel" cx="46" cy="46" r="13"/><circle class="f1-hub" cx="46" cy="46" r="4"/>
        <circle class="f1-wheel" cx="170" cy="46" r="13"/><circle class="f1-hub" cx="170" cy="46" r="4"/>
      </g>
    </g></g>`);
  }

  // 4. ACL-style banner flags planted in the Trail of Lights band, gently waving
  const tol = document.querySelector('section.tol');
  if (tol) {
    const palettes = [
      ['#f28a3c', '#f6b73c', '#f7d55a', '#f3e29a'],
      ['#e94a7f', '#f07aa6', '#f4a6c4', '#f7cfe0'],
      ['#3a3530', '#2f7a45', '#5fb56a', '#e8e2a8'],
      ['#3b8fd4', '#69b5e6', '#a9d6f2', '#d7ecf8'],
      ['#e2463b', '#f28a3c', '#f6c84a', '#f7e08a'],
    ];
    const flag = (cols, h, d) => `<span class="acl" style="--h:${h}px;--d:${d}s"><svg viewBox="0 0 64 220" preserveAspectRatio="xMinYMax meet">
      <line x1="4" y1="0" x2="4" y2="220" class="pole"/>
      <g class="banner"><clipPath id="acl${d * 10 | 0}"><path d="M5 4C24 1 42 7 60 4 56 34 62 66 57 100c4 24-2 40 2 52-14 6-30-4-54 2z"/></clipPath>
        <g clip-path="url(#acl${d * 10 | 0})">${cols.map((c, i) => `<rect x="0" y="${i * 38}" width="64" height="${i === 3 ? 80 : 38}" fill="${c}"/>`).join('')}</g></g>
    </svg></span>`;
    tol.insertAdjacentHTML('beforeend', `<div class="acl-row" aria-hidden="true">${
      [[0, 120, 0], [1, 150, .6], [2, 170, 1.2], [3, 135, 1.8], [4, 110, 2.4], [1, 145, .3], [2, 125, .9], [0, 160, 1.5], [3, 118, 2.1], [4, 150, 2.7], [1, 128, .45]].map(([p, h, d]) => flag(palettes[p], h, d)).join('')}</div>`);
  }
})();

// Boots + hat inline right after "Welcome to"
(function () {
  const h1 = document.querySelector('section.hero-light h1');
  const old = h1 && h1.querySelector('.il-boots');
  if (!old) return;
  old.remove();
  const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
  let n; while ((n = walker.nextNode())) { if (/Welcome to/.test(n.nodeValue)) break; }
  if (!n) return;
  const idx = n.nodeValue.indexOf('Welcome to') + 'Welcome to'.length;
  const after = n.splitText(idx);
  const span = document.createElement('span');
  span.className = 'il-boots';
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = old.innerHTML;
  after.parentNode.insertBefore(span, after);
})();

// ===== Illustrations v3 overrides =====
(function () {
  const hero = document.querySelector('section.hero-light');
  if (!hero) return;

  // Boots only: proper cowgirl boots (V-dipped scalloped shaft, pull tabs, swirl stitching, pointed toe, stacked heel)
  const bootPath = 'M12 6H22L32 20 42 6H52L53 88C60 100 80 104 100 112 112 117 112 126 100 126H47L45 138H30L28 126C18 104 12 60 12 6Z';
  const boot = (cls, tx, ty) => `<g class="${cls}" transform="translate(${tx} ${ty})">
      <path class="bt" d="${bootPath}"/>
      <path class="tabs" d="M14 6V-2H20V6M44 6V-2H50V6"/>
      <path class="seam" d="M32 20V96"/>
      <path class="sw" d="M22 30c-8 5-1 16 5 11 5-5-3-11-5-4M21 48c5 8-5 13-2 22M42 30c8 5 1 16-5 11-5-5 3-11 5-4M43 48c-5 8 5 13 2 22"/>
      <path class="sw" d="M58 102c12 3 24 8 34 14"/>
      <path class="hl" d="M28 126L30 138H45L47 126"/>
    </g>`;
  const boots = hero.querySelector('.il-boots');
  if (boots) boots.innerHTML = `<svg viewBox="-2 -6 150 150">${boot('bk', 40, -4)}${boot('fr', 0, 4)}</svg>`;

  // Texas: bigger, lighter, part of the backdrop, only a gentle overlap with the video
  const au = hero.querySelector('.il-austin'); if (au) au.remove();

  // Hearts: red Instagram-style likes floating up from the @kda.tx card
  const hearts = hero.querySelector('.il-hearts'), kda = hero.querySelector('.kda');
  if (hearts && kda) {
    hearts.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `<span style="--i:${i}"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg></span>`).join('');
    hearts.className = 'il-likes';
    kda.appendChild(hearts);
  }

  // F1: remove the side-view car on the line; add a 3/4 view car driving from "glad" toward the drone footage
  const oldCar = hero.querySelector('.il-f1'); if (oldCar) oldCar.remove();
  const h1 = hero.querySelector('h1');
  if (h1) h1.insertAdjacentHTML('beforeend', `<span class="il-car" aria-hidden="true"><svg viewBox="0 0 250 140">
      <ellipse class="shadow" cx="130" cy="118" rx="108" ry="12"/>
      <path class="wing" d="M14 22L62 14 64 30 16 38Z"/><path class="ln" d="M16 22V40M62 14V31M40 30V52"/>
      <ellipse class="tyre" cx="46" cy="70" rx="15" ry="19"/>
      <ellipse class="tyre" cx="172" cy="66" rx="11" ry="14"/>
      <path class="body" d="M36 54L118 40 150 46 204 70 230 88 222 94 150 86 72 82 40 70Z"/>
      <path class="green" d="M70 62L118 50 148 56 120 70 76 74Z"/><path class="green" d="M176 74L214 86 206 90 170 84Z"/>
      <path class="ln" d="M104 50c8-12 26-12 32 0M118 52c4 4 12 4 16 0"/>
      <path class="fwing" d="M176 98L240 106 236 116 170 106Z"/>
      <ellipse class="tyre" cx="80" cy="92" rx="17" ry="22"/><ellipse class="hub" cx="80" cy="92" rx="5" ry="7"/>
      <ellipse class="tyre" cx="198" cy="98" rx="15" ry="19"/><ellipse class="hub" cx="198" cy="98" rx="4.5" ry="6"/>
    </svg></span>`);

  // ACL flags: a few static, accurately drawn banners planted at the top of the Trail of Lights block
  const tol = document.querySelector('section.tol');
  const oldRow = tol && tol.querySelector('.acl-row'); if (oldRow) oldRow.remove();
  if (tol) {
    const bands = [
      ['#e86a2e', '#f39a3a', '#f7c84a', '#f6dc77', '#f2e6a6'],
      ['#e2336f', '#ec5f8f', '#f28fb0', '#f6b9cf', '#f8d9e5'],
      ['#2f2b27', '#1f6e3c', '#3f9a57', '#7cc27a', '#e6dfa2'],
      ['#2f7fc4', '#4e9ad6', '#79b7e5', '#a8d2f0', '#d5e9f7'],
    ];
    const flagSvg = (b, h) => {
      const W = 46, bandH = (h - 8) / 5;
      const right = i => 4 + W + (i % 2 ? -3 : 2);
      return `<svg viewBox="0 0 64 ${h + 120}" style="height:${h + 120}px">
        <line class="pole" x1="4" y1="4" x2="4" y2="${h + 120}"/><circle class="cap" cx="4" cy="3" r="3"/>
        ${b.map((c, i) => { const y = 8 + i * bandH, y2 = y + bandH; return `<path fill="${c}" d="M5 ${y}L${right(i)} ${y + 2}L${right(i + 1)} ${y2 + 2}L5 ${y2}Z"/>`; }).join('')}
      </svg>`;
    };
    tol.insertAdjacentHTML('afterbegin', `<div class="acl-top" aria-hidden="true">${
      [[0, 170], [1, 210], [2, 240], [3, 190]].map(([p, h]) => `<span class="acl-f">${flagSvg(bands[p], h)}</span>`).join('')}</div>`);
  }
})();

// ACL flags v4: static, smooth banners standing inside the Trail of Lights block, between the copy and the walk card
(function () {
  const tol = document.querySelector('section.tol');
  if (!tol) return;
  const old = tol.querySelector('.acl-top'); if (old) old.remove();
  const sets = [
    ['#e86a2e', '#f39a3a', '#f7c84a', '#f6dc77', '#f2e6a6'],
    ['#e2336f', '#ec5f8f', '#f28fb0', '#f6b9cf', '#f8d9e5'],
    ['#2f2b27', '#1f6e3c', '#3f9a57', '#7cc27a', '#e6dfa2'],
  ];
  const flag = (cols, bannerH, lean) => {
    const w = 48, bh = bannerH / cols.length;
    const bands = cols.map((c, i) => {
      const y = 6 + i * bh, y2 = y + bh, dir = i % 2 ? -1 : 1;
      return `<path fill="${c}" d="M5 ${y}L${5 + w} ${y + 1.5}Q${5 + w + 5 * dir} ${y + bh / 2} ${5 + w} ${y2 + 1.5}L5 ${y2}Z"/>`;
    }).join('');
    return `<span class="acl-s" style="--lean:${lean}deg"><svg viewBox="0 0 62 300" preserveAspectRatio="xMinYMin meet">      <line class="pole" x1="4" y1="4" x2="4" y2="300"/><circle class="cap" cx="4" cy="3" r="3"/>${bands}</svg></span>`;
  };
  const tolIn = tol.querySelector('.tol-in');
  tolIn.insertAdjacentHTML('beforeend', `<div class="acl-mid" aria-hidden="true">${flag(sets[0], 150, -2)}${flag(sets[1], 185, 1)}${flag(sets[2], 165, -1)}</div>`);
})();

// v5: no car, no boots; ACL flags stand at the bottom of the header with poles planted into the Trail of Lights block; tree emoji in title
(function () {
  document.querySelectorAll('.il-car, .il-boots').forEach(e => e.remove());
  const tol = document.querySelector('section.tol');
  if (!tol) return;
  const mid = tol.querySelector('.acl-mid');
  if (mid) { mid.className = 'acl-edge'; tol.appendChild(mid); }
  const h = tol.querySelector('.tol-h');
  if (h && !/🎄/.test(h.textContent)) h.textContent = h.textContent.trim() + ' 🎄';
})();

// v6: flags live in the gap between the "Walk with us" button and the @kda.tx card (measured so it holds at any width)
(function () {
  const hero = document.querySelector('section.hero-light');
  const flags = document.querySelector('.acl-edge');
  if (!hero || !flags) return;
  hero.appendChild(flags);
  flags.className = 'acl-gap'; flags.removeAttribute('aria-hidden');
  const place = () => {
    const btns = [...hero.querySelectorAll('a[data-slot=button]')];
    const btn = btns[btns.length - 1], kda = hero.querySelector('.kda');
    if (!btn || !kda || innerWidth < 1024) { flags.style.display = 'none'; return; }
    flags.style.display = 'flex';
    const H = hero.getBoundingClientRect(), b = btn.getBoundingClientRect(), k = kda.getBoundingClientRect();
    const top = b.top - H.top + 6, bottom = k.bottom - H.top - 6;
    const h = Math.max(130, Math.min(205, bottom - top));
    const w = flags.offsetWidth || 150;
    const left = ((b.right + k.left) / 2 - H.left) - w / 2;
    Object.assign(flags.style, { left: left + 'px', top: (bottom - h) + 'px', height: h + 'px' });
    [...flags.children].forEach((c, i) => { const hh = Math.round(h * [.8, 1, .88][i % 3]); c.style.height = hh + 'px'; const s = c.querySelector('svg'); if (s) s.style.height = hh + 'px'; });
  };
  addEventListener('resize', place); addEventListener('load', place); setTimeout(place, 50); setTimeout(place, 800);
})();

// v7: add a blue flag; plant the poles into the top edge of the Trail of Lights block (still centered in the button/card gap)
(function () {
  const hero = document.querySelector('section.hero-light');
  const tol = document.querySelector('section.tol');
  const flags = document.querySelector('.acl-gap');
  if (!hero || !tol || !flags) return;
  if (flags.children.length === 3) {
    const blue = flags.children[2].cloneNode(true);
    const cols = ['#2f7fc4', '#4e9ad6', '#79b7e5', '#a8d2f0', '#d5e9f7'];
    blue.querySelectorAll('path[fill]').forEach((p, i) => p.setAttribute('fill', cols[i] || cols[cols.length - 1]));
    blue.style.setProperty('--lean', '2deg');
    flags.appendChild(blue);
  }
  tol.appendChild(flags);
  flags.className = 'acl-plant';
  const place = () => {
    const btns = [...hero.querySelectorAll('a[data-slot=button]')];
    const btn = btns[btns.length - 1], kda = hero.querySelector('.kda');
    if (!btn || !kda || innerWidth < 1024) { flags.style.display = 'none'; return; }
    flags.style.display = 'flex';
    const T = tol.getBoundingClientRect(), b = btn.getBoundingClientRect(), k = kda.getBoundingClientRect();
    const sink = 22;                                  // how far the poles go into the brown block
    const room = T.top - (b.top + 4);                 // space from button level down to the block edge
    const h = Math.max(150, Math.min(230, room + sink));
    const w = flags.offsetWidth || 190;
    const left = ((b.right + k.left) / 2 - T.left) - w / 2;
    Object.assign(flags.style, { left: left + 'px', top: (sink - h) + 'px', height: h + 'px' });
    [...flags.children].forEach((c, i) => { const hh = Math.round(h * [.82, 1, .9, .86][i % 4]); c.style.height = hh + 'px'; const s = c.querySelector('svg'); if (s) s.style.height = hh + 'px'; });
  };
  addEventListener('resize', place); addEventListener('load', place); setTimeout(place, 60); setTimeout(place, 900);
})();
