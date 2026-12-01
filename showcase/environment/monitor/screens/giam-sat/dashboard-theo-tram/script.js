var stations = [
  {
    id: 'kcn-song-xanh', name: 'Trạm xử lý nước thải — KCN Sông Xanh', type: 'Nước thải',
    params: [
      { key: 'ph', label: 'pH', value: 7.1, unit: '', limit: '5.5 - 9', limitNum: [5.5, 9], status: 'ok' },
      { key: 'cod', label: 'COD', value: 68, unit: 'mg/L', limit: '≤ 100', limitNum: [null, 100], status: 'ok' },
      { key: 'tss', label: 'TSS', value: 34, unit: 'mg/L', limit: '≤ 60', limitNum: [null, 60], status: 'ok' },
      { key: 'flow', label: 'Lưu lượng', value: 142, unit: 'm³/h', limit: '—', limitNum: null, status: 'ok' }
    ],
    trend: [6.9, 7.0, 6.8, 7.2, 7.0, 7.3, 7.1],
    devices: [
      { name: 'Cảm biến pH — PH-01', meta: 'HORIBA · Online 12 ngày' },
      { name: 'Cảm biến COD — CD-02', meta: 'HORIBA · Online 12 ngày' },
      { name: 'Lưu lượng kế — FL-01', meta: 'Tokyo Keiki · Online 8 ngày' }
    ]
  },
  {
    id: 'khu-b', name: 'Trạm xử lý nước thải — Khu B', type: 'Nước thải',
    params: [
      { key: 'ph', label: 'pH', value: 5.2, unit: '', limit: '5.5 - 9', limitNum: [5.5, 9], status: 'warning' },
      { key: 'cod', label: 'COD', value: 92, unit: 'mg/L', limit: '≤ 100', limitNum: [null, 100], status: 'warning' },
      { key: 'tss', label: 'TSS', value: 55, unit: 'mg/L', limit: '≤ 60', limitNum: [null, 60], status: 'warning' },
      { key: 'flow', label: 'Lưu lượng', value: 98, unit: 'm³/h', limit: '—', limitNum: null, status: 'ok' }
    ],
    trend: [5.8, 5.6, 5.5, 5.4, 5.3, 5.1, 5.2],
    devices: [
      { name: 'Cảm biến pH — PH-05', meta: 'HORIBA · Online 3 ngày' },
      { name: 'Cảm biến TSS — TS-03', meta: 'LSI LASTEM · Cần hiệu chuẩn' }
    ]
  },
  {
    id: 'lo-hoi-1', name: 'Trạm khí thải — Lò hơi số 1', type: 'Khí thải',
    params: [
      { key: 'dust', label: 'Bụi (PM)', value: 142, unit: 'mg/Nm³', limit: '≤ 200', limitNum: [null, 200], status: 'ok' },
      { key: 'so2', label: 'SO2', value: 312, unit: 'mg/Nm³', limit: '≤ 300', limitNum: [null, 300], status: 'error' },
      { key: 'nox', label: 'NOx', value: 240, unit: 'mg/Nm³', limit: '≤ 300', limitNum: [null, 300], status: 'ok' },
      { key: 'o2', label: 'O2 dư', value: 6.4, unit: '%', limit: '—', limitNum: null, status: 'ok' }
    ],
    trend: [110, 130, 120, 145, 150, 138, 142],
    devices: [
      { name: 'Đầu đo SO2/NOx — GA-11', meta: 'HORIBA · Online 20 ngày' },
      { name: 'Đầu đo bụi — DU-02', meta: 'Tokyo Keiki · Online 20 ngày' }
    ]
  },
  {
    id: 'lo-hoi-2', name: 'Trạm khí thải — Lò hơi số 2', type: 'Khí thải',
    params: [
      { key: 'dust', label: 'Bụi (PM)', value: 186, unit: 'mg/Nm³', limit: '≤ 200', limitNum: [null, 200], status: 'warning' },
      { key: 'so2', label: 'SO2', value: 210, unit: 'mg/Nm³', limit: '≤ 300', limitNum: [null, 300], status: 'ok' },
      { key: 'nox', label: 'NOx', value: 198, unit: 'mg/Nm³', limit: '≤ 300', limitNum: [null, 300], status: 'ok' },
      { key: 'o2', label: 'O2 dư', value: 5.8, unit: '%', limit: '—', limitNum: null, status: 'ok' }
    ],
    trend: [140, 160, 150, 170, 180, 175, 186],
    devices: [
      { name: 'Đầu đo bụi — DU-05', meta: 'Tokyo Keiki · Online 15 ngày' }
    ]
  }
];

