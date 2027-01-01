(function () {
  const { $, $$, products, byId, camp, euro, icon, stores, figure, walls, still } = PF;
  const p = byId[new URLSearchParams(location.search).get('id')] || byId['tailored-harmony-01'];
  const ch = PF.chapter(p.chapter), mates = products.filter(x => x.chapter === p.chapter), i = mates.indexOf(p), prev = mates[(i - 1 + mates.length) % mates.length], next = mates[(i + 1) % mates.length];
  document.title = `${p.name} | Platinum Fashion`;
  document.body.style.setProperty('--wall', p.wall); document.body.style.setProperty('--lit', p.lit);

  const want = { Tops: ['Trousers', 'Coats & jackets', 'Scarves'], Dresses: ['Coats & jackets', 'Scarves', 'Knitwear'], Knitwear: ['Skirts', 'Coats & jackets', 'Scarves'], 'Coats & jackets': ['Dresses', 'Knitwear', 'Skirts'], Trousers: ['Tops', 'Knitwear', 'Coats & jackets'], Skirts: ['Knitwear', 'Coats & jackets', 'Tops'], Sets: ['Coats & jackets', 'Scarves', 'Knitwear'], Scarves: ['Coats & jackets', 'Dresses', 'Knitwear'] }[p.type];
  const used = new Set([p.id]), seed = products.indexOf(p);
  const withIt = want.map((t, k) => { const l = products.filter(x => x.type === t && !used.has(x.id) && !x.closeUp && x.colour !== p.colour); const c = l[(seed * 7 + k * 5) % l.length]; used.add(c.id); return c; });
  const row = p.closeUp ? withIt : [withIt[0], p, withIt[1], withIt[2]];
  const views = [{ n: 'Full look', t: `<img class="is-full" src="${p.cutS}" alt="">`, h: `<div class="stage">${figure(p, { big: 1, eager: 1 })}</div>` }];
  if (!p.closeUp) views.push({ n: 'Closer', t: `<img class="is-near" src="${p.cutS}" alt="">`, h: `<div class="stage pdp__close" style="--floor:0%">${figure(p, { big: 1, eager: 1, alt: `Closer view of ${p.name}` })}</div>` });
  p.campaign.forEach(c => views.push({ n: 'Campaign photograph', t: `<img class="is-pic" src="${camp(c.img, 1)}" alt="">`, h: `<img src="${camp(c.img)}"${PF.wh(c.img)} alt="${p.name}, campaign photograph" loading="lazy"><figcaption>${c.cap}</figcaption>` }));

  $('#main').innerHTML = `<section class="pdp">
    <div class="pdp__wall">${views.map((v, k) => `<figure class="pdp__view${k ? '' : ' on'}">${v.h}</figure>`).join('')}
      <div class="loupe" aria-hidden="true"><img src="${p.cut}" alt=""></div>
      ${views.length > 1 ? `<div class="pdp__thumbs" role="group" aria-label="Views">${views.map((v, k) => `<button type="button" data-view="${k}" aria-pressed="${!k}" aria-label="${v.n}${v.n[0] === 'Ca' && k > 2 ? ' ' + (k - 1) : ''}">${v.t}</button>`).join('')}</div>` : ''}</div>
    <div class="pdp__info">
      <nav class="small pdp__crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a><span aria-hidden="true">/</span><a href="shop.html?c=${ch.id}">${ch.name}</a></nav>
      <h1 class="t2">${p.name}</h1>
      <div class="pdp__about"><div><p class="t3 num">${euro(p.price)}</p><p class="lead">${p.note}</p></div><img class="pdp__disc" src="${p.cloth}" width="640" height="640" alt="The cloth, close up"></div>
      <form class="pdp__form" novalidate><fieldset><legend>Size</legend><div class="sizes">${p.sizes.map(s => `<label><input type="radio" name="size" value="${s}"${p.sizes.length === 1 ? ' checked' : ''}><span>${s}</span></label>`).join('')}</div><p class="sizes__msg" role="alert"></p></fieldset>
        <div class="pdp__buy"><button class="btn" type="submit">Add to bag</button><button class="pdp__keep" type="button" data-keep="${p.id}" aria-pressed="false" aria-label="Keep ${p.name}">${icon.leaf}</button></div></form>
      <div class="pdp__more"><details open><summary>Details</summary><p>Style ${p.style}. Part of ${ch.name}, Fall/Winter 2026–27. Shown here in ${p.colour === 'Neutral' ? 'a neutral tone' : p.colour.toLowerCase()}.</p></details>
      <details><summary>Try it on in store</summary><ul>${stores.map(s => `<li>${s.street}, ${s.area.replace(/ \d.*/, '')} <a class="num" href="tel:${s.tel.replace(/ /g, '')}">${s.tel}</a></li>`).join('')}</ul></details>
      <details><summary>Ask about fit or fabric</summary><p>Call <a class="num" href="tel:+302103219809">+30 210 3219809</a> Monday to Friday, 9:30 to 17:30, or message Anna on <a href="https://wa.me/306944471700" rel="noopener">WhatsApp</a>.</p></details></div>
    </div></section>
  <section class="party" aria-labelledby="wi"><div class="wrap"><h2 class="t1" id="wi">In good company</h2><p class="lead">Pieces from other rooms that stand well beside it.</p></div>
    <div class="party__row">${row.map(x => `<a class="party__one" href="product.html?id=${x.id}"${x === p ? ' aria-current="true"' : ''}>${figure(x, { big: 1, alt: '' })}<span class="party__cap"><strong>${x.name}</strong><span class="num">${x === p ? 'This piece' : euro(x.price)}</span></span></a>`).join('')}</div></section>
  <nav class="turn" aria-label="More from ${ch.name}">${[[prev, 'Previous'], [next, 'Next']].map(([x, l]) => `<a href="product.html?id=${x.id}"><span class="stage">${figure(x, { big: 1, alt: '' })}</span><span class="turn__cap"><small>${l} in ${ch.name}</small><strong class="t3">${x.name}</strong></span></a>`).join('')}</nav>
  <div class="buybar"><img src="${p.cloth}" width="640" height="640" alt=""><strong>${p.name}</strong><span class="num">${euro(p.price)}</span><button class="btn" type="button" data-buy>Add to bag</button></div>`;

  /* Views */
  const wall = $('.pdp__wall'), loupe = $('.loupe'), li = $('img', loupe);
  wall.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (!b) return; const k = +b.dataset.view; $$('.pdp__view').forEach((v, j) => v.classList.toggle('on', j === k)); $$('[data-view]').forEach((x, j) => x.setAttribute('aria-pressed', j === k)); loupe.classList.remove('on'); });

  /* Loupe: a round lamp that enlarges the cloth under the pointer */
  const Z = 2.3;
  wall.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; const f = $('.pdp__view.on .fig__it', wall); if (!f || e.target.closest('.pdp__thumbs')) return loupe.classList.remove('on');
    const r = f.getBoundingClientRect(), w = wall.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, z = $('.pdp__close', $('.pdp__view.on')) ? 1.5 : Z;
    const inside = x > -20 && y > -20 && x < r.width + 20 && y < r.height + 20; loupe.classList.toggle('on', inside); if (!inside) return;
    loupe.style.transform = `translate(${e.clientX - w.left}px,${e.clientY - w.top}px)`; li.style.width = r.width * z + 'px'; li.style.transform = `translate(${125 - x * z}px,${125 - y * z}px)`;
  });
  wall.addEventListener('pointerleave', () => loupe.classList.remove('on'));

  const form = $('.pdp__form'), buy = () => { const s = new FormData(form).get('size'); if (!s) { $('.sizes__msg').textContent = 'Choose a size first.'; form.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); $('.sizes input').focus({ preventScroll: true }); return; } PF.add(p.id, s); PF.open('bag'); };
  form.addEventListener('submit', e => { e.preventDefault(); buy(); }); $('[data-buy]').addEventListener('click', buy);
  $('.sizes').addEventListener('change', () => { $('.sizes__msg').textContent = ''; });
  let past = false, foot = false; const bar = $('.buybar'), set = () => bar.classList.toggle('on', past && !foot);
  new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; set(); }).observe($('.pdp__buy'));
  new IntersectionObserver(([e]) => { foot = e.isIntersecting; set(); }).observe($('.foot'));
  const r = $('.party__row'), me = $('[aria-current]', r); if (me) r.scrollLeft = me.offsetLeft - (innerWidth - me.offsetWidth) / 2;
})();
