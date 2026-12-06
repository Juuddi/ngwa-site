// Draft edits for the Walk With Us page (preview only). Applies new copy and layout on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const [hero, facts, rsvp, parking] = S;
  const SP_SRC = window.__SP_SRC__;

  // 6. Rename Mañana → Mattina everywhere else (route steps, FAQ), drop "multiple locations" warnings
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    let t = n.nodeValue;
    if (!/Mañana/.test(t)) return;
    t = t.replace(/\s*There are multiple Mañana Coffee locations in [^.]*\.?/g, '')
         .replace(/Mañana Coffee/g, 'Mattina Coffee').replace(/Mañana/g, 'Mattina');
    n.nodeValue = t;
  });

  // 1. Hero: remove the RSVP button (keep people on the page) and tighten the space below
  const heroWrap = hero.querySelector('.max-w-7xl');
  const btnRow = heroWrap.querySelector('a[data-slot=button]');
  if (btnRow) btnRow.parentElement.remove();
  heroWrap.classList.add('hero-tight');
  const heroSub = [...heroWrap.querySelectorAll('p')].find(p => /Come as you are/.test(p.textContent));
  if (heroSub) heroSub.textContent = 'Come as you are. Most come alone.';

  // 2. Pink block: Who / What / When / Where
  const item = (dt, big, small) => `<div class="flex flex-col gap-2 border-t-2 border-charcoal/80 pt-4"><dt class="eyebrow">${dt}</dt><dd class="font-heading text-3xl leading-none md:text-4xl">${big}</dd><dd class="text-sm">${small}</dd></div>`;
  facts.querySelector('dl').innerHTML =
    item('Who', 'You!', 'Women in Austin looking to connect and move their bodies') +
    item('What', '~2 mile walk', 'Conversation pace around Lady Bird Lake') +
    item('When', 'Wednesdays', 'Gather 6:30 pm, walk 6:45 pm') +
    item('Where', 'Mattina Coffee', '111 Sandra Muraida Way, downtown');
  facts.querySelector('dl').classList.add('facts-tight');

  // 3. RSVP: short note above the SweatPals list
  const up = rsvp.querySelector('#upcoming');
  const upHead = up.querySelector('.max-w-3xl');
  upHead.classList.add('rsvp-head');
  upHead.innerHTML = `
    <div class="rsvp-left">
      ${upHead.innerHTML}
      <p class="rsvp-lead">We ask that everyone please RSVP so we can plan accordingly and create the best experience possible!</p>
    </div>
    <div class="rsvp-right">
      <ul class="rsvp-tiles">
        <li><span class="rt-ico">✓</span><span class="rt-t font-heading">RSVP required</span><span class="rt-s">Grab your spot below so we know you’re coming.</span></li>
        <li><span class="rt-ico">♡</span><span class="rt-t font-heading">Always free</span><span class="rt-s">Our walks are free and always will be.</span></li>
        <li><span class="rt-ico">✦</span><span class="rt-t font-heading">Donations optional</span><span class="rt-s">Want to support our mission? Add a donation when you RSVP.</span></li>
      </ul>
    </div>`;
  up.classList.add('rsvp-tight');
  // Re-attach the SweatPals upcoming-walks widget (scripts are stripped in this saved copy)
  const slot = up.querySelector(':scope > div:empty') || up.lastElementChild;
  if (SP_SRC && slot) { const sc = document.createElement('script'); sc.src = SP_SRC; sc.async = true; slot.appendChild(sc); }

  // 4. Meeting spot: Mattina Coffee
  const mapCard = rsvp.querySelector('a[href*="google.com/maps"]');
  if (mapCard) {
    const dir = 'https://www.google.com/maps/dir/?api=1&destination=111+Sandra+Muraida+Way+%23101+Austin+TX+78703';
    const embed = 'https://www.google.com/maps?q=111+Sandra+Muraida+Way+%23101,+Austin,+TX+78703&z=16&output=embed';
    const card = document.createElement('div');
    card.className = 'gmap-card';
    card.innerHTML = `<iframe src="${embed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of the meeting spot at Mattina Coffee, 111 Sandra Muraida Way"></iframe>
      <a class="gmap-btn" href="${dir}" target="_blank" rel="noopener noreferrer"><span>📍</span><span><small>Get directions</small>111 Sandra Muraida Way #101</span><span class="gmap-arrow">↗</span></a>`;
    mapCard.replaceWith(card);
    card.nextElementSibling && (window.__meet = card.nextElementSibling);
  }
  const meet = window.__meet;
  if (meet) {
    meet.querySelector('h2').textContent = 'Mattina Coffee, downtown Austin';
    const ps = meet.querySelectorAll('.text-muted-foreground p');
    ps[0].innerHTML = `111 Sandra Muraida Way #101 · <a href="https://mattinaatx.com/" target="_blank" rel="noopener noreferrer" class="text-foreground underline decoration-pink decoration-2 underline-offset-4">mattinaatx.com</a>`;
    ps[1].innerHTML = `We gather on the right side of the building (facing the front doors) and start walking around 6:45 pm. <strong class="font-semibold text-berry">Try to arrive early</strong>, as 6:30 is peak traffic.`;
    ps[1].insertAdjacentHTML('afterend', `<p class="rebrand-note">☕ <strong class="text-foreground">Same spot, new name.</strong> Mañana Coffee is now Mattina, a coffee + wine bar open daily 7 am–7 pm. Grab a drink before or after the walk!</p>`);
  }

  // 5. Parking: Seaholm validation tip next to the EV note
  const ev = [...parking.querySelectorAll('p')].find(p => /EV charging/.test(p.textContent));
  if (ev) {
    ev.outerHTML = `<div class="park-notes">
      <p class="park-tip"><span aria-hidden="true">🅿️</span><span><strong>Seaholm Garage validation</strong> can be found inside the surrounding businesses. Trader Joe’s is easy to reach through the sliding glass doors inside the garage.</span></p>
      <p class="park-tip ev"><span aria-hidden="true">⚡</span><span><strong>Please don’t park in the EV charging spots</strong> along Electric Drive.</span></p>
    </div>`;
  }


  // 7. Remove the pink "Planning to join us? Please RSVP." block
  const pinkRsvp = S.find(s => /Planning to join us/i.test(s.textContent));
  if (pinkRsvp) pinkRsvp.remove();

  // 8. What to expect: 5 steps flowing along a dotted line, placed right before the FAQ
  const IMG = n => new URL('img/' + n, document.URL).href;
  const faq = document.getElementById('faq');
  const steps = [
    { img: 'x1-checkin.jpg', tag: '6:30 pm', title: 'Check in', text: 'Check in with a walk leader first, then mingle and hang. Most everyone comes alone!' },
    { img: 'x-announce.jpg', tag: '6:45 pm', title: 'Opening announcements', text: 'Our walk lead covers the route, safety and any updates.' },
    { img: 'x-circle.jpg', tag: 'Icebreaker', title: '“I am” circles', text: 'A quick circle to share introductions and positive affirmations.' },
    { img: 'x-bridge.jpg', tag: 'On the bridge', title: 'Group photo & walk', text: 'We snap our group photo on the bridge, then keep walking the loop.' },
    { img: 'x4-finish.jpg', tag: '~2 miles later', title: 'Post-walk gather', text: 'We finish where we began for wrap-up announcements.' },
    { img: 'x5-connect.jpg', tag: 'After', title: 'Stay connected', text: 'Swap Instagrams with someone you met and make plans to hang out again!' },
  ];
  faq.insertAdjacentHTML('beforebegin', `<section class="wte" id="what-to-expect">
    <div class="wte-in">
      <div class="wte-head">
        <p class="eyebrow text-berry">When you join us</p>
        <h2 class="text-5xl leading-[0.98] md:text-6xl">What to expect</h2>
      </div>
      <ol class="wte-row">
        <svg class="wte-line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 C 100 0, 150 40, 250 20 S 400 0, 500 20 S 650 40, 750 20 S 900 0, 1000 20" fill="none" stroke="#E8478F" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/></svg>
        ${steps.map((s, i) => `<li class="wte-step">
          <span class="wte-num font-heading">${i + 1}</span>
          <div class="wte-img">${s.video
            ? `<video src="${IMG(s.video)}" poster="${IMG(s.poster)}" autoplay muted loop playsinline></video>`
            : `<img src="${IMG(s.img)}" alt="">`}${s.ph ? '<span class="ph-tag">placeholder photo</span>' : ''}</div>
          <p class="wte-tag">${s.tag}</p>
          <h3 class="font-heading wte-title">${s.title}</h3>
          <p class="wte-text">${s.text}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>`);

  // 9. Move "The route" below the FAQ (least essential info goes last)
  const route = S.find(s => s.isConnected && /About two miles/i.test(s.textContent));
  if (route) faq.insertAdjacentElement('afterend', route);
  faq.classList.add("faq-tight"); if (route) route.classList.add("route-tight");

  // 10. Under "Good questions": the rain DM (animated) + rain-walk carousel
  const faqLeft = faq.querySelector('.max-w-3xl');
  faqLeft.insertAdjacentHTML('beforeend', `
    <div class="rain-box">
      <p class="eyebrow text-berry">The question we get most</p>
      <div class="dm s1 s2 s4 static" aria-label="Instagram message: Is it still happening with the potential rain? Our reply: Yes!!">
        <div class="dm-body">
          <p class="dm-meta">Replied to your story</p>
          <div class="dm-story"><img src="${IMG('dm-story.jpg')}" alt=""></div>
          <div class="dm-row in"><span class="dm-dot-av"></span><span class="dm-typing"><i></i><i></i><i></i></span><span class="dm-bub">Is it still happening with the potential rain?</span></div>
          <div class="dm-row out"><span class="dm-typing"><i></i><i></i><i></i></span><span class="dm-bub"><span class="dm-typed">Yes !!</span></span></div>
        </div>
      </div>
      <div class="rain-car">
        <div class="rain-track">
          ${['rain-47.jpg', 'rain-48.jpg', 'rain-49.jpg'].map(n => `<img src="${IMG(n)}" alt="No Girl Walks Alone walkers smiling on a rainy walk">`).join('')}
        </div>
        <span class="rain-tag">☔ Rain or shine, we walk</span>
        <div class="rain-dots">${[0, 1, 2].map(i => `<button aria-label="Show photo ${i + 1}"></button>`).join('')}</div>
      </div>
    </div>`);
  (function () {
    const dm = faqLeft.querySelector('.dm');
    const inRow = dm.querySelector('.dm-row.in'), outRow = dm.querySelector('.dm-row.out'), typed = dm.querySelector('.dm-typed');
    const wait = ms => new Promise(r => setTimeout(r, ms));
    let running = false;
    async function play() {
      if (running) return; running = true;
      dm.className = 'dm'; typed.textContent = '';
      await wait(400); dm.classList.add('s1');            // story + "they're typing"
      await wait(1400); dm.classList.add('s2');           // their message lands
      await wait(1000); dm.classList.add('s3');           // our typing dots
      await wait(1100); dm.classList.add('s4');           // our bubble, typed out
      for (const ch of 'Yes !!') { typed.textContent += ch; await wait(140); }
      running = false;
    }
    // carousel
    const track = faqLeft.querySelector('.rain-track'), dots = [...faqLeft.querySelectorAll('.rain-dots button')];
    let idx = 0;
    const go = i => { idx = (i + 3) % 3; track.style.transform = `translateX(-${idx * 100}%)`; dots.forEach((d, j) => d.classList.toggle('on', j === idx)); };
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    go(0); setInterval(() => go(idx + 1), 3500);
  })();

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.textContent = 'DRAFT PREVIEW: Walk With Us page edits';
  document.body.appendChild(b);
})();