var statusBadge = { ok: 'badge-success', warning: 'badge-warning', error: 'badge-error' };
var statusLabel = { ok: 'Bình thường', warning: 'Cảnh báo', error: 'Vượt ngưỡng' };
var kpiColor = { ok: 'c-success', warning: 'c-warning', error: 'c-error' };

var select = document.getElementById('station-select');
select.innerHTML = stations.map(function (s) { return '<option value="' + s.id + '">' + s.name + '</option>'; }).join('');

// Ngưỡng Nghiêm trọng canonical theo từng chỉ số (dùng chung với màn Tra cứu dữ liệu & xu hướng, Chi tiết
// cảnh báo, và Danh mục chỉ số & Ngưỡng cảnh báo) — khi chưa khai báo riêng, suy ra rộng hơn 50%
// (chiều ≤max) hoặc hẹp hơn 10% (chiều ≥min) so với ngưỡng Cảnh báo.
var CRITICAL_BY_PARAM = {
  ph: { criticalMin: 5.0, criticalMax: 9.5 },
  cod: { criticalMax: 150 },
  tss: { criticalMax: 90 },
  dust: { criticalMax: 250 },
  so2: { criticalMax: 310 },
  nox: { criticalMax: 350 },
  o2: {}
};

function buildThresholds(key, limitNum) {
  if (!limitNum) return [];
  var warningMin = limitNum[0], warningMax = limitNum[1];
  var override = CRITICAL_BY_PARAM[key] || {};
  var criticalMin = override.criticalMin != null ? override.criticalMin : (warningMin != null ? Math.round(warningMin * 0.9 * 100) / 100 : null);
  var criticalMax = override.criticalMax != null ? override.criticalMax : (warningMax != null ? Math.round(warningMax * 1.5 * 100) / 100 : null);
  return [{ warningMin: warningMin, warningMax: warningMax, criticalMin: criticalMin, criticalMax: criticalMax }];
}

function render(stationId) {
  var s = stations.find(function (x) { return x.id === stationId; }) || stations[0];

  document.getElementById('param-kpis').innerHTML = s.params.map(function (p) {
    return '<div class="kpi-card ' + kpiColor[p.status] + '">' +
      '<div class="kpi-top"><div class="kpi-icon"><svg class="icon" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div>' +
      '<span class="badge ' + statusBadge[p.status] + '"><span class="badge-dot"></span>' + statusLabel[p.status] + '</span></div>' +
      '<div class="kpi-value">' + p.value + (p.unit ? ' <span style="font-size:14px;color:var(--tx-muted)">' + p.unit + '</span>' : '') + '</div>' +
      '<div class="kpi-label">' + p.label + ' — ngưỡng ' + p.limit + '</div>' +
      '</div>';
  }).join('');

  document.getElementById('trend-title').textContent = 'Xu hướng ' + s.params[0].label + ' — ' + s.name + ' (7 ngày)';
  GSChart.line('trend-chart', {
    height: 200,
    labels: ['08/08', '09/08', '10/08', '11/08', '12/08', '13/08', '14/08'],
    yUnit: s.params[0].unit,
    startAtZero: false,
    area: true,
    series: [{ name: s.params[0].label, color: 'var(--primary)', data: s.trend }],
    thresholds: buildThresholds(s.params[0].key, s.params[0].limitNum)
  });

  document.getElementById('device-list').innerHTML = s.devices.map(function (d) {
    return '<div class="device-row"><div><div class="d-name">' + d.name + '</div><div class="d-meta">' + d.meta + '</div></div>' +
      '<svg class="icon" viewBox="0 0 24 24" style="color:var(--success)"><path d="M20 6L9 17l-5-5"/></svg></div>';
  }).join('');

  document.getElementById('readings-body').innerHTML = s.params.map(function (p) {
    return '<tr><td>14/08/2026 08:4' + Math.floor(Math.random() * 5) + '</td><td>' + p.label + '</td>' +
      '<td class="cell-strong">' + p.value + '</td><td>' + (p.unit || '—') + '</td><td>' + p.limit + '</td>' +
      '<td><span class="badge ' + statusBadge[p.status] + '"><span class="badge-dot"></span>' + statusLabel[p.status] + '</span></td></tr>';
  }).join('');
}

select.addEventListener('change', function () { render(select.value); });
render(stations[0].id);
