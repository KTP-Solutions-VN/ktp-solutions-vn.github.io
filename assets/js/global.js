/* ==========================================================================
   KTP Solutions — shared chrome behavior (header scroll, reveal, i18n, etc.)
   Loaded on every page BEFORE each screen's own script.js
   ========================================================================== */

/* ---- Helper dùng chung cho script của từng trang (khai báo ngoài IIFE để gọi được ngay khi nạp) ----
   KTP.en(text)        → thuộc tính data-en="…" (chữ tiếng Anh cho nút VI/EN), rỗng nếu không có bản dịch
   KTP.domainIcon(slug) → icon SVG theo lĩnh vực (dự án: hospitality / industrial / healthcare / logistics / fintech / environment;
                          sản phẩm / giải pháp thêm: sports / payments / ecommerce / cloud / media)
   KTP.domainBadge(da)  → badge lĩnh vực có icon, chữ song ngữ (da: 1 phần tử DATA_DU_AN)
   KTP.productCard(p, root)    → thẻ nhỏ "Sản phẩm của chúng tôi" (1 phần tử DATA_SAN_PHAM): ảnh chụp (có anh_phu thì bấm mở hộp xem ảnh,
                                 không thì link ra website), badge loại + lĩnh vực, mô tả, chip hạng mục, nút "Yêu cầu demo" (sang Liên hệ,
                                 tự điền tên sản phẩm) + "Xem <website>". root: tiền tố tới gốc site ("", "../../")
   KTP.solutionCard(p, root)   → thẻ cùng kiểu cho 1 giải pháp đang chạy của khách (DATA_GIAI_PHAP): badge "Đã triển khai"
   KTP.prototypeCard(da, root) → thẻ cùng kiểu cho 1 prototype (DATA_DU_AN): badge "Bản mẫu", nút Playground bản mẫu + Chi tiết
                                 (data-kind="san-pham" cho sản phẩm, "giai-phap" cho giải pháp + bản mẫu, để lọc). Hộp xem ảnh: <dialog>
                                 dựng khi bấm lần đầu, ←/→ hoặc vuốt để chuyển ảnh, Esc / bấm nền để đóng, chữ theo ngôn ngữ đang xem
   KTP.readMore(scope)  → nút "Xem thêm / Thu gọn" cho mọi [data-readmore] trong scope (mặc định cả trang) — chỉ hiện khi chữ
                          thật sự bị cắt (line-clamp / max-height trên mobile) và không có trang chi tiết; tự gọi lúc DOMContentLoaded,
                          gọi lại sau khi vẽ thêm nội dung bằng JS
   KTP.thumb(src)       → đường dẫn bản -w1200 của ảnh bìa / ảnh chụp (ảnh khác giữ nguyên)
   KTP.srcset(src)      → thuộc tính srcset/sizes trỏ bản -w1200 (scripts/make_thumbs.py) cho ảnh bìa / ảnh chụp prototype, để điện thoại
                          không phải giải mã ảnh 2400px; ảnh khác → rỗng */
