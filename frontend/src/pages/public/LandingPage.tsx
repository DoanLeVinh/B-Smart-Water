import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import "./LandingPage.css";

/* ── Sticky Nav ─────────────────────────────────────────────── */
function LandingNav() {
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    ["#services", "Dịch vụ"],
    ["#pricing", "Bảng giá"],
    ["#quality", "Chất lượng"],
    ["#coverage", "Khu vực"],
    ["#news", "Tin tức"],
    ["#faq", "FAQ"],
    ["#contact", "Liên hệ"],
  ];

  return (
    <nav className={`landing-nav${scrolled ? " landing-nav--scrolled" : ""}`}>
      <div className="landing-nav__inner">
        <a href="#hero" className="landing-nav__brand">
          <span className="nav-brand-dot">●</span> B-Smart Water
        </a>

        <ul className="landing-nav__links">
          {navLinks.map(([href, label]) => (
            <li key={href}><a href={href} className="landing-nav__link">{label}</a></li>
          ))}
        </ul>

        <div className="landing-nav__actions">
          <div className="lang-toggle">
            <button className={`lang-btn${lang === "vi" ? " active" : ""}`} onClick={() => setLang("vi")}>VI</button>
            <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>
          <NavLink to="/login" className="btn btn-blue btn-sm">Đăng nhập</NavLink>
        </div>
      </div>
    </nav>
  );
}

/* ── Pricing Calculator ─────────────────────────────────────── */
const TIERS = [
  { from: 1,  to: 10,   price: 5_500  },
  { from: 11, to: 20,   price: 9_200  },
  { from: 21, to: 30,   price: 12_500 },
  { from: 31, to: null, price: 15_800 },
];
function calcBill(m3: number) {
  let rem = m3, water = 0;
  for (const t of TIERS) {
    if (rem <= 0) break;
    const cap = t.to ? Math.min(rem, t.to - t.from + 1) : rem;
    water += cap * t.price; rem -= cap;
  }
  const env = Math.round(water * 0.1);
  const vat = Math.round((water + env) * 0.08);
  return { water, env, vat, total: water + env + vat };
}

/* ── FAQ data ─────────────────────────────────────────────────  */
const FAQS = [
  { q: "Hóa đơn được tính như thế nào?", a: "Hóa đơn được tính theo biểu giá bậc thang: sản lượng thấp giá thấp, sản lượng cao giá cao. Phí bảo vệ môi trường (10%) và VAT (8%) được tính thêm trên tiền nước. Hóa đơn phát hành ngày 25 hàng tháng." },
  { q: "Kỳ ghi số và hạn nộp tiền khi nào?", a: "Nhân viên ghi số từ ngày 1-10 hàng tháng. Hóa đơn phát hành sau đó, hạn nộp là ngày 10 tháng kế tiếp. Hệ thống sẽ gửi thông báo qua SMS và email 3 ngày trước hạn." },
  { q: "Tôi có thể thanh toán bằng những hình thức nào?", a: "Hiện tại hỗ trợ thanh toán qua: MoMo, VNPAY, chuyển khoản ngân hàng (30+ ngân hàng). Dự kiến bổ sung thêm ZaloPay trong Q3/2026. Tất cả giao dịch được mã hóa TLS 1.3." },
  { q: "Làm sao để báo sự cố bể vỡ đường ống?", a: "Đăng nhập vào hệ thống → Báo sự cố → Chọn 'Bể/vỡ ống nước' → Đính kèm ảnh và mô tả vị trí. Kỹ thuật viên gần nhất sẽ được điều phối trong vòng 2 giờ. Hotline 24/7: 1800 xxxx." },
  { q: "Tôi quên mật khẩu, phải làm sao?", a: "Vào trang Đăng nhập → Nhấn 'Quên mật khẩu' → Nhập số điện thoại đã đăng ký → Nhận OTP và tạo mật khẩu mới. OTP có hiệu lực 5 phút. Nếu sai 3 lần, tài khoản bị khóa 15 phút." },
  { q: "Làm sao để cập nhật thông tin hộ khẩu/địa chỉ?", a: "Liên hệ trực tiếp tại văn phòng BIWASE hoặc gọi hotline 1800 xxxx. Cần mang theo CMND/CCCD và giấy tờ nhà. Thời gian xử lý 3-5 ngày làm việc." },
  { q: "Chính sách hoàn tiền khi thanh toán nhầm?", a: "Nếu thanh toán dư hoặc nhầm hóa đơn, liên hệ CSKH trong vòng 30 ngày. BIWASE sẽ xử lý hoàn tiền hoặc chuyển sang hóa đơn tiếp theo trong vòng 7 ngày làm việc." },
  { q: "Hệ thống có hoạt động 24/7 không?", a: "Hệ thống B-Smart Water có uptime 99.9% (mục tiêu <43 phút downtime/tháng). Bảo trì định kỳ được thông báo trước 7 ngày. Hotline CSKH trực 24/7 kể cả ngày lễ." },
];

