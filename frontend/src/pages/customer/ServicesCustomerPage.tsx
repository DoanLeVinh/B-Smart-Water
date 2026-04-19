import { useState } from "react";
import { NavLink } from "react-router-dom";

/* ══════════════════════════════════════════════════════════
   ServicesCustomerPage — Coinbase-inspired services + pricing
   OCP: each ServiceCard & PricingTier is independently extensible
   ══════════════════════════════════════════════════════════ */

interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
  to: string;
  iconBg: string;
  badge?: string;
}

interface PricingTier {
  tier: string;
  range: string;
  price: number; /* đ/m³ */
  note?: string;
}

const SERVICES: ServiceItem[] = [
  {
    icon: "📋", title: "Tra cứu hóa đơn", to: "/portal/bills", iconBg: "rgba(0,82,255,0.10)",
    desc: "Xem chi tiết từng bậc tiêu thụ, lịch sử thanh toán và hạn nộp tiền.",
  },
  {
    icon: "💳", title: "Thanh toán trực tuyến", to: "/portal/bills", iconBg: "rgba(16,185,129,0.10)",
    desc: "MoMo, VNPAY, 30+ ngân hàng liên kết. Xác nhận tức thì, không xếp hàng.", badge: "Phổ biến",
  },
  {
    icon: "🔧", title: "Báo sự cố", to: "/portal/support", iconBg: "rgba(234,88,12,0.10)",
    desc: "Gửi yêu cầu kèm GPS & ảnh. Kỹ thuật viên gần nhất được điều phối tự động.",
  },
  {
    icon: "💧", title: "Theo dõi đồng hồ", to: "/portal/meter", iconBg: "rgba(59,130,246,0.10)",
    desc: "Xem lịch sử chỉ số, xu hướng tiêu thụ và cảnh báo rò rỉ thông minh.",
  },
  {
    icon: "📱", title: "Ứng dụng di động", to: "#", iconBg: "rgba(139,92,246,0.10)",
    desc: "Quản lý tài khoản mọi lúc mọi nơi trên iOS và Android.", badge: "Mới",
  },
  {
    icon: "🔔", title: "Thông báo thông minh", to: "/portal/profile", iconBg: "rgba(245,158,11,0.10)",
    desc: "Nhận SMS/Email khi hóa đơn phát sinh và khi sắp đến hạn nộp tiền.",
  },
];

const PRICING_RESIDENTIAL: PricingTier[] = [
  { tier: "Bậc 1", range: "1 – 10 m³",   price: 5_500 },
  { tier: "Bậc 2", range: "11 – 20 m³",  price: 9_200 },
  { tier: "Bậc 3", range: "21 – 30 m³",  price: 12_500 },
  { tier: "Bậc 4", range: "> 30 m³",     price: 15_800, note: "Tiết kiệm nước!" },
];

const PRICING_BUSINESS: PricingTier[] = [
  { tier: "Sản xuất",       range: "Mọi mức tiêu thụ", price: 9_900 },
  { tier: "Kinh doanh",     range: "Mọi mức tiêu thụ", price: 14_200 },
  { tier: "Hành chính SN",  range: "Mọi mức tiêu thụ", price: 9_000 },
];

const PAYMENT_PARTNERS = [
  { name: "MoMo",      icon: "💜", desc: "Thanh toán tức thì" },
  { name: "VNPAY",     icon: "💙", desc: "30+ ngân hàng" },
  { name: "ZaloPay",   icon: "🟦", desc: "Ví điện tử" },
  { name: "VietQR",    icon: "🏦", desc: "Chuyển khoản" },
];

/* ── Sub: Service Card ────────────────────────────────── */
function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <NavLink to={item.to} className="cb-feature-card" style={{ textDecoration: "none" }}>
      <div className="cb-feature-card__body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div className="cb-feature-card__icon" style={{ background: item.iconBg }}>{item.icon}</div>
          {item.badge && <span className="cb-chip cb-chip--blue">{item.badge}</span>}
        </div>
        <div className="cb-feature-card__title">{item.title}</div>
        <div className="cb-feature-card__desc">{item.desc}</div>
      </div>
      <div className="cb-feature-card__link">Truy cập →</div>
    </NavLink>
  );
}

/* ── Sub: Pricing Table ───────────────────────────────── */
function PricingTable({ title, tiers, note }: {
  title: string;
  tiers: PricingTier[];
  note?: string;
}) {
  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 16 }}>{title}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {tiers.map((t, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 14px",
              background: i % 2 === 0 ? "#f8f9fb" : "transparent",
              borderRadius: 10,
            }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0a0b0d" }}>{t.tier}</span>
                <span style={{ marginLeft: 10, fontSize: "0.875rem", color: "#5b616e" }}>{t.range}</span>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.125rem", fontWeight: 700, color: "#0052ff" }}>
                  {t.price.toLocaleString("vi-VN")}
                </span>
                <span style={{ fontSize: "0.8125rem", color: "#5b616e" }}> đ/m³</span>
              </div>
            </div>
          ))}
        </div>
        {note && <div style={{ marginTop: 14, fontSize: "0.8125rem", color: "#5b616e", padding: "10px 14px", background: "#eef0f3", borderRadius: 10 }}>{note}</div>}
      </div>
    </div>
  );
}

