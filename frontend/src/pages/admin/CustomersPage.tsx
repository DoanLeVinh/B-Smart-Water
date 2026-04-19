import { useState } from "react";

const CUSTOMERS = [
  { code: "KH001234", name: "Nguyễn Văn An",   phone: "0909123456", address: "12 Lê Lợi, Thuận An", status: "active",   debt: 104_500  },
  { code: "KH005678", name: "Trần Thị Bình",   phone: "0912345678", address: "45 Nguyễn Huệ, Dĩ An", status: "active",   debt: 0        },
  { code: "KH009012", name: "Lê Văn Cường",    phone: "0933111222", address: "89 Trần Phú, Bến Cát", status: "active",   debt: 286_000  },
  { code: "KH013456", name: "Phạm Thị Dung",   phone: "0944222333", address: "23 Hoàng Văn Thụ",    status: "suspended", debt: 1_200_000 },
  { code: "KH017890", name: "Hoàng Văn Em",    phone: "0955333444", address: "67 Ngô Quyền, Tân Uyên", status: "active",  debt: 0       },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = CUSTOMERS.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.code.includes(search) || c.phone.includes(search);
    const matchFilter = filter === "all" || (filter === "debt" && c.debt > 0) || (filter === "suspended" && c.status === "suspended");
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Quản lý Khách hàng</h1>
            <p className="page-header__sub">Tổng: {CUSTOMERS.length} khách hàng đang quản lý</p>
          </div>
          <div style={{ display: "flex", gap: "var(--sp-12)" }}>
            <button className="btn btn-ghost btn-sm">📥 Xuất Excel</button>
            <button className="btn btn-primary-gradient btn-sm">➕ Thêm KH mới</button>
          </div>
        </div>
      </div>

      <div style={{ padding: "var(--sp-24)" }}>
        {/* Stats */}
        <div className="stats-grid-4" style={{ marginBottom: "var(--sp-24)" }}>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--blue">👥</div>
            <div className="stat-card__value">{CUSTOMERS.length}</div>
            <div className="stat-card__label">Tổng khách hàng</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--green">✅</div>
            <div className="stat-card__value">{CUSTOMERS.filter(c => c.status === "active").length}</div>
            <div className="stat-card__label">Đang hoạt động</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--warn">💰</div>
            <div className="stat-card__value">{CUSTOMERS.filter(c => c.debt > 0).length}</div>
            <div className="stat-card__label">Có nợ chưa nộp</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--red">🚫</div>
            <div className="stat-card__value">{CUSTOMERS.filter(c => c.status === "suspended").length}</div>
            <div className="stat-card__label">Tạm ngừng cấp nước</div>
          </div>
        </div>

        <div className="card">
          {/* Filters */}
          <div style={{ padding: "var(--sp-16) var(--sp-20)", borderBottom: "1px solid var(--bsw-border)", display: "flex", gap: "var(--sp-12)", flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="text" value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input"
              placeholder="🔍 Tìm theo tên, mã KH, số điện thoại..."
              style={{ width: 300 }}
            />
            <div className="tabs" style={{ padding: 3 }}>
              {[{v:"all",l:"Tất cả"},{v:"debt",l:"Có nợ"},{v:"suspended",l:"Tạm ngừng"}].map(opt => (
                <button key={opt.v} className={`tab-btn ${filter === opt.v ? "tab-btn--active" : ""}`} onClick={() => setFilter(opt.v)}>
                  {opt.l}
                </button>
              ))}
            </div>
            <span className="form-hint">{filtered.length} kết quả</span>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Mã KH</th>
                  <th>Họ tên</th>
                  <th>Số điện thoại</th>
                  <th>Địa chỉ</th>
                  <th>Trạng thái</th>
                  <th>Nợ hiện tại</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <tr key={i}>
                    <td className="fw-600" style={{ color: "var(--bsw-primary)" }}>{c.code}</td>
                    <td className="fw-600">{c.name}</td>
                    <td>{c.phone}</td>
                    <td className="text-secondary" style={{ fontSize: "var(--text-sm)" }}>{c.address}</td>
                    <td>
                      <span className={`badge ${c.status === "active" ? "badge-paid" : "badge-overdue"}`}>
                        {c.status === "active" ? "Hoạt động" : "Tạm ngừng"}
                      </span>
                    </td>
                    <td className={c.debt > 0 ? "fw-700" : ""} style={{ color: c.debt > 0 ? "var(--bsw-danger)" : "var(--bsw-success)" }}>
                      {c.debt > 0 ? c.debt.toLocaleString("vi-VN") + " đ" : "Không nợ"}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "var(--sp-6)" }}>
                        <button className="btn btn-ghost btn-sm">Xem</button>
                        <button className="btn btn-outline btn-sm">Sửa</button>
                      </div>
                    </td>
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
