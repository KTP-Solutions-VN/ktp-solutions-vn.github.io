var alertsMock = [
  { id: 'AL-101', time: '14/08 08:12', station: 'Trạm KCN Sông Xanh', param: 'COD', value: '221.4 mg/L', limit: '≤ 100 mg/L', limitMin: null, limitMax: 100, level: 'error', status: 'open' },
  { id: 'AL-100', time: '14/08 06:40', station: 'Trạm Lò hơi số 2', param: 'Bụi (PM)', value: '186 mg/Nm³', limit: '≤ 200 mg/Nm³', limitMin: null, limitMax: 200, level: 'warning', status: 'open' },
  { id: 'AL-099', time: '13/08 22:05', station: 'Trạm Khu B', param: 'pH', value: '5.2', limit: '5.5 - 9', limitMin: 5.5, limitMax: 9, level: 'warning', status: 'acknowledged' },
  { id: 'AL-098', time: '13/08 19:30', station: 'Trạm đo điện MSB-1', param: 'Hệ số công suất', value: '0.81', limit: '≥ 0.85', limitMin: 0.85, limitMax: null, level: 'warning', status: 'open' },
  { id: 'AL-097', time: '13/08 15:12', station: 'Trạm Lò hơi số 1', param: 'SO2', value: '312 mg/Nm³', limit: '≤ 300 mg/Nm³', limitMin: null, limitMax: 300, level: 'error', status: 'resolved' },
  { id: 'AL-096', time: '13/08 11:02', station: 'Trạm Khu B', param: 'TSS', value: '104.5 mg/L', limit: '≤ 60 mg/L', limitMin: null, limitMax: 60, level: 'error', status: 'resolved' },
  { id: 'AL-095', time: '12/08 20:44', station: 'Trạm xử lý phụ A', param: 'COD', value: '241.2 mg/L', limit: '≤ 100 mg/L', limitMin: null, limitMax: 100, level: 'error', status: 'resolved' },
  { id: 'AL-094', time: '12/08 14:17', station: 'Trạm hậu xử lý', param: 'Amoni', value: '175.3 mg/L', limit: '≤ 10 mg/L', limitMin: null, limitMax: 10, level: 'error', status: 'acknowledged' },
  { id: 'AL-093', time: '11/08 09:33', station: 'Trạm xử lý chính', param: 'TSS', value: '229.5 mg/L', limit: '≤ 60 mg/L', limitMin: null, limitMax: 60, level: 'error', status: 'resolved' },
  { id: 'AL-092', time: '10/08 17:54', station: 'Trạm Lò hơi số 1', param: 'NOx', value: '198 mg/Nm³', limit: '≤ 300 mg/Nm³', limitMin: null, limitMax: 300, level: 'warning', status: 'resolved' }
];

var levelBadge = { warning: 'badge-warning', error: 'badge-error' };
var levelLabel = { warning: 'Cảnh báo', error: 'Nghiêm trọng' };
var statusBadge = { open: 'badge-error', acknowledged: 'badge-warning', resolved: 'badge-success' };
var statusLabel = { open: 'Chưa xử lý', acknowledged: 'Đã ghi nhận', resolved: 'Đã xử lý' };

var currentLevel = 'all', currentStatus = 'all';

function getData() {
  var overrides = JSON.parse(localStorage.getItem('canhbao_data') || '{}');
  return alertsMock.map(function (a) {
    return overrides[a.id] ? Object.assign({}, a, overrides[a.id]) : a;
  });
}

function renderTable() {
  var q = document.getElementById('search-input').value.toLowerCase();
  var rows = getData().filter(function (a) {
    var matchQ = (a.station + a.param).toLowerCase().indexOf(q) !== -1;
    var matchL = currentLevel === 'all' || a.level === currentLevel;
    var matchS = currentStatus === 'all' || a.status === currentStatus;
    return matchQ && matchL && matchS;
  });
  document.getElementById('count-label').textContent = rows.length + ' cảnh báo';
  document.getElementById('count-label-2').textContent = rows.length;
  var body = document.getElementById('alert-body');
  body.innerHTML = rows.length ? rows.map(function (a) {
    return '<tr class="tr-clickable" data-id="' + a.id + '" title="Xem lịch sử dẫn đến cảnh báo này">' +
      '<td>' + a.time + '</td><td class="cell-strong">' + a.station + '</td><td>' + a.param + '</td>' +
      '<td>' + a.value + ' <span class="text-muted">/ ' + a.limit + '</span></td>' +
      '<td><span class="badge ' + levelBadge[a.level] + '"><span class="badge-dot"></span>' + levelLabel[a.level] + '</span></td>' +
      '<td><span class="badge ' + statusBadge[a.status] + '"><span class="badge-dot"></span>' + statusLabel[a.status] + '</span></td>' +
      '<td class="row-actions"><a class="icon-btn" href="../chi-tiet-canh-bao/index.html?id=' + a.id + '" onclick="event.stopPropagation()"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></a></td></tr>';
  }).join('') : '<tr><td colspan="7"><div class="empty-state"><div class="es-icon"><svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></div><h3>Không có cảnh báo phù hợp</h3><p>Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm</p></div></td></tr>';
  body.querySelectorAll('tr.tr-clickable').forEach(function (row) {
    row.addEventListener('click', function () {
      window.location.href = '../chi-tiet-canh-bao/index.html?id=' + row.getAttribute('data-id');
    });
  });
}

document.getElementById('search-input').addEventListener('input', renderTable);
document.getElementById('level-chip').addEventListener('click', function () {
  var order = ['all', 'warning', 'error'];
  var labels = { all: 'Tất cả', warning: 'Cảnh báo', error: 'Nghiêm trọng' };
  currentLevel = order[(order.indexOf(currentLevel) + 1) % order.length];
  document.getElementById('level-label').textContent = labels[currentLevel];
  this.classList.toggle('active', currentLevel !== 'all');
  renderTable();
});
document.getElementById('status-chip').addEventListener('click', function () {
  var order = ['all', 'open', 'acknowledged', 'resolved'];
  var labels = { all: 'Tất cả', open: 'Chưa xử lý', acknowledged: 'Đã ghi nhận', resolved: 'Đã xử lý' };
  currentStatus = order[(order.indexOf(currentStatus) + 1) % order.length];
  document.getElementById('status-label').textContent = labels[currentStatus];
  this.classList.toggle('active', currentStatus !== 'all');
  renderTable();
});

initResetDemo(['canhbao_data']);
renderTable();
