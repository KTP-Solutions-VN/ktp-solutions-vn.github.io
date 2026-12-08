/*
 * Entity: Giải pháp đã triển khai cho khách hàng (website / hệ thống KTP làm cho khách, đang chạy thật, link ra website của khách;
 *         không có playground nên không nằm trong DATA_DU_AN — prototype white-label)
 * Trường: giống DATA_SAN_PHAM (assets/data/san-pham.js): id, ten (phần trước " — " là tên ngắn, điền sẵn vào form Liên hệ khi bấm
 *         "Yêu cầu demo"), url, linh_vuc (slug icon, xem KTP.domainIcon), nganh, anh (ảnh chụp 1440×900 @2x, JPEG rộng 2400, ảnh ở
 *         assets/img/giai-phap/), anh_alt, anh_phu (tuỳ chọn), mo_ta, mang. Song ngữ: mọi trường chữ có bản _en.
 * Dùng ở: trang Giải pháp (screens/du-an/, khối "Giải pháp đang vận hành") và khối "Giải pháp đã cung cấp cho khách hàng" ở trang chủ
 *         (lọc "Giải pháp", cùng prototype DATA_DU_AN), render bằng KTP.solutionCard(p, root) trong assets/js/global.js.
 * Kiosk Visa là giải pháp nhưng đã có prototype (da-9 trong du-an.js) nên không lặp lại ở đây.
 * Nội dung VITOOL lấy từ bản stage của VITOOL, link trỏ về vitool.com.vn.
 */
const DATA_GIAI_PHAP = [
  {
    id: "envilink",
    ten: "ENVILINK — website giải pháp giám sát môi trường",
    ten_en: "ENVILINK — environmental monitoring solutions website",
    url: "https://envilink.vn/",
    linh_vuc: "environment",
    nganh: "Môi trường & Công nghiệp",
    nganh_en: "Environment & Industrial",
    anh: "assets/img/giai-phap/envilink.jpg",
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
    anh: "assets/img/giai-phap/vitool.jpg",
    anh_alt: "Trang chủ VITOOL: danh mục thiết bị và công cụ công nghiệp",
    anh_alt_en: "VITOOL home page: industrial equipment and tools catalogue",
    mo_ta: "Website thương mại điện tử cho nhà phân phối thiết bị và công cụ công nghiệp: danh mục sản phẩm nhiều tầng (quan trắc, đo kiểm, phân tích nước – khí, điện & tự động hoá…), tìm kiếm theo nhãn hàng và sản phẩm, deal giá tốt, combo tiết kiệm, gợi ý sản phẩm, tin tức kỹ thuật và giỏ hàng.",
    mo_ta_en: "An e-commerce website for an industrial equipment and tools distributor: a multi-level product catalogue (monitoring, test & measurement, water and gas analysis, electrical & automation…), search by brand and product, deals, money-saving bundles, product suggestions, technical articles and a shopping cart.",
    mang: ["E-commerce", "Product catalogue", "Brand search", "Deals & bundles", "Tech blog"]
  }
];
