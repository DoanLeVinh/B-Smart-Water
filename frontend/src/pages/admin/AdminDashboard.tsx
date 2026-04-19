import "./AdminDashboard.css";

/* ── SVG Revenue Chart ── */
function RevenueChart() {
  const months = ["T11", "T12", "T01", "T02", "T03", "T04"];
  const revenue =  [2.8, 3.1, 2.9, 3.3, 3.6, 3.2]; // tỷ đồng
  const collected = [2.6, 2.9, 2.7, 3.0, 3.4, 2.8];
  const max = 4;
  const w = 520, h = 200, pad = 50;

  return (
    <svg viewBox={`0 0 ${w} ${h + 30}`} style={{ width: "100%", height: "auto" }}>
      {/* Grid */}
      {[0, 1, 2, 3, 4].map(v => {
        const y = pad + (h - pad) * (1 - v / max);
        return <g key={v}>
          <line x1={pad} x2={w - 10} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
          <text x={pad - 8} y={y + 4} textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="10">{v}</text>
        </g>;
      })}
      {/* Bars */}
      {months.map((m, i) => {
        const x = pad + i * ((w - pad - 10) / months.length) + 8;
        const bw = 18;
        const h1 = (revenue[i] / max) * (h - pad);
        const h2 = (collected[i] / max) * (h - pad);
        return <g key={i}>
          <rect x={x}      y={h - h1} width={bw} height={h1} rx={3} fill="rgba(0,113,227,0.5)" />
          <rect x={x + bw + 3} y={h - h2} width={bw} height={h2} rx={3} fill="var(--accent)" />
          <text x={x + bw} y={h + 20} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10">{m}</text>
        </g>;
      })}
      {/* Legend */}
      <g transform={`translate(${w - 180}, 20)`}>
        <rect width="10" height="10" rx="2" fill="rgba(0,113,227,0.5)" />
        <text x="14" y="9" fill="rgba(255,255,255,0.5)" fontSize="10">Phát hành</text>
        <rect x="80" width="10" height="10" rx="2" fill="var(--accent)" />
        <text x="94" y="9" fill="rgba(255,255,255,0.5)" fontSize="10">Thu được</text>
      </g>
    </svg>
  );
}

