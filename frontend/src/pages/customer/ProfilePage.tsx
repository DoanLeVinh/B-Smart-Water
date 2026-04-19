import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

/* ══════════════════════════════════════════════════════════
   ProfilePage — Coinbase-inspired account management
   SRP: AccountInfoCard, ContractCard, PasswordCard separated
   ══════════════════════════════════════════════════════════ */

/* ── Sub: Account Info Card ───────────────────────────── */
function AccountInfoCard({ user, editing, form, onFormChange }: {
  user: { name?: string; customerCode?: string } | null;
  editing: boolean;
  form: { email: string; phone: string; address: string };
  onFormChange: (field: keyof typeof form, value: string) => void;
}) {
  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 20 }}>Thông tin cá nhân</div>

        {/* Avatar row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #eef0f3" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "linear-gradient(135deg, #0052ff, #578bfa)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.5rem", color: "white", fontWeight: 800, flexShrink: 0
          }}>
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <div style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.25rem", fontWeight: 400, color: "#0a0b0d" }}>
              {user?.name}
            </div>
            <span className="cb-chip cb-chip--blue" style={{ marginTop: 4 }}>Mã KH: {user?.customerCode}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="cb-form-group">
            <label className="cb-label-text">Email</label>
            <input type="email" className={`cb-input${!editing ? " cb-input--surface" : ""}`}
              value={form.email} readOnly={!editing}
              onChange={e => onFormChange("email", e.target.value)} />
          </div>
          <div className="cb-form-group">
            <label className="cb-label-text">Số điện thoại</label>
            <input type="tel" className={`cb-input${!editing ? " cb-input--surface" : ""}`}
              value={form.phone} readOnly={!editing}
              onChange={e => onFormChange("phone", e.target.value)} />
          </div>
          <div className="cb-form-group">
            <label className="cb-label-text">Địa chỉ</label>
            <textarea className={`cb-input cb-textarea${!editing ? " cb-input--surface" : ""}`}
              value={form.address} readOnly={!editing}
              onChange={e => onFormChange("address", e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub: Contract Card ───────────────────────────────── */
function ContractCard({ customerCode }: { customerCode?: string }) {
  const rows = [
    { label: "Mã hợp đồng",      value: `HĐ-2021-${customerCode ?? "00001"}` },
    { label: "Loại khách hàng",   value: "Sinh hoạt" },
    { label: "Ngày ký hợp đồng",  value: "01/03/2021" },
    { label: "Đồng hồ nước",      value: "ĐH-00124 (DN20mm)" },
    { label: "Trạng thái",         value: "🟢 Đang hoạt động" },
    { label: "Khu vực",            value: "Thuận An, Bình Dương" },
  ];

  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 20 }}>Thông tin hợp đồng</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {rows.map(r => (
            <div key={r.label} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 0", borderBottom: "1px solid #eef0f3", fontSize: "0.9375rem"
            }}>
              <span style={{ color: "#5b616e" }}>{r.label}</span>
              <span style={{ fontWeight: 600, color: "#0a0b0d" }}>{r.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Sub: Password Card ───────────────────────────────── */
function PasswordCard() {
  const [form, setForm] = useState({ old: "", next: "", confirm: "" });
  const [changed, setChanged] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChanged(true);
    setTimeout(() => setChanged(false), 3000);
    setForm({ old: "", next: "", confirm: "" });
  };

  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 20 }}>Đổi mật khẩu</div>

        {changed && (
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "12px 16px", marginBottom: 16, color: "#065f46", fontSize: "0.875rem", fontWeight: 600 }}>
            ✓ Mật khẩu đã được cập nhật thành công
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="cb-form-group">
            <label className="cb-label-text">Mật khẩu hiện tại</label>
            <input type="password" className="cb-input" placeholder="••••••••"
              value={form.old} onChange={e => setForm(f => ({ ...f, old: e.target.value }))} required />
          </div>
          <div className="cb-form-group">
            <label className="cb-label-text">Mật khẩu mới</label>
            <input type="password" className="cb-input" placeholder="••••••••"
              value={form.next} onChange={e => setForm(f => ({ ...f, next: e.target.value }))} required />
          </div>
          <div className="cb-form-group">
            <label className="cb-label-text">Xác nhận mật khẩu mới</label>
            <input type="password" className="cb-input" placeholder="••••••••"
              value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} required />
          </div>
          <button type="submit" className="cb-btn cb-btn--primary cb-btn--full">Đổi mật khẩu</button>
        </form>

        <div style={{ marginTop: 16, padding: "12px 14px", background: "#eef0f3", borderRadius: 12, fontSize: "0.8125rem", color: "#5b616e", lineHeight: 1.6 }}>
          🔒 Mật khẩu phải tối thiểu 8 ký tự, bao gồm chữ hoa, số và ký tự đặc biệt.
        </div>
      </div>
    </div>
  );
}

/* ── Sub: Notification Settings ──────────────────────── */
function NotifSettings() {
  const [prefs, setPrefs] = useState({
    sms: true, email: true, push: false,
    billAlert: true, dueAlert: true, outageAlert: true,
  });

  return (
    <div className="cb-card">
      <div className="cb-card__body">
        <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d", marginBottom: 20 }}>Cài đặt thông báo</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { key: "sms" as const,         label: "Thông báo SMS" },
            { key: "email" as const,        label: "Thông báo Email" },
            { key: "billAlert" as const,    label: "Hóa đơn mới phát hành" },
            { key: "dueAlert" as const,     label: "Nhắc nhở hạn nộp tiền" },
            { key: "outageAlert" as const,  label: "Cảnh báo ngừng/hạn chế nước" },
          ].map(({ key, label }) => (
            <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eef0f3" }}>
              <span style={{ fontSize: "0.9375rem", color: "#0a0b0d" }}>{label}</span>
              <button
                type="button"
                onClick={() => setPrefs(p => ({ ...p, [key]: !p[key] }))}
                style={{
                  width: 44, height: 24, borderRadius: 12,
                  background: prefs[key] ? "#0052ff" : "#eef0f3",
                  border: "none", cursor: "pointer", position: "relative",
                  transition: "background 0.2s ease",
                }}
              >
                <span style={{
                  position: "absolute", top: 2,
                  left: prefs[key] ? 22 : 2,
                  width: 20, height: 20, borderRadius: "50%",
                  background: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  transition: "left 0.2s ease",
                }} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────── */
export default function ProfilePage() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    email: user?.email ?? "nguyen.vana@gmail.com",
    phone: user?.phone ?? "0909 123 456",
    address: "12 Lê Lợi, Phường Vĩnh Phú, Thuận An, Bình Dương",
  });

  const handleFormChange = (field: keyof typeof form, value: string) =>
    setForm(f => ({ ...f, [field]: value }));

  return (
    <div className="customer-portal cb-page">
      {/* ── Page Header ── */}
      <div className="cb-page-header">
        <div>
          <h1 className="cb-page-header__title">Hồ sơ của tôi</h1>
          <p className="cb-page-header__sub">Thông tin tài khoản và cài đặt cá nhân</p>
        </div>
        <button
          className={`cb-btn ${editing ? "cb-btn--primary" : "cb-btn--secondary"}`}
          onClick={() => setEditing(e => !e)}
        >
          {editing ? "💾 Lưu thay đổi" : "✏️ Chỉnh sửa"}
        </button>
      </div>

      {/* ── Grid layout ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <AccountInfoCard user={user} editing={editing} form={form} onFormChange={handleFormChange} />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <ContractCard customerCode={user?.customerCode} />
          <PasswordCard />
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <NotifSettings />
        </div>
      </div>
    </div>
  );
}
