const INVOICES = [
  { code: "HD-2026-001", customer: "Nguyễn Văn An",  month: "03/2026", amount: 138_600, status: "paid",    date: "05/03/2026" },
  { code: "HD-2026-002", customer: "Trần Thị Bình",  month: "04/2026", amount: 104_500, status: "unpaid",  date: "01/04/2026" },
  { code: "HD-2026-003", customer: "Lê Văn Cường",   month: "04/2026", amount: 196_700, status: "overdue", date: "01/04/2026" },
  { code: "HD-2026-004", customer: "Công ty ABC",    month: "03/2026", amount: 4_850_000, status: "overdue", date: "01/03/2026" },
  { code: "HD-2026-005", customer: "Phạm Thị Dung",  month: "04/2026", amount: 87_300,  status: "paid",    date: "07/04/2026" },
];

export default function BillingAdminPage() {
  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Quản lý Hóa đơn</h1>
            <p className="page-header__sub">Toàn bộ hóa đơn trong hệ thống</p>
          </div>
          <div style={{ display: "flex", gap: "var(--sp-12)" }}>
            <button className="btn btn-ghost btn-sm">📥 Xuất Excel</button>
            <button className="btn btn-primary-gradient btn-sm">⚡ Chạy batch phát hành</button>
          </div>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)" }}>
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          <div className="stat-card"><div className="stat-card__icon stat-card__icon--blue">🧾</div><div className="stat-card__value">{INVOICES.length}</div><div className="stat-card__label">Tổng hóa đơn</div></div>
          <div className="stat-card"><div className="stat-card__icon stat-card__icon--green">✅</div><div className="stat-card__value">{INVOICES.filter(i => i.status === "paid").length}</div><div className="stat-card__label">Đã thanh toán</div></div>
          <div className="stat-card"><div className="stat-card__icon stat-card__icon--warn">⏳</div><div className="stat-card__value">{INVOICES.filter(i => i.status === "unpaid").length}</div><div className="stat-card__label">Chưa thanh toán</div></div>
          <div className="stat-card"><div className="stat-card__icon stat-card__icon--red">🚨</div><div className="stat-card__value">{INVOICES.filter(i => i.status === "overdue").length}</div><div className="stat-card__label">Quá hạn</div></div>
        </div>
        <div className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead><tr><th>Mã HĐ</th><th>Khách hàng</th><th>Kỳ</th><th>Số tiền</th><th>Ngày phát hành</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>
                {INVOICES.map((inv, i) => (
                  <tr key={i}>
                    <td className="fw-600" style={{ color: "var(--bsw-primary)" }}>{inv.code}</td>
                    <td className="fw-600">{inv.customer}</td>
                    <td>{inv.month}</td>
                    <td className="fw-700">{inv.amount.toLocaleString("vi-VN")} đ</td>
                    <td className="text-secondary">{inv.date}</td>
                    <td><span className={`badge badge-${inv.status}`}>{inv.status === "paid" ? "Đã thanh toán" : inv.status === "unpaid" ? "Chưa nộp" : "Quá hạn"}</span></td>
                    <td><div style={{ display: "flex", gap: 6 }}><button className="btn btn-ghost btn-sm">Xem</button><button className="btn btn-outline btn-sm">Điều chỉnh</button></div></td>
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
