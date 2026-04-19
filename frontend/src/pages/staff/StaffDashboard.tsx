

const TASKS = [
  { id: 1, code: "KH-001402", addr: "45 Phú Lợi, TDM", old: 1250, done: true,  val: 1268, abnormal: false },
  { id: 2, code: "KH-004718", addr: "12 Lái Thiêu, Thuận An", old: 892, done: true, val: 910, abnormal: false },
  { id: 3, code: "KH-002155", addr: "78 Mỹ Phước, Bến Cát", old: 445, done: true, val: 512, abnormal: true },
  { id: 4, code: "KH-003890", addr: "22 Bình Hòa, Dĩ An", old: 1100, done: false, val: 0, abnormal: false },
  { id: 5, code: "KH-005204", addr: "9 An Bình, TDM", old: 630, done: false, val: 0, abnormal: false },
  { id: 6, code: "KH-001768", addr: "56 Tân An, Thủ Dầu Một", old: 1420, done: false, val: 0, abnormal: false },
];

export default function StaffDashboard() {
  const doneCount = TASKS.filter(t => t.done).length;
  const abnormal = TASKS.filter(t => t.abnormal).length;
  const progress = Math.round((doneCount / TASKS.length) * 100);

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Ca làm việc</h1>
            <p className="page-header__sub">Khu vực: Thủ Dầu Một — Ngày 18/04/2026 · Ca sáng</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "var(--sp-32) var(--sp-24)" }}>
        {/* ── Progress ── */}
        <div className="card-dark" style={{ padding: "var(--sp-32)", marginBottom: "var(--sp-24)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--sp-16)" }}>
            <div>
              <div style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "var(--sp-6)" }}>Tiến độ hôm nay</div>
              <div style={{ fontSize: "var(--text-hero)", fontWeight: 700, color: "var(--text-on-dark)", lineHeight: 1 }}>{progress}%</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "var(--text-tile)", fontWeight: 600, color: "var(--accent-dark-bg)" }}>{doneCount}/{TASKS.length}</div>
              <div style={{ fontSize: "var(--text-micro)", color: "var(--text-dark-ter)", marginTop: 4 }}>điểm ghi số</div>
            </div>
          </div>
          <div className="progress-track" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          {abnormal > 0 && (
            <div style={{ marginTop: "var(--sp-14)", fontSize: "var(--text-micro)", color: "var(--color-warning)" }}>
              ⚠ {abnormal} chỉ số bất thường cần xác nhận
            </div>
          )}
        </div>

        {/* ── Stats ── */}
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          {[
            { label: "Đã ghi", value: String(doneCount), color: "var(--accent)" },
            { label: "Còn lại", value: String(TASKS.length - doneCount), color: "var(--text-on-dark)" },
            { label: "Bất thường", value: String(abnormal), color: "var(--color-warning)" },
            { label: "Chưa đồng bộ", value: String(doneCount), color: "var(--color-danger)" },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-card__label">{s.label}</div>
              <div className="stat-card__value" style={{ color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* ── Task list ── */}
        <div className="card">
          <div className="card-header">
            <h3>Danh sách điểm ghi số</h3>
            <span style={{ fontSize: "var(--text-micro)", color: "var(--text-tertiary)" }}>Sắp theo lộ trình</span>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>#</th><th>Mã KH</th><th>Địa chỉ</th><th>CS cũ</th><th>CS mới</th><th>Trạng thái</th></tr>
            </thead>
            <tbody>
              {TASKS.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 600, color: "var(--text-tertiary)" }}>{t.id}</td>
                  <td style={{ fontWeight: 600 }}>{t.code}</td>
                  <td style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>{t.addr}</td>
                  <td>{t.old}</td>
                  <td style={{ fontWeight: t.done ? 600 : 400, color: t.abnormal ? "var(--color-warning)" : "inherit" }}>
                    {t.done ? t.val : "—"}
                    {t.abnormal && " ⚠"}
                  </td>
                  <td>
                    <span className={`badge ${t.done ? (t.abnormal ? "badge-unpaid" : "badge-paid") : "badge-neutral"}`}>
                      {t.done ? (t.abnormal ? "Bất thường" : "Đã ghi") : "Chờ ghi"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
