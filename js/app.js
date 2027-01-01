/* After Dark: header, menu, search, bag, kept list, light and rails */
(function () {
  const PF = window.PF, { products, byId, chapters, collections, figure, walls } = PF;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const euro = n => '€' + n, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${d}</svg>`;
  const icon = {
    search: svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>'),
    bag: svg('<path d="M4.5 8.5h15v12h-15z"/><path d="M8.5 11.5V7a3.5 3.5 0 0 1 7 0v4.5"/>'),
    leaf: '<svg class="i-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4.5c.6 4 3 5 6.6 5.6 5 .8 8.4 3.4 9.9 9.4-9.5.6-16.5-5-16.5-15Z"/></svg>',
    close: svg('<path d="m5 5 14 14M19 5 5 19"/>')
  };
  const logo = () => `<a class="logo" href="index.html" aria-label="Platinum Fashion, home">${PF.mark}</a>`;

  /* Bag and kept list are shared with the first design */
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
  const state = { bag: read('pf-bag').filter(l => byId[l.id]), kept: read('pf-kept').filter(id => byId[id]) };

  const put = html => document.currentScript.insertAdjacentHTML('beforebegin', html);
  const pages = [['Shop', 'shop.html', 'shop', 'img/room/soft-luxury.webp'], ['Collections', 'collection.html?c=poetry', 'collection', 'img/room/bar.webp'], ['Our story', 'story.html', 'story', 'img/room/everyday-icons.webp'], ['News', 'news.html', 'news', 'img/room/timeless-forms.webp'], ['Stores', 'contact.html', 'contact', 'img/room/soft-layers.webp']];
  function header() {
    const page = document.body.dataset.page || '', cur = p => page === p ? ' aria-current="page"' : '';
    put(`<a class="skip" href="#main">Skip to content</a>
    <header class="head"><div class="head__bar">${logo()}
      <nav style="display:contents" aria-label="Main">${pages.slice(0, 3).map(p => `<a class="head__link" href="${p[1]}"${cur(p[2])}>${p[0]}</a>`).join('')}</nav>
      <button class="head__icon" type="button" data-open="search" aria-label="Search">${icon.search}</button>
      <button class="head__icon head__kept" type="button" data-open="kept" aria-label="Kept pieces">${icon.leaf}<span class="head__count num" data-count="kept"></span></button>
      <button class="head__icon" type="button" data-open="bag" aria-label="Bag">${icon.bag}<span class="head__count num" data-count="bag"></span></button>
      <button class="head__menu" type="button" data-open="menu">Menu</button>
    </div></header>`);
  }
  function footer() {
    const li = a => a.map(([t, h, x]) => `<li><a href="${h}"${x ? ' rel="noopener"' : ''}>${t}</a></li>`).join('');
    put(`<footer class="foot"><div class="foot__cols">
      <div><p class="t3">Letters from Ermou Street</p><form class="foot__form" data-demo="Thank you. This is a design preview, so nothing was sent."><label class="sr" for="nl">Email address</label><input id="nl" type="email" required placeholder="Email address" autocomplete="email"><button type="submit">Sign up</button></form></div>
      <div><h3>Shop</h3><ul>${li([['All pieces', 'shop.html'], ['The Art of Comfort', 'shop.html?c=art-comfort'], ['Gentle Motion', 'shop.html?c=gentle-motion'], ['Soft Layers', 'shop.html?c=soft-layers'], ['Final Touches', 'shop.html?c=final-touches']])}</ul></div>
      <div><h3>The house</h3><ul>${li([['Our story', 'story.html'], ['Collections', 'collection.html?c=poetry'], ['News', 'news.html'], ['Stores and contact', 'contact.html'], ['For retailers', 'contact.html#trade']])}</ul></div>
      <div><h3>Follow</h3><ul>${li([['Instagram', 'https://www.instagram.com/platinum_fashiongr/', 1], ['Facebook', 'https://www.facebook.com/platinumfashiongr/', 1], ['TikTok', 'https://www.tiktok.com/@platinum_fashiongr', 1], ['YouTube', 'https://www.youtube.com/channel/UCJrSWoGn_tuGYuaRqs10HyA', 1]])}</ul></div>
    </div>
    <div class="foot__end"><span>Ermou 74, Monastiraki, Athens 105 51</span><a class="num" href="tel:+302103219809">+30 210 3219809</a><span>Designed in Greece</span></div></footer>

    <dialog class="menu" id="menu" aria-label="Menu"><div class="menu__pics" aria-hidden="true"></div><div class="menu__in">
      <div class="menu__top">${logo()}<button class="close" type="button" data-close aria-label="Close">${icon.close}</button></div>
      <div class="menu__body"><ul class="menu__main">${pages.map(p => `<li><a href="${p[1]}" data-pic="${p[3]}">${p[0]}</a></li>`).join('')}</ul>
      <ul class="menu__rooms">${chapters.map(c => `<li><a href="shop.html?c=${c.id}" data-pic="${c.room}">${c.name}</a></li>`).join('')}<li><a href="#" data-open="kept">Kept pieces</a></li></ul></div></div></dialog>
    <dialog class="drawer" id="bag" aria-label="Bag and kept pieces"><div class="drawer__top" role="tablist"><button class="drawer__tab" role="tab" data-tab="bag">Bag</button><button class="drawer__tab" role="tab" data-tab="kept">Kept</button><button class="close" type="button" data-close aria-label="Close">${icon.close}</button></div><div class="drawer__body"></div><div class="drawer__foot"></div></dialog>
    <dialog class="search" id="search" aria-label="Search"><div class="search__in">
      <div class="search__field"><label class="sr" for="q">Search</label><input id="q" type="search" placeholder="Coats, prints, colours" autocomplete="off"><button class="close" type="button" data-close aria-label="Close">${icon.close}</button></div>
      <div class="search__hint">${['Leopard', 'Bordeaux', 'Coats', 'Pleated', 'Scarves', 'Blue'].map(w => `<button class="chip" type="button" data-term="${w}">${w}</button>`).join('')}</div>
      <div class="search__grid" aria-live="polite"></div></div></dialog>
    <div class="toast" role="status"></div>`);
  }

  function card(p) {
    return `<article class="card" style="${walls(p)}" data-id="${p.id}"><div class="stage">${figure(p)}
      <span class="card__cloth"><img src="${p.cloth}" width="640" height="640" alt="" loading="lazy"></span>
      <div class="card__quick">${p.sizes.map(s => `<button type="button" data-add="${p.id}" data-size="${s}" aria-label="Add ${p.name}, ${s}, to bag">${s}</button>`).join('')}</div></div>
      <button class="card__keep" type="button" data-keep="${p.id}" aria-pressed="${state.kept.includes(p.id)}" aria-label="Keep ${p.name}">${icon.leaf}</button>
      <div class="card__info"><h3 class="card__name"><a href="product.html?id=${p.id}">${p.name}</a></h3><span class="num">${euro(p.price)}</span></div></article>`;
  }

  let tab = 'bag';
  function counts() {
    const n = { bag: state.bag.reduce((a, l) => a + l.qty, 0), kept: state.kept.length };
    $$('[data-count]').forEach(e => { e.textContent = n[e.dataset.count] || ''; });
    $$('[data-keep]').forEach(b => b.setAttribute('aria-pressed', state.kept.includes(b.dataset.keep)));
  }
  function save() { write('pf-bag', state.bag); write('pf-kept', state.kept); counts(); if ($('#bag')?.open) drawer(); }
  function add(id, size) { const l = state.bag.find(x => x.id === id && x.size === size); l ? l.qty++ : state.bag.unshift({ id, size, qty: 1 }); save(); }
  function keep(id) { const i = state.kept.indexOf(id); i < 0 ? state.kept.unshift(id) : state.kept.splice(i, 1); save(); toast(i < 0 ? 'Kept for later' : 'Removed from kept'); }
  function drawer() {
    const d = $('#bag'), body = $('.drawer__body', d), foot = $('.drawer__foot', d);
    $$('.drawer__tab', d).forEach(t => t.setAttribute('aria-selected', t.dataset.tab === tab));
    const pic = p => `<a href="product.html?id=${p.id}" aria-hidden="true" tabindex="-1" style="${walls(p)}"><span class="stage">${figure(p, { alt: '', eager: 1 })}</span></a>`;
    if (tab === 'bag') {
      body.innerHTML = state.bag.length ? state.bag.map((l, i) => { const p = byId[l.id]; return `<div class="row">${pic(p)}<div><h4><a href="product.html?id=${p.id}">${p.name}</a></h4><p class="small soft">${l.size}, style ${p.style}</p><div class="qty num"><button type="button" data-qty="-1" data-i="${i}" aria-label="One fewer">−</button><span>${l.qty}</span><button type="button" data-qty="1" data-i="${i}" aria-label="One more">+</button></div></div><div class="num">${euro(p.price * l.qty)}</div></div>`; }).join('')
        : `<div class="blank"><p class="t3">Your bag is empty</p><p class="soft">The coats are a good place to start.</p><a class="btn" href="shop.html?c=art-comfort">See the coats</a></div>`;
      foot.hidden = !state.bag.length;
      foot.innerHTML = `<div class="drawer__sum"><span>Total</span><span class="num">${euro(state.bag.reduce((a, l) => a + byId[l.id].price * l.qty, 0))}</span></div><button class="btn btn--wide" type="button" data-checkout>Checkout</button>`;
    } else {
      body.innerHTML = state.kept.length ? state.kept.map(id => { const p = byId[id]; return `<div class="row">${pic(p)}<div><h4><a href="product.html?id=${id}">${p.name}</a></h4><p class="small soft">Style ${p.style}</p><button class="textbtn" type="button" data-keep="${id}">Remove</button></div><div class="num">${euro(p.price)}</div></div>`; }).join('')
        : `<div class="blank"><p class="t3">Nothing kept yet</p><p class="soft">Tap the leaf on any piece and it will wait for you here.</p><a class="btn" href="shop.html">Browse all pieces</a></div>`;
      foot.hidden = true;
    }
  }
  let tt; function toast(m) { const t = $('.toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); }
  function open(name) {
    const was = $('dialog:modal'); if (was) was.close();
    if (name === 'bag' || name === 'kept') { tab = name; drawer(); name = 'bag'; }
    const d = $('#' + name); d.showModal(); document.body.classList.add('is-locked');
    if (name === 'search') { $('#q').value = ''; results(''); $('#q').focus(); }
    if (name === 'menu') pic($('.menu__main [aria-current]')?.dataset.pic || pages[0][3]);
  }
  function pic(src) {
    const box = $('.menu__pics'); let im = $$('img', box).find(i => i.getAttribute('src') === src);
    if (!im) { im = new Image(); im.alt = ''; im.src = src; box.append(im); im.offsetWidth; }
    $$('img', box).forEach(i => i.classList.toggle('on', i === im));
  }

  const SYN = { bordeaux: 'red', wine: 'red', teal: 'green', cream: 'neutral', camel: 'neutral', coat: 'coats', scarf: 'scarves', orange: 'brown', violet: 'purple' };
  function results(q) {
    q = q.trim().toLowerCase(); const words = q.split(/\s+/).filter(Boolean);
    const hit = products.filter(p => { const t = `${p.name} ${p.type} ${p.colour} ${p.style} ${p.note} ${PF.chapter(p.chapter).name}`.toLowerCase(); return words.every(w => t.includes(w) || (SYN[w] && t.includes(SYN[w]))); });
    const list = q ? hit.slice(0, 12) : ['everyday-icons-04', 'gentle-motion-06', 'art-comfort-03', 'echoes-winter-07', 'flowing-lines-04', 'timeless-forms-10'].map(i => byId[i]);
    $('.search__grid').innerHTML = list.length ? list.map(card).join('') : `<p class="lead" style="grid-column:1/-1">Nothing matches “${q.replace(/[<>&]/g, '')}”. Try a colour, a print or a style number.</p>`;
  }

  /* Pictures come on like lamps as they enter */
  let io;
  function light(root = document) {
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.lamp:not(.on)', root).forEach(e => io.observe(e));
  }

  /* Rail: a wall you walk along. Scrolling down moves it sideways on a desktop; on touch it is swiped */
  function rail(sec) {
    const view = $('.rail__view', sec), track = $('.rail__track', sec), mq = matchMedia('(min-width: 1001px) and (hover: hover)');
    let on = false, dist = 0;
    const size = () => {
      on = mq.matches && !still; sec.classList.toggle('is-pinned', on);
      if (!on) { sec.style.height = ''; track.style.transform = ''; return; }
      dist = Math.max(0, track.scrollWidth - innerWidth); sec.style.height = dist + innerHeight + 'px'; move();
    };
    const move = () => { if (!on) return; const t = Math.min(dist, Math.max(0, -sec.getBoundingClientRect().top)); track.style.transform = `translate3d(${-t}px,0,0)`; sec.style.setProperty('--t', dist ? t / dist : 0); };
    addEventListener('scroll', move, { passive: true }); addEventListener('resize', size); addEventListener('load', size); mq.addEventListener('change', size);
    view.addEventListener('scroll', () => { if (on && view.scrollLeft) view.scrollLeft = 0; });
    // keyboard: bring the focused piece onto the visible part of the wall
    // (a moment later, because the browser does its own scrolling straight after focus)
    sec.addEventListener('focusin', e => {
      if (!on || !e.target.matches(':focus-visible')) return;
      setTimeout(() => {
        view.scrollLeft = 0; const r = e.target.getBoundingClientRect(), x = r.left - track.getBoundingClientRect().left;
        if (r.left < 40 || r.right > innerWidth - 40) scrollTo({ top: sec.getBoundingClientRect().top + scrollY + Math.min(dist, Math.max(0, x - innerWidth / 3)), behavior: 'instant' });
        move();
      });
    });
    size(); return size;
  }

  document.addEventListener('DOMContentLoaded', () => {
    counts(); light(); $$('.rail').forEach(rail);
    const head = $('.head'); let last = scrollY;
    const onScroll = () => { const y = scrollY; head.classList.toggle('is-down', y > innerHeight * .55 || (y > 20 && !document.body.dataset.hero)); if (Math.abs(y - last) > 6) { head.classList.toggle('is-away', y > last && y > 260); last = y; } };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    head.addEventListener('focusin', () => head.classList.remove('is-away'));

    $$('dialog').forEach(d => { d.addEventListener('close', () => { if (!$('dialog:modal')) document.body.classList.remove('is-locked'); }); d.addEventListener('click', e => { if (e.target === d) d.close(); }); });
    ['mouseover', 'focusin'].forEach(ev => $('#menu').addEventListener(ev, e => { const a = e.target.closest('[data-pic]'); if (a) pic(a.dataset.pic); }));
    $('#q').addEventListener('input', e => results(e.target.value));

    document.addEventListener('click', e => {
      const t = s => e.target.closest(s); let b;
      if ((b = t('[data-open]'))) { e.preventDefault(); open(b.dataset.open); }
      else if ((b = t('[data-close]'))) b.closest('dialog').close();
      else if ((b = t('[data-tab]'))) { tab = b.dataset.tab; drawer(); }
      else if ((b = t('[data-term]'))) { $('#q').value = b.dataset.term; results(b.dataset.term); }
      else if ((b = t('[data-keep]'))) { e.preventDefault(); keep(b.dataset.keep); }
      else if ((b = t('[data-add]'))) { e.preventDefault(); add(b.dataset.add, b.dataset.size); open('bag'); }
      else if ((b = t('[data-qty]'))) { const l = state.bag[b.dataset.i]; l.qty += +b.dataset.qty; if (l.qty < 1) state.bag.splice(b.dataset.i, 1); save(); }
      else if ((b = t('[data-checkout]'))) { b.outerHTML = '<p>Online checkout is not open yet. To order these pieces now, call <a class="link num" href="tel:+302103219809">+30 210 3219809</a>, Monday to Friday, 9:30 to 17:30.</p>'; }
    });
    document.addEventListener('submit', e => { const f = e.target.closest('[data-demo]'); if (f) { e.preventDefault(); f.reset(); toast(f.dataset.demo); } });
  });

  Object.assign(PF, { $, $$, euro, icon, card, add, keep, open, toast, light, rail, header, footer, state, still, pages });
})();
