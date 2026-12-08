/*
 * Entity: Sản phẩm của chúng tôi (phần mềm thật KTP đã xây dựng và đang vận hành — khác DATA_DU_AN là prototype white-label có playground)
 * Trường: id, ten (tên sản phẩm — mô tả ngắn; phần trước " — " là tên ngắn, điền sẵn vào form Liên hệ khi bấm "Yêu cầu demo"),
 *         url (tuỳ chọn: website đang chạy; không có thì thẻ chỉ có nút Yêu cầu demo), linh_vuc (slug icon: sports / environment / ecommerce /
 *         payments / cloud / media / industrial, xem KTP.domainIcon), nganh (nhãn lĩnh vực), anh (ảnh chụp 1440×900 @2x, lưu JPEG rộng 2400,
 *         đường dẫn tính từ gốc website), anh_vi_tri (tuỳ chọn, object-position cho ảnh không cùng tỉ lệ khung thẻ, VD "50% 62%"), anh_alt,
 *         anh_phu (tuỳ chọn: ảnh chụp thêm {anh, anh_alt, anh_alt_en}, ảnh <id>-1.jpg / -2.jpg rộng 1800 — có thì bấm ảnh thẻ mở hộp xem ảnh),
 *         mo_ta (1-2 câu: sản phẩm làm gì, chỉ những gì sản phẩm có thật), mang (string[] — chip hạng mục, tiếng Anh dùng chung 2 ngôn ngữ).
 * Song ngữ: mọi trường chữ có bản _en (ten_en, nganh_en, anh_alt_en, mo_ta_en, anh_phu[].anh_alt_en).
 * Dùng ở: trang Sản phẩm (screens/san-pham/, menu "Sản phẩm") và khối "Giải pháp đã cung cấp cho khách hàng" ở trang chủ (#giai-phap, gộp cùng
 *         prototype DATA_DU_AN), render bằng KTP.productCard(p, root) trong assets/js/global.js. Ảnh ở assets/img/san-pham/ (+ bản -w1200).
 * Nội dung VITOOL lấy từ bản stage của VITOOL, link trỏ về vitool.com.vn.
 */
