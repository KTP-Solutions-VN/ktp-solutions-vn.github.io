GSChart.line('report-chart', {
  height: 200,
  labels: ['30/07', '02/08', '05/08', '08/08', '11/08', '14/08', '17/08', '20/08', '23/08', '26/08', '29/08'],
  series: [
    { name: 'COD', color: 'var(--primary)', data: [72, 65, 70, 58, 62, 50, 55, 45, 48, 40, 44] },
    { name: 'TSS', color: 'var(--accent)', data: [38, 34, 40, 30, 32, 26, 29, 22, 25, 20, 23] }
  ],
  thresholds: [
    { series: 'COD', warningMax: 100, criticalMax: 150 },
    { series: 'TSS', warningMax: 60, criticalMax: 100 }
  ]
});

document.getElementById('export-pdf').addEventListener('click', function () {
  showToast('Đang tạo báo cáo PDF... hoàn tất trong giây lát');
});
document.getElementById('export-excel').addEventListener('click', function () {
  showToast('Đang tạo báo cáo Excel... hoàn tất trong giây lát');
});