var KTP = (function () {
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  var ICONS = {
    hospitality: '<path d="M2 20V6"/><path d="M2 13h20v7"/><path d="M22 13v-1a3 3 0 0 0-3-3h-8v4"/><circle cx="6.5" cy="10" r="2"/>',
    industrial: '<path d="M2 20h20"/><path d="M4 20V10l5 3v-3l5 3V5h4v15"/><path d="M8 17h1M12 17h1"/>',
    healthcare: '<path d="M20.4 4.6a5.4 5.4 0 0 0-7.6 0L12 5.4l-.8-.8a5.4 5.4 0 0 0-7.6 7.6L12 20.6l8.4-8.4a5.4 5.4 0 0 0 0-7.6z"/><path d="M3.5 12h4l1.5-2.5 3 5 1.5-2.5h7"/>',
    logistics: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    sports: '<circle cx="12" cy="12" r="10"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="12" cy="13" r="1"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>',
    environment: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    fintech: '<path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M2 10h20"/><path d="M6 15h4"/>',
    payments: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
    ecommerce: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    cloud: '<path d="M12 13v8"/><path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="m8 17 4-4 4 4"/>',
    media: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'
  };
  function en(text) { return text ? ' data-en="' + esc(text) + '"' : ''; }
  function domainIcon(slug) {
    return ICONS[slug] ? '<svg class="domain-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[slug] + '</svg>' : '';
  }
  function domainBadge(da, extraStyle) {
    return '<span class="badge badge-accent badge-domain"' + (extraStyle ? ' style="' + extraStyle + '"' : '') + '>' + domainIcon(da.linh_vuc) + '<span' + en(da.nganh_en) + '>' + da.nganh + '</span></span>';
  }
  var THUMB = /(showcase\/assets\/covers|assets\/img\/(?:san-pham|giai-phap))\/([\w-]+)\.jpg$/;
  function srcset(src) {
    if (!THUMB.test(src) || /-w1200\.jpg$/.test(src)) return '';
    var w = /-event-\d\.jpg$/.test(src) ? 2000 : /-\d\.jpg$/.test(src) ? 1800 : 2400; // ảnh sự kiện 2000, ảnh chụp màn phụ (<id>-1/-2) 1800, ảnh bìa 2400
    return ' srcset="' + src.replace(/\.jpg$/, '-w1200.jpg') + ' 1200w, ' + src + ' ' + w + 'w" sizes="(max-width: 860px) 100vw, 50vw"';
  }
  function thumb(src) { return THUMB.test(src) && !/-w1200\.jpg$/.test(src) ? src.replace(/\.jpg$/, '-w1200.jpg') : src; } // bản -w1200 (nếu có)
  var SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICON_EXT = SVG + '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
  var ICON_REQ = SVG + '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var ICON_SHOTS = SVG + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/></svg>';
  function tags(list) {
    return list && list.length ? '<ul class="live-card__tags">' + list.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '';
  }
  // ảnh bìa + ảnh phụ của thẻ → thuộc tính data-shots (rê chuột vào thẻ thì ảnh tự đổi, initCardShots); 1 ảnh thì rỗng
  function shots(item, root) {
    var list = [item.anh].concat((item.anh_phu || []).map(function (a) { return a.anh; }));
    return list.length > 1 ? ' data-shots="' + esc(list.map(function (s) { return root + s; }).join('|')) + '"' : '';
  }
  var LIVE = {
    'san-pham': { badge: '<span class="badge badge-kind badge-kind--product" data-en="Our product">Sản phẩm</span>', demo: 'yeu-cau-demo-san-pham' },
    'giai-phap': { badge: '<span class="badge badge-kind" data-en="Live">Đã triển khai</span>', demo: 'yeu-cau-demo' }
  };
  function productCard(p, root) { return liveCard(p, root, 'san-pham'); }
  function solutionCard(p, root) { return liveCard(p, root, 'giai-phap'); }
  function liveCard(p, root, kind) {
    var name = p.ten.split(' — ')[0], host = p.url ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
    var n = 1 + (p.anh_phu ? p.anh_phu.length : 0);
    var img = '<img src="' + root + p.anh + '"' + srcset(root + p.anh) + (p.anh_vi_tri ? ' style="object-position:' + p.anh_vi_tri + '"' : '') + ' alt="" loading="lazy">';
    var media = n > 1
      ? '<button type="button" class="portfolio-card__img live-card__shots" data-gallery="' + p.id + '" data-root="' + root + '"' + shots(p, root) + ' aria-label="Xem ' + n + ' ảnh chụp ' + esc(name) + '" data-en-aria-label="View ' + n + ' images of ' + esc(name) + '">' +
        img + '<span class="live-card__count" aria-hidden="true">' + ICON_SHOTS + '<span data-en="' + n + ' images">' + n + ' ảnh</span></span></button>'
      : p.url ? '<a class="portfolio-card__img" href="' + p.url + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + img + '</a>'
      : '<div class="portfolio-card__img">' + img + '</div>';
    return '<article class="card portfolio-card has-acts is-hoverable live-card" data-kind="' + kind + '">' + media +
      '<div class="portfolio-card__body">' +
      '<div class="case-card__badges">' + LIVE[kind].badge + domainBadge(p) + '</div>' +
      '<h3 class="h3 portfolio-card__title live-card__title">' + (p.url
        ? '<a href="' + p.url + '" target="_blank" rel="noopener"' + en(p.ten_en) + '>' + p.ten + '</a>'
        : '<span' + en(p.ten_en) + '>' + p.ten + '</span>') + '</h3>' +
      '<p class="live-card__desc" data-readmore' + en(p.mo_ta_en) + '>' + p.mo_ta + '</p>' + tags(p.mang) +
      '<div class="case-card__acts">' +
        '<a class="btn btn-primary" href="' + root + 'screens/lien-he/index.html?' + LIVE[kind].demo + '=' + encodeURIComponent(name) + '"><span data-en="Request a demo">Yêu cầu demo</span>' + ICON_REQ + '</a>' +
        (p.url ? '<a class="btn btn-outline" href="' + p.url + '" target="_blank" rel="noopener"><span data-en="Visit ' + host + '">Xem ' + host + '</span>' + ICON_EXT + '</a>' : '') +
      '</div></div></article>';
  }
  function prototypeCard(da, root) {
    var detail = root + 'screens/du-an/chi-tiet/index.html?slug=' + da.slug, K = window.KTPCase;
    return '<article class="card portfolio-card has-acts is-hoverable live-card" data-kind="giai-phap">' +
      '<a class="portfolio-card__img" href="' + detail + '" tabindex="-1" aria-hidden="true"' + shots(da, root) + '><img src="' + root + da.anh + '"' + srcset(root + da.anh) + ' alt="" loading="lazy"></a>' +
      '<div class="portfolio-card__body">' +
      '<div class="case-card__badges"><span class="badge badge-kind" data-en="Prototype">Bản mẫu</span>' + domainBadge(da) + K.badges(da) + '</div>' +
      '<h3 class="h3 portfolio-card__title live-card__title"><a href="' + detail + '"' + en(da.ten_du_an_en) + '>' + da.ten_du_an + '</a></h3>' +
      '<p class="live-card__desc" data-readmore' + en(da.tom_tat_en) + '>' + da.tom_tat + '</p>' + tags(da.mang) +
      '<div class="case-card__acts">' + K.demo(da, root) + '<a class="btn btn-outline" href="' + detail + '" data-en="Details">Chi tiết</a></div>' +
      '</div></article>';
  }
  /* Hộp xem ảnh của thẻ sản phẩm / giải pháp ([data-gallery] = id trong DATA_SAN_PHAM / DATA_GIAI_PHAP): ảnh bìa + anh_phu, <dialog> dựng khi bấm lần đầu */
  var gal = null;
  function galleryShow(k) {
    var list = gal.list, s;
    gal.i = (k + list.length) % list.length;
    s = list[gal.i];
    gal.img.src = window.matchMedia('(max-width: 860px)').matches ? thumb(s.src) : s.src;
    gal.img.alt = s.alt;
    gal.cap.textContent = s.alt;
    gal.num.textContent = (gal.i + 1) + ' / ' + list.length;
  }
  function galleryBuild() {
    var d = document.createElement('dialog');
    d.className = 'shot-dialog';
    d.innerHTML = '<figure class="shot-dialog__fig"><img class="shot-dialog__img" alt=""><figcaption class="shot-dialog__cap"><span class="shot-dialog__alt"></span><span class="shot-dialog__num"></span></figcaption></figure>' +
      '<button type="button" class="shot-dialog__btn shot-dialog__prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg></button>' +
      '<button type="button" class="shot-dialog__btn shot-dialog__next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg></button>' +
      '<button type="button" class="shot-dialog__btn shot-dialog__close" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>';
    document.body.appendChild(d);
    gal = { dlg: d, img: d.querySelector('.shot-dialog__img'), cap: d.querySelector('.shot-dialog__alt'), num: d.querySelector('.shot-dialog__num'), list: [], i: 0, x: null };
    d.querySelector('.shot-dialog__prev').addEventListener('click', function () { galleryShow(gal.i - 1); });
    d.querySelector('.shot-dialog__next').addEventListener('click', function () { galleryShow(gal.i + 1); });
    d.querySelector('.shot-dialog__close').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); // bấm ra nền tối
    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') galleryShow(gal.i - 1);
      else if (e.key === 'ArrowRight') galleryShow(gal.i + 1);
    });
    d.addEventListener('touchstart', function (e) { gal.x = e.touches[0].clientX; }, { passive: true });
    d.addEventListener('touchend', function (e) {
      var dx = gal.x === null ? 0 : e.changedTouches[0].clientX - gal.x;
      if (Math.abs(dx) > 40) galleryShow(gal.i + (dx < 0 ? 1 : -1));
      gal.x = null;
    });
    // Đóng hộp: mở bằng bàn phím thì trả focus (có viền) về nút ảnh; mở bằng chuột / chạm thì bỏ focus để ảnh không còn viền
    // (.is-mouse che viền trong lúc trình duyệt tự trả focus, trước khi sự kiện close chạy)
    d.addEventListener('close', function () {
      var btn = gal.opener;
      document.documentElement.classList.remove('is-dialog-open');
      if (!btn) return;
      if (btn.classList.contains('is-mouse')) btn.blur();
      else btn.focus({ preventScroll: true });
      btn.classList.remove('is-mouse');
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-gallery]');
    if (!btn) return;
    var all = [].concat(typeof DATA_SAN_PHAM === 'undefined' ? [] : DATA_SAN_PHAM, typeof DATA_GIAI_PHAP === 'undefined' ? [] : DATA_GIAI_PHAP);
    var p = all.filter(function (x) { return x.id === btn.dataset.gallery; })[0];
    if (!p) return;
    var isEn = document.documentElement.getAttribute('data-lang') === 'en', root = btn.dataset.root || '';
    if (!gal) galleryBuild();
    gal.opener = btn;
    btn.classList.toggle('is-mouse', e.detail > 0); // click từ bàn phím (Enter / Space) có detail = 0
    gal.list = [p].concat(p.anh_phu || []).map(function (s) { return { src: root + s.anh, alt: (isEn && s.anh_alt_en) || s.anh_alt }; });
    gal.dlg.setAttribute('aria-label', isEn ? 'Screenshots: ' + p.ten.split(' — ')[0] : 'Ảnh chụp: ' + p.ten.split(' — ')[0]);
    gal.dlg.querySelector('.shot-dialog__prev').setAttribute('aria-label', isEn ? 'Previous image' : 'Ảnh trước');
    gal.dlg.querySelector('.shot-dialog__next').setAttribute('aria-label', isEn ? 'Next image' : 'Ảnh sau');
    gal.dlg.querySelector('.shot-dialog__close').setAttribute('aria-label', isEn ? 'Close' : 'Đóng');
    galleryShow(+btn.dataset.shot || 0); // mở đúng ảnh thẻ đang hiện (ảnh tự đổi khi rê chuột)
    document.documentElement.classList.add('is-dialog-open');
    gal.dlg.showModal();
  });
  /* Xem thêm / Thu gọn: nút đặt ngay sau phần tử; nhãn gồm 2 span có data-en nên nút VI/EN đổi được, CSS hiện span theo aria-expanded.
     Kiểm lại khi đổi kích thước màn hình và khi đổi ngôn ngữ (độ dài chữ khác nhau). */
  var rmSeq = 0, rmBound = false;
  function rmCheck(el) {
    var btn = el._rmBtn;
    if (el.classList.contains('is-expanded')) { btn.hidden = false; return; }
    btn.hidden = !(el.scrollHeight > el.clientHeight + 1);
  }
  function readMore(scope) {
    var list = (scope || document).querySelectorAll('[data-readmore]');
    Array.prototype.forEach.call(list, function (el) {
      if (!el._rmBtn) {
        if (!el.id) el.id = 'rm-' + (++rmSeq);
        var btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'readmore-btn'; btn.hidden = true;
        btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', el.id);
        btn.innerHTML = '<span class="readmore-btn__more" data-en="Read more">Xem thêm</span><span class="readmore-btn__less" data-en="Show less">Thu gọn</span>';
        if (document.documentElement.getAttribute('data-lang') === 'en') {
          btn.querySelectorAll('[data-en]').forEach(function (s) { s.dataset.vi = s.innerHTML; s.innerHTML = s.dataset.en; });
        }
        btn.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation(); // nằm trong thẻ có link → không mở link
          var open = el.classList.toggle('is-expanded');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
          if (!open) rmCheck(el);
        });
        el.insertAdjacentElement('afterend', btn);
        el._rmBtn = btn;
      }
      rmCheck(el);
    });
    if (!rmBound) {
      rmBound = true;
      var t;
      var recheck = function () { clearTimeout(t); t = setTimeout(function () { readMore(); }, 150); };
      window.addEventListener('resize', recheck, { passive: true });
      new MutationObserver(recheck).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
      window.addEventListener('load', recheck);
    }
  }
  return { en: en, domainIcon: domainIcon, domainBadge: domainBadge, productCard: productCard, solutionCard: solutionCard, prototypeCard: prototypeCard, srcset: srcset, thumb: thumb, readMore: readMore };
})();

