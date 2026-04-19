const TICKETS = [
  { id: "TK-234", type: "Bể ống",     customer: "Lê Văn An",     tech: "Phạm Thị Dung",  status: "assigned", priority: "high",   created: "18/04/2026 08:30" },
  { id: "TK-233", type: "Áp lực yếu", customer: "Trần Thị Mai",  tech: "Chưa giao",       status: "pending",  priority: "medium", created: "18/04/2026 07:15" },
  { id: "TK-232", type: "Sai hóa đơn", customer: "Phạm Văn Bình", tech: "Trần Văn Em",   status: "resolved", priority: "low",    created: "17/04/2026 15:00" },
  { id: "TK-231", type: "Rò rỉ ống",  customer: "Hoàng Thị Kim", tech: "Phạm Thị Dung",  status: "assigned", priority: "high",   created: "17/04/2026 09:45" },
];

export default function TicketsAdminPage() {
  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div><h1 className="page-header__title">Quản lý Sự cố</h1><p className="page-header__sub">Toàn bộ ticket trong hệ thống</p></div>
          <div style={{ display: "flex", gap: "var(--sp-12)" }}>
            <button className="btn btn-ghost btn-sm">📊 Báo cáo SLA</button>
            <button className="btn btn-primary-gradient btn-sm">⚙️ Cài đặt SLA</button>
          </div>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)" }}>
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          {[{ icon: "🔔", val: TICKETS.length, label: "Tổng ticket" }, { icon: "⏳", val: TICKETS.filter(t => t.status === "pending").length, label: "Chờ xử lý" }, { icon: "🔧", val: TICKETS.filter(t => t.status === "assigned").length, label: "Đang xử lý" }, { icon: "✅", val: TICKETS.filter(t => t.status === "resolved").length, label: "Đã giải quyết" }]
            .map((s, i) => (<div key={i} className="stat-card"><div className="stat-card__icon stat-card__icon--blue">{s.icon}</div><div className="stat-card__value">{s.val}</div><div className="stat-card__label">{s.label}</div></div>))}
        </div>
        <div className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead><tr><th>Mã</th><th>Loại</th><th>Khách hàng</th><th>Kỹ thuật viên</th><th>Độ ưu tiên</th><th>Trạng thái</th><th>Tạo lúc</th><th>Thao tác</th></tr></thead>
              <tbody>
                {TICKETS.map((t, i) => (
                  <tr key={i}>
                    <td className="fw-600" style={{ color: "var(--bsw-primary)" }}>{t.id}</td>
                    <td>{t.type}</td><td>{t.customer}</td><td className="text-secondary">{t.tech}</td>
                    <td><span className={`badge badge-${t.priority === "high" ? "overdue" : t.priority === "medium" ? "unpaid" : "pending"}`}>{t.priority === "high" ? "Cao" : t.priority === "medium" ? "TB" : "Thấp"}</span></td>
                    <td><span className={`badge badge-${t.status === "resolved" ? "paid" : t.status === "assigned" ? "primary" : "unpaid"}`}>{t.status === "resolved" ? "Đã xử lý" : t.status === "assigned" ? "Đang làm" : "Chờ"}</span></td>
                    <td className="form-hint">{t.created}</td>
                    <td><button className="btn btn-ghost btn-sm">Xem</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
