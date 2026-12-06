// Draft edits for the Local Partnerships page (preview only). Applies new copy and layout on a saved copy of the live page.
(function () {
  const S = [...document.querySelectorAll('section')];
  const IMG = n => new URL('img/' + n, document.URL).href;
  const [hero, note] = S;
  const product = S.find(s => /show up at a walk with your product/i.test(s.textContent));
  const network = S.find(s => /Here to grow your network/i.test(s.textContent));
  const inquiry = document.getElementById('inquiry');

  // 1. The Austin Local Guide moves to its own page: remove every guide section (from #guide to the end of main)
  const guide = document.getElementById('guide');
  if (guide) { let n = guide; while (n) { const next = n.nextElementSibling; if (n.tagName === 'SECTION') n.remove(); n = next; } }
  const guideBtn = hero.querySelector('a[href="#guide"]');
  if (guideBtn) guideBtn.remove();

  // 2. A quick note from us: short, personal, signed
  note.classList.add('qn-section');
  note.innerHTML = `<div class="qn-wrap">
    <div class="qn"><span class="tape tl"></span><span class="tape tr"></span>
      <p class="eyebrow text-berry">A quick note from us</p>
      <p class="qn-text">We hear from <strong>dozens of local businesses each month</strong>, and we love it! Supporting the local Austin community is a part of who we are. Since we’re a small, mostly volunteer team, we can’t say yes to every individual request. Instead, we’ve put real thought into <strong>a few clear ways your business can get involved.</strong></p>
      <p class="qn-sig">xoxo,<br>the No Girl Walks Alone team ♡</p>
    </div>
  </div>`;

  // 3. Have a product? Three clear options
  const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  product.innerHTML = `<div class="pr-wrap">
    <div class="pr-head">
      <div class="pr-copy">
        <p class="eyebrow text-pink">Have a product to share?</p>
        <h2 class="text-5xl leading-[0.98] md:text-6xl">Your hard work, in our community’s hands.</h2>
        <p class="pr-lead">If your small business is product-based, here are three ways to share it with the women who walk with us every week.</p>
      </div>
      <div class="pr-img"><img src="${IMG('product-slickbabe.jpg')}" alt="A local beauty brand's products displayed on a table at a community event"></div>
    </div>
    <ol class="pr-opts">
      <li>
        <span class="pr-num">1</span>
        <p class="pr-kicker">Our favorite way to start</p>
        <h3 class="font-heading">Gift our volunteer team</h3>
        <p>Consider donating your product to our walk leaders and volunteers. They’re with our community every single week, so if they love it, word spreads the best way possible: organically, by word of mouth.</p>
        <a class="pr-link" href="#inquiry">Offer a gift ${arrow}</a>
      </li>
      <li>
        <span class="pr-num">2</span>
        <p class="pr-kicker">Events</p>
        <h3 class="font-heading">Stay in the loop for events</h3>
        <p>We often hand out goodie bags to every attendee at our community events, and there may be opportunities for your product to be part of them.</p>
        <a class="pr-link" href="#inquiry">Get notified about events ${arrow}</a>
      </li>
      <li class="pr-brand">
        <span class="pr-num">3</span>
        <p class="pr-kicker">Activations at our walks</p>
        <h3 class="font-heading">Brand partnerships</h3>
        <p>Want to sample, table or host an activation at a walk? Those are handled through our brand partnerships program.</p>
        <a class="pr-link" href="/brand-partnerships">Explore Brand Partnerships ${arrow}</a>
      </li>
    </ol>
  </div>`;

  // 4. Here to grow your network: add an image of people walking and talking
  network.innerHTML = `<div class="nw">
    <div class="nw-copy">
      <p class="eyebrow text-berry">Here to grow your network?</p>
      <h2 class="nw-h font-heading">Photographer, realtor, coach or small business owner? <span>Come walk with us!</span></h2>
      <p>No Girl Walks Alone exists because <strong>real friendships happen naturally</strong>, one conversation at a time. It’s one of the best ways in Austin to meet people, and we know some of those connections might turn into clients, collaborators or referrals. We love that for you!</p>
      <p>The best way to share what you do is the same way everyone else connects: <strong>show up, walk and get to know people.</strong> The conversations will happen on their own.</p>
      <div class="nw-rule"><span class="nw-rule-ico" aria-hidden="true">✦</span><p><strong>One ask:</strong> to keep our regular weekly walks a welcoming space for everyone, please don’t hand out flyers, business cards, promotional materials or event invitations. Thank you for helping us keep the walks about connection.</p></div>
    </div>
    <div class="nw-photo">
      <img src="${IMG('network-walk2.jpg')}" alt="Women walking and chatting on the pedestrian bridge">
      <span class="nw-chip">Just walk, talk &amp; connect ♡</span>
    </div>
  </div>`;

  // 4b. New hero background
  const heroImg = hero.querySelector('img');
  if (heroImg) { heroImg.removeAttribute('srcset'); heroImg.src = IMG('hero-skyline.jpg'); heroImg.style.objectPosition = '50% 55%'; }

  // 4c. Partner photo row under the logo marquee (4 real photos + open slots for more)
  const logos = S.find(s => /Local businesses we.ve partnered with/i.test(s.textContent));
  const photos = ['pc-1.jpg', 'pc-8.jpg', 'pc-2.jpg', 'pc-5.jpg', 'pc-4.jpg', 'pc-6.jpg', 'pc-3.jpg', 'pc-15.jpg', 'pc-10.jpg', 'pc-7.jpg', 'pc-12.jpg', 'pc-11.jpg', 'pc-9.jpg', 'pc-14.jpg', 'pc-13.jpg'];
  const tiles = photos.map(p => `<li class="pc-tile"><img src="${IMG(p)}" alt="Local partner at a No Girl Walks Alone event"></li>`).join('');
  logos.insertAdjacentHTML('beforeend', `<div class="pc-row" aria-label="Photos of local partners at our events"><ul class="pc-track">${tiles}${tiles}</ul></div>`);
  logos.classList.add('logos-tight');
  const lbl = logos.querySelector("p.eyebrow"); if (lbl) lbl.textContent = "Local small businesses & organizations we’ve partnered with";
  // Remove the scrolling text marquee; the photo row carries this section now
  const nameMarquee = logos.querySelector('div.overflow-hidden:not(.pc-row)');
  if (nameMarquee) nameMarquee.remove();

  // 5. Inquiry form: add the product gift option
  const rows = [...inquiry.querySelectorAll('label[for^="interest-"]')].map(l => l.parentElement);
  const last = rows[rows.length - 1];
  if (last) {
    const c = last.cloneNode(true);
    const id = 'interest-' + rows.length;
    const lab = c.querySelector('label'); lab.textContent = 'Gifting product to the volunteer team'; lab.setAttribute('for', id);
    const inp = c.querySelector('input'); if (inp) { inp.id = id; inp.value = 'volunteer-gift'; }
    const r = c.querySelector('[role=radio]'); if (r) r.id = 'gift-radio';
    const ev = rows.find(x => /Event Partner/.test(x.textContent));
    (ev || last).insertAdjacentElement('afterend', c);
  }

  // Banner
  const b = document.createElement('div');
  b.className = 'draft-banner';
  b.textContent = 'DRAFT PREVIEW: Local Partnerships page edits';
  document.body.appendChild(b);
})();

