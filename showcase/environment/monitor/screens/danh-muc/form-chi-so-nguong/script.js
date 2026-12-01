// Dữ liệu mẫu khớp với bảng "Thông số đo & ngưỡng" — dùng để prefill khi sửa
// (?id=...) và làm nguồn tham chiếu canonical cho charts.js ở các màn hình giám sát khác.
var CANONICAL = {
  ph: { name: 'pH', group: 'Nước thải', unit: '', standard: 'QCVN 40:2011/BTNMT', warnMin: 5.5, warnMax: 9, critMin: 5.0, critMax: 9.5 },
  cod: { name: 'COD', group: 'Nước thải', unit: 'mg/L', standard: 'QCVN 40:2011/BTNMT', warnMax: 100, critMax: 150 },
  tss: { name: 'TSS', group: 'Nước thải', unit: 'mg/L', standard: 'QCVN 40:2011/BTNMT', warnMax: 60, critMax: 90 },
  dust: { name: 'Bụi (PM)', group: 'Khí thải', unit: 'mg/Nm³', standard: 'QCVN 19:2009/BTNMT', warnMax: 200, critMax: 250 },
  so2: { name: 'SO2', group: 'Khí thải', unit: 'mg/Nm³', standard: 'QCVN 19:2009/BTNMT', warnMax: 300, critMax: 310 },
  power: { name: 'Hệ số công suất', group: 'Điện', unit: '', standard: 'Nội bộ khách hàng', warnMin: 0.85, critMin: 0.80 }
};

var qs = new URLSearchParams(window.location.search);
var preset = CANONICAL[qs.get('id')];
if (preset) {
  document.getElementById('f-name').value = preset.name;
  document.getElementById('f-group').value = preset.group;
  document.getElementById('f-unit').value = preset.unit || '';
  document.getElementById('f-standard').value = preset.standard || '';
  if (preset.warnMin != null) document.getElementById('f-warn-min').value = preset.warnMin;
  if (preset.warnMax != null) document.getElementById('f-warn-max').value = preset.warnMax;
  if (preset.critMin != null) document.getElementById('f-crit-min').value = preset.critMin;
  if (preset.critMax != null) document.getElementById('f-crit-max').value = preset.critMax;
}

function numOrNull(id) {
  var v = document.getElementById(id).value;
  return v === '' ? null : parseFloat(v);
}
function fmtBadge(min, max, cls) {
  if (min == null && max == null) return '';
  var text = min != null && max != null ? min + ' – ' + max : (max != null ? '≤ ' + max : '≥ ' + min);
  return '<span class="badge ' + cls + '">' + text + '</span>';
}
function updatePreview() {
  var html = fmtBadge(numOrNull('f-warn-min'), numOrNull('f-warn-max'), 'badge-warning') +
    fmtBadge(numOrNull('f-crit-min'), numOrNull('f-crit-max'), 'badge-error');
  document.getElementById('threshold-preview').innerHTML = html ||
    '<span class="text-muted" style="font-size:13px">Nhập giá trị ngưỡng để xem trước</span>';
}
['f-warn-min', 'f-warn-max', 'f-crit-min', 'f-crit-max'].forEach(function (id) {
  document.getElementById(id).addEventListener('input', updatePreview);
});
updatePreview();

document.getElementById('param-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var wMin = numOrNull('f-warn-min'), wMax = numOrNull('f-warn-max');
  if (wMin == null && wMax == null) {
    showToast('Vui lòng nhập ít nhất 1 giá trị cho Ngưỡng cảnh báo', 'error');
    return;
  }
  showToast('Đã lưu chỉ số và ngưỡng cảnh báo');
  setTimeout(function () { window.location.href = '../chi-so-nguong-canh-bao/index.html'; }, 600);
});