/* ── News data ────────────────────────────────────────────────  */
const NEWS = [
  { id: 1, cat: "Thông báo", title: "Ngừng cấp nước phục vụ nâng cấp hệ thống khu vực Thuận An", date: "15/04/2026", excerpt: "Để phục vụ công tác nâng cấp, mở rộng hệ thống đường ống tại phường Vĩnh Phú và An Phú, BIWASE thông báo ngừng cấp nước từ 8:00 đến 16:00 ngày 20/04/2026..." },
  { id: 2, cat: "Khuyến mãi", title: "Giảm 100% phí giao dịch thanh toán online trong tháng 4", date: "10/04/2026", excerpt: "BIWASE triển khai chương trình miễn phí giao dịch khi thanh toán hóa đơn qua MoMo và VNPAY trong toàn bộ tháng 4/2026. Áp dụng cho tất cả khách hàng..." },
  { id: 3, cat: "Công nghệ", title: "Ra mắt tính năng đọc chỉ số đồng hồ bằng AI Camera", date: "05/04/2026", excerpt: "Ứng dụng di động B-Smart Water phiên bản 2.0 tích hợp công nghệ AI nhận diện chỉ số đồng hồ nước qua camera điện thoại. Nhân viên ghi số tiết kiệm 60% thời gian..." },
  { id: 4, cat: "Chính sách", title: "Cập nhật biểu giá nước sinh hoạt áp dụng từ 01/01/2026", date: "28/03/2026", excerpt: "Theo Quyết định số 12/2025/QĐ-UBND của UBND tỉnh Bình Dương, biểu giá nước sinh hoạt có điều chỉnh tăng 3.8% áp dụng từ kỳ hóa đơn tháng 01/2026..." },
  { id: 5, cat: "Tin tức", title: "BIWASE nhận Giải Vàng Chất lượng Quốc gia năm 2025", date: "20/03/2026", excerpt: "Công ty Cổ phần Nước – Môi trường Bình Dương được trao tặng Giải Vàng Chất lượng Quốc gia 2025 tại Hà Nội, ghi nhận nỗ lực cải thiện chất lượng dịch vụ cấp nước..." },
];

const NEWS_CATS = ["Tất cả", "Thông báo", "Khuyến mãi", "Công nghệ", "Chính sách", "Tin tức"];

/* ── Quality standards data ─────────────────────────────────── */
const QUALITY_PARAMS = [
  { param: "Độ đục",    value: "< 2 NTU",     standard: "QCVN 01:2009/BYT", status: "ok" },
  { param: "pH",        value: "6.5 – 8.5",   standard: "QCVN 01:2009/BYT", status: "ok" },
  { param: "Clo dư",   value: "0.2 – 1.0 mg/L", standard: "QCVN 01:2009/BYT", status: "ok" },
  { param: "Coliform",  value: "0 MPN/100mL",  standard: "WHO 2022",          status: "ok" },
  { param: "Arsenic",   value: "< 0.01 mg/L",  standard: "QCVN 01:2009/BYT", status: "ok" },
  { param: "Nitrate",   value: "< 50 mg/L",    standard: "EU Directive",      status: "ok" },
];

/* ── Coverage districts ─────────────────────────────────────── */
const DISTRICTS = [
  { name: "Thủ Dầu Một",  pop: "420K",   coverage: 98 },
  { name: "Thuận An",     pop: "680K",   coverage: 96 },
  { name: "Dĩ An",        pop: "520K",   coverage: 97 },
  { name: "Bến Cát",      pop: "280K",   coverage: 94 },
  { name: "Tân Uyên",     pop: "320K",   coverage: 91 },
  { name: "Phú Giáo",     pop: "95K",    coverage: 82 },
  { name: "Dầu Tiếng",    pop: "110K",   coverage: 78 },
  { name: "Bàu Bàng",     pop: "130K",   coverage: 88 },
];

/* ── Transparency data ──────────────────────────────────────── */
const TRANSPARENCY = [
  { label: "Tổng sản lượng nước cấp 2025",  value: "187,500,000 m³",  icon: "💧" },
  { label: "Tỷ lệ thất thoát nước",          value: "12.4%",            icon: "📉", note: "Giảm 2.1% so với 2024" },
  { label: "Tỷ lệ hài lòng khách hàng",     value: "4.8 / 5 ⭐",       icon: "😊", note: "Từ 502,000 đánh giá" },
  { label: "Tỷ lệ thu tiền nước đúng hạn",  value: "91.3%",            icon: "✅", note: "Tăng 3.7% nhờ thanh toán online" },
  { label: "Số sự cố được xử lý 2025",      value: "18,420 ticket",    icon: "🔧", note: "Trung bình xử lý trong 4.2 giờ" },
  { label: "Tổng km đường ống quản lý",     value: "1,248 km",         icon: "🔛", note: "Trong đó 340 km lắp mới 2025" },
];

