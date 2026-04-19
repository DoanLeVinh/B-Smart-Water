import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

const METER_POINTS = [
  { id: "ĐH-001", customer: "Nguyễn Văn A", address: "12 Lê Lợi, Thuận An",      oldIdx: 350, status: "pending"  },
  { id: "ĐH-003", customer: "Lê Văn C",     address: "89 Trần Phú, Thủ Dầu Một", oldIdx: 498, status: "abnormal" },
  { id: "ĐH-004", customer: "Phạm Thị D",   address: "23 Hoàng Văn Thụ, Bến Cát", oldIdx: 127, status: "pending"  },
];

export default function MeterReadingPage() {
  const { user } = useAuth();
  const [current, setCurrent] = useState(0);
  const [newIdx, setNewIdx] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [offline] = useState(true);

  const point = METER_POINTS[current];
  const consumption = point && newIdx ? Math.max(0, +newIdx - point.oldIdx) : 0;
  const isAbnormal = consumption > 50 || (newIdx !== "" && +newIdx < point?.oldIdx);

  const handleSave = () => {
    if (!newIdx || !point) return;
    setSaved(s => [...s, point.id]);
    setNewIdx("");
    if (current < METER_POINTS.length - 1) setCurrent(c => c + 1);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header__inner">
          <div>
            <h1 className="page-header__title">Ghi chỉ số đồng hồ</h1>
            <p className="page-header__sub">Nhân viên: {user?.name} · {saved.length}/{METER_POINTS.length} điểm đã ghi</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "var(--sp-24)", maxWidth: 700 }}>
        {offline && (
          <div className="alert alert-warning" style={{ marginBottom: "var(--sp-16)" }}>
            📶 Đang ở chế độ ngoại tuyến — dữ liệu được lưu cục bộ và sẽ đồng bộ khi có kết nối.
          </div>
        )}

        {/* Progress */}
        <div className="card" style={{ marginBottom: "var(--sp-20)", padding: "var(--sp-20) var(--sp-24)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--sp-8)" }}>
            <span className="fw-600">Tiến độ</span>
            <span className="fw-700 text-primary">{saved.length}/{METER_POINTS.length}</span>
          </div>
          <div style={{ height: 8, borderRadius: 9999, background: "var(--bsw-primary-100)", overflow: "hidden" }}>
            <div style={{ height: "100%", background: "var(--gradient-primary)", borderRadius: 9999, width: `${(saved.length / METER_POINTS.length) * 100}%`, transition: "width 0.5s ease" }} />
          </div>
        </div>

        {/* Point list */}
        <div style={{ marginBottom: "var(--sp-20)", display: "flex", flexDirection: "column", gap: "var(--sp-8)" }}>
          {METER_POINTS.map((p, i) => (
            <button key={i} onClick={() => { setCurrent(i); setNewIdx(""); }}
              style={{ display: "flex", alignItems: "center", gap: "var(--sp-12)", padding: "var(--sp-14) var(--sp-16)", background: i === current ? "var(--bsw-primary-100)" : "white", border: `2px solid ${i === current ? "var(--bsw-primary)" : "var(--bsw-border)"}`, borderRadius: "var(--radius-md)", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-primary)", width: "100%" }}
            >
              <span style={{ fontSize: "1.2rem" }}>{saved.includes(p.id) ? "✅" : i === current ? "🔵" : "⬜"}</span>
              <div style={{ flex: 1 }}>
                <div className="fw-600" style={{ color: "var(--bsw-text-primary)", fontSize: "var(--text-sm)" }}>{p.id} — {p.customer}</div>
                <div className="form-hint">{p.address}</div>
              </div>
              {saved.includes(p.id) && <span className="badge badge-paid" style={{ fontSize: 10 }}>Đã ghi</span>}
              {p.status === "abnormal" && !saved.includes(p.id) && <span className="badge badge-overdue" style={{ fontSize: 10 }}>Bất thường</span>}
            </button>
          ))}
        </div>

        {/* Input form */}
        {!saved.includes(point?.id) && (
          <div className="card fadeIn">
            <div className="card-header">
              <h3>{point?.id} — {point?.customer}</h3>
            </div>
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "var(--sp-16)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-16)" }}>
                <div className="form-group">
                  <label className="form-label">Chỉ số cũ</label>
                  <input type="number" className="form-input" value={point?.oldIdx} readOnly style={{ background: "var(--bsw-bg)" }} />
                </div>
                <div className="form-group">
                  <label className="form-label form-label-req">Chỉ số mới</label>
                  <input type="number" className="form-input" value={newIdx} onChange={e => setNewIdx(e.target.value)} placeholder="Nhập chỉ số mới..." min={point?.oldIdx} />
                </div>
              </div>

              {newIdx && (
                <div className={`alert ${isAbnormal ? "alert-error" : "alert-success"}`}>
                  {isAbnormal ? "⚠️ Chỉ số bất thường! Vui lòng chụp ảnh đồng hồ để xác nhận." : `✅ Tiêu thụ: ${consumption} m³ — Bình thường`}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Ảnh chụp đồng hồ {isAbnormal && "(Bắt buộc)"}</label>
                <div style={{ border: "2px dashed var(--bsw-border)", borderRadius: "var(--radius-md)", padding: "var(--sp-24)", textAlign: "center", color: "var(--bsw-text-muted)", cursor: "pointer" }}>
                  📷 Nhấn để chụp ảnh
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Ghi chú</label>
                <input type="text" className="form-input" placeholder="Ghi chú nếu có bất thường..." />
              </div>

              <button className="btn btn-primary-gradient w-full btn-lg" onClick={handleSave} disabled={!newIdx}>
                💾 Lưu & Tiếp theo
              </button>
            </div>
          </div>
        )}

        {saved.length === METER_POINTS.length && (
          <div className="card" style={{ textAlign: "center", padding: "var(--sp-48)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "var(--sp-16)" }}>🎉</div>
            <h2 style={{ color: "var(--bsw-primary-dark)", marginBottom: "var(--sp-8)" }}>Ca ghi số hoàn thành!</h2>
            <p className="text-secondary">Tất cả {METER_POINTS.length} điểm đã được ghi. Chuyển sang trang Đồng bộ để gửi dữ liệu.</p>
            <div style={{ marginTop: "var(--sp-24)" }}>
              <a href="/staff/sync" className="btn btn-primary-gradient btn-lg">🔄 Đồng bộ dữ liệu ngay</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