/* ── Sub: Bill Calculator ─────────────────────────────── */
function BillCalculator() {
  const [m3, setM3] = useState(17);

  // Bậc thang calculation
  const calc = () => {
    const tiers = [
      { from: 1,  to: 10,  price: 5_500 },
      { from: 11, to: 20,  price: 9_200 },
      { from: 21, to: 30,  price: 12_500 },
      { from: 31, to: Infinity, price: 15_800 },
    ];
    let water = 0, remaining = m3;
    for (const t of tiers) {
      const inTier = Math.min(remaining, t.to - t.from + 1);
      if (inTier <= 0) break;
      water += inTier * t.price;
      remaining -= inTier;
    }
    const env = Math.round(water * 0.10);
    const vat = Math.round((water + env) * 0.08);
    return { water, env, vat, total: water + env + vat };
  };

  const result = calc();
  const fmt = (n: number) => n.toLocaleString("vi-VN") + " đ";

  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 4 }}>Tính tiền nước</div>
        <div style={{ fontSize: "0.875rem", color: "#5b616e", marginBottom: 20 }}>Ước tính hóa đơn theo sản lượng tiêu thụ</div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#0a0b0d" }}>Sản lượng</label>
            <span style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.5rem", fontWeight: 700, color: "#0052ff" }}>{m3} m³</span>
          </div>
          <input type="range" min={1} max={50} value={m3} onChange={e => setM3(+e.target.value)}
            style={{ width: "100%", accentColor: "#0052ff", height: 4 }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#5b616e", marginTop: 4 }}>
            <span>1 m³</span><span>50 m³</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            ["Tiền nước", result.water],
            ["Phí MT (10%)", result.env],
            ["VAT (8%)", result.vat],
          ].map(([l, v]) => (
            <div key={String(l)} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: "0.875rem", borderBottom: "1px solid #eef0f3" }}>
              <span style={{ color: "#5b616e" }}>{l as string}</span>
              <span>{fmt(v as number)}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, fontWeight: 700 }}>
            <span style={{ color: "#0a0b0d" }}>Ước tính tổng</span>
            <span style={{ color: "#0052ff", fontSize: "1.125rem" }}>{fmt(result.total)}</span>
          </div>
        </div>

        <NavLink to="/portal/bills" className="cb-btn cb-btn--primary cb-btn--full" style={{ marginTop: 20, display: "flex" }}>
          Xem hóa đơn thực tế →
        </NavLink>
      </div>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────── */
export default function ServicesCustomerPage() {
  return (
    <div className="customer-portal cb-page">
      {/* ── Page Header ── */}
      <div className="cb-page-header">
        <div>
          <h1 className="cb-page-header__title">Dịch vụ & Biểu giá</h1>
          <p className="cb-page-header__sub">Toàn bộ dịch vụ và bảng giá nước hiện hành tháng 04/2026</p>
        </div>
        <a href="tel:1800xxxx" className="cb-btn cb-btn--primary cb-btn--sm">📞 CSKH 24/7</a>
      </div>

      {/* ── Service Cards ── */}
      <section style={{ marginBottom: 32 }}>
        <div style={{ fontWeight: 600, fontSize: "0.8125rem", color: "#5b616e", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>
          Dịch vụ dành cho khách hàng
        </div>
        <div className="cb-feature-grid">{SERVICES.map((s, i) => <ServiceCard key={i} item={s} />)}</div>
      </section>

      {/* ── Pricing tables + Calculator ── */}
      <section style={{ marginBottom: 32 }}>
        <div style={{ fontWeight: 600, fontSize: "0.8125rem", color: "#5b616e", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>
          Biểu giá tiêu thụ nước
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          <PricingTable
            title="Sinh hoạt (Bậc thang)"
            tiers={PRICING_RESIDENTIAL}
            note="* Giá chưa bao gồm phí MT (10%) và VAT (8%)"
          />
          <PricingTable
            title="Sản xuất & Kinh doanh"
            tiers={PRICING_BUSINESS}
          />
          <BillCalculator />
        </div>
      </section>

      {/* ── Payment Partners ── */}
      <section style={{ marginBottom: 32 }}>
        <div style={{ fontWeight: 600, fontSize: "0.8125rem", color: "#5b616e", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>
          Đối tác thanh toán
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {PAYMENT_PARTNERS.map((p, i) => (
            <div key={i} className="cb-card cb-card--hover" style={{ padding: "20px 16px", textAlign: "center", cursor: "pointer" }}>
              <div style={{ fontSize: "2rem", marginBottom: 10 }}>{p.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "1rem", color: "#0a0b0d" }}>{p.name}</div>
              <div style={{ fontSize: "0.8125rem", color: "#5b616e", marginTop: 4 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Info cards ── */}
      <section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { icon: "📅", title: "Kỳ ghi số",     desc: "Hàng tháng, ngày 1–10 mỗi tháng" },
            { icon: "💰", title: "Hạn nộp tiền",  desc: "Ngày 10 hàng tháng — tránh phạt" },
            { icon: "⚠️", title: "Phí trễ hạn",   desc: "0.03%/ngày sau hạn thanh toán" },
          ].map((c, i) => (
            <div key={i} className="cb-card cb-card--surface">
              <div className="cb-card__body">
                <div style={{ fontSize: "1.5rem", marginBottom: 12 }}>{c.icon}</div>
                <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0a0b0d", marginBottom: 6 }}>{c.title}</div>
                <div style={{ fontSize: "0.875rem", color: "#5b616e" }}>{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
