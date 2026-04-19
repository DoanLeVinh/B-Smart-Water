import { useAuth } from "../../auth/AuthContext";
import "./CustomerHome.css";

/* ══════════════════════════════════════════════════════════
   CustomerHome — Coinbase-inspired dashboard
   Nguyên tắc: SRP — mỗi component 1 trách nhiệm duy nhất
   ══════════════════════════════════════════════════════════ */

/* ── Sub-component: SVG Bar Chart ─────────────────────────── */
interface ChartDataPoint { value: number; label: string; }

function ConsumptionBarChart({ data }: { data: ChartDataPoint[] }) {
  const max = Math.max(...data.map(d => d.value), 1);
  const W = 480, H = 160, PAD_LEFT = 8, PAD_BOTTOM = 28, BAR_GAP = 8;
  const barW = (W - PAD_LEFT * 2 - BAR_GAP * (data.length - 1)) / data.length;

  return (
    <svg viewBox={`0 0 ${W} ${H + PAD_BOTTOM}`} style={{ width: "100%", height: "auto" }} aria-label="Biểu đồ tiêu thụ nước">
      {/* Grid lines */}
      {[0.25, 0.5, 0.75, 1].map(f => {
        const y = (H - 10) * (1 - f);
        return <line key={f} x1={PAD_LEFT} x2={W - PAD_LEFT} y1={y} y2={y}
          stroke="rgba(91,97,110,0.12)" strokeWidth="1" />;
      })}
      {/* Bars */}
      {data.map((d, i) => {
        const barH = Math.max(4, ((d.value / max) * (H - 20)));
        const x = PAD_LEFT + i * (barW + BAR_GAP);
        const y = H - barH - 10;
        const isLast = i === data.length - 1;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx={6}
              fill={isLast ? "#0052ff" : "#eef0f3"} />
            <text x={x + barW / 2} y={y - 6} textAnchor="middle"
              fill={isLast ? "#0052ff" : "rgba(91,97,110,0.70)"}
              fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
              {d.value}
            </text>
            <text x={x + barW / 2} y={H + PAD_BOTTOM - 6} textAnchor="middle"
              fill="rgba(10,11,13,0.40)" fontSize="10" fontFamily="Inter, sans-serif">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Sub-component: Hero Banner ───────────────────────────── */
interface HeroBannerProps {
  name: string;
  customerCode: string;
  debtAmount: number;
}

function CustomerHeroBanner({ name, customerCode, debtAmount }: HeroBannerProps) {
  const fmt = (n: number) => n.toLocaleString("vi-VN") + " đ";
  const hasDebt = debtAmount > 0;

  return (
    <div className="cust-hero">
      <div className="cust-hero__bg" style={{ backgroundImage: "url('/hero-banner.png')" }} />
      <div className="cust-hero__overlay" />
      <div className="cust-hero__content">
        <div className="cust-hero__greeting">Xin chào</div>
        <h1 className="cust-hero__name">{name}</h1>
        <p className="cust-hero__meta">Mã KH: {customerCode} · Cập nhật lúc {new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</p>
        {hasDebt && (
          <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
            <span className="cb-chip cb-chip--blue">📋 1 hóa đơn chờ thanh toán</span>
            <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 700, fontSize: "1rem" }}>
              {fmt(debtAmount)}
            </span>
          </div>
        )}
      </div>
      {/* Floating metrics */}
      <div className="cust-hero__badges">
        <div className="cust-hero__badge">
          <div>
            <div className="cust-hero__badge-val">17 m³</div>
            <div className="cust-hero__badge-lbl">Tháng này</div>
          </div>
        </div>
        <div className="cust-hero__badge">
          <div>
            <div className="cust-hero__badge-val">99.9%</div>
            <div className="cust-hero__badge-lbl">Uptime hệ thống</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-component: Stat Card ─────────────────────────────── */
interface StatCardProps {
  icon: string;
  iconVariant: "blue" | "green" | "orange" | "purple";
  label: string;
  value: string;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
}

function StatCard({ icon, iconVariant, label, value, trend, trendType }: StatCardProps) {
  return (
    <div className="cb-stat-card">
      <div className={`cb-stat-card__icon cb-stat-card__icon--${iconVariant}`}>{icon}</div>
      <div className="cb-stat-card__label">{label}</div>
      <div className="cb-stat-card__value">{value}</div>
      {trend && (
        <div className={`cb-stat-card__trend${trendType && trendType !== "neutral" ? ` cb-stat-card__trend--${trendType}` : ""}`}>
          {trend}
        </div>
      )}
    </div>
  );
}

/* ── Sub-component: Quick Action Item ─────────────────────── */
interface QuickActionProps { icon: string; label: string; href: string; desc: string; }

function QuickActionItem({ icon, label, href, desc }: QuickActionProps) {
  return (
    <a href={href} className="cb-quick-item">
      <div className="cb-quick-item__icon">{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0a0b0d" }}>{label}</div>
        <div style={{ fontSize: "0.8125rem", color: "#5b616e" }}>{desc}</div>
      </div>
      <span className="cb-quick-item__arrow">›</span>
    </a>
  );
}

/* ── Sub-component: Feature Category Cards ────────────────── */
interface FeatureCardProps { icon: string; title: string; desc: string; href: string; iconBg: string; img?: string; }

function FeatureCard({ icon, title, desc, href, iconBg, img }: FeatureCardProps) {
  return (
    <a href={href} className="cb-feature-card">
      {img && <img src={img} alt={title} className="cb-feature-card__img" loading="lazy" />}
      <div className="cb-feature-card__body">
        {!img && (
          <div className="cb-feature-card__icon" style={{ background: iconBg }}>
            {icon}
          </div>
        )}
        <div className="cb-feature-card__title">{title}</div>
        <div className="cb-feature-card__desc">{desc}</div>
      </div>
      <div className="cb-feature-card__link">Truy cập ›</div>
    </a>
  );
}

/* ── Main Component ──────────────────────────────────────── */
const CHART_DATA: ChartDataPoint[] = [
  { value: 18, label: "T11" }, { value: 22, label: "T12" },
  { value: 15, label: "T01" }, { value: 20, label: "T02" },
  { value: 25, label: "T03" }, { value: 17, label: "T04" },
];

const BILLS_RECENT = [
  { id: "HD-04/26", month: "04/2026", m3: 17, total: 691_416, due: "10/05/2026", status: "unpaid" as const },
  { id: "HD-03/26", month: "03/2026", m3: 25, total: 842_500, due: "10/04/2026", status: "paid"   as const },
  { id: "HD-02/26", month: "02/2026", m3: 20, total: 615_800, due: "10/03/2026", status: "paid"   as const },
];

export default function CustomerHome() {
  const { user } = useAuth();
  const fmt = (n: number) => n.toLocaleString("vi-VN") + " đ";

  return (
    <div className="customer-portal cb-page">
      {/* ── Hero Banner ── */}
      <CustomerHeroBanner
        name={user?.name ?? "Khách hàng"}
        customerCode={user?.customerCode ?? "—"}
        debtAmount={691_416}
      />

      {/* ── KPI Stats ── */}
      <div className="cb-stats-row" style={{ marginBottom: 24 }}>
        <StatCard icon="💰" iconVariant="blue"   label="Số dư nợ"           value={fmt(691_416)}  trend="1 hóa đơn chưa TT"       trendType="neutral" />
        <StatCard icon="💧" iconVariant="green"  label="Tiêu thụ tháng này" value="17 m³"          trend="↓15% so tháng trước"     trendType="down"    />
        <StatCard icon="🔧" iconVariant="orange" label="Sự cố đang xử lý"   value="0"              trend="Không có sự cố hiện tại" trendType="neutral" />
        <StatCard icon="🔔" iconVariant="purple" label="Thông báo mới"       value="2"              trend="1 chưa đọc"             trendType="neutral" />
      </div>

      {/* ── Main Grid: Chart + Quick Actions ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, marginBottom: 24 }}>
        {/* Consumption chart */}
        <div className="cb-card">
          <div className="cb-card__body">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>Tiêu thụ nước 6 tháng</div>
                <div style={{ fontSize: "0.8125rem", color: "#5b616e" }}>Đơn vị: m³/tháng</div>
              </div>
              <span className="cb-chip cb-chip--blue">T04/2026</span>
            </div>
            <ConsumptionBarChart data={CHART_DATA} />
          </div>
        </div>

        {/* Quick actions */}
        <div className="cb-card">
          <div className="cb-card__body" style={{ padding: "20px 24px" }}>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 16 }}>Thao tác nhanh</div>
            <div className="cb-quick-list">
              <QuickActionItem icon="📋" label="Xem hóa đơn"        href="/portal/bills"    desc="Tra cứu và tải PDF" />
              <QuickActionItem icon="💳" label="Thanh toán online"  href="/portal/bills"    desc="MoMo, VNPAY, Banking" />
              <QuickActionItem icon="🔧" label="Báo sự cố"          href="/portal/support"  desc="Phản hồi trong 2 giờ" />
              <QuickActionItem icon="💧" label="Đồng hồ nước"       href="/portal/meter"    desc="Lịch sử chỉ số" />
              <QuickActionItem icon="⭐" label="Dịch vụ & Biểu giá" href="/portal/services" desc="Bảng giá hiện hành" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Feature Category Cards ── */}
      <div className="cb-feature-grid" style={{ marginBottom: 24 }}>
        <FeatureCard
          icon="💳" title="Thanh toán hóa đơn" iconBg="rgba(0,82,255,0.10)"
          desc="Thanh toán nhanh qua MoMo, VNPAY hoặc 30+ ngân hàng liên kết. Xác nhận tức thì."
          href="/portal/bills" img="/feature-bill.png"
        />
        <FeatureCard
          icon="🔧" title="Báo & theo dõi sự cố" iconBg="rgba(234,88,12,0.10)"
          desc="Gửi yêu cầu hỗ trợ kèm ảnh & GPS. Kỹ thuật viên gần nhất được điều phối tự động."
          href="/portal/support" img="/feature-map.png"
        />
        <FeatureCard
          icon="💧" title="Đồng hồ thông minh" iconBg="rgba(5,150,90,0.10)"
          desc="Xem lịch sử chỉ số theo từng tháng, phát hiện bất thường và xu hướng tiêu thụ."
          href="/portal/meter" img="/hero-meter.png"
        />
      </div>

      {/* ── Recent Bills ── */}
      <div className="cb-card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px 0" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>Hóa đơn gần đây</div>
          <a href="/portal/bills" style={{ fontSize: "0.875rem", color: "#0052ff", fontWeight: 600, textDecoration: "none" }}>Xem tất cả →</a>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="cb-table" style={{ margin: "12px 0 4px" }}>
            <thead>
              <tr>
                <th style={{ paddingLeft: 24 }}>Kỳ</th>
                <th>Sản lượng</th>
                <th>Tổng tiền</th>
                <th>Hạn nộp</th>
                <th>Trạng thái</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {BILLS_RECENT.map(b => (
                <tr key={b.id}>
                  <td style={{ paddingLeft: 24, fontWeight: 600 }}>{b.month}</td>
                  <td>{b.m3} m³</td>
                  <td style={{ fontWeight: 600 }}>{fmt(b.total)}</td>
                  <td style={{ color: "#5b616e" }}>{b.due}</td>
                  <td>
                    <span className={`cb-chip ${b.status === "paid" ? "cb-chip--green" : "cb-chip--blue"}`}>
                      {b.status === "paid" ? "✓ Đã TT" : "⏳ Chưa TT"}
                    </span>
                  </td>
                  <td>
                    {b.status === "unpaid" && (
                      <a href="/portal/bills" className="cb-btn cb-btn--primary cb-btn--sm">
                        Thanh toán
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Notifications ── */}
      <div className="cb-card">
        <div style={{ padding: "20px 24px 0", fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>
          Thông báo
        </div>
        <div style={{ padding: "12px 24px 20px", display: "flex", flexDirection: "column" }}>
          {[
            { icon: "🔔", title: "Hóa đơn tháng 04/2026 đã phát hành", time: "2 giờ trước",  unread: true  },
            { icon: "✅", title: "Thanh toán tháng 03/2026 thành công (MoMo)", time: "10/04/2026", unread: false },
            { icon: "⚠️", title: "Ngừng nước ngày 20/04 tại khu vực Thuận An", time: "15/04/2026", unread: true  },
          ].map((n, i) => (
            <div key={i} className="cb-notif-row" style={{ opacity: n.unread ? 1 : 0.65 }}>
              <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{n.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "0.9375rem", fontWeight: n.unread ? 600 : 400, color: "#0a0b0d" }}>{n.title}</div>
                <div style={{ fontSize: "0.8125rem", color: "#5b616e", marginTop: 2 }}>{n.time}</div>
              </div>
              {n.unread && <div className="cb-notif-row__dot" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
