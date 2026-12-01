document.getElementById('device-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var fields = ['f-name', 'f-type', 'f-station'];
  var valid = true;
  fields.forEach(function (id) {
    var el = document.getElementById(id);
    var wrap = el.closest('.field');
    if (!el.value) { wrap.classList.add('has-error'); valid = false; }
    else { wrap.classList.remove('has-error'); }
  });
  if (!valid) return;

  var record = {
    name: document.getElementById('f-name').value,
    type: document.getElementById('f-type').value,
    brand: (document.getElementById('f-brand').value || '—') + ' · ' + (document.getElementById('f-model').value || '—'),
    station: document.getElementById('f-station').value,
    risk: 5,
    status: { 'Hoạt động': 'ok', 'Cần hiệu chuẩn': 'warning', 'Ngừng hoạt động': 'error' }[document.getElementById('f-status').value]
  };
  var extra = JSON.parse(localStorage.getItem('thietbi_data') || '[]');
  extra.unshift(record);
  localStorage.setItem('thietbi_data', JSON.stringify(extra));
  showToast('Tạo thành công thiết bị');
  setTimeout(function () { window.location.href = '../thiet-bi-cam-bien/index.html'; }, 600);
});
