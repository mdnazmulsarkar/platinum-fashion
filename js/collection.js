(function () {
  const { $, byId, collections, camp, wh, figure, euro, light } = PF;
  const k = new URLSearchParams(location.search).get('c'), key = collections[k] ? k : 'poetry', c = collections[key];
  document.title = `${c.name} | Platinum Fashion`; document.body.style.setProperty('--wall', c.wall); document.body.style.setProperty('--lit', c.lit);
  const cover = { poetry: 'fw26-4009', ylea: 'ss26-6', rebellion: 'fw25-10' }[key];
  const room = n => PF.chapters.find(x => x.wide === n);
  const tag = id => id && byId[id] ? `<figcaption class="hang__tag"><a href="product.html?id=${id}">${byId[id].name}</a></figcaption>` : '';
  const hang = (n, alt, cls, id) => { const r = room(n), src = r ? r.room : camp(n), dim = r ? ' width="1700" height="1000"' : wh(n); return `<figure class="hang ${cls}"><img class="lamp" src="${src}"${dim} alt="${alt || ''}">${tag(id)}</figure>`; };
  const scenes = c.spreads.map((s, i) => {
    if (s.t === 'wide') return `<div class="scene">${hang(s.img, s.alt, 'w', s.shop)}</div>`;
    if (s.t === 'pair') return `<div class="scene">${hang(s.a, s.altA, i % 4 < 2 ? 'a' : 'c', s.shopA)}${hang(s.b, s.altB, i % 4 < 2 ? 'b' : 'a', s.shopB)}</div>`;
    const t = `<div class="scene__text"><h2 class="t2">${s.head}</h2><p class="lead">${s.text}</p></div>`, p = hang(s.img, s.alt, 'a solo', s.shop);
    return `<div class="scene">${s.side === 'left' ? p + t : t + p}</div>`;
  }).join('');
  const ids = [...new Set(c.spreads.flatMap(s => [s.shop, s.shopA, s.shopB]).filter(i => i && byId[i]))].slice(0, 5), others = Object.entries(collections).filter(([n]) => n !== key);
  $('#main').innerHTML = `<section class="rail show" aria-label="${c.name}, campaign"><div class="rail__view"><div class="rail__track">
      <div class="scene scene--first"><img class="show__cover" src="${camp(cover)}"${wh(cover)} alt=""><div class="show__open"><p class="lead">${c.season}</p><h1 class="t0">${c.name}</h1><p class="lead">${c.intro} ${c.text}</p></div></div>${scenes}</div></div></section>
    ${ids.length ? `<section class="party party--sale" aria-labelledby="wr"><div class="wrap"><h2 class="t1" id="wr">Worn in the campaign</h2></div><div class="party__row party__row--${ids.length}">${ids.map(i => byId[i]).map(x => `<a class="party__one" href="product.html?id=${x.id}">${figure(x, { big: 1, alt: '' })}<span class="party__cap"><strong>${x.name}</strong><span class="num">${euro(x.price)}</span></span></a>`).join('')}</div></section>` : ''}
    <nav class="show__next" aria-label="Other collections">${others.map(([n, o]) => `<a href="collection.html?c=${n}"><img src="${camp(n === 'rebellion' ? 'fw25-7' : n === 'ylea' ? 'ss26-16' : 'fw26-291')}"${wh(n === 'rebellion' ? 'fw25-7' : n === 'ylea' ? 'ss26-16' : 'fw26-291')} alt="" loading="lazy"><span><strong class="t2">${o.name}</strong>${o.season}</span></a>`).join('')}</nav>`;
  light();
})();
