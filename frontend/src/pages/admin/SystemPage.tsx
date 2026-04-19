import { useState } from "react";

export default function SystemPage() {
  const [gaWeight, setGaWeight] = useState(0.7);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySms, setNotifySms] = useState(true);

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div><h1 className="page-header__title">Cài đặt Hệ thống</h1><p className="page-header__sub">Cấu hình tham số và dịch vụ hệ thống</p></div>
          <button className="btn btn-primary-gradient btn-sm">💾 Lưu cấu hình</button>
        </div>
      </div>
      <div style={{ padding: "var(--sp-24)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-24)" }}>
        {/* Algorithm config */}
        <div className="card">
          <div className="card-header"><h3>Tham số thuật toán GA/PSO</h3></div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "var(--sp-16)" }}>
            <div className="form-group">
              <label className="form-label">GA Weight (0–1)</label>
              <input type="range" min={0} max={1} step={0.05} value={gaWeight} onChange={e => setGaWeight(+e.target.value)} style={{ width: "100%", accentColor: "var(--bsw-primary)" }} />
              <span className="form-hint">Hiện tại: {gaWeight} (PSO Weight: {(1 - gaWeight).toFixed(2)})</span>
            </div>
            <div className="form-group">
              <label className="form-label">Số thế hệ tối đa (GA)</label>
              <input type="number" className="form-input" defaultValue={200} />
            </div>
            <div className="form-group">
              <label className="form-label">Kích thước quần thể</label>
              <input type="number" className="form-input" defaultValue={50} />
            </div>
          </div>
        </div>

        {/* Notification config */}
        <div className="card">
          <div className="card-header"><h3>Cấu hình Thông báo</h3></div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "var(--sp-20)" }}>
            {[{ label: "Gửi Email thông báo hóa đơn", val: notifyEmail, set: setNotifyEmail }, { label: "Gửi SMS nhắc nhở thanh toán", val: notifySms, set: setNotifySms }]
              .map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="fw-500">{item.label}</span>
                  <button onClick={() => item.set(!item.val)} style={{ width: 44, height: 24, borderRadius: 12, border: "none", background: item.val ? "var(--bsw-success)" : "var(--bsw-border)", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: item.val ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,.2)" }} />
                  </button>
                </div>
              ))}
            <div className="form-group">
              <label className="form-label">Email gửi đi</label>
              <input type="email" className="form-input" defaultValue="system@biwase.com.vn" />
            </div>
            <div className="form-group">
              <label className="form-label">Số ngày nhắc trước hạn nộp</label>
              <input type="number" className="form-input" defaultValue={3} min={1} max={10} />
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="card" style={{ gridColumn: "1 / -1" }}>
          <div className="card-header"><h3>Trạng thái hệ thống</h3></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--sp-16)", padding: "var(--sp-20)" }}>
            {[{ icon: "🖥️", label: "CPU", val: "23%", status: "ok" }, { icon: "💾", label: "RAM", val: "64%", status: "ok" }, { icon: "💿", label: "Disk", val: "47%", status: "ok" }, { icon: "📡", label: "API Uptime", val: "99.9%", status: "ok" }]
              .map((item, i) => (
                <div key={i} style={{ background: "var(--bsw-bg)", borderRadius: "var(--radius-md)", padding: "var(--sp-16)", textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontWeight: 800, fontSize: "var(--text-xl)", color: "var(--bsw-success)" }}>{item.val}</div>
                  <div style={{ fontSize: "var(--text-sm)", color: "var(--bsw-text-secondary)" }}>{item.label}</div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
