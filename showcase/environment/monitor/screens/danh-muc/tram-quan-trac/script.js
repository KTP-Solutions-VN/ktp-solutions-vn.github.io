var stationsMock = [
  { name: 'Trạm xử lý nước thải — KCN Sông Xanh', area: 'KCN Sông Xanh', type: 'Nước thải', capacity: '1,500 m³/ngày', status: 'ok' },
  { name: 'Trạm xử lý nước thải — Khu B', area: 'Khu B', type: 'Nước thải', capacity: '1,200 m³/ngày', status: 'ok' },
  { name: 'Trạm khí thải — Lò hơi số 1', area: 'Khu vực Lò hơi', type: 'Khí thải', capacity: '20,000 Nm³/h', status: 'ok' },
  { name: 'Trạm khí thải — Lò hơi số 2', area: 'Khu vực Lò hơi', type: 'Khí thải', capacity: '18,000 Nm³/h', status: 'warning' },
  { name: 'Trạm bơm tăng áp — Khu B', area: 'Khu B', type: 'Nước thải', capacity: '900 m³/ngày', status: 'ok' },
  { name: 'Trạm xử lý phụ A', area: 'KCN Sông Xanh', type: 'Nước thải', capacity: '600 m³/ngày', status: 'ok' },
  { name: 'Trạm xử lý phụ B', area: 'KCN Sông Xanh', type: 'Nước thải', capacity: '600 m³/ngày', status: 'error' },
  { name: 'Trạm hậu xử lý', area: 'Khu vực hậu xử lý', type: 'Nước thải', capacity: '400 m³/ngày', status: 'warning' }
];
var statusBadge = { ok: 'badge-success', warning: 'badge-warning', error: 'badge-error' };
var statusLabel = { ok: 'Hoạt động', warning: 'Cần bảo trì', error: 'Ngừng hoạt động' };
var currentType = 'all';

function getData() {
  var extra = JSON.parse(localStorage.getItem('tram_data') || '[]');
  return extra.concat(stationsMock);
}

function render() {
  var q = document.getElementById('search-input').value.toLowerCase();
  var rows = getData().filter(function (s) {
    var matchQ = s.name.toLowerCase().indexOf(q) !== -1;
    var matchT = currentType === 'all' || s.type === currentType;
    return matchQ && matchT;
  });
  document.getElementById('row-count').textContent = rows.length + ' trạm';
  document.getElementById('station-body').innerHTML = rows.length ? rows.map(function (s) {
    return '<tr><td class="cell-strong">' + s.name + '</td><td>' + s.area + '</td><td>' + s.type + '</td><td>' + s.capacity + '</td>' +
      '<td><span class="badge ' + statusBadge[s.status] + '"><span class="badge-dot"></span>' + statusLabel[s.status] + '</span></td>' +
      '<td class="row-actions"><a class="icon-btn" href="../form-tram/index.html"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></a></td></tr>';
  }).join('') : '<tr><td colspan="6"><div class="empty-state"><div class="es-icon"><svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></div><h3>Không tìm thấy trạm</h3><p>Thử điều chỉnh từ khóa hoặc bộ lọc</p></div></td></tr>';
}

document.getElementById('search-input').addEventListener('input', render);
document.getElementById('type-chip').addEventListener('click', function () {
  var order = ['all', 'Khí thải', 'Nước thải'];
  currentType = order[(order.indexOf(currentType) + 1) % order.length];
  document.getElementById('type-label').textContent = currentType === 'all' ? 'Tất cả' : currentType;
  this.classList.toggle('active', currentType !== 'all');
  render();
});
initResetDemo(['tram_data']);
render();
