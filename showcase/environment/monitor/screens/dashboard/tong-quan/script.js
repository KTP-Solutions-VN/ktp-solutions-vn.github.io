var recentAlerts = [
  { id: 'AL-101', time: '14/08 08:12', station: 'Trạm xử lý nước thải KCN Sông Xanh', param: 'COD', value: '221.4 mg/L', level: 'error' },
  { id: 'AL-100', time: '14/08 06:40', station: 'Trạm khí thải Lò hơi số 2', param: 'Bụi (PM)', value: '186 mg/Nm³', level: 'warning' },
  { id: 'AL-099', time: '13/08 22:05', station: 'Trạm xử lý nước thải Khu B', param: 'pH', value: '5.2', level: 'warning' },
  { id: 'AL-098', time: '13/08 19:30', station: 'Trạm đo điện Tủ MSB-1', param: 'Hệ số công suất', value: '0.81', level: 'warning' },
  { id: 'AL-097', time: '13/08 15:12', station: 'Trạm khí thải Lò hơi số 1', param: 'SO2', value: '312 mg/Nm³', level: 'error' }
];

GSChart.line('trend-chart', {
  height: 220,
  labels: ['08/08', '09/08', '10/08', '11/08', '12/08', '13/08', '14/08'],
  series: [
    { name: 'COD', color: 'var(--primary)', data: [58, 62, 55, 70, 65, 72, 68] },
    { name: 'TSS', color: 'var(--accent)', data: [30, 35, 28, 40, 36, 42, 38] }
  ],
  thresholds: [
    { series: 'COD', warningMax: 100, criticalMax: 150 },
    { series: 'TSS', warningMax: 60, criticalMax: 100 }
  ]
});

var levelMap = { error: 'badge-error', warning: 'badge-warning' };
var levelLabel = { error: 'Nghiêm trọng', warning: 'Cảnh báo' };

var tbody = document.getElementById('recent-alerts');
tbody.innerHTML = recentAlerts.map(function (a) {
  return '<tr class="tr-clickable" data-id="' + a.id + '" title="Xem lịch sử dẫn đến cảnh báo này">' +
    '<td>' + a.time + '</td><td>' + a.station + '</td><td>' + a.param + '</td>' +
    '<td class="cell-strong">' + a.value + '</td>' +
    '<td><span class="badge ' + levelMap[a.level] + '"><span class="badge-dot"></span>' + levelLabel[a.level] + '</span></td></tr>';
}).join('');
tbody.querySelectorAll('tr.tr-clickable').forEach(function (row) {
  row.addEventListener('click', function () {
    window.location.href = '../../canh-bao/chi-tiet-canh-bao/index.html?id=' + row.getAttribute('data-id');
  });
});
