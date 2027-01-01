(function () {
  const { $, $$, byId, chapters, collections, stores, figure, walls, euro, camp, still } = PF;

  /* Hero: a lamp that follows the pointer, and wanders by itself when there is none */
  const hero = $('.hero'); let tx = .44, ty = .44, x = tx, y = ty, free = true, seen = true, raf;
  const phone = () => matchMedia('(max-width: 700px), (max-aspect-ratio: 4/5)').matches;
  const home = () => phone() ? [.5, .33] : [.44, .44];
  [tx, ty] = [x, y] = home();
  const veil = $('.hero__veil'); let W, H; const fit = () => { W = hero.offsetWidth; H = hero.offsetHeight; }; fit(); addEventListener('resize', fit);
  const paint = t => {
    if (free && !still) { const h = home(); tx = h[0] + Math.sin(t / 2600) * .07; ty = h[1] + Math.cos(t / 3300) * .05; }
    x += (tx - x) * .07; y += (ty - y) * .07;
    veil.style.transform = `translate3d(${(x * W).toFixed(1)}px,${(y * H).toFixed(1)}px,0) scale(4)`;
    raf = seen && !still ? requestAnimationFrame(paint) : 0;
  };
  paint(0); const pic1 = $('.hero img'), lit = () => setTimeout(() => hero.classList.add('is-on'), 120); pic1.complete ? lit() : pic1.addEventListener('load', lit); setTimeout(lit, 2500);
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; free = false; const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; });
  hero.addEventListener('pointerleave', () => { free = true; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf && !still) raf = requestAnimationFrame(paint); }).observe(hero);

  /* Cloth wall */
  const cloths = ['echoes-winter-07', 'gentle-motion-06', 'timeless-forms-05', 'final-touches-07', 'flowing-lines-04', 'echoes-winter-06', 'gentle-motion-03', 'timeless-forms-10', 'flowing-lines-03', 'final-touches-01', 'gentle-motion-05', 'echoes-winter-02', 'echoes-winter-01', 'final-touches-05', 'timeless-forms-08', 'flowing-lines-02', 'gentle-motion-08', 'soft-layers-09', 'timeless-forms-06', 'echoes-winter-05', 'final-touches-09', 'flowing-lines-01', 'gentle-motion-04', 'soft-layers-01'].map(i => byId[i]);
  const niche = $('.cloths__niche'), discs = $('.cloths__discs');
  discs.innerHTML = cloths.map(p => `<button type="button" data-id="${p.id}" aria-pressed="false" aria-label="${p.name}, ${p.colour.toLowerCase()}"><img src="${p.cloth}" width="640" height="640" alt="" loading="lazy"></button>`).join('');
  let now;
  function show(p) {
    if (now === p.id) return; now = p.id;
    $$('button', discs).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id));
    const el = document.createElement('a'); el.className = 'cloths__one'; el.href = `product.html?id=${p.id}`; el.style.cssText = walls(p);
    el.innerHTML = `<span class="stage">${figure(p, { big: 1, eager: 1 })}</span><span class="cloths__cap"><strong class="t3">${p.name}</strong><span class="num">${euro(p.price)}</span></span>`;
    const old = $$('.cloths__one', niche); niche.append(el); const im = $('.fig__it', el), go = () => { el.classList.add('on'); setTimeout(() => old.forEach(o => o.remove()), still ? 0 : 480); };
    im.decode ? im.decode().then(go, go) : go();
  }
  show(cloths[0]);
  let wait; discs.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') { clearTimeout(wait); wait = setTimeout(() => show(byId[b.dataset.id]), 70); } });
  discs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(byId[b.dataset.id]); });
  discs.addEventListener('focusin', e => { if (e.target.matches('button:focus-visible')) show(byId[e.target.dataset.id]); });

  /* Ten doors */
  const doors = $('.doors');
  doors.innerHTML = chapters.map((c, i) => `<a class="door${i === 5 ? ' is-open' : ''}" href="shop.html?c=${c.id}" style="${walls(c)};--fx:${c.fx};--fy:${c.fy}"><img src="${c.room}" width="1700" height="1000" alt="" loading="lazy"><span class="door__name">${c.name}</span><span class="door__in"><strong class="t2">${c.name}</strong><span class="lead">${c.line}</span><span class="btn">Enter</span></span></a>`).join('');
  const openDoor = d => $$('.door', doors).forEach(x => x.classList.toggle('is-open', x === d));
  doors.addEventListener('pointerover', e => { const d = e.target.closest('.door'); if (d && e.pointerType === 'mouse') openDoor(d); });
  doors.addEventListener('focusin', e => { const d = e.target.closest('.door'); if (d && d.matches(':focus-visible')) openDoor(d); });
  doors.addEventListener('click', e => { const d = e.target.closest('.door'); if (d && !d.classList.contains('is-open')) { e.preventDefault(); openDoor(d); } });

  /* One evening: walk along the wall */
  const room = k => walls(PF.chapter(k));
  const pic = (n, alt, cls) => `<figure class="hang ${cls}"><img class="lamp" src="${camp(n)}"${PF.wh(n)} alt="${alt}"></figure>`;
  const stand = (id, line) => { const p = byId[id]; return `<a class="stand" href="product.html?id=${id}">${figure(p, { big: 1 })}<span class="stand__cap"><strong>${p.name}</strong><span class="num">${euro(p.price)}</span>${line ? `<small>${line}</small>` : ''}</span></a>`; };
  $('.evening .rail__track').innerHTML = `
    <div class="scene scene--open" style="${room('echoes-winter')}"><div class="scene__text"><h2 class="t1" id="ev">One evening, six looks</h2><p class="lead">The campaign on the walls, the clothes on the floor. Walk along and take what you like.</p></div>${pic('fw26-448', 'Floral check blouse and trousers against a teal wall of framed photographs', 'a')}${stand('echoes-winter-04')}</div>
    <div class="scene" style="${room('everyday-icons')}">${pic('fw26-980', 'Bordeaux sequin-sleeve set beside a painting and a globe lamp', 'b')}${stand('everyday-icons-01', 'Here in ivory')}</div>
    <div class="scene" style="${room('soft-luxury')}">${pic('fw26-291', 'Bordeaux bow blouse with pinstripe trousers in the bar', 'c')}${stand('tailored-harmony-01')}${pic('fw26-4009', 'Close view of the bordeaux bow blouse', 'd')}</div>
    <div class="scene" style="${room('gentle-motion')}">${stand('echoes-winter-05', 'Here in sand')}${pic('fw26-503', 'Mosaic print two-piece standing at the bar', 'a')}</div>
    <div class="scene" style="${room('timeless-forms')}">${pic('fw26-585', 'Green pleated dress against the teal wall', 'b')}${stand('echoes-winter-09', 'Here in wine')}</div>
    <div class="scene scene--end" style="${room('flowing-lines')}">${pic('fw26-1337', 'Brushstroke print dress beside a gilded mirror', 'c')}<div class="scene__text"><p class="t2">Last look before the lamps go out</p><a class="btn" href="collection.html?c=poetry">See the whole campaign</a></div></div>`;

  /* Three pendant lamps */
  const face = { poetry: ['fw26-4009', '50% 22%'], ylea: ['ss26-12', '60% 12%'], rebellion: ['fw25-3', '50% 14%'] };
  $('.pendants__row').innerHTML = Object.entries(collections).map(([k, c]) => `<a class="pendant" href="collection.html?c=${k}"><span class="pendant__cord" aria-hidden="true"></span><span class="pendant__globe"><img class="lamp" src="${camp(face[k][0])}"${PF.wh(face[k][0])} style="object-position:${face[k][1]}" alt="" loading="lazy"></span><strong class="t3">${c.name}</strong><span class="soft">${c.season}</span></a>`).join('');

  /* Film: its light spills onto the wall */
  const v = $('.film video'), cv = $('.film__spill'), g = cv.getContext('2d'), fb = $('[data-film]'); let vis = false;
  const po = new Image(); po.onload = () => { if (v.paused) g.drawImage(po, 0, 0, 36, 64); }; po.src = v.poster;
  let n = 0; const spill = () => { if (v.paused) return; if (++n % 4 === 0) g.drawImage(v, 0, 0, 36, 64); requestAnimationFrame(spill); };
  const label = () => { fb.textContent = v.paused ? 'Play the film' : 'Pause the film'; };
  v.addEventListener('play', () => { label(); spill(); }); v.addEventListener('pause', label);
  let held = still; fb.addEventListener('click', () => { held = !v.paused; v.paused ? v.play() : v.pause(); });
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !held) v.play().catch(() => {}); else v.pause(); }, { threshold: .3 }).observe(v);

  $('.doorstep__list').innerHTML = stores.map(s => `<li><a href="contact.html"><strong class="t2">${s.street}</strong><span>${s.name}, ${s.area.replace(/ \d.*/, '')}</span></a></li>`).join('');
  PF.light();
})();