/* ── Main Component ──────────────────────────────────────────── */
export default function LandingPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [calcM3, setCalcM3] = useState(20);
  const [newsCat, setNewsCat] = useState("Tất cả");
  const bill = calcBill(calcM3);

  const filteredNews = newsCat === "Tất cả"
    ? NEWS
    : NEWS.filter(n => n.cat === newsCat);

  return (
    <div className="landing">
      <LandingNav />

      {/* ═══════════════════════════════════════════════════════
          SECTION 1: Hero — Black
      ═══════════════════════════════════════════════════════ */}
      <section id="hero" className="landing-hero section-dark">
        <div className="landing-hero__content">
          <div className="landing-hero__eyebrow anim-fade-up">
            Công ty Cổ phần Nước – Môi trường Bình Dương · BIWASE
          </div>
          <h1 className="text-hero landing-hero__headline anim-fade-up anim-delay-1">
            Nước sạch.<br />Cuộc sống sạch.
          </h1>
          <p className="text-subheading landing-hero__desc anim-fade-up anim-delay-2">
            Hệ thống quản lý nước thông minh — tra cứu hóa đơn,<br />
            thanh toán &amp; báo sự cố mọi lúc, mọi nơi.
          </p>
          <div className="landing-hero__ctas anim-fade-up anim-delay-3">
            <NavLink to="/login" className="btn btn-blue">Đăng nhập ngay</NavLink>
            <a href="#services" className="btn-pill-dark">Tìm hiểu thêm ›</a>
          </div>
        </div>

        <div className="landing-hero__visual">
          <div className="hero-dial">
            <div className="hero-dial__ring" />
            <div className="hero-dial__inner">
              <span className="hero-dial__num">502K</span>
              <span className="hero-dial__label">Khách hàng</span>
            </div>
          </div>

          {/* Floating metric badges */}
          <div className="hero-badges">
            <div className="hero-badge hero-badge--1 anim-fade-in anim-delay-2">
              <span className="hero-badge__icon">⚡</span>
              <div>
                <div className="hero-badge__val">99.9%</div>
                <div className="hero-badge__lbl">Uptime</div>
              </div>
            </div>
            <div className="hero-badge hero-badge--2 anim-fade-in anim-delay-3">
              <span className="hero-badge__icon">⏱</span>
              <div>
                <div className="hero-badge__val">&lt; 2h</div>
                <div className="hero-badge__lbl">Phản hồi sự cố</div>
              </div>
            </div>
            <div className="hero-badge hero-badge--3 anim-fade-in anim-delay-1">
              <span className="hero-badge__icon">🔒</span>
              <div>
                <div className="hero-badge__val">TLS 1.3</div>
                <div className="hero-badge__lbl">Bảo mật</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 2: Stats Bar — Gray
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-stats section-light">
        <div className="container--wide">
          <div className="landing-stats__grid">
            {[
              { value: "502K+",     label: "Khách hàng",           icon: "👥" },
              { value: "1,248km",   label: "Đường ống quản lý",    icon: "🔛" },
              { value: "99.9%",     label: "Uptime hệ thống",      icon: "⚡" },
              { value: "< 2h",      label: "Phản hồi sự cố",       icon: "⏱" },
              { value: "4.8/5",     label: "Đánh giá khách hàng",  icon: "⭐" },
              { value: "30+",       label: "Ngân hàng liên kết",   icon: "🏦" },
            ].map((s, i) => (
              <div key={i} className="landing-stats__item">
                <span className="landing-stats__icon">{s.icon}</span>
                <div className="landing-stats__value">{s.value}</div>
                <div className="landing-stats__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3: About BIWASE — Black
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-section section-dark">
        <div className="container">
          <div className="landing-two-col">
            <div>
              <div className="landing-eyebrow">Về chúng tôi</div>
              <h2 className="text-section" style={{ color: "var(--text-on-dark)" }}>
                40 năm phục vụ<br />người dân Bình Dương.
              </h2>
              <p className="text-body" style={{ color: "var(--text-dark-sec)", marginTop: "var(--sp-20)", maxWidth: 480 }}>
                BIWASE được thành lập năm 1985, là đơn vị duy nhất cung cấp nước sạch cho toàn tỉnh Bình Dương.
                Chúng tôi vận hành hơn 1,248km đường ống, phục vụ hơn 502,000 hộ gia đình và doanh nghiệp.
                Hệ thống xử lý nước đạt tiêu chuẩn QCVN 01:2009/BYT và được kiểm định độc lập hàng quý.
              </p>
              <div style={{ marginTop: "var(--sp-32)", display: "flex", gap: "var(--sp-40)", flexWrap: "wrap" }}>
                {[["1985","Năm thành lập"],["ISO 9001","Chứng nhận 2015"],["4.8/5","Đánh giá KH"],["91.3%","Thu tiền đúng hạn"]].map(([v, l]) => (
                  <div key={v}>
                    <div style={{ fontSize: "var(--text-tile)", fontWeight: 700, color: "var(--text-on-dark)" }}>{v}</div>
                    <div style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="landing-about__badges">
              {[
                { icon: "🏆", title: "Giải Vàng Chất lượng Quốc gia 2025" },
                { icon: "🌿", title: "ISO 14001:2015 – Quản lý môi trường" },
                { icon: "💎", title: "ISO 9001:2015 – Quản lý chất lượng" },
                { icon: "🛡️", title: "Doanh nghiệp uy tín Việt Nam 2024" },
              ].map((b, i) => (
                <div key={i} className="about-badge">
                  <span className="about-badge__icon">{b.icon}</span>
                  <span className="about-badge__text">{b.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 4: Services — Gray
      ═══════════════════════════════════════════════════════ */}
      <section id="services" className="landing-section section-light">
        <div className="container--wide">
          <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)" }}>Dịch vụ</div>
          <h2 className="text-section" style={{ color: "var(--text-on-light)", marginBottom: "var(--sp-56)" }}>
            Mọi chức năng,<br />trên một nền tảng.
          </h2>
          <div className="services-grid">
            {[
              { icon: "💧", title: "Cấp nước sinh hoạt", desc: "Cung cấp nước sạch đạt chuẩn WHO cho hộ gia đình và chung cư trên toàn tỉnh Bình Dương. Áp lực ổn định 24/7." },
              { icon: "🏭", title: "Cấp nước công nghiệp", desc: "Giải pháp cấp nước ổn định áp suất cao cho các KCN, nhà máy, xưởng sản xuất. Hợp đồng dịch vụ riêng biệt." },
              { icon: "📊", title: "Tra cứu hóa đơn", desc: "Xem chi tiết từng bậc tiêu thụ, lịch sử thanh toán và hạn nộp tiền mọi lúc, mọi nơi. Xuất PDF hóa đơn VAT." },
              { icon: "💳", title: "Thanh toán online", desc: "MoMo, VNPAY, 30+ ngân hàng liên kết. Xác nhận tức thì, không cần xếp hàng. Miễn phí giao dịch tháng 4." },
              { icon: "🔧", title: "Báo sự cố 24/7", desc: "Hệ thống tiếp nhận và điều phối kỹ thuật viên gần nhất theo GPS xử lý trong vòng 2 giờ. Cam kết SLA rõ ràng." },
              { icon: "📱", title: "Ứng dụng di động", desc: "Quản lý toàn bộ tài khoản nước trên iOS và Android. Thông báo tức thì qua push notification và SMS." },
            ].map((s, i) => (
              <div key={i} className="service-tile">
                <div className="service-tile__icon">{s.icon}</div>
                <h3 className="text-tile service-tile__title">{s.title}</h3>
                <p className="text-caption service-tile__desc">{s.desc}</p>
                <a href="/login" className="service-tile__link">Tìm hiểu thêm ›</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 5: Pricing — Black
      ═══════════════════════════════════════════════════════ */}
      <section id="pricing" className="landing-section section-dark">
        <div className="container">
          <div className="landing-eyebrow">Bảng giá</div>
          <h2 className="text-section" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-56)" }}>
            Minh bạch.<br />Công khai. Cập nhật.
          </h2>
          <div className="pricing-layout">
            {/* Tier table */}
            <div>
              <h3 className="text-tile" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-24)" }}>
                Biểu giá bậc thang (từ 01/01/2026)
              </h3>
              <div className="pricing-tiers">
                {TIERS.map((t, i) => (
                  <div key={i} className="pricing-tier">
                    <div className="pricing-tier__label">
                      Bậc {i + 1}: {t.from}–{t.to ?? "trở lên"} m³
                    </div>
                    <div className="pricing-tier__price">
                      {t.price.toLocaleString("vi-VN")} đ/m³
                    </div>
                  </div>
                ))}
                <div className="pricing-tier pricing-tier--footnote">
                  <span style={{ color: "var(--text-dark-ter)", fontSize: "var(--text-micro)" }}>
                    + Phí môi trường (10%) + VAT (8%). Hiệu lực từ 01/01/2026 theo QĐ UBND Bình Dương.
                  </span>
                </div>
              </div>

              {/* Customer types */}
              <div style={{ marginTop: "var(--sp-32)" }}>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--text-dark-ter)", marginBottom: "var(--sp-14)", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Loại khách hàng</div>
                <div className="ctype-grid">
                  {[
                    { type: "🏠 Sinh hoạt", desc: "4 bậc thang", price: "5,500 – 15,800 đ/m³" },
                    { type: "🏢 Hành chính", desc: "2 bậc thang", price: "9,800 – 12,000 đ/m³" },
                    { type: "🏭 Sản xuất", desc: "1 bậc cố định", price: "11,500 đ/m³" },
                    { type: "🏪 Kinh doanh", desc: "3 bậc thang", price: "12,000 – 18,000 đ/m³" },
                  ].map((c, i) => (
                    <div key={i} className="ctype-card">
                      <div className="ctype-card__type">{c.type}</div>
                      <div className="ctype-card__desc">{c.desc}</div>
                      <div className="ctype-card__price">{c.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculator */}
            <div className="pricing-calc">
              <h3 className="text-card-title" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-24)" }}>
                🧮 Tính tiền nước
              </h3>
              <div style={{ marginBottom: "var(--sp-20)" }}>
                <label style={{ fontSize: "var(--text-sm)", color: "var(--text-dark-sec)", display: "block", marginBottom: "var(--sp-10)" }}>
                  Sản lượng tiêu thụ: <strong style={{ color: "var(--accent-dark-bg)" }}>{calcM3} m³</strong>
                </label>
                <input type="range" min={1} max={100} value={calcM3}
                  onChange={e => setCalcM3(+e.target.value)}
                  className="pricing-slider" />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", marginTop: "var(--sp-6)" }}>
                  <span>1 m³</span><span>100 m³</span>
                </div>
              </div>
              <div className="pricing-breakdown">
                {[
                  { label: "Tiền nước", val: bill.water },
                  { label: "Phí môi trường (10%)", val: bill.env },
                  { label: "VAT (8%)", val: bill.vat },
                ].map((r, i) => (
                  <div key={i} className="pricing-row">
                    <span style={{ color: "var(--text-dark-sec)" }}>{r.label}</span>
                    <span style={{ color: "var(--text-on-dark)" }}>{r.val.toLocaleString("vi-VN")} đ</span>
                  </div>
                ))}
                <div className="pricing-row pricing-row--total">
                  <span>Tổng cộng</span>
                  <span>{bill.total.toLocaleString("vi-VN")} đ</span>
                </div>
              </div>
              <div style={{ marginTop: "var(--sp-20)", padding: "var(--sp-14)", background: "rgba(41,151,255,0.08)", borderRadius: "var(--radius-btn)", fontSize: "var(--text-micro)", color: "var(--accent-dark-bg)" }}>
                💡 Ước tính cho khách hàng <strong>sinh hoạt</strong>. Giá thực tế phụ thuộc loại KH và thời điểm sử dụng.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 6: Payment Partners — Gray (NEW)
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-section section-light" style={{ paddingTop: "var(--sp-80)", paddingBottom: "var(--sp-80)" }}>
        <div className="container--wide">
          <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)", textAlign: "center" }}>Đối tác thanh toán</div>
          <h2 className="text-section" style={{ color: "var(--text-on-light)", textAlign: "center", marginBottom: "var(--sp-16)" }}>
            Thanh toán mọi nơi,<br />mọi ví điện tử.
          </h2>
          <p className="text-body" style={{ color: "var(--text-secondary)", textAlign: "center", maxWidth: 560, margin: "0 auto var(--sp-56)" }}>
            Hỗ trợ hơn 30 ngân hàng và ví điện tử phổ biến tại Việt Nam. Giao dịch được mã hóa TLS 1.3, xác nhận tức thì.
          </p>
          <div className="partners-grid">
            {[
              { name: "MoMo", color: "#ae2070", emoji: "💜", desc: "Ví MoMo" },
              { name: "VNPAY", color: "#003087", emoji: "💙", desc: "VNPAY QR" },
              { name: "VietcomBank", color: "#007b3d", emoji: "💚", desc: "Vietcombank" },
              { name: "VietinBank", color: "#c0392b", emoji: "❤️", desc: "VietinBank" },
              { name: "Techcombank", color: "#e60012", emoji: "🔴", desc: "Techcombank" },
              { name: "BIDV", color: "#003087", emoji: "🔵", desc: "BIDV" },
              { name: "Agribank", color: "#008b00", emoji: "💚", desc: "Agribank" },
              { name: "MB Bank", color: "#7b1fa2", emoji: "💜", desc: "MB Bank" },
            ].map((p, i) => (
              <div key={i} className="partner-badge">
                <span className="partner-badge__emoji">{p.emoji}</span>
                <span className="partner-badge__name">{p.name}</span>
                <span className="partner-badge__desc">{p.desc}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "var(--sp-32)" }}>
            <p style={{ color: "var(--text-tertiary)", fontSize: "var(--text-sm)" }}>
              + Internet Banking 22 ngân hàng khác · ZaloPay (Q3/2026) · Tiền mặt tại quầy giao dịch
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7: Quality Standards — Black (NEW)
      ═══════════════════════════════════════════════════════ */}
      <section id="quality" className="landing-section section-dark">
        <div className="container--wide">
          <div className="landing-eyebrow">Chất lượng nước</div>
          <h2 className="text-section" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-20)" }}>
            Đạt chuẩn WHO.<br />Kiểm định hàng quý.
          </h2>
          <p className="text-body" style={{ color: "var(--text-dark-sec)", maxWidth: 580, marginBottom: "var(--sp-56)" }}>
            100% thông số chất lượng nước cấp của BIWASE đạt và vượt QCVN 01:2009/BYT. Kết quả kiểm nghiệm được công bố công khai hàng quý.
          </p>
          <div className="quality-grid">
            {QUALITY_PARAMS.map((q, i) => (
              <div key={i} className="quality-card">
                <div className="quality-card__status">✅</div>
                <div className="quality-card__param">{q.param}</div>
                <div className="quality-card__value">{q.value}</div>
                <div className="quality-card__std">{q.standard}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--sp-56)" }}>
            <div className="certs-row">
              {[
                { icon: "🏅", title: "QCVN 01:2009/BYT", sub: "Chất lượng nước ăn uống" },
                { icon: "🏅", title: "QCVN 02:2009/BYT", sub: "Chất lượng nước sinh hoạt" },
                { icon: "🏅", title: "ISO 9001:2015", sub: "Hệ thống quản lý chất lượng" },
                { icon: "🏅", title: "ISO 14001:2015", sub: "Hệ thống quản lý môi trường" },
                { icon: "🏅", title: "WHO Guidelines 2022", sub: "Nước uống an toàn" },
              ].map((c, i) => (
                <div key={i} className="cert-badge">
                  <span style={{ fontSize: "1.4rem" }}>{c.icon}</span>
                  <div>
                    <div className="cert-badge__title">{c.title}</div>
                    <div className="cert-badge__sub">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8: Coverage Area — Gray (NEW)
      ═══════════════════════════════════════════════════════ */}
      <section id="coverage" className="landing-section section-light">
        <div className="container--wide">
          <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)" }}>Khu vực phục vụ</div>
          <h2 className="text-section" style={{ color: "var(--text-on-light)", marginBottom: "var(--sp-16)" }}>
            Phủ sóng toàn tỉnh<br />Bình Dương.
          </h2>
          <p className="text-body" style={{ color: "var(--text-secondary)", maxWidth: 540, marginBottom: "var(--sp-56)" }}>
            8 huyện/thị xã/thành phố với tổng diện tích hơn 2,694 km², phục vụ trên 502,000 hộ dân và khách hàng doanh nghiệp.
          </p>
          <div className="coverage-grid">
            {DISTRICTS.map((d, i) => (
              <div key={i} className="coverage-card">
                <div className="coverage-card__header">
                  <span className="coverage-card__name">{d.name}</span>
                  <span className="coverage-card__pop">{d.pop} dân</span>
                </div>
                <div className="coverage-card__bar-wrap">
                  <div className="coverage-card__bar" style={{ width: `${d.coverage}%` }} />
                </div>
                <div className="coverage-card__pct">{d.coverage}% phủ sóng</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--sp-48)", display: "flex", gap: "var(--sp-40)", flexWrap: "wrap" }}>
            {[
              { val: "2,694 km²", lbl: "Tổng diện tích" },
              { val: "8 đơn vị", lbl: "Huyện/thị/TP" },
              { val: "1,248 km", lbl: "Đường ống" },
              { val: "92.3%", lbl: "Tỷ lệ phủ TB" },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: "var(--text-tile)", fontWeight: 700, color: "var(--text-on-light)" }}>{s.val}</div>
                <div style={{ fontSize: "var(--text-micro)", color: "var(--text-tertiary)", marginTop: 4 }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 9: News — Black (moved from gray, improve contrast)
      ═══════════════════════════════════════════════════════ */}
      <section id="news" className="landing-section section-dark">
        <div className="container--wide">
          <div className="landing-eyebrow">Tin tức</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--sp-32)", flexWrap: "wrap", gap: "var(--sp-16)" }}>
            <h2 className="text-section" style={{ color: "var(--text-on-dark)" }}>Cập nhật<br />mới nhất.</h2>
            <a href="#" className="btn-pill-dark" style={{ flexShrink: 0 }}>Xem tất cả ›</a>
          </div>

          {/* Category filter */}
          <div className="news-filter" style={{ marginBottom: "var(--sp-40)" }}>
            {NEWS_CATS.map(cat => (
              <button key={cat}
                className={`news-filter-btn${newsCat === cat ? " news-filter-btn--active" : ""}`}
                onClick={() => setNewsCat(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="news-grid-dark">
            {filteredNews.map(n => (
              <article key={n.id} className="news-card-dark">
                <div className="news-card-dark__cat">{n.cat}</div>
                <h3 className="news-card-dark__title">{n.title}</h3>
                <p className="news-card-dark__excerpt">{n.excerpt}</p>
                <div className="news-card-dark__footer">
                  <span className="news-card-dark__date">{n.date}</span>
                  <a href="#" className="news-card-dark__link">Đọc tiếp ›</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 10: Guide — Gray
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-section section-light">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)" }}>Hướng dẫn</div>
          <h2 className="text-section" style={{ color: "var(--text-on-light)", marginBottom: "var(--sp-56)" }}>
            Bắt đầu trong<br />3 bước đơn giản.
          </h2>
          <div className="steps-row steps-row--light">
            {[
              { step: "01", icon: "🔑", title: "Đăng nhập", desc: "Nhập mã khách hàng và mật khẩu. Lần đầu dùng? Nhấn Đăng ký và xác thực qua OTP SMS." },
              { step: "02", icon: "📊", title: "Xem hóa đơn", desc: "Kiểm tra chi tiết tiêu thụ, bậc giá, và các khoản phí ngay trên dashboard cá nhân." },
              { step: "03", icon: "💳", title: "Thanh toán", desc: "Chọn hóa đơn, chọn ví/ngân hàng, xác nhận. Biên nhận tự động gửi qua email và SMS." },
            ].map((s, i) => (
              <div key={i} className="step-card step-card--light">
                <div className="step-card__num" style={{ color: "rgba(0,0,0,0.06)" }}>{s.step}</div>
                <div className="step-card__icon">{s.icon}</div>
                <h3 className="step-card__title" style={{ color: "var(--text-on-light)" }}>{s.title}</h3>
                <p className="step-card__desc" style={{ color: "var(--text-secondary)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--sp-48)" }}>
            <NavLink to="/login" className="btn btn-blue btn-lg">Bắt đầu ngay</NavLink>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 11: App Download — Black (NEW)
      ═══════════════════════════════════════════════════════ */}
      <section id="app" className="landing-section section-dark">
        <div className="container">
          <div className="app-download-layout">
            <div>
              <div className="landing-eyebrow">Ứng dụng di động</div>
              <h2 className="text-section" style={{ color: "var(--text-on-dark)" }}>
                B-Smart Water<br />trong tầm tay.
              </h2>
              <p className="text-body" style={{ color: "var(--text-dark-sec)", marginTop: "var(--sp-20)", maxWidth: 440 }}>
                Quản lý hóa đơn, thanh toán, báo sự cố ngay trên điện thoại. Nhận thông báo tức thì khi hóa đơn mới phát hành hoặc sự cố được xử lý xong.
              </p>
              <div className="app-features" style={{ marginTop: "var(--sp-32)" }}>
                {[
                  "📊 Xem hóa đơn & lịch sử tiêu thụ",
                  "💳 Thanh toán 1 chạm qua MoMo/VNPAY",
                  "🔔 Thông báo push tức thì",
                  "🔧 Báo sự cố và theo dõi xử lý",
                  "📸 Ghi chỉ số đồng hồ qua camera AI",
                  "🌐 Hoạt động offline cơ bản",
                ].map((f, i) => (
                  <div key={i} className="app-feature-item">{f}</div>
                ))}
              </div>
              <div className="app-store-btns" style={{ marginTop: "var(--sp-40)" }}>
                <a href="#" className="app-store-btn">
                  <span className="app-store-btn__icon">🍎</span>
                  <div>
                    <div className="app-store-btn__sub">Tải về trên</div>
                    <div className="app-store-btn__name">App Store</div>
                  </div>
                </a>
                <a href="#" className="app-store-btn">
                  <span className="app-store-btn__icon">▶</span>
                  <div>
                    <div className="app-store-btn__sub">Tải về trên</div>
                    <div className="app-store-btn__name">Google Play</div>
                  </div>
                </a>
              </div>
              <p style={{ color: "var(--text-dark-ter)", fontSize: "var(--text-micro)", marginTop: "var(--sp-16)" }}>
                Yêu cầu iOS 15+ hoặc Android 8.0+. Miễn phí tải về.
              </p>
            </div>
            <div className="app-mockup">
              <div className="app-phone">
                <div className="app-phone__screen">
                  <div className="app-screen-header">
                    <div className="app-screen-title">Hóa đơn tháng 4</div>
                    <div className="app-screen-badge">Chưa thanh toán</div>
                  </div>
                  <div className="app-screen-amount">
                    <div style={{ fontSize: "var(--text-micro)", color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>Tổng cần thanh toán</div>
                    <div style={{ fontSize: "2rem", fontWeight: 700, color: "white" }}>417,450 đ</div>
                  </div>
                  <div className="app-screen-row"><span>Tiêu thụ</span><span>60 m³</span></div>
                  <div className="app-screen-row"><span>Tiền nước</span><span>376,500 đ</span></div>
                  <div className="app-screen-row"><span>Phí MT + VAT</span><span>40,950 đ</span></div>
                  <div className="app-screen-btn">Thanh toán ngay</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 12: Transparency Report — Gray (NEW)
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-section section-light">
        <div className="container--wide">
          <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)" }}>Báo cáo minh bạch</div>
          <h2 className="text-section" style={{ color: "var(--text-on-light)", marginBottom: "var(--sp-16)" }}>
            Số liệu thực.<br />Công khai toàn bộ.
          </h2>
          <p className="text-body" style={{ color: "var(--text-secondary)", maxWidth: 560, marginBottom: "var(--sp-56)" }}>
            BIWASE cam kết công bố đầy đủ số liệu hoạt động hàng năm. Báo cáo tài chính và chất lượng dịch vụ được kiểm toán độc lập và công bố trên cổng thông tin chính thức.
          </p>
          <div className="transparency-grid">
            {TRANSPARENCY.map((t, i) => (
              <div key={i} className="transparency-card">
                <div className="transparency-card__icon">{t.icon}</div>
                <div className="transparency-card__value">{t.value}</div>
                <div className="transparency-card__label">{t.label}</div>
                {t.note && <div className="transparency-card__note">{t.note}</div>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--sp-48)", textAlign: "center" }}>
            <a href="#" className="btn-pill" style={{ display: "inline-flex", gap: "var(--sp-8)", alignItems: "center" }}>
              📄 Xem báo cáo thường niên 2025 ›
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 13: FAQ — Black
      ═══════════════════════════════════════════════════════ */}
      <section id="faq" className="landing-section section-dark">
        <div className="container">
          <div className="landing-eyebrow">FAQ</div>
          <h2 className="text-section" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-48)" }}>
            Câu hỏi<br />thường gặp.
          </h2>
          <div className="faq-list faq-list--dark">
            {FAQS.map((f, i) => (
              <div key={i} className={`faq-item-dark${faqOpen === i ? " faq-item-dark--open" : ""}`}>
                <button className="faq-question-dark" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-chevron" style={{ color: "var(--accent-dark-bg)" }}>{faqOpen === i ? "−" : "+"}</span>
                </button>
                {faqOpen === i && (
                  <div className="faq-answer-dark">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 14: Recruitment — Gray
      ═══════════════════════════════════════════════════════ */}
      <section className="landing-section section-light">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--sp-40)" }}>
            <div>
              <div className="landing-eyebrow" style={{ color: "var(--text-tertiary)" }}>Tuyển dụng</div>
              <h2 className="text-section" style={{ color: "var(--text-on-light)" }}>
                Gia nhập<br />đội ngũ BIWASE.
              </h2>
              <p className="text-body" style={{ color: "var(--text-secondary)", marginTop: "var(--sp-16)", maxWidth: 400 }}>
                Chúng tôi đang tìm kiếm nhân tài trong lĩnh vực kỹ thuật, công nghệ thông tin, và dịch vụ khách hàng.
              </p>
            </div>
            <div className="jobs-list">
              {[
                { title: "Kỹ sư phần mềm (Node.js/React)", type: "Full-time", dept: "CNTT", hot: true },
                { title: "Kỹ thuật viên vận hành hệ thống", type: "Full-time", dept: "Kỹ thuật", hot: false },
                { title: "Chuyên viên CSKH", type: "Full-time", dept: "Dịch vụ", hot: false },
                { title: "Kỹ sư AI/Data Science", type: "Full-time", dept: "CNTT", hot: true },
              ].map((j, i) => (
                <div key={i} className="job-card job-card--light">
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--sp-8)", marginBottom: "var(--sp-4)" }}>
                      <div className="job-card__title job-card__title--light">{j.title}</div>
                      {j.hot && <span className="job-hot-badge">HOT</span>}
                    </div>
                    <div className="job-card__meta job-card__meta--light">{j.dept} · {j.type}</div>
                  </div>
                  <a href="#contact" className="btn-pill" style={{ fontSize: 13, flexShrink: 0 }}>Ứng tuyển ›</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 15: Contact — Black
      ═══════════════════════════════════════════════════════ */}
      <section id="contact" className="landing-section section-dark">
        <div className="container">
          <div className="landing-eyebrow">Liên hệ</div>
          <h2 className="text-section" style={{ color: "var(--text-on-dark)", marginBottom: "var(--sp-48)" }}>
            Chúng tôi luôn<br />sẵn lòng hỗ trợ.
          </h2>
          <div className="contact-layout">
            <div className="contact-info">
              {[
                { icon: "📞", label: "Hotline 24/7", val: "1800 xxxx (miễn phí)" },
                { icon: "📧", label: "Email CSKH", val: "cskh@biwase.com.vn" },
                { icon: "📧", label: "Email doanh nghiệp", val: "kinhdoanh@biwase.com.vn" },
                { icon: "📍", label: "Trụ sở chính", val: "Số 1, Phú Cường, Thủ Dầu Một, Bình Dương" },
                { icon: "⏰", label: "Giờ làm việc", val: "Thứ 2 – Thứ 6: 7:30 – 17:00" },
                { icon: "🧾", label: "Mã số thuế", val: "3700100107" },
              ].map((c, i) => (
                <div key={i} className="contact-item">
                  <span className="contact-item__icon">{c.icon}</span>
                  <div>
                    <div className="contact-item__label" style={{ color: "var(--text-dark-ter)" }}>{c.label}</div>
                    <div className="contact-item__val" style={{ color: "var(--text-on-dark)" }}>{c.val}</div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div style={{ marginTop: "var(--sp-8)" }}>
                <div style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, marginBottom: "var(--sp-14)" }}>Mạng xã hội</div>
                <div style={{ display: "flex", gap: "var(--sp-12)" }}>
                  {["Facebook", "YouTube", "Zalo OA"].map(s => (
                    <a key={s} href="#" className="social-link">{s}</a>
                  ))}
                </div>
              </div>
            </div>
            <form className="contact-form contact-form--dark" onSubmit={e => e.preventDefault()}>
              <h3 className="text-card-title" style={{ marginBottom: "var(--sp-24)", color: "var(--text-on-dark)" }}>Gửi yêu cầu hỗ trợ</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-16)" }}>
                <div className="form-group">
                  <label className="form-label" style={{ color: "var(--text-dark-sec)" }}>Họ tên <span style={{ color: "var(--color-danger)" }}>*</span></label>
                  <input type="text" className="form-input form-input--dark" placeholder="Nguyễn Văn A" />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ color: "var(--text-dark-sec)" }}>Số điện thoại <span style={{ color: "var(--color-danger)" }}>*</span></label>
                  <input type="tel" className="form-input form-input--dark" placeholder="0909xxxxxx" />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: "var(--sp-16)" }}>
                <label className="form-label" style={{ color: "var(--text-dark-sec)" }}>Mã khách hàng</label>
                <input type="text" className="form-input form-input--dark" placeholder="KH xxxxxx (nếu có)" />
              </div>
              <div className="form-group" style={{ marginTop: "var(--sp-16)" }}>
                <label className="form-label" style={{ color: "var(--text-dark-sec)" }}>Nội dung <span style={{ color: "var(--color-danger)" }}>*</span></label>
                <textarea className="form-textarea form-input--dark" rows={4} placeholder="Mô tả yêu cầu hoặc câu hỏi của bạn..." />
              </div>
              <button type="submit" className="btn btn-blue w-full" style={{ marginTop: "var(--sp-20)", height: 48 }}>
                Gửi yêu cầu
              </button>
              <p style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", textAlign: "center", marginTop: "var(--sp-14)" }}>
                🔒 Thông tin của bạn được bảo mật tuyệt đối. Chúng tôi sẽ phản hồi trong 8 giờ làm việc.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FOOTER — Gray (light section before end)
      ═══════════════════════════════════════════════════════ */}
      <footer className="landing-footer section-dark">
        <div className="container--wide">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <span style={{ color: "var(--accent)" }}>●</span> B-Smart Water
              </div>
              <p style={{ color: "var(--text-dark-ter)", fontSize: "var(--text-sm)", marginTop: "var(--sp-10)", lineHeight: 1.6 }}>
                Công ty Cổ phần Nước – Môi trường Bình Dương<br />
                MST: 3700100107<br />
                Số 1, Phú Cường, Thủ Dầu Một, Bình Dương
              </p>
              <div style={{ marginTop: "var(--sp-20)", display: "flex", gap: "var(--sp-10)" }}>
                {["Facebook", "YouTube", "Zalo"].map(s => (
                  <a key={s} href="#" className="social-link">{s}</a>
                ))}
              </div>
              <div style={{ marginTop: "var(--sp-20)" }}>
                <div style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", marginBottom: "var(--sp-8)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Đối tác thanh toán</div>
                <div style={{ display: "flex", gap: "var(--sp-8)", flexWrap: "wrap" }}>
                  {["MoMo", "VNPAY", "VCB", "VietinBank"].map(p => (
                    <span key={p} style={{ background: "rgba(255,255,255,0.06)", padding: "3px 10px", borderRadius: "var(--radius-micro)", fontSize: "var(--text-micro)", color: "var(--text-dark-sec)" }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
            {[
              { title: "Dịch vụ", links: ["Cấp nước sinh hoạt", "Cấp nước công nghiệp", "Xử lý nước thải", "Đăng ký mới", "Thanh toán online"] },
              { title: "Hỗ trợ", links: ["Tra cứu hóa đơn", "Báo sự cố 24/7", "Hướng dẫn sử dụng", "FAQ", "Khiếu nại & Góp ý"] },
              { title: "Công ty", links: ["Giới thiệu BIWASE", "Tin tức", "Tuyển dụng", "Báo cáo thường niên", "Liên hệ"] },
              { title: "Pháp lý", links: ["Chính sách bảo mật", "Điều khoản sử dụng", "Quy chế hoạt động", "Giấy phép kinh doanh", "Báo cáo minh bạch"] },
            ].map(col => (
              <div key={col.title}>
                <div className="footer-col-title">{col.title}</div>
                <ul className="footer-links">
                  {col.links.map(l => <li key={l}><a href="#" className="footer-link">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span style={{ color: "var(--text-dark-ter)", fontSize: "var(--text-micro)" }}>
              Copyright © 2026 BIWASE. Tất cả quyền được bảo lưu. · Giấy phép kinh doanh số 3700100107-001 cấp ngày 12/01/2010.
            </span>
            <div style={{ display: "flex", gap: "var(--sp-20)", flexWrap: "wrap" }}>
              {["Chính sách bảo mật", "Điều khoản", "Sitemap"].map(l => (
                <a key={l} href="#" style={{ color: "var(--text-dark-ter)", fontSize: "var(--text-micro)", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