/* ---- Case-study helpers (CR-01 / CR-02) — trang chủ, Dự án, Chi tiết dự án, trang dịch vụ Tư vấn. Song ngữ qua data-en.
   KTPCase.badges(da)            → badge thị trường (khác Việt Nam) + badge "Đang đồng hành"; bản ghi không có trường thì rỗng
   KTPCase.tbc(s) / plain(s)     → chuỗi "[cần xác nhận: …]" thành nhãn cảnh báo / bỏ marker (meta, plain text)
   KTPCase.demo(da, root, extra) → nút xem thử: playground bản mẫu (có `playground`) → "Live demo" (có `demo_url`)
                                   → "Request for demo" (sang Liên hệ, tự điền yêu cầu). root: tiền tố tới gốc site ("", "../"…) */
var KTPCase = window.KTPCase = (function () {
  var en = KTP.en;
  var GLOBE = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  var TBC_RE = /\[cần xác nhận:?\s*([^\]]*)\]/g;
  var ICON_FULL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>';
  var ICON_EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
  var ICON_REQ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="14" rx="2"/><polygon points="10 8.5 15 11 10 13.5 10 8.5"/><line x1="8" y1="21" x2="16" y2="21"/></svg>';
  var attr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); };
  return {
    badges: function (da) {
      var out = '';
      if (da.thi_truong && da.thi_truong !== 'Việt Nam') out += '<span class="badge badge-market">' + GLOBE + '<span' + en(da.thi_truong_en) + '>' + da.thi_truong + '</span></span>';
      if (da.trang_thai === 'dang-dong-hanh') out += '<span class="badge badge-ongoing"><span class="badge-ongoing__dot" aria-hidden="true"></span><span data-en="Ongoing partnership">Đang đồng hành</span></span>';
      return out;
    },
    tbc: function (s) {
      return String(s).replace(TBC_RE, function (_, note) {
        return '<span class="tbc-flag" title="Nội dung chưa được KTP xác nhận">Cần xác nhận' + (note ? ': ' + note : '') + '</span>';
      });
    },
    plain: function (s) { return String(s).replace(TBC_RE, '').replace(/\s{2,}/g, ' ').trim(); },
    demo: function (da, root, extra) {
      extra = extra ? ' ' + extra : '';
      root = root || '';
      if (da.playground) {
        return '<a class="btn btn-primary btn-demo' + extra + '" href="' + root + da.playground + '"><span data-en="Try the playground">Playground bản mẫu</span> ' + ICON_FULL + '</a>';
      }
      if (da.demo_url) {
        return '<a class="btn btn-accent btn-demo' + extra + '" href="' + da.demo_url + '" target="_blank" rel="noopener noreferrer" aria-label="Live demo: ' + attr(da.ten_du_an) + '">Live demo ' + ICON_EXT + '</a>';
      }
      return '<a class="btn btn-outline btn-demo' + extra + '" href="' + root + 'screens/lien-he/index.html?yeu-cau-demo=' + encodeURIComponent(da.ten_du_an) + '">Request for demo ' + ICON_REQ + '</a>';
    }
  };
})();

