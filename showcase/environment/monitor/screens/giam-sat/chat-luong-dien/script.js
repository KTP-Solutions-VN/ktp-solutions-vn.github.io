var hLabels = ['0:00', '3:00', '6:00', '9:00', '12:00', '15:00', '18:00', '21:00'];

// Dữ liệu điện áp khớp với bảng "Sự kiện điện áp gần đây" bên dưới — mỗi điểm bất thường
// (idx 3 = Interruption 09:45, idx 4 = Swell 12:15, idx 5 = Sag 14:23) đều vượt hẳn ra ngoài
// ngưỡng 209-231V để khi click vào sự kiện, điểm được ghim trên chart phản ánh đúng mức độ
// cảnh báo đã ghi nhận thay vì hiển thị giá trị bình thường.
// Ngưỡng 2 cấp: Cảnh báo (vàng, 209-231V ±5%) và Nghiêm trọng (đỏ, 200-235V) — mỗi điểm bất
// thường trong bảng "Sự kiện điện áp gần đây" bên dưới đều được đặt giá trị để rơi đúng vào cấp
// độ đã gắn nhãn (idx3 Interruption < 200 => Nghiêm trọng, idx4 Swell > 235 => Nghiêm trọng,
// idx5 Sag < 209 nhưng > 200 => chỉ Cảnh báo, idx7 "hiện tại" < 209 => Cảnh báo).
GSChart.line('chart-voltage', {
  height: 180, labels: hLabels, yUnit: 'V', startAtZero: false,
  series: [{ name: 'Điện áp', color: 'var(--primary)', data: [219, 220, 221, 197, 239, 208, 219, 207] }],
  thresholds: [{ warningMin: 209, warningMax: 231, criticalMin: 200, criticalMax: 235 }]
});
GSChart.line('chart-current', {
  height: 180, labels: hLabels, yUnit: 'A', startAtZero: false,
  series: [{ name: 'Dòng điện', color: 'var(--primary)', data: [30, 34, 32, 36, 35, 38, 36, 39] }]
});
GSChart.line('chart-freq', {
  height: 180, labels: hLabels, yUnit: 'Hz', startAtZero: false,
  series: [{ name: 'Tần số', color: 'var(--primary)', data: [50.1, 50.0, 50.1, 50.0, 50.1, 49.9, 50.0, 50.02] }],
  thresholds: [{ warningMin: 49.8, warningMax: 50.2, criticalMin: 49.5, criticalMax: 50.5 }]
});
// idx cuối (7) khớp với thẻ "Hệ số công suất thấp: 0.82 — dưới ngưỡng 0.85" (Cảnh báo) ở bảng
// Cảnh báo hiện tại — 0.82 nằm giữa ngưỡng Cảnh báo (0.85) và Nghiêm trọng (0.80) nên chỉ ở mức Cảnh báo.
GSChart.line('chart-power', {
  height: 180, labels: hLabels, yUnit: '', startAtZero: false,
  series: [{ name: 'Hệ số công suất', color: 'var(--primary)', data: [0.93, 0.94, 0.92, 0.96, 0.94, 0.97, 0.95, 0.82] }],
  thresholds: [{ warningMin: 0.85, criticalMin: 0.80 }]
});
// idx cuối (7) khớp với thẻ "THD dòng điện cao: 6.2% — vượt ngưỡng 5%" (Nghiêm trọng) — 6.2 vượt
// cả ngưỡng Nghiêm trọng (6.0) nên hiển thị đúng màu đỏ khi hover/ghim.
GSChart.line('chart-thd', {
  height: 180, labels: hLabels, yUnit: '%', startAtZero: false,
  series: [{ name: 'THD điện áp', color: 'var(--primary)', data: [2.1, 2.4, 2.2, 2.6, 2.3, 2.8, 2.5, 6.2] }],
  thresholds: [{ warningMax: 5, criticalMax: 6 }]
});

// Click 1 dòng sự kiện/cảnh báo -> chuyển đúng tab và ghim điểm tương ứng trên chart để xem
// diễn biến dẫn đến sự kiện đó.
document.querySelectorAll('#voltage-events-body tr.tr-clickable, #current-issues-body tr.tr-clickable').forEach(function (row) {
  row.addEventListener('click', function () {
    var tabId = row.getAttribute('data-tab');
    var chartId = row.getAttribute('data-chart');
    var idx = Number(row.getAttribute('data-idx'));

    document.querySelectorAll('.tr-clickable').forEach(function (r) { r.classList.remove('tr-active'); });
    row.classList.add('tr-active');

    var tabBtn = document.querySelector('.tab-btn[data-tab="' + tabId + '"]');
    if (tabBtn && !tabBtn.classList.contains('active')) tabBtn.click();

    setTimeout(function () { GSChart.highlightIndex(chartId, idx); }, 60);
  });
});
