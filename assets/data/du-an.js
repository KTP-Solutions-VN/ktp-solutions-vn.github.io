/*
 * Entity: Dự án (Case study/Portfolio) — chính là các prototype trong showcase/ (đã white-label)
 * Trường: id, slug, ten_du_an (tên theo từ khoá tìm kiếm), khach_hang (tên brand white-label, không phải tên khách thật), nganh,
 *         anh (ảnh bìa, đường dẫn tính từ gốc website), anh_alt, tom_tat (1-2 câu), thach_thuc (đoạn văn), giai_phap (đoạn văn),
 *         ket_qua (mảng 3 {chi_so, mo_ta} — giá trị kinh doanh nổi bật, câu ngắn; KHÔNG bịa số liệu %, doanh thu…),
 *         use_cases (mảng {ten, mo_ta} — use case nghiệp vụ của prototype, viết theo lợi ích kinh doanh, chỉ những gì prototype có thật),
 *         dich_vu_lien_quan (slug trong DATA_DICH_VU), noi_bat (boolean), playground (trang bấm thử bản mẫu screens/du-an/playground/?app=<id>, tính từ gốc website)
 * linh_vuc: slug lĩnh vực (hospitality / industrial / healthcare / logistics / fintech / environment) để chọn icon badge (KTP.domainIcon trong global.js).
 * Trường portfolio (CR-02): mang (string[] — chip phân hệ / năng lực, tiếng Anh dùng chung 2 ngôn ngữ),
 *         anh_phu (mảng 2 {anh, anh_alt, anh_alt_en} — ảnh chụp màn hình prototype cho marquee, card, gallery chi tiết),
 *         anh_su_kien (tuỳ chọn, mảng {anh, anh_alt, anh_alt_en, ti_le?} — ảnh thật tại sự kiện / nơi triển khai, hiện ở khối "Tại sự kiện"
 *         trang chi tiết, không cắt ảnh; ti_le = rộng / cao, mặc định 4/3 (ảnh dọc 3:4 → 0.75); cần bản -w1200, xem scripts/make_thumbs.py).
 * Trường case đồng hành (CR-01, tuỳ chọn): thi_truong / thi_truong_en (khác "Việt Nam" thì hiện badge thị trường),
 *         trang_thai ("dang-dong-hanh" → badge "Đang đồng hành"), an_ten_khach_hang (boolean — ghi chú ẩn tên theo NDA),
 *         pham_vi (mảng {giai_doan, hang_muc, mo_ta} + bản _en — các chặng triển khai, render thành hành trình ngang).
 *         Nội dung case thật cũng phải white-label: không nêu tên, quốc gia, dòng sản phẩm hay nền tảng cũ của khách.
 * Song ngữ: mọi trường chữ có bản tiếng Anh cùng tên + hậu tố _en (ten_du_an_en, chi_so_en, mo_ta_en, ten_en…);
 *           script hiển thị gắn vào thuộc tính data-en để nút VI/EN của header đổi được.
 * Dùng chung ở: Trang chủ (case study nổi bật), trang Dự án (portfolio), trang Chi tiết dự án, trang dịch vụ Tư vấn ứng dụng công nghệ.
 * Ảnh / link tương đối: trang hiển thị tự thêm tiền tố theo độ sâu (xem hàm rootUrl trong các script).
 */
