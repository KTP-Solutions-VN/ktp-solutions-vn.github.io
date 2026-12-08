/* Sản phẩm của chúng tôi — lưới thẻ dựng từ DATA_SAN_PHAM (assets/data/san-pham.js) bằng KTP.productCard.
 * Dựng đồng bộ trước DOMContentLoaded để global.js áp ngôn ngữ đã chọn; bấm ảnh thẻ có nhiều ảnh chụp mở hộp xem ảnh (global.js),
 * nút "Yêu cầu demo" sang Liên hệ với ?yeu-cau-demo-san-pham=<tên sản phẩm>.
 * JSON-LD trong index.html liệt kê cùng danh sách sản phẩm (check_rules.py R6 báo khi lệch). */
(function () {
  'use strict';
  var grid = document.getElementById('product-grid');
  if (!grid || typeof DATA_SAN_PHAM === 'undefined') return;
  grid.innerHTML = DATA_SAN_PHAM.map(function (p) { return KTP.productCard(p, '../../'); }).join('');
})();
