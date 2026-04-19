const STAFF_LIST = [
  { id: "NV001234", name: "Lê Văn Cường",   role: "Nhân viên ghi số", district: "Thuận An",    status: "active", joined: "01/02/2021" },
  { id: "NV005678", name: "Phạm Thị Dung",  role: "Kỹ thuật viên",   district: "Dĩ An",        status: "active", joined: "15/06/2022" },
  { id: "NV009012", name: "Trần Văn Em",    role: "Tổng đài CSKH",   district: "Thủ Dầu Một", status: "active", joined: "01/01/2023" },
  { id: "NV013456", name: "Nguyễn Thị Phi", role: "Nhân viên ghi số", district: "Bến Cát",     status: "leave",  joined: "20/03/2020" },
];

export default function StaffManagePage() {
  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div><h1 className="page-header__title">Quản lý Nhân viên</h1><p className="page-header__sub">Tổng: {STAFF_LIST.length} nhân viên</p></div>
          <button className="btn btn-primary-gradient btn-sm">➕ Thêm nhân viên</button>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)" }}>
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          {[{ icon: "👷", val: STAFF_LIST.length, label: "Tổng nhân viên" }, { icon: "✅", val: STAFF_LIST.filter(s => s.status === "active").length, label: "Đang làm việc" }, { icon: "🗺️", val: 2, label: "Nhân viên ghi số" }, { icon: "🔧", val: 1, label: "Kỹ thuật viên" }]
            .map((s, i) => (<div key={i} className="stat-card"><div className="stat-card__icon stat-card__icon--blue" style={{ fontSize: "1.2rem" }}>{s.icon}</div><div className="stat-card__value">{s.val}</div><div className="stat-card__label">{s.label}</div></div>))}
        </div>
        <div className="card">
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead><tr><th>Mã NV</th><th>Họ tên</th><th>Vai trò</th><th>Khu vực</th><th>Ngày vào</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>
                {STAFF_LIST.map((s, i) => (
                  <tr key={i}>
                    <td className="fw-600" style={{ color: "var(--bsw-primary)" }}>{s.id}</td>
                    <td className="fw-600">{s.name}</td>
                    <td><span className="badge badge-primary">{s.role}</span></td>
                    <td>{s.district}</td>
                    <td className="text-secondary">{s.joined}</td>
                    <td><span className={`badge ${s.status === "active" ? "badge-paid" : "badge-pending"}`}>{s.status === "active" ? "Đang làm" : "Nghỉ phép"}</span></td>
                    <td><div style={{ display: "flex", gap: 6 }}><button className="btn btn-ghost btn-sm">Xem</button><button className="btn btn-outline btn-sm">Sửa</button></div></td>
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
