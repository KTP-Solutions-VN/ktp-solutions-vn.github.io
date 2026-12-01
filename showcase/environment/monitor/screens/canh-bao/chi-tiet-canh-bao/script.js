var alertsMock = [
  { id: 'AL-101', time: '14/08/2026 08:12', station: 'Trạm KCN Sông Xanh', param: 'COD', value: '221.4 mg/L', limit: '≤ 100 mg/L', limitMin: null, limitMax: 100, level: 'error', status: 'open' },
  { id: 'AL-100', time: '14/08/2026 06:40', station: 'Trạm Lò hơi số 2', param: 'Bụi (PM)', value: '186 mg/Nm³', limit: '≤ 200 mg/Nm³', limitMin: null, limitMax: 200, level: 'warning', status: 'open' },
  { id: 'AL-099', time: '13/08/2026 22:05', station: 'Trạm Khu B', param: 'pH', value: '5.2', limit: '5.5 - 9', limitMin: 5.5, limitMax: 9, level: 'warning', status: 'acknowledged' },
  { id: 'AL-098', time: '13/08/2026 19:30', station: 'Trạm đo điện MSB-1', param: 'Hệ số công suất', value: '0.81', limit: '≥ 0.85', limitMin: 0.85, limitMax: null, level: 'warning', status: 'open' },
  { id: 'AL-097', time: '13/08/2026 15:12', station: 'Trạm Lò hơi số 1', param: 'SO2', value: '312 mg/Nm³', limit: '≤ 300 mg/Nm³', limitMin: null, limitMax: 300, level: 'error', status: 'resolved' },
  { id: 'AL-096', time: '13/08/2026 11:02', station: 'Trạm Khu B', param: 'TSS', value: '104.5 mg/L', limit: '≤ 60 mg/L', limitMin: null, limitMax: 60, level: 'error', status: 'resolved' },
  { id: 'AL-095', time: '12/08/2026 20:44', station: 'Trạm xử lý phụ A', param: 'COD', value: '241.2 mg/L', limit: '≤ 100 mg/L', limitMin: null, limitMax: 100, level: 'error', status: 'resolved' },
  { id: 'AL-094', time: '12/08/2026 14:17', station: 'Trạm hậu xử lý', param: 'Amoni', value: '175.3 mg/L', limit: '≤ 10 mg/L', limitMin: null, limitMax: 10, level: 'error', status: 'acknowledged' },
  { id: 'AL-093', time: '11/08/2026 09:33', station: 'Trạm xử lý chính', param: 'TSS', value: '229.5 mg/L', limit: '≤ 60 mg/L', limitMin: null, limitMax: 60, level: 'error', status: 'resolved' },
  { id: 'AL-092', time: '10/08/2026 17:54', station: 'Trạm Lò hơi số 1', param: 'NOx', value: '198 mg/Nm³', limit: '≤ 300 mg/Nm³', limitMin: null, limitMax: 300, level: 'warning', status: 'resolved' }
];

var statusBadge = { open: 'badge-error', acknowledged: 'badge-warning', resolved: 'badge-success' };
var statusLabel = { open: 'Chưa xử lý', acknowledged: 'Đã ghi nhận', resolved: 'Đã xử lý' };

function getOverrides() { return JSON.parse(localStorage.getItem('canhbao_data') || '{}'); }
function saveOverride(id, patch) {
  var o = getOverrides();
  o[id] = Object.assign({}, o[id], patch);
  localStorage.setItem('canhbao_data', JSON.stringify(o));
}

var params = new URLSearchParams(window.location.search);
var id = params.get('id') || 'AL-101';
var base = alertsMock.find(function (a) { return a.id === id; }) || alertsMock[0];
var alert = Object.assign({}, base, getOverrides()[base.id]);

document.getElementById('alert-id').textContent = 'Cảnh báo ' + alert.id;
document.getElementById('alert-sub').textContent = alert.station + ' · ' + alert.param + ' · ' + alert.time;
var badge = document.getElementById('alert-status-badge');
badge.className = 'badge ' + statusBadge[alert.status];
badge.innerHTML = '<span class="badge-dot"></span>' + statusLabel[alert.status];

