// EcoPulse — shared chrome behavior (sidebar collapse, accordion, toast)
(function () {
  var ICONS = {
    home: 'M3 12l9-9 9 9M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10',
    activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0',
    chart: 'M3 3v18h18M7 15l4-6 3 3 5-8',
    droplet: 'M12 2s7 7.58 7 12a7 7 0 1 1-14 0c0-4.42 7-12 7-12z',
    database: 'M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3zM3 6v6c0 1.66 4.03 3 9 3s9-1.34 9-3V6M3 12v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6',
    settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.44.71.74 1.22.9.17.05.34.08.51.1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    chevron: 'M9 18l6-6-6-6',
    signal: 'M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4',
    camera: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    flask: 'M9 3h6M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3',
    layers: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    fileText: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
    sun: 'M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42 M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
    moon: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'
  };
  function svgIcon(name, cls) {
    var d = ICONS[name] || ICONS.home;
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
  }
  window.svgIcon = svgIcon;

  var NAV_STRUCTURE = [
    { id: 'dashboard', label: 'Tổng quan vận hành', icon: 'home', href: 'dashboard/tong-quan/index.html' },
    { id: 'giam-sat', label: 'Theo dõi', icon: 'activity', items: [
      { id: 'dashboard-theo-tram', label: 'Theo dõi từng trạm', href: 'giam-sat/dashboard-theo-tram/index.html' },
      { id: 'chat-luong-dien', label: 'Theo dõi chất lượng điện năng', href: 'giam-sat/chat-luong-dien/index.html' },
      { id: 'giam-sat-camera', label: 'Camera hiện trường', href: 'camera/giam-sat-camera/index.html' },
      { id: 'trang-thai-ket-noi', label: 'Tình trạng đường truyền', href: 'thu-thap-du-lieu/trang-thai-ket-noi/index.html' }
    ]},
    { id: 'canh-bao', label: 'Sự cố', icon: 'bell', items: [
      { id: 'danh-sach-canh-bao', label: 'Cảnh báo vượt ngưỡng', href: 'canh-bao/danh-sach-canh-bao/index.html' }
    ]},
    { id: 'bao-cao-phan-tich', label: 'Phân tích & báo cáo', icon: 'chart', items: [
      { id: 'bao-cao', label: 'Lập báo cáo', href: 'bao-cao/bao-cao/index.html' },
      { id: 'lich-su-xu-huong', label: 'Tra cứu dữ liệu & xu hướng', href: 'lich-su-phan-tich/lich-su-xu-huong/index.html' }
    ]},
    { id: 'van-hanh-chi-phi', label: 'Vận hành nhà máy', icon: 'droplet', items: [
      { id: 'quan-ly-bun-thai', label: 'Sổ theo dõi bùn thải', href: 'bun-thai/quan-ly-bun-thai/index.html' },
      { id: 'quan-ly-hoa-chat', label: 'Kho hóa chất', href: 'hoa-chat/quan-ly-hoa-chat/index.html' }
    ]},
    { id: 'du-lieu-chu', label: 'Dữ liệu nền', icon: 'database', items: [
      { id: 'danh-muc', label: 'Danh mục dữ liệu', submenu: true, items: [
        { id: 'khu-vuc-nha-may', label: 'Nhà máy & khu vực', href: 'danh-muc/khu-vuc-nha-may/index.html' },
        { id: 'tram-quan-trac', label: 'Trạm đo', href: 'danh-muc/tram-quan-trac/index.html' },
        { id: 'thiet-bi-cam-bien', label: 'Cảm biến & thiết bị', href: 'danh-muc/thiet-bi-cam-bien/index.html' },
        { id: 'chi-so-nguong-canh-bao', label: 'Thông số đo & ngưỡng', href: 'danh-muc/chi-so-nguong-canh-bao/index.html' }
      ]}
    ]},
    { id: 'quan-tri-he-thong', label: 'Quản trị', icon: 'settings', items: [
      { id: 'quan-ly-nguoi-dung', label: 'Tài khoản & phân quyền', href: 'nguoi-dung/quan-ly-nguoi-dung/index.html' },
      { id: 'cau-hinh-he-thong', label: 'Thiết lập hệ thống', href: 'cau-hinh/cau-hinh-he-thong/index.html' },
      { id: 'nhat-ky-he-thong', label: 'Nhật ký hoạt động', href: 'nhat-ky/nhat-ky-he-thong/index.html' }
    ]}
  ];

  function buildSubItem(item, base, activeId) {
    var isActive = item.id === activeId;
    return '<a class="nav-subitem' + (isActive ? ' active' : '') + '" href="' + base + item.href + '">' +
      '<span>' + item.label + '</span></a>';
  }

  function buildNestedSubmenu(item, base, activeId) {
    var hasActive = item.items.some(function (i) { return i.id === activeId; });
    var flyout = '<div class="nav-flyout"><div class="nav-flyout-title">' + item.label + '</div>' +
      item.items.map(function (i) { return '<a href="' + base + i.href + '">' + i.label + '</a>'; }).join('') + '</div>';
    return '<div class="nav-item-wrap">' +
      '<div class="nav-group nested' + (hasActive ? ' open' : '') + '">' +
      '<button type="button" class="nav-group-toggle nav-subitem" style="padding-left:12px">' +
      '<span>' + item.label + '</span>' + svgIcon('chevron', 'chev') + '</button>' +
      '<div class="nav-group-children">' + item.items.map(function (i) { return buildSubItem(i, base, activeId); }).join('') + '</div>' +
      '</div>' + flyout + '</div>';
  }

  function buildGroup(group, base, activeId) {
    var hasActive = group.items.some(function (i) {
      return i.id === activeId || (i.items && i.items.some(function (s) { return s.id === activeId; }));
    });
    var childrenHtml = group.items.map(function (item) {
      if (item.submenu) return buildNestedSubmenu(item, base, activeId);
      return buildSubItem(item, base, activeId);
    }).join('');
    var flyoutList = [];
    group.items.forEach(function (item) {
      if (item.submenu) { flyoutList = flyoutList.concat(item.items); }
      else { flyoutList.push(item); }
    });
    var flyout = '<div class="nav-flyout"><div class="nav-flyout-title">' + group.label + '</div>' +
      flyoutList.map(function (i) { return '<a href="' + base + i.href + '">' + i.label + '</a>'; }).join('') + '</div>';
    return '<div class="nav-item-wrap"><div class="nav-group' + (hasActive ? ' open' : '') + '">' +
      '<button type="button" class="nav-group-toggle">' + svgIcon(group.icon) +
      '<span>' + group.label + '</span>' + svgIcon('chevron', 'chev') + '</button>' +
      '<div class="nav-group-children">' + childrenHtml + '</div></div>' + flyout + '</div>';
  }

  window.renderSidebar = function (base, activeId) {
    var root = document.getElementById('sidebar-root');
    if (!root) return;
    var html = '<aside class="sidebar">' +
      '<a class="sidebar-brand" href="' + base + 'dashboard/tong-quan/index.html">' +
      '<span class="brand-mark">E</span><span class="brand-name">EcoPulse</span></a>' +
      '<nav class="sidebar-nav">';
    NAV_STRUCTURE.forEach(function (entry) {
      if (entry.href) {
        var isActive = entry.id === activeId;
        html += '<div class="nav-item-wrap"><a class="nav-item' + (isActive ? ' active' : '') + '" href="' + base + entry.href + '">' +
          svgIcon(entry.icon) + '<span>' + entry.label + '</span></a>' +
          '<div class="nav-tip">' + entry.label + '</div></div>';
      } else {
        html += buildGroup(entry, base, activeId);
      }
    });
    html += '</nav>' +
      '<div class="sidebar-footer"><div class="nav-item-wrap">' +
      '<a class="nav-item" href="' + base + 'auth/dang-nhap/index.html">' + svgIcon('logout') + '<span>Đăng xuất</span></a>' +
      '<div class="nav-tip">Đăng xuất</div></div></div>' +
      '</aside>' +
      '<button type="button" class="sidebar-toggle-btn" aria-label="Thu gọn/mở rộng menu">' + svgIcon('chevron') + '<div class="nav-tip">Thu gọn menu</div></button>';
    root.outerHTML = html;
  };

  function initSidebar() {
    var sidebar = document.querySelector('.sidebar');
    var toggleBtn = document.querySelector('.sidebar-toggle-btn');
    if (!sidebar) return;

    var collapsed = localStorage.getItem('sidebar_collapsed') === '1';
    if (collapsed) {
      sidebar.classList.add('collapsed');
      document.body.classList.add('sidebar-collapsed');
    }

    if (toggleBtn) {
      var tip = toggleBtn.querySelector('.nav-tip');
      function updateTip() {
        if (tip) tip.textContent = sidebar.classList.contains('collapsed') ? 'Mở rộng menu' : 'Thu gọn menu';
      }
      updateTip();
      toggleBtn.addEventListener('click', function () {
        sidebar.classList.toggle('collapsed');
        document.body.classList.toggle('sidebar-collapsed');
        var isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebar_collapsed', isCollapsed ? '1' : '0');
        updateTip();
      });
    }

    // Accordion groups
    var groups = document.querySelectorAll('.nav-group');
    groups.forEach(function (g) {
      var toggle = g.querySelector('.nav-group-toggle');
      if (!toggle) return;
      toggle.addEventListener('click', function () {
        g.classList.toggle('open');
      });
    });

    // Auto-open the group containing the active item
    var active = document.querySelector('.nav-group .active');
    if (active) {
      var parentGroup = active.closest('.nav-group');
      if (parentGroup) parentGroup.classList.add('open');
    }
  }

  function initModals() {
    document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-open-modal');
        var modal = document.getElementById(id);
        if (modal) modal.classList.add('open');
      });
    });
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var overlay = btn.closest('.modal-overlay');
        if (overlay) overlay.classList.remove('open');
      });
    });
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('.tabs').forEach(function (tabBar) {
      var buttons = tabBar.querySelectorAll('.tab-btn');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-tab');
          var panelGroup = btn.closest('.tab-scope') || document;
          buttons.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          panelGroup.querySelectorAll('.tab-panel').forEach(function (p) {
            p.classList.toggle('active', p.id === target);
          });
        });
      });
    });
  }

  function initSettingsNav() {
    document.querySelectorAll('.settings-nav button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-panel');
        document.querySelectorAll('.settings-nav button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('.settings-panel').forEach(function (p) {
          p.classList.toggle('active', p.id === target);
        });
      });
    });
  }

  window.showToast = function (message, type) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    var toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><path d="' + (type === 'error' ? 'M12 8v4m0 4h.01M10.29 3.86l-8.18 14A2 2 0 0 0 3.82 21h16.36a2 2 0 0 0 1.71-3.14l-8.18-14a2 2 0 0 0-3.42 0z' : 'M20 6L9 17l-5-5') + '"/></svg><span>' + message + '</span>';
    wrap.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity .2s ease';
      setTimeout(function () { toast.remove(); }, 200);
    }, 2600);
  };

  function initThemeToggle() {
    var stored = localStorage.getItem('theme'); // 'light' | 'dark' | null (= follow system)
    if (stored) document.documentElement.setAttribute('data-theme', stored);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle-btn';
    btn.setAttribute('aria-label', 'Chuyển giao diện sáng/tối');
    btn.innerHTML = svgIcon('sun', 'icon-sun') + svgIcon('moon', 'icon-moon');

    var topbar = document.querySelector('.topbar');
    if (topbar) {
      topbar.insertBefore(btn, topbar.firstChild);
    } else {
      document.body.appendChild(btn);
    }

    btn.addEventListener('click', function () {
      var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var current = document.documentElement.getAttribute('data-theme') || (systemDark ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  window.initResetDemo = function (storageKeys) {
    var btn = document.querySelector('.reset-demo-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      (storageKeys || []).forEach(function (k) { localStorage.removeItem(k); });
      showToast('Đã reset dữ liệu demo');
      setTimeout(function () { location.reload(); }, 500);
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initModals();
    initTabs();
    initSettingsNav();
    initThemeToggle();
  });
})();
