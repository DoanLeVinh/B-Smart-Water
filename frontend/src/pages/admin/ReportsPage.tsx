export default function ReportsPage() {
  const months = ["T10", "T11", "T12", "T1", "T2", "T3"];
  const revenues = [2.1, 2.4, 2.8, 2.2, 2.0, 2.6];
  const max = Math.max(...revenues);

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div><h1 className="page-header__title">Báo cáo & Thống kê</h1><p className="page-header__sub">Dữ liệu 6 tháng gần nhất</p></div>
          <button className="btn btn-primary-gradient btn-sm">📥 Xuất báo cáo PDF</button>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)" }}>
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          {[{ icon: "💰", val: "2.6 tỷ", label: "Doanh thu T3/2026" }, { icon: "📊", val: "88.5%", label: "Tỷ lệ thu nợ" }, { icon: "💧", val: "1.2M m³", label: "Tổng sản lượng nước" }, { icon: "👥", val: "502K", label: "Khách hàng" }]
            .map((s, i) => (<div key={i} className="stat-card"><div className="stat-card__icon stat-card__icon--blue">{s.icon}</div><div className="stat-card__value">{s.val}</div><div className="stat-card__label">{s.label}</div></div>))}
        </div>
        <div className="card">
          <div className="card-header"><h3>Doanh thu 6 tháng (tỷ đồng)</h3></div>
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--sp-16)", height: 160, padding: "var(--sp-8) 0" }}>
              {revenues.map((r, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--bsw-primary)" }}>{r}</span>
                  <div style={{ width: "100%", borderRadius: "var(--radius-sm)", background: "var(--gradient-primary)", height: `${(r / max) * 120}px`, transition: "height 0.5s ease" }} />
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--bsw-text-secondary)" }}>{months[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
