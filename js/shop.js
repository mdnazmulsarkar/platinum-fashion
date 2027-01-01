(function () {
  const { $, $$, products, chapters, chapter, card } = PF;
  const q = new URLSearchParams(location.search), f = { c: q.get('c') || '', type: q.get('type') || '', colour: q.get('colour') || '', sort: q.get('sort') || 'edit' };
  if (!chapter(f.c)) f.c = '';
  const uniq = k => [...new Set(products.map(p => p[k]))];
  const sample = { Red: 'everyday-icons-04', Grey: 'tailored-harmony-05', Blue: 'soft-layers-05', Brown: 'flowing-lines-01', Green: 'flowing-lines-04', Black: 'timeless-forms-05', Neutral: 'flowing-lines-05', Purple: 'art-comfort-07', Pink: 'soft-layers-09' };
  const house = { wall: '#0B3A36', lit: '#1F7C70' }, dlg = $('#filters'), small = matchMedia('(max-width: 1000px)');
  const opt = (k, v, t) => `<button class="opt" type="button" data-k="${k}" data-v="${v}" aria-pressed="false">${t}</button>`;
  $('.filters__in').innerHTML = `<div class="filters__top"><p class="t3">Rooms and filters</p><button class="close" type="button" data-close aria-label="Close">${PF.icon.close}</button></div>
    <div role="group" aria-labelledby="f1"><h2 id="f1">Room</h2>${opt('c', '', 'The whole house')}${chapters.map(c => opt('c', c.id, c.name)).join('')}</div>
    <div role="group" aria-labelledby="f2"><h2 id="f2">Piece</h2>${opt('type', '', 'Everything')}${['Coats & jackets', 'Dresses', 'Sets', 'Knitwear', 'Tops', 'Trousers', 'Skirts', 'Scarves'].map(t => opt('type', t.replace('&', '&amp;'), t.replace('&', '&amp;'))).join('')}</div>
    <div role="group" aria-labelledby="f3"><h2 id="f3">Cloth colour</h2><div class="filters__cols">${uniq('colour').map(c => { const p = products.find(x => x.id === sample[c]) || products.find(x => x.colour === c); return `<button class="swatch" type="button" data-k="colour" data-v="${c}" aria-pressed="false" aria-label="${c}" title="${c}"><img src="${p.cloth}" width="640" height="640" alt=""></button>`; }).join('')}</div></div>
    <button class="btn btn--wide filters__end" type="button" data-close></button>`;

  function draw(jump) {
    const ch = chapter(f.c), room = ch || house;
    document.body.style.setProperty('--wall', room.wall); document.body.style.setProperty('--lit', room.lit);
    const head = $('.shop-head'), name = ch ? ch.name : 'The whole house';
    if (head.dataset.c !== (f.c || 'all')) { head.dataset.c = f.c || 'all';
      head.innerHTML = `<div class="shop-head__pic"><img src="${ch ? ch.room : 'img/room/bar.webp'}" width="2600" height="1557" style="object-position:${ch ? `${ch.fx * 100}% ${ch.fy * 100}%` : '60% 30%'}" alt="" fetchpriority="high"></div><div class="shop-head__text wrap"><h1 class="t1">${name}</h1><p class="lead">${ch ? ch.line : 'Every piece of Fall/Winter 2026–27, room by room.'}</p></div>`; }
    document.title = `${ch ? ch.name : 'Shop'} | Platinum Fashion`;
    let list = products.filter(p => (!f.c || p.chapter === f.c) && (!f.type || p.type === f.type) && (!f.colour || p.colour === f.colour));
    const plain = !f.type && !f.colour && f.sort === 'edit';
    if (f.sort === 'low') list = [...list].sort((a, b) => a.price - b.price); if (f.sort === 'high') list = [...list].sort((a, b) => b.price - a.price); if (f.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    let last = '';
    $('.grid').innerHTML = list.length ? list.map(p => { let pre = ''; if (!f.c && plain && p.chapter !== last) { const c = chapter(p.chapter); last = c.id; pre = `<a class="grid__room" href="shop.html?c=${c.id}"><img src="${c.room}" width="1700" height="1000" style="object-position:${c.fx * 100}% ${c.fy * 100}%" alt="" loading="lazy"><span><strong class="t2">${c.name}</strong><em style="font-style:normal">${c.line}</em></span></a>`; } return pre + card(p); }).join('')
      : `<div class="grid__none"><p class="t2">This room is empty</p><p class="lead">Nothing here matches all of those at once.</p><button class="btn" type="button" data-reset>Clear the filters</button></div>`;
    const n = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`; $('.shop__count').textContent = n; $('.filters__end').textContent = `Show ${n}`;
    $$('[data-k]').forEach(b => b.setAttribute('aria-pressed', f[b.dataset.k] === b.dataset.v)); $('.sort select').value = f.sort;
    const u = new URLSearchParams(); Object.entries(f).forEach(([k, v]) => { if (v && v !== 'edit') u.set(k, v); });
    try { history.replaceState(null, '', location.pathname + (u.size ? '?' + u : '')); } catch { /* opened as a file */ }
    if (jump) { const y = $('.shop').getBoundingClientRect().top; if (y < 0) scrollTo({ top: scrollY + y - 20 }); }
  }
  draw();
  $('#filters').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const { k, v } = b.dataset; f[k] = f[k] === v && v ? '' : v; draw(true); });
  $('.grid').addEventListener('click', e => { if (e.target.closest('[data-reset]')) { f.type = f.colour = ''; draw(); } });
  $('.sort select').addEventListener('change', e => { f.sort = e.target.value; draw(); });
  $('[data-filters]').addEventListener('click', () => { dlg.close(); dlg.showModal(); document.body.classList.add('is-locked'); });
  // on a desktop the filters are simply part of the page
  const mode = () => { if (!small.matches) { if (dlg.matches(':modal')) dlg.close(); dlg.setAttribute('open', ''); } else if (!dlg.matches(':modal')) dlg.removeAttribute('open'); }; mode(); small.addEventListener('change', mode);
})();
