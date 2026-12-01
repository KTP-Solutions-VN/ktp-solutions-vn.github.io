document.getElementById('station-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var fields = ['f-name', 'f-area', 'f-type'];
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
    area: document.getElementById('f-area').value,
    type: document.getElementById('f-type').value,
    capacity: document.getElementById('f-capacity').value || '—',
    status: { 'Hoạt động': 'ok', 'Cần bảo trì': 'warning', 'Ngừng hoạt động': 'error' }[document.getElementById('f-status').value]
  };
  var extra = JSON.parse(localStorage.getItem('tram_data') || '[]');
  extra.unshift(record);
  localStorage.setItem('tram_data', JSON.stringify(extra));
  showToast('Tạo thành công trạm quan trắc');
  setTimeout(function () { window.location.href = '../tram-quan-trac/index.html'; }, 600);
});
