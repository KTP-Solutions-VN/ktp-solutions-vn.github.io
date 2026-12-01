var devicesMock = [
  { name: 'Cảm biến pH — PH-01', type: 'Cảm biến', brand: 'HORIBA · PHD SC', station: 'Trạm KCN Sông Xanh', risk: 8, status: 'ok' },
  { name: 'Cảm biến COD — CD-02', type: 'Cảm biến', brand: 'HORIBA · FLXA21', station: 'Trạm KCN Sông Xanh', risk: 15, status: 'ok' },
  { name: 'Máy đo Amoni — NH3-06', type: 'Máy đo', brand: 'Yokogawa · FLXA21', station: 'Trạm Khu B', risk: 78, status: 'warning' },
  { name: 'Máy thổi khí — Blower-11', type: 'Bơm', brand: 'Atlas Copco · ZS 75 VSD', station: 'Trạm xử lý chính', risk: 75, status: 'warning' },
  { name: 'Máy nén khí — Compressor-21', type: 'Bơm', brand: 'Kaeser · CSD 102', station: 'Trạm hậu xử lý', risk: 78, status: 'warning' },
  { name: 'Đầu đo SO2/NOx — GA-11', type: 'Cảm biến', brand: 'HORIBA · GA-11', station: 'Trạm Lò hơi số 1', risk: 20, status: 'ok' },
  { name: 'Đầu đo bụi — DU-02', type: 'Cảm biến', brand: 'Tokyo Keiki · DU-02', station: 'Trạm Lò hơi số 1', risk: 12, status: 'ok' },
  { name: 'Cảm biến TSS — TS-03', type: 'Cảm biến', brand: 'LSI LASTEM · TS-03', station: 'Trạm Khu B', risk: 92, status: 'error' }
];
var statusBadge = { ok: 'badge-success', warning: 'badge-warning', error: 'badge-error' };
var statusLabel = { ok: 'Hoạt động', warning: 'Cần hiệu chuẩn', error: 'Ngừng hoạt động' };

function getData() {
  var extra = JSON.parse(localStorage.getItem('thietbi_data') || '[]');
  return extra.concat(devicesMock);
}

function riskColor(r) { return r >= 70 ? 'var(--error)' : r >= 40 ? 'var(--warning)' : 'var(--success)'; }

function render() {
  var q = document.getElementById('search-input').value.toLowerCase();
  var rows = getData().filter(function (d) { return d.name.toLowerCase().indexOf(q) !== -1; });
  document.getElementById('row-count').textContent = rows.length + ' thiết bị';
  document.getElementById('device-body').innerHTML = rows.map(function (d) {
    return '<tr><td class="cell-strong">' + d.name + '</td><td>' + d.type + '</td><td>' + d.brand + '</td><td>' + d.station + '</td>' +
      '<td><span class="predict-bar"><i style="width:' + d.risk + '%;background:' + riskColor(d.risk) + '"></i></span>' + d.risk + '%</td>' +
      '<td><span class="badge ' + statusBadge[d.status] + '"><span class="badge-dot"></span>' + statusLabel[d.status] + '</span></td>' +
      '<td class="row-actions"><a class="icon-btn" href="../form-thiet-bi/index.html"><svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></a></td></tr>';
  }).join('');
}

document.getElementById('search-input').addEventListener('input', render);
initResetDemo(['thietbi_data']);
render();
