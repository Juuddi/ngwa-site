// Support Us v1: turns the v6 donate draft into the all-in-one "Support Us" page (preview only).
(function () {
  const ph = t => `<mark class="ph">${t}</mark>`;
  const IMG = n => new URL('img/' + n + '.jpg', document.URL).href;
  const [hero, stats, curtain, circle, budget, costs, gifts, founder, stability, give, closing] = [...document.querySelectorAll('section')];
  const BIG = hero.querySelector('a[href="#give"]').className.replace('ghost-btn', '');
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    mic: icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    aid: icon('<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M9 6V4h6v2M12 10v6M9 13h6"/>'),
    eye: icon('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    heart: icon('<path d="M12 20s-7-4.4-9-8.8C1.7 8 3.8 5 7 5c2 0 3.2 1 5 3 1.8-2 3-3 5-3 3.2 0 5.3 3 4 6.2C19 15.6 12 20 12 20z"/>'),
    shield: icon('<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    users: icon('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.4 0 4 1.6 4.5 4.5"/>'),
    brief: icon('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
    office: icon('<path d="M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01M2 21h20"/>'),
    desk: icon('<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20M9 15l-1 4M15 15l1 4"/>'),
    box: icon('<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>'),
    table: icon('<path d="M3 9h18M5 9v11M19 9v11M8 5h8"/><circle cx="12" cy="5" r="0"/>'),
    spark: icon('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'),
  };
  const help = (label, key) => `<a href="#offer" class="help-btn" data-interest="${key}">${label} →</a>`;

  // --- Nav + hero ---
  document.querySelectorAll('a').forEach(a => {
    if (/^Donate$/.test(a.textContent.trim()) && (a.closest('header') || a.closest('footer'))) {
      a.textContent = 'Support Us'; if (a.closest('footer')) a.href = '/support';
    }
  });
  document.title = 'Support Us — No Girl Walks Alone';
  hero.querySelector('.eyebrow').textContent = 'Support Us · The Next Mile 2027';
  const hb = hero.querySelectorAll('a[href^="#"]');
  if (hb[0]) hb[0].innerHTML = hb[0].innerHTML.replace('Walk the next mile with us', 'Give to our 2027 campaign');
  if (hb[1]) { hb[1].textContent = 'See every way to plug in'; hb[1].href = '#plug-in'; }

  // --- Sticky jump bar ---
  hero.insertAdjacentHTML('afterend', `<nav class="jump" aria-label="On this page"><div class="jump-in">
    <a class="money" href="#give">Give</a><a href="#founding-circle">Founding opportunities</a><a href="#where-it-goes">Where it goes</a>
    <span class="sep"></span>
    <a href="#lead">Lead with us</a><a href="#projects">Drop-in projects</a><a href="#training">Train our leaders</a><a href="#space">Space</a><a href="#gear">Gear &amp; prizes</a><a href="#connect">Introduce us</a>
  </div></nav>`);

  // --- Where we are: honest milestone strip ---
  curtain.querySelector('h2').textContent = 'Four years in. Ready to take off.';
  curtain.querySelector('.text-muted-foreground').innerHTML =
    '<p>For four years, every walk, every event and every friendship that’s started here has been made possible by our <strong class="text-foreground">volunteer team</strong>. In 2025 we became an official <strong class="text-foreground">501(c)(3) nonprofit</strong>, and we now hold full ownership of the <strong class="text-foreground">No Girl Walks Alone trademark</strong>. Both are big wins, and both set us up for the work ahead.</p>' +
    '<p>We have big dreams and so many more women we want to reach. The next step is building what a growing organization needs: <strong class="text-foreground">our first paid roles and steady, reliable funding for operations</strong>. That’s why our biggest need right now is foundational funding.</p>' +
    '<p class="font-heading text-3xl leading-tight text-foreground md:text-4xl">A grassroots movement, <u class="u-pink">about to take off</u>.</p>';
  curtain.insertAdjacentHTML('beforeend', `<div class="mx-auto w-full max-w-7xl px-5 md:px-8" style="padding-bottom:5rem;margin-top:-2.5rem"><div class="miles">
    <div class="mile"><b>Aug 2022</b><span>Our first walk, and a group of brave strangers showed up</span></div>
    <div class="mile"><b>4 years</b><span>of free walks, every single Wednesday</span></div>
    <div class="mile"><b>2025<span class="ck">✓</span></b><span>Became an official 501(c)(3) nonprofit</span></div>
    <div class="mile"><b>${ph('2026')}<span class="ck">✓</span></b><span>Secured full ownership of the NGWA trademark</span></div>
    <div class="mile next"><b>Next</b><span>Our first paid roles and fully funded operations</span></div>
  </div></div>`);

  // --- Why we're a nonprofit (new) ---
  const why = document.createElement('section');
  why.className = 'why';
  why.innerHTML = `<div class="sp-wrap why-grid">
    <div class="why-photo"><img src="${IMG('mission-walk')}" alt="Women walking together on a Wednesday walk" loading="lazy"><span class="stamp">a nonprofit<br>by choice ♡</span></div>
    <div>
      <p class="sp-kick">why we’re a nonprofit</p>
      <h2 class="sp-h2">Built by our community, on purpose.</h2>
      <p>From the very first walks, our community kept asking how they could give back: leading walks, volunteering at events, supporting us however they could. Becoming a nonprofit was our answer. It’s how we make sure No Girl Walks Alone belongs to the women who built it.</p>
      <p class="pull">We never set out to become a marketing platform, and we’re staying true to that.</p>
      <p>We welcome brand partners throughout the year, and we choose them carefully and keep them few. Women come to our walks to put their phones down and connect with each other, not to be marketed to.</p>
      <p>That’s why we’re building our foundation through donors and supporters who want to protect what makes this community special. <a class="tl" href="/brand-partnerships">How we partner with brands →</a></p>
    </div>
  </div>`;
  curtain.after(why);

  // --- What the money funds: a photo on each column ---
  budget.id = 'where-it-goes';
  const fundImgs = [['j-volunteers', 'Volunteers at the NGWA tent'], ['x1-checkin', 'Walkers gathering at check-in'], ['card-walks', 'Women walking across the bridge toward downtown Austin']];
  budget.querySelectorAll('.fund-col').forEach((c, i) => c.insertAdjacentHTML('afterbegin', `<img class="fc-img" src="${IMG(fundImgs[i][0])}" alt="${fundImgs[i][1]}" loading="lazy">`));
  costs.style.display = 'none'; // its cost list repeated the columns above

  // --- Bridge: every way to plug in ---
  const bridge = document.createElement('section');
  bridge.className = 'bridge'; bridge.id = 'plug-in';
  bridge.innerHTML = `<div class="sp-wrap">
    <p class="sp-kick">more than money</p>
    <h2 class="sp-h2">Give your time, your talent or your space.</h2>
    <p class="sp-lead">We’re a boots-on-the-ground organization. Funding is our biggest need, and people, hours, expertise and resources keep us moving too. Find the way of giving that fits you.</p>
    <div class="ladder">
      <a class="rung" href="#lead"><span class="dot">1</span><span class="time">1 year · 5–10 hrs/week</span><p class="font-heading">Lead with us</p><p>Join our volunteer leadership team in an officer role.</p><span class="go">See open roles →</span></a>
      <a class="rung" href="#projects"><span class="dot">2</span><span class="time">A few weeks</span><p class="font-heading">Drop in on a project</p><p>Lend your professional expertise to a defined project.</p><span class="go">See projects →</span></a>
      <a class="rung" href="#space"><span class="dot">3</span><span class="time">One time or ongoing</span><p class="font-heading">Share a resource</p><p>Training, space, gear or a grand prize.</p><span class="go">See what we need →</span></a>
      <a class="rung" href="#connect"><span class="dot">4</span><span class="time">5 minutes</span><p class="font-heading">Introduce us</p><p>Connect us with someone we should know.</p><span class="go">Make an intro →</span></a>
    </div>
    <div class="credit">
      <div><h3>We love giving credit where it’s due.</h3>
        <p>Everyone who supports us with their time, talent or resources gets a thank-you on our website and across our channels. Are you an accountant who’d help with our tax filing? We’d love to feature you and your firm. We want to use our reach to lift up the people who lift us.</p></div>
      <details><summary>Is this tax-deductible?</summary>
        <p>Donated goods, like laptops or cameras, are generally tax-deductible, and we’ll send a written acknowledgment for your records. Donated time, professional services and free use of space generally aren’t deductible under IRS rules. Check with your tax advisor for your situation. ${ph('[Confirm wording with our accountant]')}</p></details>
    </div>
    <p class="sally">Looking to lead walks, create content or help at events? Those roles live on our <a href="/about#volunteer">About page →</a></p>
  </div>`;

  // --- Lead with us: officer roles ---
  const officers = [
    ['Director of Operations', 'Keeps our weekly walks, logistics and systems running smoothly.', 'operations'],
    ['Director of Marketing & Storytelling', 'Leads our brand, content and social presence.', 'marketing'],
    ['Director of Partnerships', 'Builds relationships with brands, local businesses and donors.', 'partnerships'],
    ['Director of Volunteers', 'Recruits, trains and supports our walk leaders and volunteers.', 'volunteers'],
    ['Treasurer', 'Oversees budgeting, reporting and our financial health.', 'treasurer'],
  ];
  const lead = document.createElement('section');
  lead.className = 'lead-sec'; lead.id = 'lead';
  lead.innerHTML = `<div class="sp-wrap">
    <div class="sp-head"><p class="sp-kick">lead with us</p><h2 class="sp-h2">Join our volunteer leadership team.</h2>
      <p class="sp-lead">We’re opening officer positions for people ready to help shape what No Girl Walks Alone becomes. Each role has its own page with the full details and application.</p></div>
    <div class="commit"><span>1-year commitment</span><span>5–10 hours a week</span><span>Applications open ${ph('[date]')}</span></div>
    <div class="officers">${officers.map(([t, d, slug]) => `<div class="officer"><p class="font-heading">${ph(t)}</p><p>${d}</p><a href="/support/leadership/${slug}">Learn more &amp; apply →</a></div>`).join('')}</div>
  </div>`;

  // --- Drop-in projects ---
  const proj = (tag, title, intro, steps, key, extra = '', now = true) => `<div class="proj">
    <div class="proj-top"><span class="tag">${tag}</span>${now ? '<span class="now">Needed now</span>' : ''}</div>
    <p class="font-heading">${title}</p><p>${intro}</p>
    ${steps.length ? `<ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}${extra}
    ${help('I can help with this', key)}</div>`;
  const projects = document.createElement('section');
  projects.id = 'projects';
  projects.innerHTML = `<div class="sp-wrap">
    <div class="sp-head"><p class="sp-kick">drop in on a project</p><h2 class="sp-h2">Got expertise? We have a project for it.</h2>
      <p class="sp-lead">These are specific, scoped projects with a clear finish line. Pick one that matches what you’re great at, and we’ll work alongside you to get it done.</p></div>
    <div class="projects">
      ${proj('Tech & data', 'CRM setup', 'Help us bring every walker, volunteer, donor and partner into one system.',
        ['Identify what we need to track', 'Recommend the right platform for our size', 'Set it up and connect our tools', 'Train our team to use it'], 'project',
        '<p class="sub"><strong>Sub-project:</strong> automate SweatPals RSVPs so every sign-up flows straight into our CRM.</p>')}
      ${proj('Tech & data', 'Email marketing', 'Make sure the right people hear from us, and help us learn what’s working.',
        ['Review our current email platform', 'Sync it with our CRM', 'Set up tags and segments for who we email', 'Help us read and act on campaign results'], 'project')}
      ${proj('Marketing', 'Google Ad Grants strategy', 'We have up to $10,000 a month in free Google search ads. Help us put it to work.',
        ['Set up the account and keep it compliant', 'Choose our goals and calls to action', 'Write, A/B test and improve our ads', 'Set up simple monthly reporting'], 'project')}
      <div class="spotlight"><div class="badge">volunteer<br>spotlight ♡</div>
        <div><p class="font-heading">Built by volunteers: our grant-matching platform</p>
        <p>${ph('[Team name]')}, a team of volunteer web developers, built No Girl Walks Alone a custom platform that finds the grants we’re eligible for. It’s exactly the kind of project that moves us forward, and now it’s ready for a grant writer to put it to work. Thank you, ${ph('[names]')}!</p></div></div>
      ${proj('Fundraising', 'Grant writing', 'Team up with our developers and turn their platform into funded grants.',
        ['Shape the criteria our platform uses to match us with grants', 'Choose the best-fit opportunities', 'Write and submit applications', 'Build a reusable library of grant language'], 'project')}
      ${proj('Operations', 'Nonprofit insurance consulting', 'Help us understand the coverage a walking community needs, compare options and get set up.', [], 'project')}
      ${proj('Finance', 'Accounting support', 'Bookkeeping setup, monthly reconciliation and help with our annual nonprofit tax filing.', [], 'project')}
      ${proj('Creative', 'Photo, video &amp; design', 'Event photography, reels and recaps, plus design templates for social, email and apparel.', [], 'project', '', false)}
      ${proj('Advice', 'Nonprofit mentorship', 'Spent your career in the nonprofit world? We’d love to learn from you, over coffee, in a team workshop or as an ongoing mentor.', [], 'mentor',
        '<div class="topics"><span>Board development</span><span>Major donors</span><span>Our first paid roles</span><span>Partnership structure</span><span>Measuring impact</span><span>Growing to new cities</span></div>', false)}
    </div>
  </div>`;

  // keep the grid even: accounting sits beside Google Ads, above the spotlight
  { const g = projects.querySelector(".projects"); const acct = [...g.children].find(c => /Accounting support/.test(c.textContent)); g.insertBefore(acct, g.querySelector(".spotlight")); }

  // --- Train our leaders ---
  const trainings = [
    [I.mic, 'Public speaking', 'Leading big groups with confidence'],
    [I.aid, 'Emergency action & CPR', 'Knowing what to do if something happens on a walk'],
    [I.eye, 'Recognizing & reporting human trafficking', 'Spotting the signs and knowing who to call'],
    [I.heart, 'Mental health first aid', 'Listening well and pointing someone to the right resources'],
    [I.shield, 'De-escalation & situational awareness', 'Staying calm and safe in public spaces'],
    [I.users, 'Leadership & facilitation', 'Building a group where everyone feels welcome'],
    [I.brief, 'Career development', 'Turning volunteer leadership into career growth'],
  ];
  const train = document.createElement('section');
  train.className = 'train'; train.id = 'training';
  train.innerHTML = `<div class="sp-wrap">
    <div class="sp-head"><p class="sp-kick">invest in our leaders</p><h2 class="sp-h2">Help us train the women who lead our walks.</h2>
      <p class="sp-lead">Our walk leaders and volunteers welcome hundreds of Austinites every week. We’re looking for trainers, organizations and professionals to help us prepare them, and give them development they’ll carry into their careers.</p></div>
    <div class="train-grid">${trainings.map(([ic, t, d]) => `<div class="tr">${ic}<div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>
    ${help('I can help train our leaders', 'training')}
  </div>`;

  // --- Space ---
  const item = (ic, t, d) => `<div class="space-item">${ic}<div><b>${t}</b><span>${d}</span></div></div>`;
  const space = document.createElement('section');
  space.id = 'space';
  space.innerHTML = `<div class="sp-wrap">
    <div class="sp-head"><p class="sp-kick">know of a space?</p><h2 class="sp-h2">Help us find a home base.</h2>
      <p class="sp-lead">Our leadership team works from wherever we can find a table. Here’s what would make the biggest difference.</p></div>
    <div class="space-grid">
      <div class="space-col"><span class="sp-chip">1-year minimum</span><h3>A long-term home</h3>
        ${item(I.office, 'Office space', 'A small dedicated office for our team')}
        ${item(I.desk, 'Workspace', 'Coworking memberships for our leadership team')}
        ${item(I.box, 'Storage space', 'Room for tents, banners, merch and event supplies')}
        ${help('I have a space', 'space')}</div>
      <div class="space-col"><span class="sp-chip">One-time or recurring</span><h3>Room to gather</h3>
        ${item(I.table, 'Meeting space', 'A room for team meetings, ideally the same spot on a regular schedule')}
        ${item(I.spark, 'Event venues', 'Rooftops, restaurants, studios and showrooms for socials, workshops and celebrations')}
        ${help('I have a venue', 'space')}</div>
    </div>
  </div>`;

  // --- Gear & prizes ---
  const gear = document.createElement('section');
  gear.id = 'gear'; gear.style.paddingTop = '0';
  gear.innerHTML = `<div class="sp-wrap" style="padding-top:0">
    <div class="duo">
      <div class="duo-card gear"><p class="sp-kick">any tech lying around?</p><h3>We’ll put it to work.</h3>
        <ul><li>Laptops for our leadership team</li><li>Cameras and lenses</li><li>Tripods, gimbals, mics and lighting</li><li>Other content and event equipment</li></ul>
        <p>Gently used is great. We’ll send a written acknowledgment for your records.</p>
        ${help('I have gear to give', 'gear')}</div>
      <div class="duo-card prize"><p class="sp-kick">have a grand prize in mind?</p><h3>Help us make our big events unforgettable.</h3>
        <p class="example">“Milk + Honey donated a $500 spa package as the grand prize at our birthday celebration.” ${ph('[OK to name?]')}</p>
        <ul><li>Gift cards</li><li>Spa and wellness services</li><li>Memberships and class packs</li><li>Experiences</li></ul>
        <p>We use grand prizes for our raffles and giveaways, and smaller prizes to thank our volunteers.</p>
        ${help('I have a prize to offer', 'prize')}</div>
    </div>
  </div>`;

  // --- Introduce us ---
  const connect = document.createElement('section');
  connect.className = 'connect'; connect.id = 'connect';
  connect.innerHTML = `<div class="sp-wrap connect-grid">
    <div><p class="sp-kick">know someone we should talk to?</p><h2 class="sp-h2">Introduce us.</h2>
      <p class="sp-lead">Some of the most valuable support we’ve ever received started with an introduction. If someone comes to mind, we’d love to meet them.</p>
      <div style="margin-top:1.5rem">${help('Make an introduction', 'intro')}</div></div>
    <ul>
      <li><span>01</span>Professionals who’ve spent years in their industry</li>
      <li><span>02</span>Women soaring in their careers, with perspective to share</li>
      <li><span>03</span>Nonprofits that have been where we are</li>
      <li><span>04</span>Companies that would make great partners</li>
    </ul>
  </div>`;

  // --- One offer form ---
  const opts = [['leadership', 'A leadership role'], ['project', 'A drop-in project'], ['mentor', 'Nonprofit mentorship'], ['training', 'Training our leaders'], ['space', 'A space'], ['gear', 'Gear'], ['prize', 'A prize'], ['intro', 'An introduction']];
  const offer = document.createElement('section');
  offer.className = 'offer'; offer.id = 'offer';
  offer.innerHTML = `<div class="sp-wrap"><div class="offer-card">
    <div><p class="sp-kick">let’s talk</p><h2 class="sp-h2">Tell us how you’d like to help.</h2>
      <p class="sp-lead">Share a little about what you have in mind, and someone from our team will reach out within a few days. ${ph('[Who responds + form wiring TBD]')}</p></div>
    <form>
      <div class="row"><label><span class="lbl">Name</span><input type="text" required></label><label><span class="lbl">Email</span><input type="email" required></label></div>
      <div><p class="lbl" style="margin-bottom:.5rem">I’d like to help with</p><div class="checks">${opts.map(([k, l]) => `<label><input type="checkbox" value="${k}">${l}</label>`).join('')}</div></div>
      <label><span class="lbl">Tell us more</span><textarea placeholder="What you’d like to offer, your background, or who you’d like to introduce us to"></textarea></label>
      <div><button type="submit" class="${BIG}">Send →</button></div>
      <p class="sent">Thank you! We’ll be in touch soon ♡</p>
    </form>
  </div></div>`;
  offer.querySelector('form').addEventListener('submit', e => { e.preventDefault(); e.target.querySelector('.sent').style.display = 'block'; });

  // In-page links: the saved page has a <base> pointing at the live site, so scroll manually
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^=\"#\"]"); if (!a) return;
    const t = document.querySelector(a.getAttribute("href")); if (!t) return;
    e.preventDefault(); t.scrollIntoView({ behavior: "smooth" });
  });

  // "I can help" buttons pre-check the matching box
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-interest]'); if (!b) return;
    const box = offer.querySelector(`input[value="${b.dataset.interest}"]`);
    if (box) { box.checked = true; const l = box.closest('label'); l.classList.remove('flash'); void l.offsetWidth; l.classList.add('flash'); }
  });

  // --- Final order ---
  const parent = hero.parentElement;
  const jump = document.querySelector('.jump');
  [hero, jump, stats, curtain, why, circle, budget, gifts, founder, stability, give, bridge, lead, projects, train, space, gear, connect, offer, closing].forEach(el => parent.appendChild(el));
  [...parent.children].filter(el => el.tagName !== 'SECTION' && !el.classList.contains('jump')).forEach(el => parent.appendChild(el));

  const banner = document.querySelector('.draft-banner');
  if (banner) banner.innerHTML = 'DRAFT PREVIEW: Support Us v1. <mark class="ph">Yellow</mark> = placeholder to confirm.';
})();