document.getElementById('detail-grid').innerHTML = [
  ['Trạm đo', alert.station], ['Chỉ số', alert.param],
  ['Giá trị đo được', alert.value], ['Ngưỡng cho phép', alert.limit],
  ['Thời gian phát sinh', alert.time], ['Mức độ', alert.level === 'error' ? 'Nghiêm trọng' : 'Cảnh báo']
].map(function (d) {
  return '<div class="detail-item"><div class="d-label">' + d[0] + '</div><div class="d-value">' + d[1] + '</div></div>';
}).join('');

// Diễn biến giá trị quanh thời điểm cảnh báo — hướng xu hướng phụ thuộc cảnh báo là vượt ngưỡng
// trên (tăng dần tới giá trị đo) hay vi phạm ngưỡng dưới (giảm dần từ mức bình thường xuống).
var peakVal = parseFloat(alert.value) || 0;
var isLowSideViolation = alert.limitMin != null && peakVal < alert.limitMin;
var fractions = [0.55, 0.62, 0.7, 0.78, 0.85, 0.9, 0.96, 1];
var trend;
if (isLowSideViolation) {
  var baseline = alert.limitMin * 1.25;
  trend = fractions.map(function (f) { return Math.round((baseline - (baseline - peakVal) * f) * 100) / 100; });
} else {
  trend = fractions.map(function (f) { return Math.round(peakVal * f * 100) / 100; });
}

// Ngưỡng Nghiêm trọng canonical theo tên chỉ số — giữ giống hệt Theo dõi từng trạm/Lịch sử &
// xu hướng, để cùng 1 chỉ số luôn đổi màu Cảnh báo/Nghiêm trọng ở đúng 1 mức giá trị trên mọi màn hình.
var CRITICAL_BY_LABEL = {
  'pH': { criticalMin: 5.0, criticalMax: 9.5 },
  'COD': { criticalMax: 150 },
  'TSS': { criticalMax: 90 },
  'Bụi (PM)': { criticalMax: 250 },
  'SO2': { criticalMax: 310 },
  'NOx': { criticalMax: 350 },
  'Amoni': { criticalMax: 15 },
  'Hệ số công suất': { criticalMin: 0.80 }
};

var warningMin = alert.limitMin, warningMax = alert.limitMax;
var override = CRITICAL_BY_LABEL[alert.param] || {};
var criticalMin = override.criticalMin != null ? override.criticalMin : (warningMin != null ? Math.round(warningMin * 0.9 * 100) / 100 : null);
var criticalMax = override.criticalMax != null ? override.criticalMax : (warningMax != null ? Math.round(warningMax * 1.5 * 100) / 100 : null);
var thresholds = (warningMin != null || warningMax != null) ? [{ warningMin: warningMin, warningMax: warningMax, criticalMin: criticalMin, criticalMax: criticalMax }] : [];

GSChart.line('trend-chart', {
  height: 150,
  labels: ['-40p', '-35p', '-30p', '-25p', '-20p', '-15p', '-10p', 'Phát sinh'],
  yUnit: (alert.value.match(/[a-zA-Zµ³/%]+/) || [''])[0],
  thresholds: thresholds,
  area: true,
  series: [{ name: alert.param, color: 'var(--error)', data: trend }]
});
if (thresholds.length) {
  document.getElementById('warning-legend').style.display = '';
  document.getElementById('critical-legend').style.display = '';
}

if (alert.status === 'resolved') {
  document.getElementById('resolved-note').style.display = 'flex';
  document.getElementById('btn-resolve').disabled = true;
  document.getElementById('btn-ack').disabled = true;
}

document.getElementById('btn-ack').addEventListener('click', function () {
  saveOverride(alert.id, { status: 'acknowledged' });
  showToast('Đã đánh dấu cảnh báo là đã ghi nhận');
  setTimeout(function () { location.reload(); }, 500);
});

document.getElementById('btn-resolve').addEventListener('click', function () {
  saveOverride(alert.id, { status: 'resolved' });
  showToast('Đã xác nhận xử lý cảnh báo ' + alert.id);
  setTimeout(function () { window.location.href = '../danh-sach-canh-bao/index.html'; }, 700);
});