const DATA_SAN_PHAM = [
  {
    id: "drop2run",
    ten: "Drop2Run — đăng trang web, tài liệu do AI tạo lên mạng trong vài giây",
    ten_en: "Drop2Run — publish AI-made pages, docs and sites in seconds",
    url: "https://dropto.run/",
    linh_vuc: "cloud",
    nganh: "Lưu trữ web & AI Agent",
    nganh_en: "Web hosting & AI agents",
    anh: "assets/img/san-pham/drop2run.jpg",
    anh_alt: "Drop2Run: danh sách site đã đăng, mỗi site có link, mã QR, lịch sử phiên bản và cài đặt",
    anh_alt_en: "Drop2Run: published sites, each with its link, QR code, version history and settings",
    anh_phu: [
      { anh: "assets/img/san-pham/drop2run-1.jpg", anh_alt: "Trang quản lý một site: kéo thả để đăng phiên bản mới, lượt truy cập 24 giờ qua và các phiên bản gần đây", anh_alt_en: "A site's dashboard: drop a folder to publish a new version, traffic for the last 24 hours and recent versions" },
      { anh: "assets/img/san-pham/drop2run-2.jpg", anh_alt: "Trang chủ Drop2Run: kéo thả thư mục hoặc tài liệu là có link ngay, không cần tài khoản", anh_alt_en: "Drop2Run home page: drop a folder or documents and get a link right away, no account needed" }
    ],
    mo_ta: "Dịch vụ lưu trữ web dạng SaaS: kéo thả trang HTML, thư mục website hoặc tài liệu (Markdown, PDF, Word, Excel) là có ngay link HTTPS, không cần build hay cấu hình. AI Agent tự đăng qua MCP, lập trình viên dùng npx drop2run hoặc GitHub Actions; mỗi site có lịch sử phiên bản, thống kê truy cập, form và góp ý ghim ngay trên trang.",
    mo_ta_en: "A web hosting SaaS: drop an HTML page, a website folder or documents (Markdown, PDF, Word, Excel) and get an HTTPS link, with no build step or configuration. AI agents publish through MCP, developers with npx drop2run or GitHub Actions; every site has version history, traffic stats, forms and comments pinned on the page.",
    mang: ["SaaS", "Static hosting", "MCP for AI agents", "CLI & CI", "Version history"]
  },
  {
    id: "viedub",
    ten: "VieDub Studio — phần mềm làm video bằng AI cho nhà sáng tạo nội dung",
    ten_en: "VieDub Studio — AI video production software for content creators",
    linh_vuc: "media",
    nganh: "Sáng tạo nội dung & AI",
    nganh_en: "Content creation & AI",
    anh: "assets/img/san-pham/viedub.jpg",
    anh_alt: "VieDub Studio: màn chính gom các công cụ làm video, ảnh, âm thanh, nghiên cứu, phát hành kênh và quản lý",
    anh_alt_en: "VieDub Studio: the home screen with every video, image and audio tool, research, channel publishing and management",
    anh_phu: [
      { anh: "assets/img/san-pham/viedub-1.jpg", anh_alt: "Khớp khẩu hình: chọn nhân vật có sẵn hoặc ảnh chân dung, ghép giọng nói thành video nói, giảng hoặc hát", anh_alt_en: "Lip sync: pick a ready-made character or a portrait photo and add a voice to make a talking, teaching or singing video" },
      { anh: "assets/img/san-pham/viedub-2.jpg", anh_alt: "Thời trang AI: luồng xử lý biến một video người mẫu và nhiều ảnh trang phục thành nhiều video", anh_alt_en: "AI fashion: a workflow that turns one model video and several outfit photos into many videos" }
    ],
    mo_ta: "Phần mềm làm video bằng AI: lồng tiếng Việt cho video nước ngoài mà vẫn giữ nhạc nền, đạo diễn AI viết kịch bản phân cảnh từ một dòng ý tưởng, review phim, video bán hàng, truyện thành video, khớp khẩu hình, thời trang AI; kèm nghiên cứu xu hướng, phân tích kênh, lên lịch và đăng YouTube, Facebook.",
    mo_ta_en: "AI video production software: Vietnamese dubbing for foreign videos that keeps the original background music, an AI director that turns a one-line idea into a scene-by-scene script, movie reviews, sales videos, story-to-video, lip sync and AI fashion try-on; plus trend research, channel analysis, scheduling and publishing to YouTube and Facebook.",
    mang: ["AI video", "Vietnamese dubbing", "Text-to-speech", "Lip sync", "YouTube & Facebook"]
  },
  {
    id: "ktp-crm",
    ten: "KTP CRM — CRM bán hàng B2B: cơ hội, báo giá, hoá đơn, báo cáo doanh thu",
    ten_en: "KTP CRM — B2B sales CRM: opportunities, quotes, invoices and revenue reports",
    linh_vuc: "industrial",
    nganh: "CRM & Bán hàng B2B",
    nganh_en: "CRM & B2B sales",
    anh: "assets/img/san-pham/ktp-crm.jpg",
    anh_alt: "KTP CRM: báo giá có dòng sản phẩm, bản in xem trước và nút xuất PDF, Excel, tạo hoá đơn",
    anh_alt_en: "KTP CRM: a quote with product lines, a print preview and buttons to export to PDF or Excel and create an invoice",
    anh_phu: [
      { anh: "assets/img/san-pham/ktp-crm-1.jpg", anh_alt: "Bảng tổng quan bán hàng: tổng doanh thu, số báo giá, hoá đơn, doanh thu theo nhân viên và xu hướng doanh thu", anh_alt_en: "Sales overview dashboard: total revenue, quotes, invoices, revenue by salesperson and the revenue trend" },
      { anh: "assets/img/san-pham/ktp-crm-2.jpg", anh_alt: "Danh sách hoá đơn: số chứng từ, trạng thái phát hành, công ty, người phụ trách và tổng tiền", anh_alt_en: "Invoice list: document numbers, issue status, company, owner and totals" },
      { anh: "assets/img/san-pham/ktp-crm-3.jpg", anh_alt: "Danh mục sản phẩm: SKU, thương hiệu, cửa hàng bán, giá, danh mục, bộ lọc và chế độ xem lưu sẵn", anh_alt_en: "Product catalogue: SKU, brand, store, price, category, filters and saved views" }
    ],
    mo_ta: "CRM bán hàng cho doanh nghiệp phân phối thiết bị: khách hàng, hợp đồng, cơ hội, yêu cầu báo giá, báo giá có dòng sản phẩm và bản in xuất PDF / Excel, hoá đơn, dự án; danh mục sản phẩm cho cổng web bán hàng, mapping kế toán, tự động hoá quy trình và bảng báo cáo doanh thu, khách hàng, hoạt động đội ngũ.",
    mo_ta_en: "A sales CRM for equipment distributors: customers, contracts, opportunities, quote requests, quotes with product lines and a printable PDF / Excel export, invoices and projects; a product catalogue for the online store, accounting mapping, workflow automation and dashboards for revenue, customers and team activity.",
    mang: ["Sales CRM", "Quotes & invoices", "Product catalogue", "Workflow automation", "Revenue dashboards"]
  },
  {
    id: "ghepdoi",
    ten: "Ghepdoi.vn — nền tảng Pickleball: đặt sân, tìm đối, giải đấu",
    ten_en: "Ghepdoi.vn — Pickleball platform: court booking, matchmaking, tournaments",
    url: "https://ghepdoi.vn/",
    linh_vuc: "sports",
    nganh: "Thể thao & Cộng đồng",
    nganh_en: "Sports & Community",
    anh: "assets/img/san-pham/ghepdoi.jpg",
    anh_alt: "Trang chủ Ghepdoi.vn: đặt sân Pickleball và tìm bạn chơi",
    anh_alt_en: "Ghepdoi.vn home page: Pickleball court booking and finding partners",
    mo_ta: "Nền tảng kết nối cộng đồng Pickleball Việt Nam: đặt sân online, tìm bạn chơi cùng trình độ, bảng xếp hạng người chơi, giải đấu và câu lạc bộ, với tài khoản riêng cho người chơi, huấn luyện viên, chủ sân và ban tổ chức giải.",
    mo_ta_en: "A platform for Vietnam's Pickleball community: online court booking, finding partners at the same level, player rankings, tournaments and clubs, with dedicated accounts for players, coaches, court owners and tournament organizers.",
    mang: ["Web platform", "Court booking", "Matchmaking", "Tournaments", "Rankings"]
  },
  {
    id: "envilink",
    ten: "ENVILINK — website giải pháp giám sát môi trường",
    ten_en: "ENVILINK — environmental monitoring solutions website",
    url: "https://envilink.vn/",
    linh_vuc: "environment",
    nganh: "Môi trường & Công nghiệp",
    nganh_en: "Environment & Industrial",
    anh: "assets/img/san-pham/envilink.jpg",
    anh_alt: "Trang chủ ENVILINK: giải pháp giám sát môi trường",
    anh_alt_en: "ENVILINK home page: environmental monitoring solutions",
    mo_ta: "Website song ngữ Việt – Anh cho đơn vị cung cấp thiết bị phân tích, đo lường và giám sát môi trường: giới thiệu dịch vụ và giải pháp, danh mục sản phẩm theo nhóm thiết bị, dự án tiêu biểu, tin tức, giỏ hàng và chính sách bán hàng.",
    mo_ta_en: "A bilingual Vietnamese–English website for a supplier of environmental analysis, measurement and monitoring equipment: services and solutions, a product catalogue by equipment group, featured projects, news, a shopping cart and sales policies.",
    mang: ["Corporate website", "Bilingual VI/EN", "Product catalogue", "E-commerce"]
  },
  {
    id: "vitool",
    ten: "VITOOL — thương mại điện tử thiết bị công nghiệp",
    ten_en: "VITOOL — industrial equipment e-commerce",
    url: "https://vitool.com.vn/",
    linh_vuc: "ecommerce",
    nganh: "Thương mại điện tử B2B",
    nganh_en: "B2B e-commerce",
    anh: "assets/img/san-pham/vitool.jpg",
    anh_alt: "Trang chủ VITOOL: danh mục thiết bị và công cụ công nghiệp",
    anh_alt_en: "VITOOL home page: industrial equipment and tools catalogue",
    mo_ta: "Website thương mại điện tử cho nhà phân phối thiết bị và công cụ công nghiệp: danh mục sản phẩm nhiều tầng (quan trắc, đo kiểm, phân tích nước – khí, điện & tự động hoá…), tìm kiếm theo nhãn hàng và sản phẩm, deal giá tốt, combo tiết kiệm, gợi ý sản phẩm, tin tức kỹ thuật và giỏ hàng.",
    mo_ta_en: "An e-commerce website for an industrial equipment and tools distributor: a multi-level product catalogue (monitoring, test & measurement, water and gas analysis, electrical & automation…), search by brand and product, deals, money-saving bundles, product suggestions, technical articles and a shopping cart.",
    mang: ["E-commerce", "Product catalogue", "Brand search", "Deals & bundles", "Tech blog"]
  },
  {
    id: "visa-booth",
    ten: "Visa Payments in Motion — kiosk trải nghiệm chuyển tiền tại sự kiện",
    ten_en: "Visa Payments in Motion — money-movement experience kiosk for events",
    url: "https://vd-booth-demo.vercel.app/",
    linh_vuc: "payments",
    nganh: "Thanh toán & Sự kiện",
    nganh_en: "Payments & Events",
    anh: "assets/img/san-pham/visa-booth-cover.jpg",
    anh_vi_tri: "50% 62%", // ảnh dọc trong khung ngang: lấy nét vào gian hàng, cắt bớt trần / sàn
    anh_alt: "Gian hàng Visa tại sự kiện Payments in Motion – Money Movement Edition, TP. Hồ Chí Minh, màn hình kiosk cảm ứng đặt giữa vách",
    anh_alt_en: "Visa booth at Payments in Motion – Money Movement Edition, Ho Chi Minh City, with the touch kiosk screen set into the wall",
    anh_phu: [
      { anh: "assets/img/san-pham/visa-booth.jpg", anh_alt: "Màn hình chờ của kiosk: Payments in Motion – Money Movement Edition, chạm để bắt đầu", anh_alt_en: "The kiosk's attract screen: Payments in Motion – Money Movement Edition, touch to start" },
      { anh: "assets/img/san-pham/visa-booth-event-1.jpg", anh_alt: "Gian hàng Visa tại sự kiện: màn hình kiosk đặt trong vách xanh Payments in Motion", anh_alt_en: "Visa's booth at the event: the kiosk screen set into the blue Payments in Motion wall" },
      { anh: "assets/img/san-pham/visa-booth-event-2.jpg", anh_alt: "Toàn cảnh khu sự kiện với gian hàng Visa và phông nền lớn", anh_alt_en: "Wide view of the event hall with the Visa booth and the large backdrop" },
      { anh: "assets/img/san-pham/visa-booth-event-4.jpg", anh_alt: "Gian hàng kiosk cạnh phông nền Payments in Motion – Money Movement Edition", anh_alt_en: "The kiosk booth next to the Payments in Motion – Money Movement Edition backdrop" }
    ],
    mo_ta: "Ứng dụng kiosk màn hình cảm ứng cho gian hàng Visa tại sự kiện Payments in Motion – Money Movement Edition (TP. Hồ Chí Minh): khách chọn và trải nghiệm trực tiếp 4 hành trình chuyển tiền — gửi tiền ra nước ngoài qua Visa Direct, nhận tiền từ nước ngoài, yêu cầu thanh toán bằng link cho bạn bè và người thân, ví du lịch chuyển tiền về Việt Nam.",
    mo_ta_en: "A touchscreen kiosk app for Visa's booth at Payments in Motion – Money Movement Edition (Ho Chi Minh City): visitors pick and try 4 money-movement journeys hands-on — sending money abroad via Visa Direct, receiving money from overseas, requesting payment by link from friends and family, and a travel wallet that brings money to Vietnam.",
    mang: ["Touch kiosk", "Event booth", "Interactive demo", "Cross-border payments"]
  }
];
