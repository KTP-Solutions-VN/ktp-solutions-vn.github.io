var paramMeta = {
  cod: { label: 'COD', unit: 'mg/L', base: 60, limitNum: [null, 100] },
  tss: { label: 'TSS', unit: 'mg/L', base: 35, limitNum: [null, 60] },
  ph: { label: 'pH', unit: '', base: 7, limitNum: [5.5, 9] },
  flow: { label: 'Lưu lượng', unit: 'm³/h', base: 130, limitNum: null }
};
var stationMeta = { all: 'Tất cả trạm', kcn: 'Trạm KCN Sông Xanh', khub: 'Trạm Khu B', lohoi1: 'Trạm Lò hơi số 1' };

// Ngưỡng Nghiêm trọng canonical — giữ giống hệt màn Theo dõi từng trạm/Chi tiết & xử lý cảnh báo để một
// chỉ số luôn đổi màu Cảnh báo/Nghiêm trọng ở cùng mức giá trị bất kể xem trên màn hình nào.
var CRITICAL_BY_PARAM = {
  ph: { criticalMin: 5.0, criticalMax: 9.5 },
  cod: { criticalMax: 150 },
  tss: { criticalMax: 90 }
};

function buildThresholds(key, limitNum) {
  if (!limitNum) return [];
  var warningMin = limitNum[0], warningMax = limitNum[1];
  var override = CRITICAL_BY_PARAM[key] || {};
  var criticalMin = override.criticalMin != null ? override.criticalMin : (warningMin != null ? Math.round(warningMin * 0.9 * 100) / 100 : null);
  var criticalMax = override.criticalMax != null ? override.criticalMax : (warningMax != null ? Math.round(warningMax * 1.5 * 100) / 100 : null);
  return [{ warningMin: warningMin, warningMax: warningMax, criticalMin: criticalMin, criticalMax: criticalMax }];
}

function genSeries(base) {
  var arr = [];
  for (var i = 0; i < 8; i++) arr.push(Math.round((base + (Math.sin(i * 1.3) * base * 0.25) + (Math.random() * base * 0.1)) * 10) / 10);
  return arr;
}

function render() {
  var st = document.getElementById('f-station').value;
  var pm = document.getElementById('f-param').value;
  var meta = paramMeta[pm];
  document.getElementById('chart-title').textContent = 'Biểu đồ ' + meta.label + ' — ' + stationMeta[st];

  var series = genSeries(meta.base);
  var days = ['22/08', '23/08', '24/08', '25/08', '26/08', '27/08', '28/08', '29/08'];

  GSChart.line('trend-chart', {
    height: 220,
    labels: days,
    yUnit: meta.unit,
    startAtZero: pm !== 'ph',
    area: true,
    series: [{ name: meta.label, color: 'var(--primary)', data: series }],
    thresholds: buildThresholds(pm, meta.limitNum)
  });

  document.getElementById('row-count').textContent = series.length + ' bản ghi';
  document.getElementById('hist-body').innerHTML = series.map(function (v, i) {
    return '<tr><td>' + days[i] + '/2026 08:00</td><td>' + stationMeta[st] + '</td><td>' + meta.label + '</td>' +
      '<td class="cell-strong">' + v + '</td><td>' + (meta.unit || '—') + '</td></tr>';
  }).join('');
}

document.getElementById('apply-filter').addEventListener('click', render);
render();
