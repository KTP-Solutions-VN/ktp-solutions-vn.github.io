// Nova CRM static prototype: rows / cards / sidebar folders navigate via data-href.
document.addEventListener('click', function (e) {
  var a = e.target.closest('a');
  if (a && a.hasAttribute('data-proto-off')) { e.preventDefault(); return; }
  if (a && a.getAttribute('href')) return;
  var el = e.target.closest('[data-href]');
  if (el) { e.preventDefault(); location.href = el.getAttribute('data-href'); }
}, true);
