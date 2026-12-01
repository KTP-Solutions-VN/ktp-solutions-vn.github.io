document.getElementById('chem-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var activePanel = document.querySelector('.tab-panel.active').id;
  var chemField = activePanel === 'tx-nhap' ? document.getElementById('f-chem') : document.getElementById('f-chem2');
  var wrap = chemField.closest('.field');
  if (activePanel === 'tx-nhap' && !chemField.value) {
    wrap.classList.add('has-error');
    return;
  }
  wrap.classList.remove('has-error');

  var extra = JSON.parse(localStorage.getItem('hoachat_data') || '[]');
  extra.unshift({ type: activePanel === 'tx-nhap' ? 'Nhập' : 'Xuất', chem: chemField.value || '(chưa chọn)', date: 'Vừa xong' });
  localStorage.setItem('hoachat_data', JSON.stringify(extra));

  showToast(activePanel === 'tx-nhap' ? 'Ghi nhận nhập kho thành công' : 'Ghi nhận xuất sử dụng thành công');
  setTimeout(function () { window.location.href = '../quan-ly-hoa-chat/index.html'; }, 600);
});
