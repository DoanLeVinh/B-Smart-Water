import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

/* ══════════════════════════════════════════════════════════
   SupportPage — Coinbase-inspired incident reporting
   SRP: IncidentTypeGrid, TicketForm, TicketHistory separated
   ══════════════════════════════════════════════════════════ */

type IncidentType = "leak" | "billing" | "pressure" | "quality" | "other";
type TabType = "new" | "history";

interface IncidentMeta {
  type: IncidentType;
  label: string;
  icon: string;
  sla: string;
  urgency: "Khẩn cấp" | "Trung bình" | "Thấp";
  urgencyColor: string;
}

interface Ticket {
  id: string; type: string; created: string;
  status: "resolved" | "pending" | "processing";
  updated: string; tech: string;
}

const INCIDENT_TYPES: IncidentMeta[] = [
  { type: "leak",     label: "Bể/vỡ ống nước",       icon: "💧", sla: "< 2 giờ",   urgency: "Khẩn cấp", urgencyColor: "#dc2626" },
  { type: "pressure", label: "Áp lực nước yếu",       icon: "📉", sla: "< 4 giờ",   urgency: "Trung bình", urgencyColor: "#d97706" },
  { type: "billing",  label: "Sai thông tin hóa đơn", icon: "🧾", sla: "< 8 giờ",   urgency: "Thấp",     urgencyColor: "#2563eb" },
  { type: "quality",  label: "Chất lượng nước kém",   icon: "🚰", sla: "< 6 giờ",   urgency: "Khẩn cấp", urgencyColor: "#dc2626" },
  { type: "other",    label: "Sự cố khác",             icon: "❓", sla: "< 24 giờ",  urgency: "Thấp",     urgencyColor: "#5b616e" },
];

const MY_TICKETS: Ticket[] = [
  { id: "TK-198", type: "Áp lực nước yếu",   created: "10/04/2026", status: "resolved",   updated: "11/04/2026", tech: "Nguyễn Kỹ Thuật" },
  { id: "TK-145", type: "Sai hóa đơn T2/26", created: "20/02/2026", status: "resolved",   updated: "21/02/2026", tech: "Trần Hỗ Trợ" },
];

/* ── Sub: Incident Type Selector ──────────────────────── */
function IncidentTypeGrid({ selected, onSelect }: {
  selected: IncidentType | null;
  onSelect: (t: IncidentType) => void;
}) {
  return (
    <div className="cb-incident-grid">
      {INCIDENT_TYPES.map(t => (
        <button
          key={t.type}
          type="button"
          className={`cb-incident-btn${selected === t.type ? " cb-incident-btn--active" : ""}`}
          onClick={() => onSelect(t.type)}
        >
          <span className="cb-incident-btn__icon">{t.icon}</span>
          <span className="cb-incident-btn__label">{t.label}</span>
          <span className="cb-incident-btn__sla" style={{ color: t.urgencyColor }}>{t.sla}</span>
        </button>
      ))}
    </div>
  );
}

/* ── Sub: Ticket Status Chip ──────────────────────────── */
function TicketStatusChip({ status }: { status: Ticket["status"] }) {
  if (status === "resolved")   return <span className="cb-chip cb-chip--green">✓ Đã xử lý</span>;
  if (status === "processing") return <span className="cb-chip cb-chip--blue">⚙ Đang xử lý</span>;
  return <span className="cb-chip cb-chip--gray">⏳ Chờ tiếp nhận</span>;
}