// v-latest: Trade eyebrow + stay-in-the-loop opt-in on the form
(function () {
  const tradeTag = [...document.querySelectorAll('#ways p.eyebrow')].find(p => p.textContent.trim().toLowerCase() === 'trade');
  if (tradeTag) tradeTag.textContent = 'Trade services';
  const form = document.querySelector('#inquiry form');
  const submit = form && [...form.querySelectorAll('button')].find(b => /submit/i.test(b.textContent));
  if (submit) submit.insertAdjacentHTML('beforebegin', `<label class="loop-opt">
    <input type="checkbox" name="stayInLoop" value="yes" checked>
    <span><strong>Keep me in the loop</strong> about all opportunities to work with No Girl Walks Alone, beyond what I’m submitting today (events, gifting, features and more).</span>
  </label>`);
})();

// Local Guide Feature card: add a visual on the right showing what partners get
(function () {
  const li = document.querySelector('#ways ol > li');
  if (!li) return;
  const IMG = n => new URL('img/' + n, document.URL).href;
  const copy = document.createElement('div');
  copy.className = 'lgf-copy';
  while (li.firstChild) copy.appendChild(li.firstChild);
  li.appendChild(copy);
  li.classList.add('lgf');
  li.insertAdjacentHTML('beforeend', `<div class="lgf-art" aria-hidden="true">
    <div class="lgf-c c-guide">
      <p class="lgf-k">Austin Local Guide</p>
      <div class="lgf-thumb"><img src="${IMG('pc-12.jpg')}" alt=""></div>
      <p class="lgf-t">📍 Your business</p>
      <p class="lgf-s">Best spot for lattes</p>
      <div class="lgf-must"><span class="lgf-must-k">Must-try</span><span class="lgf-must-t">Birthday cake latte 🎂</span></div>
      <span class="lgf-badge">Featured</span>
    </div>
    <div class="lgf-c c-news">
      <p class="lgf-k">✉ Monthly newsletter</p>
      <p class="lgf-t">This month we’re loving…</p>
      <span class="lgf-line"></span><span class="lgf-line short"></span>
      <p class="lgf-s pink">♡ Your business</p>
    </div>
    <div class="lgf-c c-ig">
      <div class="ig-top"><span class="ig-av">♡</span><span class="ig-user">nogirlwalksalone<small>Austin, Texas</small></span><span class="ig-dots">•••</span></div>
      <div class="ig-img"><img src="${IMG('lg-ig.jpg')}" alt=""></div>
      <div class="ig-icons">
        <svg viewBox="0 0 24 24" class="ig-heart"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zm0 0v8.5l-3.2-2.4"/></svg>
        <svg viewBox="0 0 24 24"><path d="M22 3 9.2 10.1M22 3l-7 18-3.8-8.8L2 8.9z"/></svg>
        <svg viewBox="0 0 24 24" class="ig-save"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>
      </div>
      <p class="ig-cap"><strong>nogirlwalksalone</strong> This week’s walk presented by <span>@yourbusiness</span> ♡</p>
    </div>
  </div>`);
})();

// Form section: photo under the heading on the left
(function () {
  const IMG = n => new URL('img/' + n, document.URL).href;
  const inq = document.getElementById('inquiry');
  const left = inq && inq.querySelector('.grid > div');
  if (left) left.insertAdjacentHTML('beforeend', `<div class="form-photo"><img src="${IMG('form-friends.jpg')}" alt="Two women smiling together at a No Girl Walks Alone community event"><span class="form-chip">We can’t wait to hear from you ♡</span></div>`);
})();
