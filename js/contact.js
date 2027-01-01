(function () {
  const { $, stores, camp, wh } = PF, pics = [['fw26-237', '50% 20%'], ['fw26-70', '50% 16%'], ['fw26-382', '50% 20%']];
  $('.entries').insertAdjacentHTML('beforeend', stores.map((s, i) => `<article class="entry"><img src="${camp(pics[i][0])}"${wh(pics[i][0])} style="object-position:${pics[i][1]}" alt=""><div class="entry__in"><h2 class="t2">${s.street}</h2><p>${s.name}<br>${s.area}</p><a class="num link" href="tel:${s.tel.replace(/ /g, '')}">${s.tel}</a><a class="link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.street + ', ' + s.area)}" rel="noopener">Directions</a></div></article>`).join(''));
})();
