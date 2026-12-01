document.getElementById('sludge-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var fields = [
    ['f-station', document.getElementById('f-station')],
    ['f-date', document.getElementById('f-date')],
    ['f-shift', document.getElementById('f-shift')],
    ['f-qty', document.getElementById('f-qty')],
    ['f-price', document.getElementById('f-price')]
  ];
  var valid = true;
  fields.forEach(function (f) {
    var el = f[1];
    var wrap = el.closest('.field');
    if (!el.value) { wrap.classList.add('has-error'); valid = false; }
    else { wrap.classList.remove('has-error'); }
  });
  if (!valid) return;

  var record = {
    id: 'BT-' + Math.floor(Math.random() * 9000 + 1000),
    station: document.getElementById('f-station').value,
    date: document.getElementById('f-date').value.split('-').reverse().join('/'),
    shift: document.getElementById('f-shift').value,
    qty: Number(document.getElementById('f-qty').value),
    rate: Number(document.getElementById('f-rate').value) || 0.8,
    price: Number(document.getElementById('f-price').value),
    note: document.getElementById('f-note').value
  };
  var extra = JSON.parse(localStorage.getItem('bunthai_data') || '[]');
  extra.unshift(record);
  localStorage.setItem('bunthai_data', JSON.stringify(extra));
  showToast('Tạo thành công dữ liệu bùn thải');
  setTimeout(function () { window.location.href = '../quan-ly-bun-thai/index.html'; }, 600);
});
