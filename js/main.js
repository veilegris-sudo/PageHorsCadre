// HORS-CADRE — scripts de la page de vente

// FAQ : une seule question ouverte à la fois
document.querySelectorAll('.faq details').forEach(function (item, _, all) {
  item.addEventListener('toggle', function () {
    if (!item.open) return;
    all.forEach(function (other) { if (other !== item) other.open = false; });
  });
});
