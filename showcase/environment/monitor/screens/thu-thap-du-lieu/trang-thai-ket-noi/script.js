var gateways = [
  { name: 'GW-01 · Trạm KCN Sông Xanh', status: 'online', freq: '10s/lần', rate: 6, last: '2 giây trước' },
  { name: 'GW-02 · Trạm Khu B', status: 'online', freq: '15s/lần', rate: 4, last: '8 giây trước' },
  { name: 'GW-03 · Trạm Lò hơi số 1', status: 'online', freq: '5s/lần', rate: 12, last: '1 giây trước' },
  { name: 'GW-04 · Trạm Lò hơi số 2', status: 'warning', freq: '5s/lần', rate: 9, last: '34 giây trước' },
  { name: 'GW-05 · Trạm bơm tăng áp Khu B', status: 'online', freq: '10s/lần', rate: 6, last: '4 giây trước' },
  { name: 'GW-06 · Trạm xử lý phụ A', status: 'offline', freq: '10s/lần', rate: 0, last: '14 phút trước' },
  { name: 'GW-07 · Trạm xử lý phụ B', status: 'offline', freq: '15s/lần', rate: 0, last: '22 phút trước' },
  { name: 'GW-08 · Trạm hậu xử lý', status: 'online', freq: '10s/lần', rate: 6, last: '3 giây trước' },
  { name: 'GW-09 · Trạm đo điện MSB-1', status: 'online', freq: '5s/lần', rate: 12, last: '1 giây trước' },
  { name: 'GW-10 · Trạm xử lý chính', status: 'offline', freq: '10s/lần', rate: 0, last: '9 phút trước' }
];

var statusBadge = { online: 'badge-success', warning: 'badge-warning', offline: 'badge-error' };
var statusLabel = { online: 'Đang kết nối', warning: 'Trễ tín hiệu', offline: 'Mất kết nối' };
var currentFilter = 'all';

function renderTable() {
  var q = document.getElementById('search-input').value.toLowerCase();
  var rows = gateways.filter(function (g) {
    var matchQ = g.name.toLowerCase().indexOf(q) !== -1;
    var matchF = currentFilter === 'all' || g.status === currentFilter;
    return matchQ && matchF;
  });
  document.getElementById('gw-body').innerHTML = rows.length ? rows.map(function (g) {
    return '<tr><td class="cell-strong">' + g.name + '</td>' +
      '<td><span class="badge ' + statusBadge[g.status] + '"><span class="badge-dot"></span>' + statusLabel[g.status] + '</span></td>' +
      '<td>' + g.freq + '</td><td>' + g.rate + '</td><td>' + g.last + '</td></tr>';
  }).join('') : '<tr><td colspan="5"><div class="empty-state"><div class="es-icon"><svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></div><h3>Không tìm thấy gateway</h3><p>Thử điều chỉnh từ khóa hoặc bộ lọc</p></div></td></tr>';
}

document.getElementById('search-input').addEventListener('input', renderTable);
document.getElementById('filter-chip').addEventListener('click', function () {
  var order = ['all', 'online', 'warning', 'offline'];
  var labels = { all: 'Tất cả', online: 'Đang kết nối', warning: 'Trễ tín hiệu', offline: 'Mất kết nối' };
  currentFilter = order[(order.indexOf(currentFilter) + 1) % order.length];
  document.getElementById('filter-label').textContent = labels[currentFilter];
  this.classList.toggle('active', currentFilter !== 'all');
  renderTable();
});
document.getElementById('refresh-btn').addEventListener('click', function () {
  var now = new Date();
  document.getElementById('last-updated').textContent = 'Cập nhật lúc ' + now.toLocaleTimeString('vi-VN');
  showToast('Đã làm mới trạng thái kết nối');
  renderTable();
});

renderTable();
