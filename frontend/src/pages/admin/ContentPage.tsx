import { useState } from "react";

const NEWS_ITEMS = [
  { id: 1, title: "Ngừng cấp nước phục vụ nâng cấp hệ thống khu vực Thuận An", date: "15/04/2026", type: "announcement", published: true },
  { id: 2, title: "Giảm 50% phí giao dịch thanh toán online tháng 4",          date: "10/04/2026", type: "promotion",    published: true },
  { id: 3, title: "Ra mắt tính năng đọc chỉ số đồng hồ bằng AI Camera",       date: "05/04/2026", type: "news",         published: true },
];

const FAQ_ITEMS = [
  { id: 1, q: "Tôi cần đăng nhập như thế nào nếu quên mật khẩu?", published: true },
  { id: 2, q: "Có thể thanh toán bao nhiêu hóa đơn cùng lúc?",     published: true },
  { id: 3, q: "Mất bao lâu để thanh toán được xác nhận?",          published: false },
];

export default function ContentPage() {
  const [tab, setTab] = useState<"news" | "faq">("news");

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div><h1 className="page-header__title">Quản lý Nội dung</h1><p className="page-header__sub">Quản lý tin tức, thông báo và FAQ cho trang chủ công khai</p></div>
          <button className="btn btn-primary-gradient btn-sm">➕ Thêm nội dung</button>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)" }}>
        <div className="tabs" style={{ marginBottom: "var(--sp-24)" }}>
          <button className={`tab-btn ${tab === "news" ? "tab-btn--active" : ""}`} onClick={() => setTab("news")}>📰 Tin tức & Thông báo</button>
          <button className={`tab-btn ${tab === "faq" ? "tab-btn--active" : ""}`} onClick={() => setTab("faq")}>❓ FAQ</button>
        </div>

        {tab === "news" && (
          <div className="card">
            <table className="data-table">
              <thead><tr><th>Tiêu đề</th><th>Loại</th><th>Ngày đăng</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>
                {NEWS_ITEMS.map(n => (
                  <tr key={n.id}>
                    <td className="fw-600">{n.title}</td>
                    <td><span className="badge badge-primary">{n.type === "announcement" ? "Thông báo" : n.type === "promotion" ? "Khuyến mãi" : "Tin tức"}</span></td>
                    <td>{n.date}</td>
                    <td><span className={`badge ${n.published ? "badge-paid" : "badge-pending"}`}>{n.published ? "Đã đăng" : "Nháp"}</span></td>
                    <td><div style={{ display: "flex", gap: 6 }}><button className="btn btn-ghost btn-sm">Sửa</button><button className="btn btn-outline btn-sm" style={{ color: "var(--bsw-danger)", borderColor: "var(--bsw-danger)" }}>Xóa</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "faq" && (
          <div className="card">
            <table className="data-table">
              <thead><tr><th>Câu hỏi</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>
                {FAQ_ITEMS.map(f => (
                  <tr key={f.id}>
                    <td>{f.q}</td>
                    <td><span className={`badge ${f.published ? "badge-paid" : "badge-pending"}`}>{f.published ? "Hiển thị" : "Ẩn"}</span></td>
                    <td><div style={{ display: "flex", gap: 6 }}><button className="btn btn-ghost btn-sm">Sửa</button><button className="btn btn-outline btn-sm">Ẩn/Hiện</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
