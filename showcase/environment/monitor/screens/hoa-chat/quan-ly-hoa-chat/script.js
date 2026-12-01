var chemicals = [
  { name: 'PAC (Poly Aluminium Chloride)', stock: 2746, min: 1000, daily: 174, lead: 7, status: 'ok' },
  { name: 'Polymer Anion', stock: 847, min: 500, daily: 89, lead: 10, status: 'warning' },
  { name: 'Chlorine (Cl2)', stock: 353, min: 200, daily: 64, lead: 3, status: 'warning' },
  { name: 'NaOH (Sodium Hydroxide)', stock: 181, min: 300, daily: 48, lead: 5, status: 'error' },
  { name: 'FeCl3 (Ferric Chloride)', stock: 1209, min: 800, daily: 132, lead: 6, status: 'warning' },
  { name: 'H2SO4 (Sulfuric Acid)', stock: 604, min: 200, daily: 25, lead: 4, status: 'ok' }
];
var statusBadge = { ok: 'badge-success', warning: 'badge-warning', error: 'badge-error' };
var statusLabel = { ok: 'Bình thường', warning: 'Cần đặt hàng', error: 'Sắp hết' };

document.getElementById('chem-inventory').innerHTML = chemicals.map(function (c) {
  return '<div class="chem-card"><div class="c-name">' + c.name + '</div>' +
    '<span class="badge ' + statusBadge[c.status] + '" style="margin-bottom:10px"><span class="badge-dot"></span>' + statusLabel[c.status] + '</span>' +
    '<div class="c-row"><span>Tồn kho</span><b>' + c.stock.toLocaleString('vi-VN') + ' kg</b></div>' +
    '<div class="c-row"><span>Tối thiểu</span><b>' + c.min.toLocaleString('vi-VN') + ' kg</b></div>' +
    '<div class="c-row"><span>Tiêu thụ/ngày</span><b>' + c.daily + ' kg</b></div>' +
    '<div class="c-row"><span>Lead time đặt hàng</span><b>' + c.lead + ' ngày</b></div></div>';
}).join('');

GSChart.bar('consumption-chart', {
  height: 200,
  labels: ['23/08', '24/08', '25/08', '26/08', '27/08', '28/08', '29/08'],
  yUnit: 'kg',
  series: [
    { name: 'Định mức', color: 'var(--primary)', data: [185, 240, 195, 215, 95, 210, 145] },
    { name: 'Thực tế', color: 'var(--accent)', data: [130, 195, 75, 145, 285, 155, 285] }
  ]
});

var txMock = [
  { date: '29/08/2026', chem: 'NaOH (Sodium Hydroxide)', type: 'Xuất', qty: '80 kg', station: 'Trạm xử lý phụ A', note: 'Sử dụng cho quá trình xử lý' },
  { date: '29/08/2026', chem: 'Polymer Anion', type: 'Xuất', qty: '1 kg', station: 'Trạm xử lý phụ A', note: 'Điều chỉnh tăng do kiểm kê' },
  { date: '28/08/2026', chem: 'Chlorine (Cl2)', type: 'Xuất', qty: '3 kg', station: 'Trạm xử lý phụ B', note: 'Điều chỉnh tăng do kiểm kê' },
  { date: '28/08/2026', chem: 'Polymer Anion', type: 'Nhập', qty: '1,086 kg', station: 'Kho chính', note: 'Nhập từ Công ty Hóa chất Đông Á' },
  { date: '28/08/2026', chem: 'H2SO4 (Sulfuric Acid)', type: 'Nhập', qty: '883 lít', station: 'Kho chính', note: 'Nhập từ Công ty Hóa chất An Phát' },
  { date: '27/08/2026', chem: 'PAC (Poly Aluminium Chloride)', type: 'Nhập', qty: '935 kg', station: 'Kho chính', note: 'Nhập từ Công ty Hóa chất Phương Nam' }
];
document.getElementById('chem-tx-body').innerHTML = txMock.map(function (t) {
  var badge = t.type === 'Nhập' ? 'badge-success' : 'badge-info';
  return '<tr><td>' + t.date + '</td><td class="cell-strong">' + t.chem + '</td>' +
    '<td><span class="badge ' + badge + '">' + t.type + '</span></td><td>' + t.qty + '</td><td>' + t.station + '</td><td class="text-muted">' + t.note + '</td></tr>';
}).join('');