export default function AdminDashboard() {
  const fmt = (n: number) => n.toLocaleString("vi-VN") + " đ";

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Dashboard</h1>
            <p className="page-header__sub">Tổng quan hệ thống BIWASE · Tháng 04/2026</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "var(--sp-32) var(--sp-24)" }}>
        {/* ── KPI Row ── */}
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-32)" }}>
          {[
            { label: "Doanh thu tháng",  value: "3.2 tỷ",   trend: "↑ 8.2% vs T3",  up: true },
            { label: "Tỷ lệ thu",        value: "87.5%",     trend: "↓ 3% vs T3",    up: false },
            { label: "Khách hàng",        value: "502,148",   trend: "↑ 342 KH mới",  up: true },
            { label: "Ticket mở",         value: "28",        trend: "12 SLA sắp hết", up: false },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-card__label">{s.label}</div>
              <div className="stat-card__value">{s.value}</div>
              <div className={`stat-card__trend ${s.up ? "stat-card__trend--up" : "stat-card__trend--down"}`}>{s.trend}</div>
            </div>
          ))}
        </div>

        <div className="admin-grid">
          {/* ── Revenue Chart ── */}
          <div className="card-dark" style={{ gridColumn: "span 2" }}>
            <div className="card-header card-header--dark" style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ color: "var(--text-on-dark)" }}>Doanh thu & Thu tiền (tỷ đồng)</h3>
              <span style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)" }}>6 tháng gần nhất</span>
            </div>
            <div className="card-body"><RevenueChart /></div>
          </div>

          {/* ── Quick nav ── */}
          <div className="card">
            <div className="card-header"><h3>Quản lý nhanh</h3></div>
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "var(--sp-8)" }}>
              {[
                { icon: "👥", label: "Khách hàng", to: "/admin/customers" },
                { icon: "🧾", label: "Hóa đơn", to: "/admin/billing" },
                { icon: "💰", label: "Bảng giá", to: "/admin/pricing" },
                { icon: "🔔", label: "Sự cố", to: "/admin/tickets" },
                { icon: "📊", label: "Báo cáo", to: "/admin/reports" },
                { icon: "⚙️", label: "Cài đặt", to: "/admin/system" },
              ].map((q, i) => (
                <a key={i} href={q.to} style={{ display: "flex", alignItems: "center", gap: "var(--sp-14)", padding: "var(--sp-10) var(--sp-14)", borderRadius: "var(--radius-btn)", textDecoration: "none", color: "var(--text-on-light)", fontSize: "var(--text-sm)", transition: "background 0.15s" }}>
                  <span style={{ fontSize: "1.1rem" }}>{q.icon}</span>
                  <span>{q.label}</span>
                  <span style={{ marginLeft: "auto", color: "var(--text-tertiary)" }}>›</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Debt table ── */}
        <div className="card" style={{ marginTop: "var(--sp-24)" }}>
          <div className="card-header">
            <h3>Công nợ quá hạn</h3>
            <a href="/admin/reports" style={{ fontSize: "var(--text-sm)", color: "var(--link-light)", textDecoration: "none" }}>Chi tiết ›</a>
          </div>
          <table className="data-table">
            <thead><tr><th>Mã KH</th><th>Tên</th><th>Kỳ nợ</th><th>Số tiền</th><th>Ngày quá hạn</th></tr></thead>
            <tbody>
              {[
                { code: "KH-003421", name: "Nguyễn Văn B", period: "03/2026", debt: 842500, days: 8 },
                { code: "KH-005192", name: "Trần Thị C",   period: "02/2026", debt: 615800, days: 38 },
                { code: "KH-001897", name: "Lê Hoàng D",   period: "01/2026", debt: 199822, days: 67 },
              ].map((d, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: "var(--accent)" }}>{d.code}</td>
                  <td style={{ fontWeight: 600 }}>{d.name}</td>
                  <td>{d.period}</td>
                  <td style={{ fontWeight: 600, color: "var(--color-danger)" }}>{fmt(d.debt)}</td>
                  <td>
                    <span className={`badge ${d.days > 30 ? "badge-overdue" : "badge-unpaid"}`}>
                      {d.days} ngày
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── Tickets ── */}
        <div className="card" style={{ marginTop: "var(--sp-24)" }}>
          <div className="card-header">
            <h3>Sự cố mới nhất</h3>
            <a href="/admin/tickets" style={{ fontSize: "var(--text-sm)", color: "var(--link-light)", textDecoration: "none" }}>Tất cả ›</a>
          </div>
          <table className="data-table">
            <thead><tr><th>Ticket</th><th>Loại</th><th>Khu vực</th><th>Ưu tiên</th><th>Trạng thái</th></tr></thead>
            <tbody>
              {[
                { id: "TK-1042", type: "Bể ống", area: "Thuận An", pri: "Cao", status: "pending" },
                { id: "TK-1041", type: "Áp lực yếu", area: "Dĩ An", pri: "TB", status: "pending" },
                { id: "TK-1040", type: "Hóa đơn sai", area: "TDM", pri: "Thấp", status: "resolved" },
              ].map((t, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: "var(--accent)" }}>{t.id}</td>
                  <td style={{ fontWeight: 600 }}>{t.type}</td>
                  <td style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>{t.area}</td>
                  <td><span className={`badge ${t.pri === "Cao" ? "badge-overdue" : t.pri === "TB" ? "badge-unpaid" : "badge-neutral"}`}>{t.pri}</span></td>
                  <td><span className={`badge badge-${t.status}`}>{t.status === "pending" ? "Đang xử lý" : "Đã xong"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