/* ── Sub: Ticket History ──────────────────────────────── */
function TicketHistory({ tickets }: { tickets: Ticket[] }) {
  if (tickets.length === 0) return (
    <div className="cb-card">
      <div className="cb-empty">
        <div className="cb-empty__icon">📨</div>
        <div className="cb-empty__title">Chưa có yêu cầu nào</div>
        <div className="cb-empty__desc">Khi bạn gửi yêu cầu hỗ trợ, lịch sử sẽ hiển thị tại đây.</div>
      </div>
    </div>
  );

  return (
    <div className="cb-card">
      <div style={{ overflowX: "auto" }}>
        <table className="cb-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 24 }}>Mã ticket</th>
              <th>Loại sự cố</th>
              <th>Ngày gửi</th>
              <th>Kỹ thuật viên</th>
              <th>Trạng thái</th>
              <th>Cập nhật</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t, i) => (
              <tr key={i}>
                <td style={{ paddingLeft: 24, fontWeight: 600, color: "#0052ff" }}>{t.id}</td>
                <td>{t.type}</td>
                <td style={{ color: "#5b616e" }}>{t.created}</td>
                <td>{t.tech}</td>
                <td><TicketStatusChip status={t.status} /></td>
                <td style={{ color: "#5b616e" }}>{t.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Sub: New Ticket Form ─────────────────────────────── */
interface TicketFormProps {
  user: { name?: string } | null;
  selectedType: IncidentType | null;
  onSelectType: (t: IncidentType) => void;
  onSubmitted: () => void;
}

function NewTicketForm({ user, selectedType, onSelectType, onSubmitted }: TicketFormProps) {
  const [form, setForm] = useState({ address: "", desc: "", phone: "", gps: "" });
  const selectedMeta = INCIDENT_TYPES.find(t => t.type === selectedType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitted();
  };

  return (
    <div style={{ maxWidth: 720 }}>
      {/* Step 1: Select type */}
      <div className="cb-card" style={{ marginBottom: 16 }}>
        <div className="cb-card__body">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#0052ff", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.875rem", flexShrink: 0 }}>1</div>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>Chọn loại sự cố</div>
          </div>
          <IncidentTypeGrid selected={selectedType} onSelect={onSelectType} />
        </div>
      </div>

      {/* Step 2: Form */}
      {selectedType && selectedMeta && (
        <div className="cb-card cb-fade-in">
          <div className="cb-card__body">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#0052ff", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.875rem", flexShrink: 0 }}>2</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0a0b0d" }}>Mô tả chi tiết sự cố</div>
              </div>
              <span className="cb-chip" style={{ background: `${selectedMeta.urgencyColor}15`, color: selectedMeta.urgencyColor, marginLeft: "auto" }}>
                {selectedMeta.icon} {selectedMeta.label} · {selectedMeta.sla}
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div className="cb-form-group">
                    <label className="cb-label-text">Họ tên</label>
                    <input className="cb-input cb-input--surface" value={user?.name ?? ""} readOnly />
                  </div>
                  <div className="cb-form-group">
                    <label className="cb-label-text">Số điện thoại <span style={{ color: "#dc2626" }}>*</span></label>
                    <input className="cb-input" type="tel" value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="0909xxxxxx" required />
                  </div>
                </div>

                <div className="cb-form-group">
                  <label className="cb-label-text">Địa chỉ sự cố <span style={{ color: "#dc2626" }}>*</span></label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input className="cb-input" style={{ flex: 1 }} value={form.address}
                      onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                      placeholder="Số nhà, đường, phường/xã, huyện..." required />
                    <button type="button" className="cb-btn cb-btn--secondary cb-btn--sm" style={{ flexShrink: 0 }}
                      onClick={() => setForm(f => ({ ...f, gps: "10.9764° N, 106.7266° E" }))}>
                      📍 GPS
                    </button>
                  </div>
                  {form.gps && <div className="cb-form-hint">✓ Vị trí: {form.gps}</div>}
                </div>

                <div className="cb-form-group">
                  <label className="cb-label-text">Mô tả sự cố <span style={{ color: "#dc2626" }}>*</span></label>
                  <textarea className="cb-input cb-textarea" value={form.desc}
                    onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
                    placeholder="Mô tả chi tiết tình trạng sự cố, thời gian bắt đầu, mức độ ảnh hưởng..."
                    required />
                </div>

                <button type="submit" className="cb-btn cb-btn--primary cb-btn--full">
                  Gửi yêu cầu hỗ trợ →
                </button>
                <div style={{ textAlign: "center", fontSize: "0.8125rem", color: "#5b616e" }}>
                  🔒 Yêu cầu được mã hóa và bảo mật. Phản hồi trong {selectedMeta.sla}.
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Sub: Success screen ──────────────────────────────── */
function TicketSuccess({ ticketId, sla, onNew }: { ticketId: string; sla: string; onNew: () => void }) {
  return (
    <div className="cb-card cb-fade-in" style={{ maxWidth: 480, textAlign: "center" }}>
      <div className="cb-card__body--lg">
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#0052ff,#578bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", margin: "0 auto 24px", color: "white" }}>✓</div>
        <h2 style={{ fontFamily: "var(--cb-font-display)", fontSize: "1.75rem", fontWeight: 400, color: "#0a0b0d", marginBottom: 12 }}>
          Yêu cầu đã ghi nhận!
        </h2>
        <p style={{ color: "#5b616e", marginBottom: 8 }}>
          Mã ticket: <strong style={{ color: "#0052ff" }}>#{ticketId}</strong>
        </p>
        <p style={{ color: "#5b616e", marginBottom: 32 }}>
          {sla} · Chúng tôi sẽ liên hệ qua số đã đăng ký.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="cb-btn cb-btn--primary" onClick={onNew}>Gửi yêu cầu mới</button>
          <a href="/portal" className="cb-btn cb-btn--ghost">Về tổng quan</a>
        </div>
      </div>
    </div>
  );
}

/* ── Main Component ──────────────────────────────────── */
export default function SupportPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab]       = useState<TabType>("new");
  const [selectedType, setSelectedType] = useState<IncidentType | null>(null);
  const [submitted, setSubmitted]       = useState(false);
  const [ticketId]                      = useState(() => String(Math.floor(Math.random() * 900) + 100));

  const selectedMeta = INCIDENT_TYPES.find(t => t.type === selectedType);

  return (
    <div className="customer-portal cb-page">
      {/* ── Page Header ── */}
      <div className="cb-page-header">
        <div>
          <h1 className="cb-page-header__title">Báo sự cố & Hỗ trợ</h1>
          <p className="cb-page-header__sub">Gửi yêu cầu — kỹ thuật viên gần nhất sẽ tiếp nhận ngay</p>
        </div>
        <a href="tel:1800xxxx" className="cb-btn cb-btn--primary cb-btn--sm">
          📞 Hotline 24/7
        </a>
      </div>

      {/* ── Tabs ── */}
      <div className="cb-tabs" style={{ marginBottom: 24 }}>
        <button className={`cb-tab-btn${activeTab === "new" ? " cb-tab-btn--active" : ""}`}
          onClick={() => setActiveTab("new")}>
          ➕ Gửi sự cố mới
        </button>
        <button className={`cb-tab-btn${activeTab === "history" ? " cb-tab-btn--active" : ""}`}
          onClick={() => setActiveTab("history")}>
          📋 Lịch sử ({MY_TICKETS.length})
        </button>
      </div>

      {/* ── NEW TICKET ── */}
      {activeTab === "new" && (
        submitted ? (
          <TicketSuccess
            ticketId={ticketId}
            sla={selectedMeta?.sla ?? "< 24 giờ"}
            onNew={() => { setSubmitted(false); setSelectedType(null); }}
          />
        ) : (
          <NewTicketForm
            user={user}
            selectedType={selectedType}
            onSelectType={setSelectedType}
            onSubmitted={() => setSubmitted(true)}
          />
        )
      )}

      {/* ── HISTORY ── */}
      {activeTab === "history" && <TicketHistory tickets={MY_TICKETS} />}
    </div>
  );
}
