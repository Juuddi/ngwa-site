// v3: About page — volunteer roles, interest form CTA, and a hand-off to the Support Us page.
(function () {
  const IMG = n => new URL('img/' + n, document.URL).href;
  const ph = t => `<mark class="ph">${t}</mark>`;
  const S = [...document.querySelectorAll('section')];
  const involved = S.find(s => s.classList.contains('involved-tight'));
  if (!involved) return;
  const btn = involved.querySelector('a.vol-big');
  const BTN = btn ? btn.className.replace('vol-big', '') : '';

  // Nav + footer: "Donate" becomes "Support Us"
  document.querySelectorAll('a').forEach(a => {
    const t = a.textContent.trim();
    if ((a.getAttribute('href') === '/donate' || a.getAttribute('href') === '#give') && /^Donate$/.test(t)) {
      a.href = '/support'; a.childNodes.forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) n.textContent = 'Support Us'; });
      if (a.textContent.trim() === 'Donate') a.textContent = 'Support Us';
    }
  });

  // Left column: the interest box becomes a short lead-in to the roles below
  const cta = involved.querySelector('.vol-cta');
  if (cta) cta.outerHTML = `<p>Most of our volunteers start in one of three roles. No experience needed, just a love for this community and a willingness to show up.</p>`;

  const roles = [
    { img: 'x-circle.jpg', pos: 'center 40%', name: 'Walk Leader', text: 'Be a friendly face on Wednesdays. Welcome first-timers, lead the route and make sure no one walks alone.', chip: 'Wednesday evenings' },
    { img: 'x5-connect.jpg', pos: 'center 30%', name: 'Content Creator', text: 'Capture the moments that make NGWA special. Photos, videos and stories for our socials, shot at walks and events.', chip: 'Walks & events you choose' },
    { img: 'form-friends.jpg', pos: 'center 45%', name: 'Event Support', text: 'Help bring our socials, workshops and big events to life, from setup and check-in to making every guest feel welcome.', chip: 'Event by event' },
  ];
  const grid = involved.querySelector(':scope > div');
  grid.insertAdjacentHTML('afterend', `<div class="roles-wrap">
    <div class="roles-head">
      <h3>Ways to volunteer</h3>
      <p>Pick what fits your life. ${ph('[Confirm the time commitment for each role]')}</p>
    </div>
    <div class="roles">${roles.map(r => `<div class="role">
      <img src="${IMG(r.img)}" alt="${r.name}" style="object-position:${r.pos}" loading="lazy">
      <div class="role-body"><p class="font-heading">${r.name}</p><p>${r.text}</p><span class="role-chip">${r.chip}</span></div>
    </div>`).join('')}</div>
    <div class="roles-cta">
      <a class="${BTN}" href="/volunteer#apply">Submit your interest →</a>
      <p>Tell us which role you’re drawn to and we’ll reach out.</p>
    </div>
  </div>`);

  // Hand-off to Support Us
  involved.insertAdjacentHTML('afterend', `<section class="deeper">
    <div class="deeper-in">
      <div>
        <p class="kick">want to be even more involved?</p>
        <h2 class="font-heading">There’s a place for you on our team.</h2>
        <p class="lead">We’re growing, and there are more ways to plug in than ever. Join our leadership team, lend your expertise to a project, or share a resource we need. See everything No Girl Walks Alone needs right now.</p>
        <div class="btn-row"><a class="${BTN}" href="/support#plug-in">See how you can support us →</a></div>
      </div>
      <ul>
        <li><span>01</span>Officer roles on our leadership team</li>
        <li><span>02</span>Drop-in projects for professionals</li>
        <li><span>03</span>Spaces, gear &amp; grand prizes</li>
        <li><span>04</span>Introductions to people we should know</li>
      </ul>
    </div>
  </section>`);
})();