(function () {
  'use strict';

  /* ---- Sticky header: transparent -> solid on scroll ---- */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var solidFromStart = header.dataset.solid === 'true';
    function update() {
      if (solidFromStart || window.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---- Mobile nav drawer ---- */
  function initMobileNav() {
    var burger = document.querySelector('.site-header__burger');
    var drawer = document.querySelector('.mobile-nav');
    var closeBtn = document.querySelector('.mobile-nav__close');
    if (!burger || !drawer) return;
    if (!drawer.id) drawer.id = 'mobile-nav';
    burger.setAttribute('aria-controls', drawer.id);
    burger.setAttribute('aria-expanded', 'false');
    // mở / đóng: khoá cuộn trang nền, cập nhật aria-expanded, trả focus về nút burger khi đóng
    function setOpen(open) {
      if (drawer.classList.contains('is-open') === open) return;
      drawer.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.classList.toggle('is-nav-open', open);
      (open ? (closeBtn || drawer) : burger).focus({ preventScroll: true });
    }
    burger.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    var here = location.pathname.replace(/index\.html$/, '');
    drawer.querySelectorAll('a').forEach(function (a) {
      // đánh dấu trang đang xem (so theo thư mục, bỏ index.html; không áp cho nút CTA)
      if (!a.classList.contains('btn') && a.pathname.replace(/index\.html$/, '') === here) a.setAttribute('aria-current', 'page');
      a.addEventListener('click', function () { setOpen(false); });
    });
  }

  /* ---- Scroll-reveal via IntersectionObserver (motivated: guides reading order) ---- */
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    // Khối đã trong màn hình lúc mở trang: hiện ngay, không ẩn rồi fade lại (tránh nháy nội dung khi chuyển trang)
    var vh = window.innerHeight || document.documentElement.clientHeight;
    els = Array.prototype.filter.call(els, function (el) {
      if (el.getBoundingClientRect().top < vh * 0.9) { el.classList.add('is-instant', 'is-visible'); return false; }
      return true;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- Count-up for stat numbers (runs once when entering viewport) ---- */
  function initCountUp() {
    var els = document.querySelectorAll('[data-countup]');
    if (!els.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.dataset.countup, 10) || 0;
        var suffix = el.dataset.suffix || '';
        var duration = 1400;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.textContent = target + suffix;
        } else {
          requestAnimationFrame(step);
        }
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- Accordion (FAQ) ---- */
  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.accordion-item');
        item.classList.toggle('is-open');
      });
    });
  }

  /* ---- Tabs (service detail pages) ---- */
  function initTabs() {
    document.querySelectorAll('.tabs').forEach(function (tabGroup) {
      var tabs = tabGroup.querySelectorAll('.tab');
      var panels = document.querySelectorAll('[data-tab-panel][data-tab-group="' + tabGroup.dataset.tabGroup + '"]');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) { t.classList.remove('is-active'); });
          tab.classList.add('is-active');
          panels.forEach(function (p) { p.hidden = p.dataset.tabPanel !== tab.dataset.tab; });
        });
      });
    });
  }

  /* ---- Simple VI/EN toggle for elements carrying data-en ---- */
  function initLangToggle() {
    var toggle = document.querySelector('.lang-toggle');
    if (!toggle) return;
    var buttons = toggle.querySelectorAll('button');
    var stored = 'vi';
    try { stored = localStorage.getItem('ktp_lang') || 'vi'; } catch (e) {}

    function apply(lang) {
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.lang = lang; // trình đọc màn hình / dịch tự động biết ngôn ngữ đang hiển thị
      document.querySelectorAll('[data-en]').forEach(function (el) {
        if (!el.dataset.vi) el.dataset.vi = el.innerHTML;
        el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.vi;
      });
      // Swap placeholder attributes
      document.querySelectorAll('[data-en-placeholder]').forEach(function (el) {
        if (!el.dataset.viPlaceholder) el.dataset.viPlaceholder = el.placeholder || '';
        el.placeholder = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.viPlaceholder;
      });
      // Swap aria-label attributes
      document.querySelectorAll('[data-en-aria-label]').forEach(function (el) {
        if (!el.dataset.viAriaLabel) el.dataset.viAriaLabel = el.getAttribute('aria-label') || '';
        el.setAttribute('aria-label', lang === 'en' ? el.dataset.enAriaLabel : el.dataset.viAriaLabel);
      });
      buttons.forEach(function (b) { b.classList.toggle('is-active', b.dataset.lang === lang); });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.dataset.lang;
        try { localStorage.setItem('ktp_lang', lang); } catch (e) {}
        apply(lang);
      });
    });

    apply(stored);
  }

  /* ---- Light / dark theme (mặc định dark). Thuộc tính data-theme đã được script nhỏ trong <head> đặt sẵn
     trước khi vẽ trang; ở đây chỉ chèn nút đổi theme và đổi logo header (logo trắng chỉ hợp nền tối) ---- */
  function initThemeToggle() {
    var root = document.documentElement;
    var logo = document.querySelector('.site-header__logo img');
    var actions = document.querySelector('.site-header__actions');
    function apply(theme) {
      if (theme === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
      if (logo) logo.src = logo.src.replace(theme === 'light' ? 'ktp-logo-white.svg' : /ktp-logo\.svg$/, theme === 'light' ? 'ktp-logo.svg' : 'ktp-logo-white.svg');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = theme === 'light' ? '#FFFFFF' : '#0A0D1A';
    }
    apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    if (!actions) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.innerHTML =
      '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
      '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    function label() {
      var en = root.getAttribute('data-lang') === 'en', light = root.getAttribute('data-theme') === 'light';
      var t = light ? (en ? 'Switch to dark theme' : 'Chuyển sang giao diện tối') : (en ? 'Switch to light theme' : 'Chuyển sang giao diện sáng');
      btn.setAttribute('aria-label', t);
      btn.title = t;
    }
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('ktp_theme', next); } catch (e) {}
      apply(next);
      label();
    });
    actions.insertBefore(btn, actions.firstChild);
    label();
    new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
  }

  /* ---- Tiết kiệm pin: dừng animation CSS lặp vô hạn khi section của nó ra khỏi màn hình hoặc tab bị ẩn.
     Animation vẫn chạy trên GPU/CPU kể cả khi không nhìn thấy → điện thoại nóng khi lướt. Section ngoài khung nhìn
     có class .is-offscreen, tab ẩn có html.is-page-hidden; CSS đặt animation-play-state: paused cho cả cây con. */
  function initAnimationPause() {
    var root = document.documentElement;
    document.addEventListener('visibilitychange', function () { root.classList.toggle('is-page-hidden', document.hidden); });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-offscreen', !e.isIntersecting); });
    }, { rootMargin: '100px 0px' });
    // section ngoài cùng (không lồng trong section khác) + footer; khối lồng bên trong dừng theo section chứa nó
    document.querySelectorAll('section, footer').forEach(function (el) {
      if (!el.parentElement.closest('section')) io.observe(el);
    });
  }

  /* ---- Thẻ sản phẩm / bản mẫu có nhiều ảnh ([data-shots], KTP.productCard / prototypeCard): rê chuột vào thẻ thì ảnh tự đổi
     mỗi 3 giây (mờ dần sang ảnh sau), rời chuột thì về ảnh bìa. Chỉ gắn khi có chuột thật; ảnh sau dùng bản -w1200, tải khi rê chuột
     lần đầu; bộ đếm dừng khi rời thẻ và bỏ qua khi tab ẩn. data-shot = ảnh đang hiện để hộp xem ảnh mở đúng ảnh đó. ---- */
  function initCardShots() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.live-card [data-shots]').forEach(function (box) {
      var card = box.closest('.live-card'), urls = box.getAttribute('data-shots').split('|'), imgs = null, cur = 0, timer = null;
      function show(k) {
        cur = k;
        box.dataset.shot = k;
        imgs.forEach(function (im, j) { if (j) im.classList.toggle('is-on', j === k); });
      }
      card.addEventListener('mouseenter', function () {
        if (!imgs) {
          var prev = box.querySelector('img');
          imgs = [prev].concat(urls.slice(1).map(function (u) {
            var im = document.createElement('img');
            im.className = 'live-card__alt';
            im.alt = '';
            im.decoding = 'async';
            im.src = KTP.thumb(u);
            prev.insertAdjacentElement('afterend', im);
            prev = im;
            return im;
          }));
        }
        clearInterval(timer);
        timer = setInterval(function () { if (!document.hidden) show((cur + 1) % imgs.length); }, 3000);
      });
      card.addEventListener('mouseleave', function () {
        clearInterval(timer);
        if (imgs) show(0);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCardShots();
    initAnimationPause();
    initThemeToggle();
    initHeaderScroll();
    initMobileNav();
    initScrollReveal();
    initCountUp();
    initAccordion();
    initTabs();
    initLangToggle();
    KTP.readMore();
  });
})();
