var sludgeMock = [
  { id: 'BT-01', station: 'Trạm xử lý chính', date: '29/08/2026', shift: 'Ca 1', qty: 968, rate: 0.966, price: 830, note: '' },
  { id: 'BT-02', station: 'Trạm xử lý chính', date: '29/08/2026', shift: 'Ca 2', qty: 801, rate: 0.670, price: 867, note: '' },
  { id: 'BT-03', station: 'Trạm xử lý phụ A', date: '29/08/2026', shift: 'Ca 1', qty: 1229, rate: 1.128, price: 842, note: 'Vệ sinh hệ thống' },
  { id: 'BT-04', station: 'Trạm xử lý phụ A', date: '28/08/2026', shift: 'Ca 2', qty: 940, rate: 1.105, price: 857, note: '' },
  { id: 'BT-05', station: 'Trạm xử lý phụ B', date: '28/08/2026', shift: 'Ca 1', qty: 714, rate: 0.803, price: 858, note: '' },
  { id: 'BT-06', station: 'Trạm hậu xử lý', date: '27/08/2026', shift: 'Ca 1', qty: 757, rate: 0.745, price: 873, note: '' }
];

function getData() {
  var extra = JSON.parse(localStorage.getItem('bunthai_data') || '[]');
  return extra.concat(sludgeMock);
}

function render() {
  var q = document.getElementById('search-input').value.toLowerCase();
  var rows = getData().filter(function (r) { return r.station.toLowerCase().indexOf(q) !== -1; });
  document.getElementById('row-count').textContent = 'Hiển thị ' + rows.length + ' bản ghi';
  document.getElementById('sludge-body').innerHTML = rows.map(function (r) {
    var cost = Math.round(r.qty * r.price).toLocaleString('vi-VN');
    return '<tr><td class="cell-strong">' + r.station + '</td><td>' + r.date + '</td><td>' + r.shift + '</td>' +
      '<td>' + r.qty.toLocaleString('vi-VN') + '</td><td>' + r.rate + '</td><td>' + r.price.toLocaleString('vi-VN') + '</td>' +
      '<td class="cell-strong">' + cost + ' đ</td>' +
      '<td class="row-actions"><a class="icon-btn" href="../form-bun-thai/index.html?id=' + r.id + '"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></a></td></tr>';
  }).join('');
}

document.getElementById('search-input').addEventListener('input', render);
initResetDemo(['bunthai_data']);
render();