const DATA_DU_AN = [
  {
    id: "da-1",
    slug: "phan-mem-quan-ly-khach-san-resort-villa-pms",
    ten_du_an: "Phần mềm quản lý khách sạn, resort, villa (PMS)",
    ten_du_an_en: "Hotel, resort & villa property management system (PMS)",
    khach_hang: "Azura Manager (tên đã thay để bảo mật)",
    khach_hang_en: "Azura Manager (name changed for confidentiality)",
    nganh: "Khách sạn & Resort",
    nganh_en: "Hospitality",
    linh_vuc: "hospitality",
    anh: "showcase/assets/covers/pms.jpg",
    anh_alt: "Dashboard phần mềm quản lý khách sạn, resort, villa: booking, doanh thu, công suất phòng",
    anh_alt_en: "Hotel, resort and villa management dashboard: bookings, revenue, occupancy",
    tom_tat: "Hệ thống quản lý vận hành (PMS) cho chuỗi villa, resort: đặt phòng, check-in/check-out, chủ sở hữu, dịch vụ khách, bảo trì, kế toán và nhân sự trên một nền tảng.",
    tom_tat_en: "An operations platform (PMS) for a villa and resort group: reservations, check-in/out, owners, guest services, maintenance, accounting and HR in one place.",
    thach_thuc: "Chuỗi villa, resort vận hành ở nhiều điểm đến, mỗi bộ phận (đặt phòng, lễ tân, buồng phòng, bảo trì, kế toán, quan hệ chủ sở hữu) dùng công cụ riêng. Dữ liệu booking, tình trạng villa và chi phí không khớp nhau, chủ sở hữu villa khó theo dõi doanh thu, còn ban điều hành không có bức tranh chung theo từng đơn vị kinh doanh.",
    thach_thuc_en: "The group runs villas and resorts across several destinations, and every team (reservations, front office, housekeeping, maintenance, accounting, owner relations) used its own tools. Bookings, villa status and costs never matched, villa owners struggled to follow their revenue, and management had no single view per business unit.",
    giai_phap: "KTP thiết kế PMS gom toàn bộ vận hành vào một hệ thống: lịch check-in/check-out và danh sách booking đa kênh, kiểm soát check-in/check-out theo từng villa, cổng chủ sở hữu và cổng khách, điều phối dịch vụ villa, bảo trì, hồ bơi và sân vườn, quản lý nội dung website, kế toán, chấm công và tính lương. Prototype bấm thử được đến từng màn trước khi phát triển thật.",
    giai_phap_en: "KTP designed a PMS that brings all operations into one system: a check-in/out calendar and multi-channel booking list, check-in/out control per villa, owner and guest portals, villa services, maintenance, pool and garden operations, website content management, accounting, timesheets and payroll. The prototype is clickable down to every screen before real development starts.",
    ket_qua: [
      { chi_so: "Một nền tảng", chi_so_en: "One platform", mo_ta: "thay cho nhiều công cụ rời rạc ở mọi điểm đến", mo_ta_en: "replacing scattered tools across every destination" },
      { chi_so: "Minh bạch", chi_so_en: "Transparency", mo_ta: "doanh thu và chi phí với chủ sở hữu villa", mo_ta_en: "revenue and costs shared with villa owners" },
      { chi_so: "Bán thêm", chi_so_en: "Upselling", mo_ta: "dịch vụ villa trên mỗi booking", mo_ta_en: "villa services on every booking" }
    ],
    use_cases: [
      { ten: "Lấp đầy lịch phòng", ten_en: "Fill the room calendar", mo_ta: "Lịch check-in/check-out và booking từ mọi kênh trên cùng một màn, phát hiện ngày trống và villa thiếu giá để không bỏ lỡ doanh thu.", mo_ta_en: "Check-in/out calendar and bookings from every channel on one screen, spotting empty dates and villas missing rates so no revenue is left on the table." },
      { ten: "Đón và trả khách đồng đều", ten_en: "Consistent arrivals and departures", mo_ta: "Checklist kiểm soát check-in/check-out theo từng villa, mỗi điểm đến vận hành theo cùng một chuẩn dịch vụ.", mo_ta_en: "Check-in/out control checklists per villa keep every destination on the same service standard." },
      { ten: "Giữ chân chủ sở hữu villa", ten_en: "Keep villa owners on board", mo_ta: "Cổng chủ sở hữu xem booking, doanh thu, chi phí và báo cáo hằng tháng, giảm thời gian đối soát và tăng niềm tin của chủ đầu tư.", mo_ta_en: "An owner portal with bookings, revenue, costs and monthly reports cuts reconciliation time and builds investor trust." },
      { ten: "Tăng doanh thu trên mỗi booking", ten_en: "More revenue per booking", mo_ta: "Danh mục dịch vụ villa, trải nghiệm và yêu cầu của khách được bán và điều phối ngay trên hệ thống.", mo_ta_en: "Villa services, experiences and guest requests are sold and coordinated right in the system." },
      { ten: "Villa luôn sẵn sàng để bán", ten_en: "Villas always ready to sell", mo_ta: "Bảo trì, hồ bơi, sân vườn, buồng phòng và cải tạo được lên lịch và theo dõi, hạn chế villa bị khoá vì sự cố.", mo_ta_en: "Maintenance, pool, garden, housekeeping and renovation are scheduled and tracked, so fewer villas are blocked by issues." },
      { ten: "Khép sổ nhanh theo đơn vị", ten_en: "Faster closing per business unit", mo_ta: "Đối soát OTA, chi phí định kỳ, chấm công, tính lương và báo cáo theo từng đơn vị kinh doanh.", mo_ta_en: "OTA reconciliation, recurring expenses, timesheets, payroll and reports per business unit." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: true,
    playground: "screens/du-an/playground/?app=pms",
    mang: ["PMS", "Reservations", "Owner portal", "Housekeeping", "Accounting & HR"],
    anh_phu: [
      { anh: "showcase/assets/covers/pms-1.jpg", anh_alt: "Lịch đặt phòng và tình trạng villa theo ngày", anh_alt_en: "Reservation calendar and villa status by day" },
      { anh: "showcase/assets/covers/pms-2.jpg", anh_alt: "Cổng chủ sở hữu: doanh thu và báo cáo hằng tháng", anh_alt_en: "Owner portal: revenue and monthly reports" }
    ]
  },
  {
    id: "da-2",
    slug: "channel-manager-khach-san-dong-bo-ota",
    ten_du_an: "Channel Manager khách sạn: đồng bộ OTA Booking.com, Agoda, Airbnb",
    ten_du_an_en: "Hotel channel manager: OTA sync for Booking.com, Agoda, Airbnb",
    khach_hang: "Azura Stays (tên đã thay để bảo mật)",
    khach_hang_en: "Azura Stays (name changed for confidentiality)",
    nganh: "Khách sạn & Resort",
    nganh_en: "Hospitality",
    linh_vuc: "hospitality",
    anh: "showcase/assets/covers/cms.jpg",
    anh_alt: "Dashboard Channel Manager: khách đến, khách đi, công suất phòng và nguồn booking theo OTA",
    anh_alt_en: "Channel manager dashboard: arrivals, departures, occupancy and booking sources by OTA",
    tom_tat: "Channel Manager đồng bộ giá phòng, phòng trống và đặt phòng lên các OTA, kèm tin nhắn khách gom về một nơi và báo cáo doanh thu theo từng đơn vị vận hành.",
    tom_tat_en: "A channel manager that syncs rates, availability and reservations to the OTAs, with every guest message in one place and revenue reports per operator.",
    thach_thuc: "Mỗi villa, khách sạn bán phòng trên nhiều kênh OTA (Booking.com, Agoda, Airbnb, Expedia). Cập nhật giá và phòng trống thủ công trên từng kênh dễ dẫn tới bán trùng phòng, tin nhắn khách nằm rải rác ở nhiều nơi, và chủ đơn vị không biết kênh nào mang lại doanh thu.",
    thach_thuc_en: "Every villa and hotel sells rooms on several OTAs (Booking.com, Agoda, Airbnb, Expedia). Updating rates and availability by hand on each channel led to double bookings, guest messages were scattered across platforms, and owners could not tell which channel actually brought in revenue.",
    giai_phap: "KTP thiết kế Channel Manager kết nối OTA qua Channex / Beds24: lịch giá và phòng trống chung cho nhiều cơ sở, đặt phòng từ mọi kênh đổ về một nơi, tin nhắn khách từ mọi kênh về một nơi, báo cáo công suất (AOR, ADR) và nguồn booking, quản lý đơn vị vận hành (operator) cho mô hình nhiều chủ cơ sở.",
    giai_phap_en: "KTP designed a channel manager connected to the OTAs through Channex / Beds24: one rate and availability calendar for many properties, reservations from every channel in one place, guest messages from every channel in one place, occupancy (AOR, ADR) and booking source reports, and operator management for multi-owner operations.",
    ket_qua: [
      { chi_so: "Không trùng phòng", chi_so_en: "No double bookings", mo_ta: "giá và phòng trống đồng bộ mọi OTA", mo_ta_en: "rates and availability synced to every OTA" },
      { chi_so: "Một lịch giá", chi_so_en: "One rate calendar", mo_ta: "cho mọi cơ sở và mọi kênh bán", mo_ta_en: "for every property and every sales channel" },
      { chi_so: "Rõ kênh sinh lời", chi_so_en: "Know what pays", mo_ta: "công suất, ADR và nguồn booking", mo_ta_en: "occupancy, ADR and booking sources" }
    ],
    use_cases: [
      { ten: "Chấm dứt bán trùng phòng", ten_en: "End double bookings", mo_ta: "Phòng trống cập nhật đồng thời lên Booking.com, Agoda, Airbnb, Expedia ngay khi có đặt phòng mới.", mo_ta_en: "Availability updates on Booking.com, Agoda, Airbnb and Expedia at the same time as soon as a new booking comes in." },
      { ten: "Đổi giá theo mùa trong vài phút", ten_en: "Seasonal pricing in minutes", mo_ta: "Lịch giá chung cho nhiều cơ sở, chỉnh giá và quy tắc lưu trú một lần, áp cho mọi kênh.", mo_ta_en: "One rate calendar for many properties: change rates and stay rules once and apply them to every channel." },
      { ten: "Mọi đặt phòng về một nơi", ten_en: "Every booking in one place", mo_ta: "Đặt phòng từ các OTA và đặt trực tiếp đổ về cùng một danh sách, lễ tân không phải mở từng kênh.", mo_ta_en: "Bookings from the OTAs and direct bookings land in the same list, so the front desk does not open each channel." },
      { ten: "Trả lời khách nhanh hơn", ten_en: "Reply to guests faster", mo_ta: "Tin nhắn khách từ mọi kênh gom về một màn, không bỏ sót yêu cầu trước ngày đến.", mo_ta_en: "Guest messages from every channel land on one screen, so no request before arrival is missed." },
      { ten: "Biết kênh nào mang lại tiền", ten_en: "Know which channel makes money", mo_ta: "Báo cáo công suất, ADR và tỷ trọng nguồn booking để quyết định đầu tư kênh bán.", mo_ta_en: "Occupancy, ADR and booking source mix reports to decide where to invest in distribution." },
      { ten: "Mở rộng mô hình nhiều chủ cơ sở", ten_en: "Scale to many property owners", mo_ta: "Quản lý đơn vị vận hành và phân quyền, mỗi chủ cơ sở chỉ thấy dữ liệu của mình.", mo_ta_en: "Operator management and permissions: each owner only sees their own data." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=cms",
    mang: ["Channel manager", "OTA sync", "Rate management", "Guest messaging", "Reports"],
    anh_phu: [
      { anh: "showcase/assets/covers/cms-1.jpg", anh_alt: "Lịch giá và phòng trống đồng bộ lên các OTA", anh_alt_en: "Rate and availability calendar synced to the OTAs" },
      { anh: "showcase/assets/covers/cms-2.jpg", anh_alt: "Kết nối OTA và trạng thái đồng bộ", anh_alt_en: "OTA connections and sync status" }
    ]
  },
  {
    id: "da-3",
    slug: "phan-mem-crm-doanh-nghiep-b2b-cong-nghiep",
    ten_du_an: "Phần mềm CRM doanh nghiệp B2B cho tập đoàn thiết bị công nghiệp",
    ten_du_an_en: "B2B CRM software for an industrial equipment group",
    khach_hang: "Apex Industrial (tên đã thay để bảo mật)",
    khach_hang_en: "Apex Industrial (name changed for confidentiality)",
    nganh: "Công nghiệp / B2B",
    nganh_en: "Industrial / B2B",
    linh_vuc: "industrial",
    thi_truong: "Đông Nam Á",
    thi_truong_en: "Southeast Asia",
    trang_thai: "dang-dong-hanh",
    an_ten_khach_hang: true,
    pham_vi: [
      { giai_doan: "Đã triển khai", giai_doan_en: "Live", hang_muc: "E-commerce", hang_muc_en: "E-commerce", mo_ta: "Bán thiết bị, cấu hình theo yêu cầu, dịch vụ bảo dưỡng và sửa chữa", mo_ta_en: "Equipment sales, made-to-order configurations, maintenance and repair services" },
      { giai_doan: "Đang triển khai", giai_doan_en: "In progress", hang_muc: "CRM", hang_muc_en: "CRM", mo_ta: "Khách hàng, cơ hội bán hàng, hậu mãi và phê duyệt trên nhiều pháp nhân", mo_ta_en: "Customers, deals, after-sales and approvals across several entities" },
      { giai_doan: "Chuẩn bị bắt đầu", giai_doan_en: "Up next", hang_muc: "Kế toán", hang_muc_en: "Accounting", mo_ta: "Kế toán cho bán hàng và dịch vụ, hỗ trợ nhiều công ty", mo_ta_en: "Accounting for sales and services, supporting multiple companies" }
    ],
    anh: "showcase/assets/covers/crm.jpg",
    anh_alt: "Tổng quan CRM: doanh thu, pipeline kinh doanh, lệnh dịch vụ và việc chờ phê duyệt",
    anh_alt_en: "CRM overview: revenue, pipeline, service orders and pending approvals",
    tom_tat: "Thay nền tảng SaaS cũ bằng hệ thống riêng, triển khai lần lượt E-commerce → CRM → Kế toán. CRM đa pháp nhân: bán hàng, báo giá, đơn hàng, dịch vụ hậu mãi, lắp đặt, mua hàng và phê duyệt theo hạn mức (DoA).",
    tom_tat_en: "Replacing a SaaS platform with a system the business owns, rolled out E-commerce → CRM → Accounting. The multi-entity CRM covers sales, quotations, orders, after-sales service, installation, purchasing and delegation-of-authority (DoA) approvals.",
    thach_thuc: "Tập đoàn kinh doanh thiết bị công nghiệp kèm dịch vụ bảo dưỡng, sửa chữa, có nhiều pháp nhân, đang vận hành trên một nền tảng SaaS: chi phí license cao, không hỗ trợ quản lý nhiều công ty, mỗi thay đổi theo nhu cầu riêng đều khó thực hiện. Phê duyệt báo giá và mua hàng đi qua email, phiếu sửa chữa và lịch kiểm định theo dõi bằng bảng tính, ban lãnh đạo không có số liệu hợp nhất. Yêu cầu đặt ra: một hệ thống doanh nghiệp kiểm soát hoàn toàn, và chuyển được toàn bộ dữ liệu hiện có sang mà không gián đoạn vận hành.",
    thach_thuc_en: "The industrial equipment group, which also provides maintenance and repair services across several legal entities, was running on a SaaS platform: licence costs were high, multiple companies were not supported and every change to fit its own needs was hard to make. Quotation and purchase approvals went through email, service jobs and inspection schedules lived in spreadsheets, and leadership had no consolidated figures. The brief: a system the business fully controls, with all existing data migrated across without disrupting operations.",
    giai_phap: "Thay vì tiếp tục xoay xở trên nền tảng cũ, KTP xây mới toàn bộ hệ thống và triển khai lần lượt từng mảng: E-commerce (bán thiết bị, cấu hình theo yêu cầu, dịch vụ bảo dưỡng và sửa chữa) đã đưa vào vận hành; CRM đang triển khai; Kế toán chuẩn bị bắt đầu. CRM đa pháp nhân có Group View hợp nhất: từ lead, cơ hội bán hàng, báo giá đến đơn hàng và hoá đơn; lệnh dịch vụ, hồ sơ thiết bị, dự án đóng mới, vật tư và lịch kiểm định; hạn mức phê duyệt (DoA), Kanban theo trạng thái, phân quyền theo hồ sơ người dùng và tích hợp kế toán. Mọi giai đoạn đều chuyển toàn bộ dữ liệu từ nền tảng cũ sang hệ thống mới.",
    giai_phap_en: "Instead of working around the old platform, KTP is rebuilding the whole system one area at a time: E-commerce (equipment sales, made-to-order configurations, maintenance and repair services) is live; the CRM is being rolled out; Accounting is next. The multi-entity CRM has a consolidated Group View: from leads, deals and quotations to orders and invoices; service orders, installed base, fit-out projects, materials and inspection schedules; DoA approval limits, status Kanban boards, profile-based permissions and accounting integration. Every phase migrates all data from the old platform to the new system.",
    ket_qua: [
      { chi_so: "Toàn quyền kiểm soát", chi_so_en: "Full ownership", mo_ta: "hệ thống riêng thay nền tảng SaaS trả phí license", mo_ta_en: "a system of its own instead of a licensed SaaS platform" },
      { chi_so: "Đa pháp nhân", chi_so_en: "Multi-entity", mo_ta: "nhiều công ty, số liệu hợp nhất trên một hệ thống", mo_ta_en: "many companies, consolidated figures in one system" },
      { chi_so: "Lead → hoá đơn", chi_so_en: "Lead → invoice", mo_ta: "bán hàng và hậu mãi trên một luồng xuyên suốt", mo_ta_en: "sales and after-sales in one end-to-end flow" }
    ],
    use_cases: [
      { ten: "Pipeline bán hàng rõ ràng", ten_en: "A clear sales pipeline", mo_ta: "Từ khách hàng tiềm năng, cơ hội, chào giá đến đơn hàng và hoá đơn trên Kanban theo giai đoạn, quản lý biết cơ hội nào cần đẩy.", mo_ta_en: "Prospects, opportunities, proposals, orders and invoices on stage-based Kanban boards, so managers know which opportunities to push." },
      { ten: "Chào giá duyệt đúng thẩm quyền", ten_en: "Proposals approved by the right person", mo_ta: "Hạn mức phê duyệt (DoA) cho chào giá, chiết khấu và mua sắm, thay cho chuỗi email.", mo_ta_en: "Delegation-of-authority (DoA) approval limits for proposals, discounts and procurement instead of email chains." },
      { ten: "Hậu mãi tạo doanh thu lặp lại", ten_en: "After-sales that brings repeat revenue", mo_ta: "Lệnh dịch vụ, hồ sơ thiết bị và lịch kiểm định được nhắc hạn, biến dịch vụ sau bán thành nguồn doanh thu.", mo_ta_en: "Service orders, installed-base records and inspection schedules with due-date reminders turn after-sales into a revenue stream." },
      { ten: "Dự án đóng mới đúng tiến độ", ten_en: "Fit-out projects on schedule", mo_ta: "Dự án đóng mới, phiếu xuất kho và yêu cầu vật tư theo dõi trên cùng hệ thống với đơn hàng.", mo_ta_en: "Fit-out projects, goods issues and material requests tracked in the same system as the orders." },
      { ten: "Thu mua có kiểm soát", ten_en: "Controlled procurement", mo_ta: "Yêu cầu mua sắm, đối tác cung ứng và phê duyệt minh bạch theo từng pháp nhân.", mo_ta_en: "Purchase requests, suppliers and approvals kept transparent per legal entity." },
      { ten: "Lãnh đạo nhìn toàn tập đoàn", ten_en: "Leadership sees the whole group", mo_ta: "Group View hợp nhất số liệu các pháp nhân, báo cáo và dự báo doanh số cho ban điều hành.", mo_ta_en: "Group View consolidates figures across entities, with reports and sales forecasts for management." }
    ],
    dich_vu_lien_quan: "tu-van-ung-dung-cong-nghe",
    noi_bat: true,
    playground: "screens/du-an/playground/?app=crm",
    mang: ["E-commerce", "CRM", "After-sales", "Accounting", "Data migration"],
    anh_phu: [
      { anh: "showcase/assets/covers/crm-1.jpg", anh_alt: "Bảng Kanban theo trạng thái cho lệnh dịch vụ", anh_alt_en: "Status Kanban board for service orders" },
      { anh: "showcase/assets/covers/crm-2.jpg", anh_alt: "Phê duyệt của tôi: hàng chờ theo hạn mức (DoA)", anh_alt_en: "My approvals: delegation-of-authority queue" }
    ]
  },
  {
    id: "da-4",
    slug: "phan-mem-quan-tri-ban-hang-y-te-benh-vien",
    ten_du_an: "Phần mềm quản trị bán hàng y tế cho bệnh viện, phòng khám",
    ten_du_an_en: "Healthcare e-commerce admin for hospitals & clinics",
    khach_hang: "CareJourney (tên đã thay để bảo mật)",
    khach_hang_en: "CareJourney (name changed for confidentiality)",
    nganh: "Y tế",
    nganh_en: "Healthcare",
    linh_vuc: "healthcare",
    anh: "showcase/assets/covers/admin.jpg",
    anh_alt: "Dashboard quản trị bán hàng y tế: doanh thu, đơn hàng theo kênh và việc cần duyệt",
    anh_alt_en: "Healthcare sales admin dashboard: revenue, orders by channel and pending tasks",
    tom_tat: "Trang quản trị cho hệ thống bán hàng y tế đa kênh: đơn hàng, hoàn tiền, danh mục sản phẩm và dịch vụ, khuyến mãi, nội dung, báo cáo.",
    tom_tat_en: "The back-office of a multi-channel healthcare sales system: orders, refunds, product and service catalogue, promotions, content and reports.",
    thach_thuc: "Tập đoàn y tế, thai sản bán sản phẩm và gói dịch vụ qua nhiều kênh (online, tham quan bệnh viện, sự kiện) nhưng mỗi kênh một quy trình. Đơn hàng, hoàn tiền, khuyến mãi và nội dung quản lý rời rạc, báo cáo theo kênh phải tổng hợp thủ công.",
    thach_thuc_en: "The healthcare and maternity group sells products and service packages through several channels (online, hospital tours, events), each with its own process. Orders, refunds, promotions and content were managed separately and channel reports were compiled by hand.",
    giai_phap: "KTP thiết kế back-office thống nhất: quản lý đơn hàng và hoàn tiền theo kênh, danh mục sản phẩm, gói dịch vụ, combo và lịch dịch vụ, khuyến mãi và quà tặng, nội dung và banner, khách hàng và phân quyền quản trị, bộ báo cáo bán hàng, khách hàng, giới thiệu, đặt lịch.",
    giai_phap_en: "KTP designed a unified back-office: orders and refunds by channel, a catalogue of products, service packages, bundles and service schedules, promotions and gifts, content and banners, customers and admin permissions, plus reports on sales, customers, referrals and bookings.",
    ket_qua: [
      { chi_so: "Đa kênh", chi_so_en: "Multi-channel", mo_ta: "online, tham quan bệnh viện, sự kiện trên một hệ thống", mo_ta_en: "online, hospital tours and events in one system" },
      { chi_so: "Khuyến mãi đo được", chi_so_en: "Measurable promotions", mo_ta: "mã giảm giá, quà tặng, báo cáo hiệu quả", mo_ta_en: "vouchers, gifts and performance reports" },
      { chi_so: "Hành trình khách", chi_so_en: "Customer journey", mo_ta: "từ quan tâm đến mua và quay lại", mo_ta_en: "from interest to purchase and return" }
    ],
    use_cases: [
      { ten: "Bán đa kênh trên một hệ thống", ten_en: "Sell on every channel from one system", mo_ta: "Đơn online, tại buổi tham quan bệnh viện và tại sự kiện quản lý chung, đúng phương thức giao nhận từng kênh.", mo_ta_en: "Online, hospital tour and event orders are managed together, each with the right fulfilment method." },
      { ten: "Hoàn tiền có kiểm soát", ten_en: "Controlled refunds", mo_ta: "Yêu cầu hoàn tiền đi qua luồng duyệt rõ ràng, giảm sai sót và rủi ro thất thoát.", mo_ta_en: "Refund requests follow a clear approval flow, reducing errors and leakage." },
      { ten: "Tung gói dịch vụ nhanh", ten_en: "Launch service packages fast", mo_ta: "Danh mục sản phẩm, gói dịch vụ, combo và lịch dịch vụ do đội kinh doanh tự cấu hình.", mo_ta_en: "The sales team configures products, service packages, bundles and schedules themselves." },
      { ten: "Khuyến mãi đo được hiệu quả", ten_en: "Promotions you can measure", mo_ta: "Mã giảm giá, quà tặng kèm, ưu đãi mua kèm và báo cáo hiệu quả từng chương trình.", mo_ta_en: "Vouchers, gifts with purchase, purchase-with-purchase offers and performance reports per campaign." },
      { ten: "Hiểu hành trình khách hàng", ten_en: "Understand the customer journey", mo_ta: "Phân khúc khách hàng, báo cáo giới thiệu, hành trình và chuyển đổi để chăm sóc đúng thời điểm.", mo_ta_en: "Customer segments plus referral, journey and conversion reports to follow up at the right time." },
      { ten: "Nội dung không cần IT", ten_en: "Content without IT", mo_ta: "Trang nội dung, banner và email do đội marketing tự cập nhật.", mo_ta_en: "The marketing team updates content pages, banners and emails on its own." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=admin",
    mang: ["E-commerce admin", "Orders & refunds", "Promotions", "Content", "Reports"],
    anh_phu: [
      { anh: "showcase/assets/covers/admin-1.jpg", anh_alt: "Danh sách đơn hàng theo kênh bán", anh_alt_en: "Order list by sales channel" },
      { anh: "showcase/assets/covers/admin-2.jpg", anh_alt: "Báo cáo bán hàng theo kênh và thời gian", anh_alt_en: "Sales report by channel and period" }
    ]
  },
  {
    id: "da-5",
    slug: "website-ban-hang-y-te-dat-lich-dich-vu-benh-vien",
    ten_du_an: "Website bán hàng y tế, đặt lịch dịch vụ bệnh viện",
    ten_du_an_en: "Healthcare e-commerce website & hospital service booking",
    khach_hang: "CareJourney (tên đã thay để bảo mật)",
    khach_hang_en: "CareJourney (name changed for confidentiality)",
    nganh: "Y tế",
    nganh_en: "Healthcare",
    linh_vuc: "healthcare",
    anh: "showcase/assets/covers/store-front.jpg",
    anh_alt: "Trang chủ website bán hàng y tế: gói thai sản, tham quan bệnh viện, đặt lịch",
    anh_alt_en: "Healthcare e-commerce homepage: maternity packages, hospital tours, booking",
    tom_tat: "Website thương mại điện tử y tế cho khách hàng: sản phẩm và gói dịch vụ, đặt lịch, giỏ hàng theo kênh, hội viên và điểm thưởng.",
    tom_tat_en: "A healthcare e-commerce website for customers: products and service packages, booking, a channel-aware cart, membership and loyalty points.",
    thach_thuc: "Khách hàng mua sản phẩm, gói dịch vụ y tế và đăng ký tham quan bệnh viện ở các nơi khác nhau, không có tài khoản chung để theo dõi đơn hàng, lịch hẹn và quyền lợi hội viên.",
    thach_thuc_en: "Customers bought products and healthcare packages and signed up for hospital tours in different places, with no single account to follow orders and membership benefits.",
    giai_phap: "KTP thiết kế website bán hàng y tế với giỏ hàng tự nhóm theo kênh mua (online, tham quan bệnh viện, sự kiện), chọn ngày giờ theo sức chứa thực tế, thanh toán có giới thiệu và điểm thưởng, tài khoản theo dõi đơn hàng và lịch sử, đăng ký chương trình hội viên.",
    giai_phap_en: "KTP designed a healthcare e-commerce website with a cart that groups items by purchase channel (online, hospital tour, event), date and time slots based on real capacity, checkout with referrals and loyalty points, an account to follow orders and history, and membership sign-up.",
    ket_qua: [
      { chi_so: "Một giỏ hàng", chi_so_en: "One cart", mo_ta: "cho online, tham quan bệnh viện, sự kiện", mo_ta_en: "for online, hospital tours and events" },
      { chi_so: "Đặt lịch tức thì", chi_so_en: "Instant booking", mo_ta: "theo sức chứa thực tế", mo_ta_en: "based on real capacity" },
      { chi_so: "Giữ chân khách", chi_so_en: "Customer loyalty", mo_ta: "hội viên và điểm thưởng", mo_ta_en: "membership and reward points" }
    ],
    use_cases: [
      { ten: "Mua gói dịch vụ y tế online", ten_en: "Buy healthcare packages online", mo_ta: "Danh sách và trang chi tiết sản phẩm, gói dịch vụ, combo với giá ưu đãi rõ ràng.", mo_ta_en: "Listings and detail pages for products, service packages and bundles with clear special prices." },
      { ten: "Đặt lịch theo sức chứa thật", ten_en: "Book by real capacity", mo_ta: "Khách chọn ngày giờ còn chỗ, bệnh viện không bị quá tải buổi tư vấn, tham quan.", mo_ta_en: "Customers pick available dates and times, so consultations and tours are never overbooked." },
      { ten: "Một giỏ hàng cho mọi kênh", ten_en: "One cart for every channel", mo_ta: "Giỏ hàng tự nhóm theo kênh mua, mỗi kênh đúng phương thức nhận hàng và thanh toán.", mo_ta_en: "The cart groups items by purchase channel, each with the right pickup and payment method." },
      { ten: "Giữ chân khách bằng hội viên", ten_en: "Retain customers with membership", mo_ta: "Chương trình hội viên và điểm thưởng khuyến khích khách quay lại cho các lần sinh tiếp theo.", mo_ta_en: "Membership and reward points bring families back for their next birth." },
      { ten: "Khách tự phục vụ sau mua", ten_en: "Self-service after purchase", mo_ta: "Theo dõi trạng thái đơn hàng và lịch sử mua trong tài khoản, giảm cuộc gọi hỏi tổng đài.", mo_ta_en: "Order status and purchase history in the account, fewer calls to the hotline." },
      { ten: "Tuân thủ dữ liệu cá nhân", ten_en: "Personal data compliance", mo_ta: "Tuỳ chọn liên hệ và yêu cầu xoá dữ liệu ngay trong tài khoản.", mo_ta_en: "Contact preferences and data deletion requests right in the account." }
    ],
    dich_vu_lien_quan: "thiet-ke-phat-trien-web",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=store-front",
    mang: ["E-commerce", "Booking", "Membership", "Loyalty points"],
    anh_phu: [
      { anh: "showcase/assets/covers/store-front-1.jpg", anh_alt: "Trang gói dịch vụ y tế và đặt lịch", anh_alt_en: "Healthcare package page with booking" },
      { anh: "showcase/assets/covers/store-front-2.jpg", anh_alt: "Giỏ hàng nhóm theo kênh mua", anh_alt_en: "Cart grouped by purchase channel" }
    ]
  },
  {
    id: "da-6",
    slug: "phan-mem-pos-nha-thuoc-benh-vien",
    ten_du_an: "Phần mềm POS nhà thuốc, quầy thuốc bệnh viện",
    ten_du_an_en: "Pharmacy POS software for hospital pharmacies",
    khach_hang: "CareJourney (tên đã thay để bảo mật)",
    khach_hang_en: "CareJourney (name changed for confidentiality)",
    nganh: "Y tế",
    nganh_en: "Healthcare",
    linh_vuc: "healthcare",
    anh: "showcase/assets/covers/pos.jpg",
    anh_alt: "Màn hình bán hàng POS nhà thuốc: danh sách sản phẩm, giỏ hàng, thanh toán",
    anh_alt_en: "Pharmacy POS sales screen: product list, cart, payment",
    tom_tat: "Phần mềm POS bán hàng tại quầy thuốc bệnh viện: bán hàng, ghi nhận đơn thuốc, tư vấn, can thiệp dược và chốt ca.",
    tom_tat_en: "Point-of-sale software for hospital pharmacy counters: sales, prescription recording, counselling, pharmacist interventions and shift close.",
    thach_thuc: "Dược sĩ tại quầy vừa bán hàng vừa phải ghi nhận đơn thuốc, thông tin bệnh nhân và nội dung tư vấn trên nhiều công cụ, dễ sai sót và mất thời gian khi đông khách.",
    thach_thuc_en: "Pharmacists at the counter had to sell while recording prescriptions, patient information and counselling notes across several tools, which caused errors and delays at busy times.",
    giai_phap: "KTP thiết kế POS tập trung cho quầy thuốc: bán hàng nhanh, ghi nhận đơn thuốc và thông tin lâm sàng của bệnh nhân, ghi chú tư vấn và can thiệp dược, chốt ca và đối soát cuối ngày.",
    giai_phap_en: "KTP designed a focused POS for the pharmacy counter: fast checkout, prescription and clinical patient details, counselling and intervention notes, shift close and end-of-day reconciliation.",
    ket_qua: [
      { chi_so: "Bán nhanh", chi_so_en: "Fast checkout", mo_ta: "giờ cao điểm tại quầy thuốc", mo_ta_en: "at busy pharmacy counters" },
      { chi_so: "Đơn thuốc chuẩn", chi_so_en: "Clean prescriptions", mo_ta: "ghi nhận ngay khi bán", mo_ta_en: "recorded at the point of sale" },
      { chi_so: "Chốt ca gọn", chi_so_en: "Simple shift close", mo_ta: "đối soát cuối ngày trên POS", mo_ta_en: "end-of-day reconciliation on the POS" }
    ],
    use_cases: [
      { ten: "Bán nhanh giờ cao điểm", ten_en: "Fast checkout at peak hours", mo_ta: "Tìm sản phẩm, quét mã và thanh toán trên một màn, giảm thời gian chờ của khách.", mo_ta_en: "Search, scan and pay on one screen, cutting customer waiting time." },
      { ten: "Ghi nhận đơn thuốc tại quầy", ten_en: "Record prescriptions at the counter", mo_ta: "Đơn thuốc lưu cùng giao dịch, dễ tra cứu và kiểm tra lại.", mo_ta_en: "Prescriptions are stored with the transaction for easy lookup and review." },
      { ten: "Tư vấn có hồ sơ", ten_en: "Documented counselling", mo_ta: "Nội dung tư vấn và can thiệp dược được ghi lại, nâng chất lượng chăm sóc.", mo_ta_en: "Counselling and pharmacist interventions are recorded, raising the quality of care." },
      { ten: "Thông tin lâm sàng bệnh nhân", ten_en: "Patient clinical information", mo_ta: "Nhân khẩu học và thông tin lâm sàng nhập ngay khi bán, phục vụ chăm sóc liên tục.", mo_ta_en: "Demographics and clinical details captured at the sale for continuous care." },
      { ten: "Chốt ca và đối soát gọn", ten_en: "Simple shift close and reconciliation", mo_ta: "Tổng kết ca, đối soát tiền và giao dịch cuối ngày ngay trên POS.", mo_ta_en: "Shift summary, cash and transaction reconciliation at the end of the day on the POS." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=pos",
    mang: ["POS", "Pharmacy", "Prescriptions", "Shift close"],
    anh_phu: [
      { anh: "showcase/assets/covers/pos-1.jpg", anh_alt: "Ghi nhận đơn thuốc ngay tại quầy", anh_alt_en: "Prescription recording at the counter" },
      { anh: "showcase/assets/covers/pos-2.jpg", anh_alt: "Chốt ca và đối soát cuối ngày", anh_alt_en: "Shift close and end-of-day reconciliation" }
    ]
  },
  {
    id: "da-7",
    slug: "kiosk-tu-phuc-vu-benh-vien-phong-kham",
    ten_du_an: "Kiosk tự phục vụ cho bệnh viện, phòng khám",
    ten_du_an_en: "Self-service kiosk for hospitals & clinics",
    khach_hang: "CareJourney (tên đã thay để bảo mật)",
    khach_hang_en: "CareJourney (name changed for confidentiality)",
    nganh: "Y tế",
    nganh_en: "Healthcare",
    linh_vuc: "healthcare",
    anh: "showcase/assets/covers/kiosk.jpg",
    anh_alt: "Màn hình chào của kiosk tự phục vụ bệnh viện: sản phẩm, đặt lịch tham quan, gói thai sản, lớp học, hội viên",
    anh_alt_en: "Hospital self-service kiosk welcome screen: products, ward tours, maternity packages, classes, membership",
    tom_tat: "Kiosk cảm ứng tự phục vụ tại sự kiện và sảnh bệnh viện: khách tự xem sản phẩm, đặt lịch tham quan, đăng ký gói thai sản, lớp học và hội viên mà không cần tài khoản.",
    tom_tat_en: "A touch-screen self-service kiosk for events and hospital lobbies: visitors browse products, book tours and sign up for maternity packages, classes and membership without an account.",
    thach_thuc: "Tại sự kiện và quầy tiếp đón, khách phải xếp hàng chờ nhân viên chỉ để hỏi giá, đặt lịch tham quan hay đăng ký chương trình; thông tin liên hệ ghi tay dễ thất lạc, đội ngũ khó theo dõi và gọi lại đúng người.",
    thach_thuc_en: "At events and reception desks, visitors queued for a staff member just to check prices, book a tour or join a programme; contact details were taken by hand and often lost, and the team struggled to follow up with the right people.",
    giai_phap: "KTP thiết kế kiosk cảm ứng tự phục vụ: màn hình chào với các dịch vụ chính, danh mục sản phẩm và combo để đặt trước rồi thanh toán tại quầy hoặc hẹn gọi lại, đặt lịch tham quan khoa sản theo số chỗ còn trống, đăng ký gói thai sản, lớp học tiền sản và chăm sóc bé, đăng ký hội viên nhận mã ngay tại chỗ. Mỗi bước kiểm tra dữ liệu, cấp mã tham chiếu và gợi ý dịch vụ liên quan; nút trợ giúp luôn sẵn và phiên tự làm mới cho khách tiếp theo. Prototype bấm thử được đến từng màn trước khi phát triển thật.",
    giai_phap_en: "KTP designed a touch-screen self-service kiosk: a welcome screen with the main services, a product and bundle catalog to reserve and then pay at the counter or request a call-back, maternity ward tour booking by available places, sign-up for maternity packages, birth and parenting classes, and on-the-spot membership with a member number. Every step validates input, issues a reference code and suggests a related service; a help button is always available and the session resets itself for the next visitor. The prototype is clickable down to every screen before real development starts.",
    ket_qua: [
      { chi_so: "Không xếp hàng", chi_so_en: "No queueing", mo_ta: "khách tự đặt lịch, đăng ký ngay tại kiosk", mo_ta_en: "visitors book and sign up at the kiosk themselves" },
      { chi_so: "Thu lead tại chỗ", chi_so_en: "On-the-spot leads", mo_ta: "liên hệ và nhu cầu ghi nhận ngay, kèm mã tham chiếu", mo_ta_en: "contact details and needs captured with a reference code" },
      { chi_so: "Bán chéo", chi_so_en: "Cross-selling", mo_ta: "gợi ý gói thai sản, hội viên sau mỗi lượt đăng ký", mo_ta_en: "maternity packages and membership suggested after each sign-up" }
    ],
    use_cases: [
      { ten: "Giảm hàng chờ tại sự kiện", ten_en: "Shorter queues at events", mo_ta: "Khách tự xem sản phẩm, combo ưu đãi sự kiện và đặt trước; nhân viên chỉ cần thu tiền tại quầy.", mo_ta_en: "Visitors browse products and event-only bundles and reserve them; staff only take payment at the counter." },
      { ten: "Không bỏ lỡ khách chưa quyết định", ten_en: "Keep undecided visitors", mo_ta: "Khách chưa sẵn sàng mua để lại số điện thoại hoặc email để đội ngũ gọi lại tư vấn.", mo_ta_en: "Visitors not ready to buy leave a phone number or email so the team can follow up." },
      { ten: "Lịch tham quan không quá tải", ten_en: "Ward tours never overbooked", mo_ta: "Khách chọn khung giờ còn chỗ, khung đã kín hiển thị rõ, mỗi lượt đặt có mã xác nhận.", mo_ta_en: "Visitors pick a slot with places left, full slots are clearly marked and every booking gets a confirmation code." },
      { ten: "Tư vấn đúng gói thai sản", ten_en: "The right maternity package first time", mo_ta: "Thu thập thông tin thai kỳ, bác sĩ mong muốn và loại phòng sinh để đội ngũ tư vấn đúng gói ngay lần liên hệ đầu.", mo_ta_en: "Pregnancy details, preferred doctor and room type are collected up front, so the team offers the right package on the first call." },
      { ten: "Lớp học kín chỗ, chuẩn bị chủ động", ten_en: "Full classes, planned ahead", mo_ta: "Khách chọn lớp tiền sản, chăm sóc bé và buổi học còn chỗ; trung tâm biết trước sĩ số để chuẩn bị.", mo_ta_en: "Visitors choose birth and newborn-care classes and a session with seats left; the centre knows numbers in advance." },
      { ten: "Hội viên ngay tại chỗ", ten_en: "Instant membership", mo_ta: "Đăng ký chương trình hội viên và nhận mã ngay tại kiosk, không cần xếp hàng ở quầy dịch vụ.", mo_ta_en: "Visitors join the member programme and get a member number at the kiosk, with no queue at the service desk." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=kiosk",
    mang: ["Self-service kiosk", "Booking", "Lead capture", "Membership"],
    anh_phu: [
      { anh: "showcase/assets/covers/kiosk-1.jpg", anh_alt: "Danh mục sản phẩm và combo, chọn để đặt trước", anh_alt_en: "Product and bundle catalog, pick items to reserve" },
      { anh: "showcase/assets/covers/kiosk-2.jpg", anh_alt: "Đặt lịch tham quan khoa sản theo số chỗ còn trống", anh_alt_en: "Maternity ward tour booking by available places" }
    ]
  },
  {
    id: "da-8",
    slug: "phan-mem-quan-ly-doi-xe-van-tai",
    ten_du_an: "Phần mềm quản lý đội xe và lãi/lỗ từng chuyến cho doanh nghiệp vận tải",
    ten_du_an_en: "Fleet management & profit-per-trip software for trucking companies",
    khach_hang: "Đội Xe (tên đã thay để bảo mật)",
    khach_hang_en: "Đội Xe (name changed for confidentiality)",
    nganh: "Vận tải & Logistics",
    nganh_en: "Transport & Logistics",
    linh_vuc: "logistics",
    anh: "showcase/assets/covers/fleet.jpg",
    anh_alt: "Màn tổng quan quản lý đội xe: lãi gộp tạm tính, doanh thu, chi phí, việc cần xử lý trong ngày và vị trí xe",
    anh_alt_en: "Fleet management overview: provisional gross profit, revenue, costs, today's to-do list and vehicle positions",
    tom_tat: "SaaS quản lý đội xe cho doanh nghiệp vận tải hàng hoá 10–100 xe: từ đơn hàng, điều phối, giám sát hành trình đến quyết toán và lãi/lỗ của từng chuyến, kèm app tài xế.",
    tom_tat_en: "A fleet management SaaS for road freight companies running 10–100 trucks: from orders, dispatch and trip monitoring to settlement and profit per trip, with a driver app.",
    thach_thuc: "Doanh nghiệp vận tải vừa và nhỏ vẫn điều xe qua điện thoại, Excel và Zalo; chi phí dầu, phí đường, nâng hạ nằm trong giấy tờ của tài xế, nên lãi/lỗ chỉ biết sau khi khoá sổ tháng. Dữ liệu thiết bị giám sát hành trình có sẵn trên xe nhưng không gắn với chuyến và chi phí; giấy tờ xe và giờ lái của tài xế dễ quá hạn mà không ai nhắc.",
    thach_thuc_en: "Small and mid-sized trucking companies still dispatch by phone, Excel and chat apps; fuel, tolls and lift fees sit in the drivers' paperwork, so profit is only known after the month is closed. The GPS trackers already fitted to every truck aren't linked to trips or costs, and vehicle documents and driving hours lapse with nobody reminding anyone.",
    giai_phap: "KTP thiết kế SaaS quản lý đội xe lấy chuyến làm trung tâm: đơn vận chuyển thường và container, bảng điều phối ghép đơn vào chuyến rồi gán xe, tài xế hoặc xe ngoài (kiểm tra giấy tờ, giờ lái trước khi gán), bản đồ giám sát lấy dữ liệu từ thiết bị đang lắp sẵn, giờ lái và nhật ký an toàn, nhắc hạn giấy tờ, kế hoạch bảo dưỡng. Mọi khoản chi gắn vào chuyến: tạm ứng, quyết toán theo chứng từ, import và khớp sao kê thu phí, thẻ dầu, hoá đơn điện tử, lương chuyến, đề nghị xuất hoá đơn, công nợ; bảng giá cước và dự toán giá thành giúp báo giá có lãi. App tài xế Android bấm mốc một chạm, chụp chứng từ giao nhận, ghi chi phí, báo sự cố và vẫn dùng được khi mất mạng. Prototype bấm thử được đến từng màn trước khi phát triển thật.",
    giai_phap_en: "KTP designed a trip-centred fleet management SaaS: general and container shipping orders, a dispatch board that groups orders into trips and assigns vehicles, drivers or subcontractors (checking documents and driving hours first), a live map fed by the trackers already on the trucks, driving hours and a safety log, document expiry reminders and maintenance plans. Every cost is tied to a trip: cash advances, receipt-based settlement, imported and matched toll, fuel-card and e-invoice statements, trip pay, invoice requests, receivables and payables; rate cards and cost estimates keep quotes profitable. The Android driver app has one-tap milestones, proof-of-delivery photos, expense capture and incident reports, and keeps working offline. The prototype is clickable down to every screen before real development starts.",
    ket_qua: [
      { chi_so: "Lãi/lỗ từng chuyến", chi_so_en: "Profit per trip", mo_ta: "biết chuyến nào lãi, tuyến nào lỗ ngay khi quyết toán, không đợi khoá sổ tháng", mo_ta_en: "see which trips and routes make money as soon as they're settled, not at month-end" },
      { chi_so: "Điều phối an toàn", chi_so_en: "Safe dispatch", mo_ta: "cảnh báo xe hết hạn giấy tờ, tài xế sắp vượt giờ lái trước khi gán", mo_ta_en: "flags expired vehicle documents and drivers near their hour limits before assignment" },
      { chi_so: "Chi phí có chứng từ", chi_so_en: "Every cost backed", mo_ta: "tạm ứng, dầu, phí đường khớp với chứng từ và sao kê", mo_ta_en: "advances, fuel and tolls matched to receipts and statements" }
    ],
    use_cases: [
      { ten: "Biết lãi/lỗ từng chuyến", ten_en: "Know the profit on every trip", mo_ta: "Doanh thu cước trừ dầu, phí đường, nâng hạ, lương chuyến và chi phí khác của chính chuyến đó; báo cáo theo khách hàng, tuyến và xe.", mo_ta_en: "Freight revenue minus the trip's own fuel, tolls, lift fees, trip pay and other costs, reported by customer, route and vehicle." },
      { ten: "Điều phối nhanh, không gán sai", ten_en: "Faster dispatch, no wrong assignments", mo_ta: "Bảng điều phối theo ngày để ghép đơn vào chuyến, gán xe, tài xế hoặc xe ngoài, kèm cảnh báo giấy tờ quá hạn và giờ lái sắp chạm giới hạn.", mo_ta_en: "A daily dispatch board to group orders into trips and assign vehicles, drivers or subcontractors, with warnings for expired documents and drivers near their hour limits." },
      { ten: "Quyết toán chuyến gọn", ten_en: "Quick trip settlement", mo_ta: "Tài xế chụp chứng từ trên app, kế toán duyệt từng dòng so với tạm ứng và định mức rồi chốt số tiền phải trả hoặc phải thu.", mo_ta_en: "Drivers photograph receipts in the app; accountants approve each line against the advance and norms, then lock the amount owed either way." },
      { ten: "Khớp sao kê không cần gõ lại", ten_en: "Statements matched without retyping", mo_ta: "Import file thu phí, thẻ dầu, hoá đơn điện tử; giao dịch tự khớp vào chuyến theo biển số và thời gian.", mo_ta_en: "Import toll, fuel-card and e-invoice files; transactions match to trips by plate and time." },
      { ten: "Tuân thủ giờ lái và giấy tờ", ten_en: "Stay compliant on hours and documents", mo_ta: "Theo dõi lái liên tục, giờ lái ngày và tuần cùng nhật ký an toàn; nhắc hạn đăng kiểm, bảo hiểm, phù hiệu, giấy phép lái xe trước khi quá hạn.", mo_ta_en: "Track continuous, daily and weekly driving hours with a safety log, and get reminders before inspections, insurance, operating badges and licenses expire." },
      { ten: "Khách tự theo dõi chuyến", ten_en: "Customers track their own shipments", mo_ta: "Gửi link theo dõi chuyến cho chủ hàng, không cần đăng nhập, bớt cuộc gọi hỏi xe đang ở đâu.", mo_ta_en: "Share a tracking link with the shipper, no login needed, so there are fewer calls asking where the truck is." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=fleet",
    mang: ["Fleet management", "Dispatch", "Trip P&L", "Driver app"],
    anh_phu: [
      { anh: "showcase/assets/covers/fleet-1.jpg", anh_alt: "Bảng điều phối: đơn chờ xếp và các chuyến trong ngày theo trạng thái", anh_alt_en: "Dispatch board: unassigned orders and today's trips by status" },
      { anh: "showcase/assets/covers/fleet-2.jpg", anh_alt: "Chi tiết chuyến: lộ trình, mốc và lãi gộp của chuyến", anh_alt_en: "Trip detail: route, milestones and the trip's gross profit" }
    ]
  },
  {
    id: "da-9",
    slug: "kiosk-trai-nghiem-chuyen-tien-visa-su-kien",
    ten_du_an: "Kiosk trải nghiệm chuyển tiền quốc tế cho gian hàng Visa tại sự kiện",
    ten_du_an_en: "Cross-border money-movement experience kiosk for Visa's event booth",
    khach_hang: "Visa · Payments in Motion – Money Movement Edition",
    khach_hang_en: "Visa · Payments in Motion – Money Movement Edition",
    nganh: "Tài chính & Thanh toán",
    nganh_en: "Finance & Payments",
    linh_vuc: "fintech",
    anh: "showcase/assets/covers/visa-booth.jpg",
    anh_alt: "Màn chọn hành trình của kiosk Visa: gửi tiền ra nước ngoài, nhận tiền từ nước ngoài, bạn bè & người thân, ví du lịch",
    anh_alt_en: "The Visa kiosk's journey chooser: send abroad, global account receive, friends & family, travel wallet",
    tom_tat: "Ứng dụng kiosk cảm ứng cho gian hàng Visa tại sự kiện Payments in Motion – Money Movement Edition (TP. Hồ Chí Minh): khách tự bấm qua 4 hành trình chuyển tiền quốc tế trên màn hình điện thoại mô phỏng, chạy cả ngày trên TV LED của gian hàng.",
    tom_tat_en: "A touchscreen kiosk app for Visa's booth at Payments in Motion – Money Movement Edition (Ho Chi Minh City): visitors tap through 4 cross-border money-movement journeys on a simulated phone, running all day on the booth's LED TVs.",
    thach_thuc: "Gian hàng cần cho khách tự trải nghiệm các giải pháp chuyển tiền của Visa thay vì chỉ nghe giới thiệu: màn hình ứng dụng phải giống hệt thiết kế Figma, câu chuyện từng hành trình dễ hiểu trong vài phút, và kiosk phải chạy suốt sự kiện trên TV LED tại chỗ mà không cần người kỹ thuật túc trực, kể cả khi mạng hội trường chập chờn.",
    thach_thuc_en: "The booth needed visitors to try Visa's money-movement solutions hands-on instead of just hearing about them: the app screens had to match the Figma designs exactly, each journey's story had to be clear within a few minutes, and the kiosk had to run through the whole event on the venue's LED TVs without a technician on hand, even on a flaky hall network.",
    giai_phap: "KTP dựng kiosk 16:9 từ chính các prototype Figma: màn chào theo bộ nhận diện sự kiện, màn chọn hành trình, rồi từng bước của 4 hành trình (gửi tiền ra nước ngoài qua Visa Direct, nhận tiền từ nước ngoài, yêu cầu thanh toán bằng link, ví du lịch) chạy trong khung điện thoại với điểm chạm rõ ràng và hiệu ứng như thiết kế. Mỗi TV có thể khoá vào một hành trình; kiosk tự về màn chào khi không ai chạm, chạy offline sau lần tải đầu và có trang theo dõi tình trạng từng màn hình cho đội gian hàng.",
    giai_phap_en: "KTP built a 16:9 kiosk straight from the Figma prototypes: an attract screen in the event's identity, a journey chooser, then each step of 4 journeys (sending money abroad via Visa Direct, receiving from overseas, pay-by-link requests, a travel wallet) played inside a phone frame with clear tap targets and the designed motion. Each TV can be locked to one journey; the kiosk returns to the attract screen when nobody touches it, keeps running offline after the first load and has a status page showing every screen's health to the booth team.",
    ket_qua: [
      { chi_so: "Khách tự trải nghiệm", chi_so_en: "Hands-on for visitors", mo_ta: "khách tự bấm qua hành trình chuyển tiền thay vì chỉ nghe giới thiệu", mo_ta_en: "visitors tap through a money-movement journey themselves instead of just listening" },
      { chi_so: "Đúng thiết kế", chi_so_en: "True to the design", mo_ta: "giao diện ứng dụng dựng lại đúng từng chi tiết theo thiết kế Figma của khách", mo_ta_en: "the app UI rebuilt detail for detail from the client's Figma designs" },
      { chi_so: "Chạy cả ngày tại gian hàng", chi_so_en: "Runs all day at the booth", mo_ta: "tự quay về lời chào khi vắng khách, chạy cả khi mất mạng, đội gian hàng theo dõi tình trạng từ xa", mo_ta_en: "goes back to the welcome when idle, keeps running offline, the booth team monitors it remotely" }
    ],
    use_cases: [
      { ten: "Trình diễn sản phẩm bằng trải nghiệm thật", ten_en: "Show the product through a real experience", mo_ta: "Khách chọn hành trình trên màn hình cảm ứng và tự đi qua từng bước như đang dùng ứng dụng thật, nên hiểu giá trị sản phẩm nhanh hơn xem slide.", mo_ta_en: "Visitors pick a journey on the touch screen and walk through each step as if using the real app, so they grasp the product's value faster than from slides." },
      { ten: "Kể câu chuyện từng hành trình", ten_en: "Tell each journey's story", mo_ta: "Mỗi hành trình có bối cảnh, các bước đánh dấu tiến độ và màn hoàn tất tóm tắt lợi ích, giúp nhân viên gian hàng giới thiệu nhất quán.", mo_ta_en: "Each journey has its context, a step tracker and a completion screen summing up the benefit, so booth staff present it consistently." },
      { ten: "Mỗi màn hình một trải nghiệm", ten_en: "One experience per screen", mo_ta: "Khoá từng TV vào một hành trình bằng một đường link riêng để gian hàng nhiều màn hình chạy song song mà không lẫn nội dung.", mo_ta_en: "Lock each TV to one journey with its own link so a multi-screen booth runs in parallel without mixing content." },
      { ten: "Kết nối khách sau sự kiện", ten_en: "Follow up with visitors after the event", mo_ta: "Màn hoàn tất có mã QR để khách để lại thông tin và tìm hiểu thêm sản phẩm trên điện thoại của mình.", mo_ta_en: "The completion screen shows a QR code so visitors can leave their details and learn more about the product on their own phone." },
      { ten: "Vận hành không cần túc trực", ten_en: "Runs without a technician on hand", mo_ta: "Kiosk tự về màn chào khi không có ai chạm, chạy tiếp khi mạng hội trường gián đoạn và báo tình trạng từng màn hình cho đội gian hàng.", mo_ta_en: "The kiosk returns to the attract screen when idle, keeps running when the hall network drops and reports each screen's status to the booth team." }
    ],
    dich_vu_lien_quan: "thiet-ke-phat-trien-web",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=visa-booth",
    mang: ["Touch kiosk", "Event booth", "Cross-border payments", "Figma to code"],
    anh_phu: [
      { anh: "showcase/assets/covers/visa-booth-1.jpg", anh_alt: "Hành trình gửi tiền ra nước ngoài: bước nhập số tiền với tỷ giá và phí hiển thị trước", anh_alt_en: "Send-abroad journey: the amount step showing the rate and fees upfront" },
      { anh: "showcase/assets/covers/visa-booth-2.jpg", anh_alt: "Hành trình bạn bè & người thân: trang thanh toán bảo mật mở từ link yêu cầu", anh_alt_en: "Friends & family journey: the secure payment page opened from the request link" }
    ],
    anh_su_kien: [
      { anh: "assets/img/du-an-trien-khai/visa-booth-event-1.jpg", anh_alt: "Gian hàng Visa tại sự kiện: màn hình kiosk đặt trong vách xanh Payments in Motion", anh_alt_en: "Visa's booth at the event: the kiosk screen set into the blue Payments in Motion wall" },
      { anh: "assets/img/du-an-trien-khai/visa-booth-event-2.jpg", anh_alt: "Toàn cảnh khu sự kiện với gian hàng Visa và phông nền lớn", anh_alt_en: "Wide view of the event hall with the Visa booth and the large backdrop" },
      { anh: "assets/img/du-an-trien-khai/visa-booth-event-3.jpg", ti_le: 0.75, anh_alt: "Gian hàng Visa nhìn từ phía bên, kiosk ở giữa vách", anh_alt_en: "Side view of the Visa booth with the kiosk in the middle of the wall" },
      { anh: "assets/img/du-an-trien-khai/visa-booth-event-4.jpg", anh_alt: "Gian hàng kiosk cạnh phông nền Payments in Motion – Money Movement Edition", anh_alt_en: "The kiosk booth next to the Payments in Motion – Money Movement Edition backdrop" }
    ]
  },
  {
    id: "da-10",
    slug: "phan-mem-quan-trac-moi-truong-khi-thai-nuoc-thai",
    ten_du_an: "Phần mềm quan trắc môi trường: giám sát trạm khí thải, nước thải và cảnh báo vượt ngưỡng",
    ten_du_an_en: "Environmental monitoring software: emission & wastewater stations with threshold alerts",
    khach_hang: "EcoPulse (tên đã thay để bảo mật)",
    khach_hang_en: "EcoPulse (name changed for confidentiality)",
    nganh: "Môi trường & Quan trắc",
    nganh_en: "Environment & Monitoring",
    linh_vuc: "environment",
    anh: "showcase/assets/covers/monitor.jpg",
    anh_alt: "Màn tổng quan vận hành: số trạm hoạt động, cảnh báo đang mở, hiệu suất xử lý, chi phí vận hành, xu hướng COD và TSS",
    anh_alt_en: "Operations overview: active stations, open alerts, treatment efficiency, operating cost, COD and TSS trends",
    tom_tat: "Nền tảng thu thập, giám sát và cảnh báo dữ liệu quan trắc khí thải, nước thải và chất lượng điện cho nhà máy, khu công nghiệp: dashboard từng trạm, cảnh báo vượt ngưỡng có xác nhận xử lý, báo cáo, sổ bùn thải và kho hóa chất.",
    tom_tat_en: "A platform to collect, monitor and alert on emission, wastewater and power-quality data for factories and industrial parks: per-station dashboards, threshold alerts with handling confirmation, reports, a sludge log and chemical stock.",
    thach_thuc: "Đơn vị vận hành trạm xử lý theo dõi số liệu quan trắc trên phần mềm riêng của từng thiết bị và datalogger; vượt ngưỡng thường chỉ được phát hiện khi xem lại số liệu, việc xử lý không có ai xác nhận, còn bùn thải, hóa chất và báo cáo định kỳ vẫn ghi bằng Excel nên mất nhiều công tổng hợp.",
    thach_thuc_en: "Treatment-plant operators read monitoring data in each device's or datalogger's own software; threshold breaches are often found only when reviewing the data later, nobody confirms how they were handled, and sludge, chemicals and periodic reports still live in Excel, so compiling them takes a lot of effort.",
    giai_phap: "KTP thiết kế một nền tảng gom dữ liệu mọi trạm về một chỗ: tổng quan vận hành toàn hệ thống, dashboard từng trạm theo thời gian thực, chất lượng điện, camera hiện trường và tình trạng đường truyền; cảnh báo vượt ngưỡng theo mức độ có màn xác nhận xử lý; tra cứu xu hướng và lập báo cáo; sổ bùn thải, kho hóa chất nhập – xuất; danh mục nhà máy – trạm – cảm biến – thông số và ngưỡng; tài khoản phân quyền theo khu vực và nhật ký hoạt động. Giao diện có chế độ sáng / tối và bản cho máy tính bảng tại phòng vận hành.",
    giai_phap_en: "KTP designed a platform that brings every station's data into one place: a system-wide operations overview, real-time per-station dashboards, power quality, site cameras and connection status; threshold alerts by severity with a handling confirmation screen; trend lookup and reports; a sludge log and chemical stock in / out; a plant – station – sensor – parameter and threshold catalogue; area-based roles and an activity log. The UI has light / dark modes and a tablet version for the control room.",
    ket_qua: [
      { chi_so: "Phát hiện vượt ngưỡng sớm", chi_so_en: "Breaches caught early", mo_ta: "cảnh báo theo mức độ ngay khi chỉ số vượt ngưỡng, không đợi xem lại số liệu", mo_ta_en: "alerts by severity as soon as a parameter crosses its threshold, without waiting to review the data" },
      { chi_so: "Xử lý có người chịu trách nhiệm", chi_so_en: "Every alert has an owner", mo_ta: "mỗi cảnh báo được ghi nhận, ghi chú cách xử lý và xác nhận đóng", mo_ta_en: "each alert is acknowledged, annotated with the fix and confirmed closed" },
      { chi_so: "Một nơi cho mọi trạm", chi_so_en: "One place for every station", mo_ta: "khí thải, nước thải, điện năng, bùn thải và hóa chất trên cùng một hệ thống", mo_ta_en: "emissions, wastewater, power, sludge and chemicals in one system" }
    ],
    use_cases: [
      { ten: "Nắm tình hình toàn hệ thống trong một màn", ten_en: "See the whole system on one screen", mo_ta: "Tổng quan vận hành cho biết số trạm hoạt động, cảnh báo đang mở, hiệu suất xử lý và chi phí vận hành trong ngày, kèm xu hướng chỉ số chính.", mo_ta_en: "The operations overview shows active stations, open alerts, treatment efficiency and today's operating cost, with trends for the key parameters." },
      { ten: "Theo dõi từng trạm theo thời gian thực", ten_en: "Watch each station in real time", mo_ta: "Chọn trạm để xem chỉ số đo mới nhất so với ngưỡng cho phép, biểu đồ xu hướng và tình trạng từng cảm biến tại trạm.", mo_ta_en: "Pick a station to see the latest readings against their limits, trend charts and the status of every sensor on site." },
      { ten: "Xử lý cảnh báo đến nơi đến chốn", ten_en: "Handle alerts through to the end", mo_ta: "Danh sách cảnh báo theo mức độ; mở chi tiết để xem diễn biến quanh thời điểm vượt ngưỡng, ghi nhận, ghi chú cách xử lý và xác nhận đã xử lý.", mo_ta_en: "Alerts listed by severity; open one to see the readings around the breach, acknowledge it, note the fix and confirm it as handled." },
      { ten: "Báo cáo và tra cứu không cần Excel", ten_en: "Reports and lookups without Excel", mo_ta: "Lọc theo trạm, thông số và khoảng thời gian để xem xu hướng, bảng số liệu chi tiết và lập báo cáo định kỳ.", mo_ta_en: "Filter by station, parameter and period to see trends and detailed data tables, and produce periodic reports." },
      { ten: "Quản lý bùn thải và hóa chất", ten_en: "Manage sludge and chemicals", mo_ta: "Ghi nhận từng lô bùn thải và phiếu nhập – xuất hóa chất, theo dõi tồn kho để không thiếu hóa chất cho trạm xử lý.", mo_ta_en: "Record each sludge batch and every chemical in / out slip, and track stock so the treatment plant never runs short." },
      { ten: "Danh mục và phân quyền theo khu vực", ten_en: "Catalogue and area-based access", mo_ta: "Khai báo nhà máy, trạm, cảm biến, thông số và ngưỡng cảnh báo; tài khoản chỉ thấy khu vực được giao, mọi thao tác có nhật ký.", mo_ta_en: "Set up plants, stations, sensors, parameters and alert thresholds; accounts see only their assigned areas and every action is logged." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=monitor",
    mang: ["Environmental monitoring", "Threshold alerts", "IoT dashboard", "Reports"],
    anh_phu: [
      { anh: "showcase/assets/covers/monitor-1.jpg", anh_alt: "Theo dõi từng trạm: chỉ số đo so với ngưỡng, xu hướng pH và trạng thái cảm biến", anh_alt_en: "Station monitoring: readings against limits, pH trend and sensor status" },
      { anh: "showcase/assets/covers/monitor-2.jpg", anh_alt: "Chi tiết cảnh báo: diễn biến giá trị quanh thời điểm vượt ngưỡng và xác nhận xử lý", anh_alt_en: "Alert detail: readings around the breach and the handling confirmation" }
    ]
  },
  {
    id: "da-11",
    slug: "crm-ban-hang-bao-gia-hoa-don-nha-phan-phoi-thiet-bi",
    ten_du_an: "CRM bán hàng cho nhà phân phối thiết bị: báo giá, hoá đơn VAT, hợp đồng và dự án",
    ten_du_an_en: "Sales CRM for equipment distributors: quotes, VAT invoices, contracts and projects",
    khach_hang: "Nova Instruments (tên đã thay để bảo mật)",
    khach_hang_en: "Nova Instruments (name changed for confidentiality)",
    nganh: "Công nghiệp / B2B",
    nganh_en: "Industrial / B2B",
    linh_vuc: "industrial",
    anh: "showcase/assets/covers/nova-crm.jpg",
    anh_alt: "Báo giá trong Nova CRM: thông tin báo giá bên trái, bản xem trước báo giá in được với bảng dòng sản phẩm, thuế VAT và tổng tiền",
    anh_alt_en: "A quote in Nova CRM: quote fields on the left, a printable quote preview with product lines, VAT and totals",
    tom_tat: "CRM bán hàng cho nhà phân phối thiết bị đo lường và quan trắc môi trường: từ cơ hội, yêu cầu báo giá đến báo giá có dòng sản phẩm và bản in, hoá đơn VAT, hợp đồng, dự án triển khai và dashboard doanh thu.",
    tom_tat_en: "A sales CRM for a measurement and environmental-monitoring equipment distributor: from opportunities and quote requests to quotes with product lines and a printable version, VAT invoices, contracts, delivery projects and revenue dashboards.",
    thach_thuc: "Đội kinh doanh thiết bị làm báo giá bằng Word và Excel, mỗi người một mẫu; giá sản phẩm, thuế và chiết khấu tính tay nên dễ sai, khó biết báo giá nào đang chờ khách, hợp đồng và hoá đơn nằm rời rạc, còn ban giám đốc phải chờ tổng hợp mới thấy doanh thu theo nhân viên.",
    thach_thuc_en: "The equipment sales team built quotes in Word and Excel, each with their own template; product prices, tax and discounts were calculated by hand and error-prone, nobody could tell which quotes were waiting on customers, contracts and invoices were scattered, and management had to wait for manual roll-ups to see revenue per salesperson.",
    giai_phap: "KTP dựng CRM bán hàng theo đúng chuỗi việc của nhà phân phối: công ty và người liên hệ, cơ hội theo giai đoạn, yêu cầu báo giá, báo giá với dòng sản phẩm lấy từ danh mục, tự tính thuế VAT và tổng tiền, bản xem trước in được và xuất PDF / Excel, hoá đơn VAT, hợp đồng, dự án triển khai dạng kanban theo trạng thái; danh mục sản phẩm đồng bộ từ cổng sản phẩm, bảng mapping mã hàng sang phần mềm kế toán; dashboard doanh thu theo nhân viên và xu hướng. Giao diện có bản tiếng Việt và tiếng Anh.",
    giai_phap_en: "KTP built the sales CRM around the distributor's actual workflow: companies and contacts, opportunities by stage, quote requests, quotes with product lines from the catalogue, automatic VAT and totals, a printable preview with PDF / Excel export, VAT invoices, contracts, delivery projects on a status kanban; a product catalogue synced from the product portal, an item-code mapping to the accounting software; revenue dashboards by salesperson and trend. The UI is available in Vietnamese and English.",
    ket_qua: [
      { chi_so: "Báo giá nhanh, đúng giá", chi_so_en: "Faster, accurate quotes", mo_ta: "dòng sản phẩm lấy từ danh mục, thuế VAT và tổng tiền tự tính, in ngay theo mẫu chung", mo_ta_en: "product lines from the catalogue, VAT and totals calculated automatically, printed straight from one template" },
      { chi_so: "Thấy rõ đường đi của đơn", chi_so_en: "Every deal is traceable", mo_ta: "từ cơ hội, yêu cầu báo giá, báo giá đến hợp đồng, hoá đơn và dự án trên cùng một hồ sơ khách hàng", mo_ta_en: "from opportunity, quote request and quote to contract, invoice and project on one customer record" },
      { chi_so: "Doanh thu theo thời gian thực", chi_so_en: "Revenue in real time", mo_ta: "ban giám đốc xem doanh thu theo nhân viên và xu hướng mà không cần tổng hợp tay", mo_ta_en: "management sees revenue by salesperson and trend without manual roll-ups" }
    ],
    use_cases: [
      { ten: "Lập báo giá từ danh mục sản phẩm", ten_en: "Build quotes from the product catalogue", mo_ta: "Thêm dòng sản phẩm từ danh mục, nhập số lượng và chiết khấu; hệ thống tự tính thuế VAT, tổng tiền và cho xem trước bản báo giá in được, xuất PDF hoặc Excel.", mo_ta_en: "Add product lines from the catalogue with quantities and discounts; the system calculates VAT and totals and shows a printable quote preview, exportable to PDF or Excel." },
      { ten: "Theo dõi yêu cầu báo giá và cơ hội", ten_en: "Track quote requests and opportunities", mo_ta: "Cơ hội và yêu cầu báo giá hiển thị dạng danh sách hoặc kanban theo giai đoạn, để biết đơn nào đang chờ khách và ai phụ trách.", mo_ta_en: "Opportunities and quote requests show as a list or a stage kanban, so the team knows which deals are waiting on customers and who owns them." },
      { ten: "Hoá đơn VAT và hợp đồng gắn với khách hàng", ten_en: "VAT invoices and contracts tied to the customer", mo_ta: "Hoá đơn có dòng sản phẩm, thuế VAT và bản xem trước; hợp đồng, dự án và lịch sử bán hàng xem ngay trong hồ sơ công ty.", mo_ta_en: "Invoices with product lines, VAT and a preview; contracts, projects and sales history are visible right on the company record." },
      { ten: "Quản lý dự án triển khai", ten_en: "Manage delivery projects", mo_ta: "Dự án lắp đặt, kiểm định theo dõi trên kanban theo trạng thái (lập kế hoạch, đang chạy, tạm dừng, hoàn thành), kèm khách hàng, người phụ trách, tiến độ và hạn.", mo_ta_en: "Installation and calibration projects are tracked on a status kanban (planned, active, on hold, done) with customer, owner, progress and due date." },
      { ten: "Danh mục sản phẩm khớp với kế toán", ten_en: "A product catalogue that matches accounting", mo_ta: "Sản phẩm và nhóm sản phẩm lấy từ cổng sản phẩm; bảng mapping đối chiếu mã hàng CRM với mã trong phần mềm kế toán để hoá đơn không lệch mã.", mo_ta_en: "Products and categories come from the product portal; a mapping table matches CRM item codes to the accounting software's codes so invoices don't drift." },
      { ten: "Dashboard doanh thu cho ban giám đốc", ten_en: "Revenue dashboards for management", mo_ta: "Tổng doanh thu, đã thu, số báo giá, số hoá đơn, doanh thu theo nhân viên, xu hướng và báo giá theo trạng thái trên một màn.", mo_ta_en: "Total revenue, collected amounts, quote and invoice counts, revenue by salesperson, trends and quotes by status on one screen." }
    ],
    dich_vu_lien_quan: "phat-trien-phan-mem",
    noi_bat: false,
    playground: "screens/du-an/playground/?app=nova-crm",
    mang: ["Sales CRM", "Quotes & invoices", "Projects kanban", "Revenue dashboard"],
    anh_phu: [
      { anh: "showcase/assets/covers/nova-crm-1.jpg", anh_alt: "Dashboard doanh thu bán hàng: tổng doanh thu, đã thu, số báo giá, hoá đơn, doanh thu theo nhân viên và xu hướng", anh_alt_en: "Sales revenue dashboard: total revenue, collected, quote and invoice counts, revenue by salesperson and trend" },
      { anh: "showcase/assets/covers/nova-crm-2.jpg", anh_alt: "Dự án triển khai dạng kanban theo trạng thái: lập kế hoạch, hoạt động, tạm dừng, hoàn thành, đã huỷ", anh_alt_en: "Delivery projects on a status kanban: planned, active, on hold, done, cancelled" }
    ]
  }
];
